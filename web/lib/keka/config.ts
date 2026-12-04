/**
 * Keka Hire settings, read from the server's environment only (never NEXT_PUBLIC_*): the keys stay on
 * the VM and never reach a browser.
 *
 * The integration is OFF unless KEKA_ENABLED is "true" AND every key is present. While it is off the
 * website behaves exactly as before: openings come from /admin, applications stay in /admin.
 *
 * Endpoints follow Keka's API reference (developers.keka.com/reference):
 *   token:  POST https://login.keka.com/connect/token        (sandbox: login.kekademo.com)
 *   API:    https://{company}.keka.com/api/v1/hire/...        (sandbox: {company}.kekademo.com)
 * KEKA_TOKEN_URL overrides the token address, because Keka's Hire pages name a different token host
 * (login.kekad.com) than its Authentication page; Keka support confirms which one applies.
 */
export type KekaConfig = {
  company: string;
  environment: "keka" | "kekademo";
  clientId: string;
  clientSecret: string;
  apiKey: string;
  tokenUrl: string;
  baseUrl: string;
  syncSecret: string;
};

type Env = Record<string, string | undefined>;

export function kekaConfig(env: Env = process.env): KekaConfig | null {
  if ((env.KEKA_ENABLED ?? "").trim().toLowerCase() !== "true") return null;
  const company = (env.KEKA_COMPANY ?? "").trim().toLowerCase();
  const environment = (env.KEKA_ENVIRONMENT ?? "keka").trim().toLowerCase() === "kekademo" ? "kekademo" : "keka";
  const clientId = (env.KEKA_CLIENT_ID ?? "").trim();
  const clientSecret = (env.KEKA_CLIENT_SECRET ?? "").trim();
  const apiKey = (env.KEKA_API_KEY ?? "").trim();
  const syncSecret = (env.KEKA_SYNC_SECRET ?? "").trim();
  // A company sub-domain is letters, digits and hyphens only; anything else is a typo, so stay off.
  if (!/^[a-z0-9-]{2,63}$/.test(company) || !clientId || !clientSecret || !apiKey || syncSecret.length < 24)
    return null;
  const tokenUrl = (env.KEKA_TOKEN_URL ?? "").trim() || `https://login.${environment}.com/connect/token`;
  if (!/^https:\/\//.test(tokenUrl)) return null;
  return {
    company,
    environment,
    clientId,
    clientSecret,
    apiKey,
    tokenUrl,
    baseUrl: `https://${company}.${environment}.com/api`,
    syncSecret,
  };
}

/** True when the full Keka API is configured: only then can applications be sent into Keka. */
export const kekaEnabled = (env: Env = process.env) => kekaConfig(env) !== null;

/**
 * The no-key mode: jobs are read from Keka's PUBLIC careers feed, the one Keka's own careers page and
 * "Embed Jobs" code use (https://{company}.keka.com/careers/api/embedjobs/{portal}/active/{careersId}).
 * It needs no API key, but it is not a documented API: it lists only the jobs published on the careers
 * page, with title, locations, experience, job type, department and age, and no description. It can
 * show jobs; it cannot put applications into Keka (that needs the API, kekaConfig above).
 *
 *   KEKA_PUBLIC_FEED=true, KEKA_COMPANY=in2itebs,
 *   KEKA_CAREERS_ID=<the careers portal id from the page's embed code>, KEKA_SYNC_SECRET=<24+ chars>
 */
export type KekaPublicConfig = {
  company: string;
  careersId: string;
  portal: string;
  syncSecret: string;
  feedUrl: string;
};

export function kekaPublicConfig(env: Env = process.env): KekaPublicConfig | null {
  if ((env.KEKA_PUBLIC_FEED ?? "").trim().toLowerCase() !== "true") return null;
  const company = (env.KEKA_COMPANY ?? "").trim().toLowerCase();
  const careersId = (env.KEKA_CAREERS_ID ?? "").trim().toLowerCase();
  const portal = (env.KEKA_CAREERS_PORTAL ?? "default").trim().toLowerCase() || "default";
  const syncSecret = (env.KEKA_SYNC_SECRET ?? "").trim();
  if (!/^[a-z0-9-]{2,63}$/.test(company) || !/^[0-9a-f-]{36}$/.test(careersId) || !/^[a-z0-9-]{1,63}$/.test(portal))
    return null;
  if (syncSecret.length < 24) return null;
  return {
    company,
    careersId,
    portal,
    syncSecret,
    feedUrl: `https://${company}.keka.com/careers/api/embedjobs/${portal}/active/${careersId}`,
  };
}

/** Is any Keka job source switched on (the API, or the public feed)? */
export const kekaJobsEnabled = (env: Env = process.env) => kekaConfig(env) !== null || kekaPublicConfig(env) !== null;
