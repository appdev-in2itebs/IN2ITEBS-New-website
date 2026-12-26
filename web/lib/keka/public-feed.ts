import type { KekaJob } from "./client";
import type { KekaPublicConfig } from "./config";

/**
 * Keka's public careers feed (no API key): the list behind Keka's own careers page and its "Embed
 * Jobs" code. Fields, as Keka's embed script reads them: id, title, jobLocations[{name, city, state,
 * countryName}], experience, jobType (2 = Full Time, otherwise Part time), departmentName,
 * publishedSinceDays, jobNumber. No description: the job page links to Keka's own job page for that.
 *
 * Each job is turned into the same shape as the API's job (KekaJob), so the sync and the careers
 * pages treat both sources alike.
 */
export type PublicKekaJob = {
  id?: string | number | null;
  title?: string | null;
  jobLocations?:
    | { name?: string | null; city?: string | null; state?: string | null; countryName?: string | null }[]
    | null;
  experience?: string | number | null;
  jobType?: number | string | null;
  departmentName?: string | null;
  publishedSinceDays?: number | null;
  jobNumber?: string | null;
};

const TIMEOUT_MS = 15_000;

export async function listPublicJobs(
  cfg: KekaPublicConfig,
  fetchImpl: typeof fetch = fetch,
  now = new Date(),
): Promise<KekaJob[]> {
  const res = await fetchImpl(cfg.feedUrl, {
    headers: { accept: "application/json", "user-agent": "Mozilla/5.0 (in2itebs.com careers sync)" },
    signal: AbortSignal.timeout(TIMEOUT_MS),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Keka careers feed failed (HTTP ${res.status}).`);
  const body = (await res.json().catch(() => null)) as unknown;
  if (!Array.isArray(body)) throw new Error("Keka careers feed did not return a job list.");
  return body.flatMap((j) => {
    const job = fromPublic(j as PublicKekaJob, cfg, now);
    return job ? [job] : [];
  });
}

export function fromPublic(
  j: PublicKekaJob,
  cfg: Pick<KekaPublicConfig, "company" | "portal">,
  now = new Date(),
): KekaJob | null {
  if (j == null || j.id == null || String(j.id).trim() === "" || !j.title) return null;
  const id = String(j.id).trim();
  // "Posted N days ago" → the publish date, at the start of that day (UTC) so it stays stable.
  const days = Math.max(0, Math.round(Number(j.publishedSinceDays ?? 0)) || 0);
  const day = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - days));
  const portalPath = cfg.portal === "default" ? "" : `${cfg.portal}/`;
  return {
    // The same id Keka uses in its job links (and, we expect, in its API), so switching to the API
    // later updates these rows instead of adding new ones.
    id,
    title: j.title,
    description: "",
    departmentName: j.departmentName ?? null,
    jobType:
      j.jobType == null
        ? null
        : Number(j.jobType) === 2
          ? "Full Time"
          : typeof j.jobType === "string"
            ? j.jobType
            : "Part Time",
    jobLocations: j.jobLocations ?? [],
    careerPortalUrl: `https://${cfg.company}.keka.com/careers/${portalPath}jobdetails/${encodeURIComponent(id)}`,
    status: "published",
    canListOnCareersSite: true,
    publishedOn: day.toISOString(),
    experience: experienceLabel(j.experience),
  };
}

/** Keka's embed shows a bare number as years ("3" → "3+ years"); text is kept as written. */
function experienceLabel(v: PublicKekaJob["experience"]): string {
  if (v == null) return "";
  const s = String(v).trim();
  if (/^\d+(\.\d+)?$/.test(s)) return Number(s) > 0 ? `${s}+ ${Number(s) === 1 ? "year" : "years"}` : "";
  return s;
}
