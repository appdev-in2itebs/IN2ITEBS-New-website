import type { SupabaseClient } from "@supabase/supabase-js";
import { kekaClient, type KekaClient, type KekaJob } from "./client";
import { kekaConfig, kekaPublicConfig, type KekaConfig, type KekaPublicConfig } from "./config";
import { listPublicJobs } from "./public-feed";
import { isListed, mapJob, openStatusesFromEnv, type OpeningFromKeka } from "./map";
import { forwardApplication } from "./forward";

/**
 * The 15-minute sync: Keka Hire jobs → job_openings, then a retry of applications that could not be
 * sent to Keka earlier.
 *
 * What it will and won't do, so the website is never harmed by a bad sync:
 *   - It only ever touches rows with source = 'keka'. Openings typed in /admin are never changed.
 *   - It never deletes. A job that leaves Keka's careers list is marked closed with closed_at.
 *   - If Keka answers with no jobs at all while three or more roles are open, nothing is closed (that
 *     is more likely a Keka problem than HR closing every role at once). If the call fails, the last
 *     good data stays.
 */
export type ExistingKekaRow = { id: string; keka_job_id: string; status: string; closed_at: string | null };

export type SyncPlan = {
  upserts: (OpeningFromKeka & { status: "open"; closed_at: null })[];
  close: { id: string; closed_at: string }[];
  skippedClosing: boolean;
};

export function planSync(
  jobs: KekaJob[],
  existing: ExistingKekaRow[],
  now: Date,
  openStatuses: string[] = [],
): SyncPlan {
  const listed = jobs.filter((j) => isListed(j, openStatuses));
  const listedIds = new Set(listed.map((j) => j.id));
  const upserts = listed.map((j) => ({ ...mapJob(j, now), status: "open" as const, closed_at: null }));
  // An empty answer that would close three or more roles at once is more likely a Keka problem than
  // HR closing everything, so nothing is closed that run. One or two roles close normally.
  const skippedClosing = jobs.length === 0 && existing.filter((r) => r.status === "open").length >= 3;
  const close = skippedClosing
    ? []
    : existing
        .filter((r) => r.status === "open" && !listedIds.has(r.keka_job_id))
        .map((r) => ({ id: r.id, closed_at: r.closed_at ?? now.toISOString() }));
  return { upserts, close, skippedClosing };
}

export type SyncResult = {
  ok: boolean;
  jobsFromKeka: number;
  listed: number;
  closed: number;
  skippedClosing: boolean;
  applicationsRetried: number;
  applicationsSent: number;
  error?: string;
};

const RETRY_BATCH = 10;
const FIELDS_PER_RUN = 40;

export async function runKekaSync(opts: {
  db: SupabaseClient;
  trigger: "cron" | "admin";
  cfg?: KekaConfig | null;
  publicCfg?: KekaPublicConfig | null;
  client?: KekaClient;
  /** For tests: stands in for the public feed. */
  listPublic?: () => Promise<KekaJob[]>;
  now?: Date;
}): Promise<SyncResult> {
  const cfg = opts.cfg === undefined ? kekaConfig() : opts.cfg;
  // Without API keys, jobs can still come from Keka's public careers feed (read-only).
  const publicCfg = cfg ? null : opts.publicCfg === undefined ? kekaPublicConfig() : opts.publicCfg;
  const empty: SyncResult = {
    ok: false,
    jobsFromKeka: 0,
    listed: 0,
    closed: 0,
    skippedClosing: false,
    applicationsRetried: 0,
    applicationsSent: 0,
  };
  if (!cfg && !publicCfg) return { ...empty, error: "Keka is not switched on." };
  const db = opts.db;
  const client = cfg ? (opts.client ?? kekaClient(cfg)) : null;
  const now = opts.now ?? new Date();

  const run = await db.from("keka_sync_runs").insert({ trigger: opts.trigger }).select("id").single();
  const runId = (run.data?.id as string | undefined) ?? null;
  const finish = async (result: SyncResult) => {
    if (runId)
      await db
        .from("keka_sync_runs")
        .update({ finished_at: new Date().toISOString(), ok: result.ok, stats: result, error: result.error ?? null })
        .eq("id", runId);
    console.info(JSON.stringify({ event: "keka_sync", ...result }));
    return result;
  };

  try {
    const jobs = client
      ? await client.listJobs()
      : await (opts.listPublic ?? (() => listPublicJobs(publicCfg as KekaPublicConfig, fetch, now)))();
    const { data: rows, error: readErr } = await db
      .from("job_openings")
      .select("id, keka_job_id, status, closed_at")
      .eq("source", "keka");
    if (readErr) throw new Error(`Could not read openings: ${readErr.message}`);
    // Status numbers apply to the API only; the public feed lists published jobs and nothing else.
    const plan = planSync(jobs, (rows ?? []) as ExistingKekaRow[], now, client ? openStatusesFromEnv() : []);

    const stamp = now.toISOString();
    let fieldsRead = 0;
    for (const row of plan.upserts) {
      // Each job's application questions, which Keka requires when a candidate is added. Only through
      // the API, at most FIELDS_PER_RUN jobs a run (Keka allows 50 calls a minute per endpoint), and a
      // failed read leaves the copy saved last time in place (the column is simply not sent).
      let fields: Awaited<ReturnType<KekaClient["applicationFields"]>> | null = null;
      if (client && fieldsRead < FIELDS_PER_RUN) {
        fieldsRead++;
        fields = await client.applicationFields(row.keka_job_id).catch((err: unknown) => {
          console.error(
            JSON.stringify({ event: "keka_fields_failed", message: err instanceof Error ? err.message : "" }),
          );
          return null;
        });
      }
      const { error } = await db
        .from("job_openings")
        .upsert(
          { ...row, ...(fields ? { keka_fields: fields } : {}), updated_at: stamp },
          { onConflict: "keka_job_id" },
        );
      if (error) throw new Error(`Could not save "${row.title}": ${error.message}`);
    }
    for (const c of plan.close) {
      const { error } = await db
        .from("job_openings")
        .update({ status: "closed", closed_at: c.closed_at, updated_at: stamp })
        .eq("id", c.id)
        .eq("source", "keka");
      if (error) throw new Error(`Could not close a role: ${error.message}`);
    }

    // Applications can be sent into Keka only through the API.
    const retry = client ? await retryApplications(db, client) : { tried: 0, sent: 0 };
    return finish({
      ok: true,
      jobsFromKeka: jobs.length,
      listed: plan.upserts.length,
      closed: plan.close.length,
      skippedClosing: plan.skippedClosing,
      applicationsRetried: retry.tried,
      applicationsSent: retry.sent,
    });
  } catch (err) {
    return finish({ ...empty, error: err instanceof Error ? err.message.slice(0, 500) : "Sync failed." });
  }
}

async function retryApplications(db: SupabaseClient, client: KekaClient) {
  const { data } = await db
    .from("job_applications")
    .select("id")
    .in("keka_sync_status", ["pending", "failed"])
    .lt("keka_attempts", 5)
    .order("created_at")
    .limit(RETRY_BATCH);
  let sent = 0;
  for (const row of data ?? []) {
    const status = await forwardApplication(db, client, row.id as string);
    if (status === "sent") sent++;
  }
  return { tried: (data ?? []).length, sent };
}
