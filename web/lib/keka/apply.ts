import { kekaEnabled } from "./config";

/**
 * Where a candidate applies for a role.
 *
 * A role that came from Keka goes to HR in Keka. Without the Keka API our server cannot put a CV
 * into Keka, so for those roles the candidate applies on Keka's own form for that job (the page
 * Keka's careers site opens from "Apply"): https://{company}.keka.com/careers/applyjob/{jobId}.
 * With the API keys set, the candidate applies on our page and the server sends it into Keka.
 * Roles typed in /admin always use our own form, as before.
 */
export function kekaApplyUrl(kekaUrl: string | null | undefined): string | null {
  if (!kekaUrl) return null;
  let url: URL;
  try {
    url = new URL(kekaUrl);
  } catch {
    return null;
  }
  if (url.protocol !== "https:" || !/^[a-z0-9-]+\.keka(demo)?\.com$/.test(url.hostname)) return null;
  const path = url.pathname.replace(/\/jobdetails\//i, "/applyjob/");
  if (!/\/applyjob\/[^/]+\/?$/i.test(path)) return null;
  // "source" is how Keka records where a candidate came from (it uses ?source=linkedin itself).
  return `https://${url.hostname}${path}?source=website`;
}

/** The Keka apply link for this role when the candidate must apply on Keka, otherwise null. */
export function applyOnKeka(
  o: { source?: string | null; keka_url?: string | null },
  apiConnected = kekaEnabled(),
): string | null {
  if (o.source !== "keka" || apiConnected) return null;
  return kekaApplyUrl(o.keka_url);
}
