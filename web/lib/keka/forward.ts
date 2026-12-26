import type { SupabaseClient } from "@supabase/supabase-js";
import { kekaClient, type KekaCandidate, type KekaClient } from "./client";
import { kekaConfig } from "./config";
import { toKekaExtra, type KekaAnswers } from "./questions";
import type { KekaField } from "./client";

/**
 * Sending one saved application to the same job in Keka Hire.
 *
 * The application is always saved in job_applications FIRST (by the apply form or the assistant), so
 * HR sees it in /admin/applications whatever happens here. Forwarding runs after the candidate has
 * had their answer, never while they wait. If Keka fails, the row is marked "pending" and the next
 * sync retries it, up to five times, then "failed" for HR to follow up from Admin.
 */
export type ForwardStatus = "sent" | "pending" | "failed" | "skipped";

const MAX_ATTEMPTS = 5;

/** Runs after a response: a no-op unless Keka is switched on and the role came from Keka. */
export async function forwardApplicationById(db: SupabaseClient, applicationId: string): Promise<ForwardStatus> {
  const cfg = kekaConfig();
  if (!cfg) return "skipped";
  try {
    return await forwardApplication(db, kekaClient(cfg), applicationId);
  } catch (err) {
    console.error(JSON.stringify({ event: "keka_forward_crashed", message: err instanceof Error ? err.message : "" }));
    return "pending";
  }
}

export async function forwardApplication(
  db: SupabaseClient,
  client: KekaClient,
  applicationId: string,
): Promise<ForwardStatus> {
  const { data: app } = await db
    .from("job_applications")
    // "*" so the read also works on a database without migration 0008 (keka_answers).
    .select("*")
    .eq("id", applicationId)
    .maybeSingle();
  if (!app || app.keka_sync_status === "sent") return "skipped";
  const { data: opening } = app.opening_id
    ? await db.from("job_openings").select("*").eq("id", app.opening_id).maybeSingle()
    : { data: null };
  if (!opening || opening.source !== "keka" || !opening.keka_job_id) {
    // Role typed in /admin: nothing to send to Keka; the application stays in Admin as before.
    if (app.keka_sync_status) await db.from("job_applications").update({ keka_sync_status: null }).eq("id", app.id);
    return "skipped";
  }

  const attempts = Number(app.keka_attempts ?? 0) + 1;
  try {
    let candidateId = (app.keka_candidate_id as string | null) ?? null;
    if (!candidateId) {
      const extra = toKekaExtra(
        (app.keka_answers as KekaAnswers | null) ?? null,
        (opening.keka_fields as KekaField[] | null) ?? null,
      );
      candidateId = await client.createCandidate(opening.keka_job_id as string, { ...toCandidate(app), extra });
      // Remember the candidate at once, so a CV retry never adds the same person twice.
      await db
        .from("job_applications")
        .update({ keka_candidate_id: candidateId ?? "created-without-id" })
        .eq("id", app.id);
    }
    let note: string | null = null;
    if (app.resume_path && candidateId && candidateId !== "created-without-id") {
      const file = await db.storage.from("resumes").download(app.resume_path as string);
      if (file.error || !file.data) throw new Error("Could not read the CV from storage.");
      const ext = String(app.resume_path).split(".").pop()?.toLowerCase() ?? "pdf";
      await client.uploadResume(candidateId, {
        bytes: new Uint8Array(await file.data.arrayBuffer()),
        name: `${safeName(app.name as string)}-CV.${ext}`,
        type:
          ext === "pdf"
            ? "application/pdf"
            : ext === "docx"
              ? "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              : "application/msword",
      });
    } else if (app.resume_path) {
      note = "Candidate added in Keka; the CV is in Admin (Keka did not return a candidate id to attach it to).";
    }
    await db
      .from("job_applications")
      .update({
        keka_sync_status: "sent",
        keka_attempts: attempts,
        keka_error: note,
        keka_synced_at: new Date().toISOString(),
      })
      .eq("id", app.id);
    return "sent";
  } catch (err) {
    const status: ForwardStatus = attempts >= MAX_ATTEMPTS ? "failed" : "pending";
    await db
      .from("job_applications")
      .update({
        keka_sync_status: status,
        keka_attempts: attempts,
        keka_error: (err instanceof Error ? err.message : "Could not send to Keka.").slice(0, 500),
      })
      .eq("id", app.id);
    return status;
  }
}

/** Name and phone in the shape Keka's candidate API takes. */
export function toCandidate(app: { name?: unknown; email?: unknown; phone?: unknown }): KekaCandidate {
  const parts = String(app.name ?? "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  const firstName = parts[0] ?? "Candidate";
  const lastName = parts.length > 1 ? parts.slice(1).join(" ") : ".";
  return { firstName, lastName, email: String(app.email ?? "").trim(), phone: splitPhone(String(app.phone ?? "")) };
}

export function splitPhone(raw: string): KekaCandidate["phone"] {
  const plus = raw.trim().startsWith("+");
  const digits = raw.replace(/\D/g, "");
  if (digits.length < 7) return null;
  if (!plus && digits.length === 10) return { countryCode: "+91", mobileNumber: digits };
  if (!plus && digits.length === 12 && digits.startsWith("91"))
    return { countryCode: "+91", mobileNumber: digits.slice(2) };
  if (!plus && digits.length === 11 && digits.startsWith("0"))
    return { countryCode: "+91", mobileNumber: digits.slice(1) };
  if (plus && digits.length > 10)
    return { countryCode: `+${digits.slice(0, digits.length - 10)}`, mobileNumber: digits.slice(-10) };
  return { countryCode: plus ? "" : "+91", mobileNumber: digits };
}

const safeName = (name: string) =>
  (name || "candidate")
    .replace(/[^A-Za-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60) || "candidate";
