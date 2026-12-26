/**
 * KEKA HIRE — the open roles, read live from the company's Keka careers portal.
 *
 * Source: the public feed Keka's own careers widget reads,
 *   https://{KEKA_CAREERS_DOMAIN}/careers/api/embedjobs/default/active/{KEKA_CAREERS_ID}
 * It returns exactly the jobs HR has published to the careers portal in Keka Hire, needs no API key,
 * and never exposes candidate data. Each role has its own page on this site (owner, 23 December
 * 2026), and its Apply button opens Keka's form, so candidates land in Keka Hire rather than in a
 * second inbox here.
 *
 * Off unless both variables are set, so other environments keep the /admin openings unchanged.
 * Reads are cached for one minute in the server process, so a job HR publishes shows here within a
 * minute (it was five until 2026-11-30, when a new posting was missed while the old list was cached),
 * and that is still one request a minute, well inside Keka's documented 50 requests/minute.
 */

export type KekaLocation = {
  name?: string | null;
  city?: string | null;
  state?: string | null;
  countryName?: string | null;
};

export type KekaJob = {
  id: string;
  title: string;
  departmentName?: string | null;
  jobLocations?: KekaLocation[] | null;
  experience?: string | null;
  jobType?: string | number | null;
  publishedSinceDays?: number | null;
  /** The post as HR wrote it, in HTML. The feed also carries a salary range, which is not shown. */
  description?: string | null;
  skillNames?: string[] | null;
};

export type KekaJobs = { ok: true; jobs: KekaJob[] } | { ok: false };

const TTL_MS = 60 * 1000;
/** After a failed read, keep showing the last good list for this long rather than the fallback. */
const STALE_MS = 30 * 60 * 1000;
let cache: { at: number; value: KekaJobs } | null = null;

function config() {
  const domain = process.env.KEKA_CAREERS_DOMAIN?.trim()
    .replace(/^https?:\/\//, "")
    .replace(/\/.*$/, "");
  const id = process.env.KEKA_CAREERS_ID?.trim();
  if (!domain || !id || !/^[a-z0-9-]+\.keka\.com$/i.test(domain) || !/^[0-9a-f-]{36}$/i.test(id)) return null;
  return { domain, id };
}

export const kekaConfigured = () => config() !== null;

/** The careers portal home, for "see all roles" and the empty state. */
export function kekaPortalUrl(): string | null {
  const c = config();
  return c ? `https://${c.domain}/careers/` : null;
}

/** The job's page on Keka, where the candidate reads the full post and applies. */
export function kekaJobUrl(jobId: string): string | null {
  const c = config();
  return c ? `https://${c.domain}/careers/jobdetails/${encodeURIComponent(jobId)}` : null;
}

/** "Bengaluru, Bhubaneswar" from Keka's location objects. */
export function kekaLocations(job: KekaJob): string {
  const names = (job.jobLocations ?? []).map((l) => (l.city || l.name || "").trim()).filter(Boolean);
  return [...new Set(names)].join(", ");
}

/** Keka sends a bare number of years ("3") or a range ("2-5 years"); show years either way. */
export function kekaExperience(job: KekaJob): string {
  const e = (job.experience ?? "").toString().trim();
  if (!e) return "";
  if (/^\d+(\.\d+)?\s*\+?$/.test(e)) return `${e.replace(/\s+/g, "")} years`;
  // A bare range ("5-8", "5 to 6") is years too.
  const range = e.match(/^(\d+(?:\.\d+)?)\s*(?:[-–]|to)\s*(\d+(?:\.\d+)?)$/i);
  return range ? `${range[1]}–${range[2]} years` : e;
}

/** Shown only when Keka sends a readable label; a bare numeric code is undocumented, so it is left out. */
export function kekaJobType(job: KekaJob): string {
  const t = job.jobType;
  return typeof t === "string" && t.trim() && !/^\d+$/.test(t.trim()) ? t.trim() : "";
}

/**
 * The published roles, or `{ ok: false }` when Keka is not configured or cannot be reached — so a
 * caller can tell "no roles open today" (show that) from "Keka is down" (fall back).
 */
export async function getKekaJobs(): Promise<KekaJobs> {
  const c = config();
  if (!c) return { ok: false };
  if (cache && Date.now() - cache.at < TTL_MS) return cache.value;
  try {
    const res = await fetch(`https://${c.domain}/careers/api/embedjobs/default/active/${c.id}`, {
      cache: "no-store",
      headers: { accept: "application/json" },
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) throw new Error(`keka ${res.status}`);
    const data: unknown = await res.json();
    if (!Array.isArray(data)) throw new Error("keka: unexpected response");
    const jobs = data.filter(
      (j): j is KekaJob =>
        !!j && typeof j === "object" && typeof (j as KekaJob).title === "string" && (j as KekaJob).id != null,
    );
    const value: KekaJobs = { ok: true, jobs: jobs.map((j) => ({ ...j, id: String(j.id) })) };
    cache = { at: Date.now(), value };
    return value;
  } catch (e) {
    console.error(JSON.stringify({ event: "keka_jobs_failed", message: e instanceof Error ? e.message : "unknown" }));
    // Serve the last good list for a while rather than flapping to the fallback.
    if (cache && Date.now() - cache.at < STALE_MS) return cache.value;
    return { ok: false };
  }
}
