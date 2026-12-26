import { createHash, randomUUID } from "node:crypto";
import { leadSchema, type Lead } from "./lead-schema";
import { SITE_URL } from "./utils";
import { supabaseConfigured } from "./supabase";
import { defaultSettings } from "./cms/settings";
/** Origins a browser may submit from: the socket origin, the public site (with and without www),
 *  the proxy-forwarded origin when TRUST_PROXY_HEADERS=1, and any ALLOWED_ORIGINS entries. */
export function allowedOrigins(request: Request): Set<string> {
  const origins = new Set<string>([new URL(request.url).origin]);
  const site = new URL(SITE_URL);
  origins.add(site.origin);
  const baseHost = site.host.replace(/^www\./, "");
  origins.add(`${site.protocol}//${baseHost}`);
  origins.add(`${site.protocol}//www.${baseHost}`);
  if (process.env.TRUST_PROXY_HEADERS === "1") {
    const proto = request.headers.get("x-forwarded-proto")?.split(",")[0].trim();
    const host = (request.headers.get("x-forwarded-host") ?? request.headers.get("host"))?.split(",")[0].trim();
    if (proto && host)
      try {
        origins.add(new URL(`${proto}://${host}`).origin);
      } catch {}
  }
  for (const extra of (process.env.ALLOWED_ORIGINS ?? "").split(",")) {
    const o = extra.trim();
    if (o)
      try {
        origins.add(new URL(o).origin);
      } catch {}
  }
  return origins;
}
const MAX_BYTES = 16_384;
const windowMs = 60_000;
const buckets = new Map<string, { start: number; count: number }>();
export function resetRateLimitsForTest() {
  buckets.clear();
}
function limited(key: string, max: number) {
  const now = Date.now();
  for (const [k, v] of buckets) if (now - v.start >= windowMs) buckets.delete(k);
  const bucket = buckets.get(key) ?? { start: now, count: 0 };
  bucket.count++;
  if (buckets.size >= 5000 && !buckets.has(key)) return true;
  buckets.set(key, bucket);
  return bucket.count > max;
}
const LIMIT_PER_ADDRESS = 10,
  LIMIT_PER_EMAIL = 3,
  LIMIT_PROCESS = 120;
/**
 * A document attached to a brief (/contact/), sent to the webhook as base64 so the CRM can attach
 * the file to the lead. Only when LEAD_WEBHOOK_DOCUMENTS=1: the receiving flow must expect it
 * (owner, 26 Dec 2026). PDF, Word, PowerPoint or Excel, at most 10 MB before encoding.
 */
export type LeadDocument = { name: string; mimeType: string; contentBase64: string };
export const webhookDocumentsEnabled = () => process.env.LEAD_WEBHOOK_DOCUMENTS === "1";
export type LeadTransport = (lead: Lead, requestId: string, document?: LeadDocument) => Promise<void>;
/** For a caller that hands over a document: whether the webhook accepted the lead. */
export type LeadOptions = {
  document?: LeadDocument;
  result?: { delivered: boolean; documentDelivered?: boolean };
};
/** Saves the lead and returns its id. The default writes to Supabase when it is configured. */
export type LeadStore = (lead: Lead, requestId: string, request: Request) => Promise<string>;
export const supabaseLeadStore: LeadStore = async (lead, requestId, request) => {
  const { insertLead, hashIp } = await import("./cms/store");
  const address =
    request.headers.get("cf-connecting-ip") ??
    (process.env.TRUST_PROXY_HEADERS === "1" ? request.headers.get("x-forwarded-for")?.split(",")[0].trim() : null);
  return insertLead({
    name: lead.name,
    email: lead.email,
    company: lead.company,
    message: lead.message,
    source: "website",
    region: lead.region,
    interest: lead.interest,
    offer: lead.offer,
    assessment: lead.assessment || null,
    request_id: requestId,
    ip_hash: hashIp(address),
    user_agent: request.headers.get("user-agent")?.slice(0, 300) ?? null,
  });
};
async function markDelivered(id: string) {
  const { supabaseAdmin } = await import("./supabase");
  await supabaseAdmin().from("leads").update({ delivered: true, delivered_at: new Date().toISOString() }).eq("id", id);
}
/**
 * Where an enquiry from any form on the site is delivered.
 *
 * The recipient was hardcoded to info@, which quietly made the "Contact email" field in
 * /admin/settings a lie: an administrator could change it, see it change on the contact page and
 * in the assistant, and never discover that lead delivery was still going somewhere else. It now
 * reads the configured address, so there is one place to change it and no deploy to do it.
 *
 * It reads `contact.salesEmail`, not `contact.email`. The first is where an enquiry GOES; the
 * second is what the site SHOWS. A visitor writing to us themselves should see the catch-all; a
 * lead the site captured is new business and belongs with whoever owns the pipeline.
 *
 * The default is sales@, live since 18 November 2026. If it stops being watched, change it in
 * /admin/settings rather than here — and note that nothing in this file can tell whether anybody
 * is reading the other end. That one needs a person.
 */
export async function configuredTransport(lead: Lead, requestId: string, document?: LeadDocument) {
  const url = process.env.LEAD_WEBHOOK_URL;
  const token = process.env.LEAD_WEBHOOK_TOKEN;
  if (!url || !token || new URL(url).protocol !== "https:") throw new Error("transport unavailable");
  const { getSettings } = await import("./cms/store");
  const recipient = await getSettings()
    .then((s) => s.contact.salesEmail)
    .catch(() => defaultSettings.contact.salesEmail);
  // a document goes as a top-level "document" object, left out when there is none, so a flow that
  // does not know it sees the same body as before; up to 10 MB is about 14 MB of JSON, given more time
  const withDocument = Boolean(document && webhookDocumentsEnabled());
  const response = await fetch(url, {
    method: "POST",
    redirect: "error",
    signal: AbortSignal.timeout(withDocument ? 30000 : 8000),
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}`, "Idempotency-Key": requestId },
    body: JSON.stringify(withDocument ? { requestId, recipient, lead, document } : { requestId, recipient, lead }),
  });
  if (!response.ok) throw new Error("delivery not accepted");
}
const json = (status: number, body: object, extra: Record<string, string> = {}) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store", ...extra } });
/** The socket is http: behind a TLS-terminating proxy, so also trust the forwarded protocol and the public site. */
function secureRequest(request: Request) {
  if (new URL(request.url).protocol === "https:") return true;
  if (
    process.env.TRUST_PROXY_HEADERS === "1" &&
    request.headers.get("x-forwarded-proto")?.split(",")[0].trim() === "https"
  )
    return true;
  return SITE_URL.startsWith("https:");
}
/**
 * Save first, then deliver (blueprint section 4): the lead is written to the database before the
 * webhook is tried, so a webhook outage no longer loses it. Either one succeeding is a success for
 * the visitor; both failing (or neither being configured) is a 503 with the email fallback.
 */
export async function handleLead(
  request: Request,
  transport?: LeadTransport,
  store?: LeadStore,
  options: LeadOptions = {},
) {
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return json(415, { ok: false, error: "Use JSON." });
  const origin = request.headers.get("origin");
  const sameSite = request.headers.get("sec-fetch-site") === "same-origin";
  if (origin && !sameSite && !allowedOrigins(request).has(origin))
    return json(403, { ok: false, error: "Invalid origin." });
  const tooMany = () =>
    json(429, { ok: false, error: "Too many requests. Please wait a minute or email us." }, { "Retry-After": "60" });
  // Trust forwarding headers only when a configured ingress overwrites them.
  const address =
    process.env.TRUST_PROXY_HEADERS === "1" ? request.headers.get("x-forwarded-for")?.split(",")[0].trim() : undefined;
  // The per-address tier runs before the process tier so a rejected address does not
  // spend the process budget; one address then contributes at most its own 10 a minute.
  if (address && limited("ip:" + createHash("sha256").update(address).digest("hex"), LIMIT_PER_ADDRESS))
    return tooMany();
  if (limited("process", LIMIT_PROCESS)) return tooMany();
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BYTES)
    return json(413, { ok: false, error: "Request is too large." });
  const reader = request.body?.getReader();
  if (!reader) return json(400, { ok: false, error: "Request body is required." });
  let size = 0;
  const chunks: Uint8Array[] = [];
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_BYTES) {
        await reader.cancel();
        return json(413, { ok: false, error: "Request is too large." });
      }
      chunks.push(value);
    }
    const parsed = leadSchema.safeParse(JSON.parse(Buffer.concat(chunks).toString("utf8")));
    if (!parsed.success) return json(400, { ok: false, error: "Check the required fields and their formats." });
    if (limited("email:" + createHash("sha256").update(parsed.data.email.toLowerCase()).digest("hex"), LIMIT_PER_EMAIL))
      return tooMany();
    if (parsed.data.company_url)
      return json(400, { ok: false, error: "Unable to accept this request. Please email us." });
    const webhook =
      transport ?? (process.env.LEAD_WEBHOOK_URL && process.env.LEAD_WEBHOOK_TOKEN ? configuredTransport : undefined);
    const save = store ?? (!transport && supabaseConfigured() ? supabaseLeadStore : undefined);
    if (!webhook && !save)
      return json(503, { ok: false, error: "Online delivery is not configured. Please email info@in2itebs.com." });
    const requestId = randomUUID();
    let savedId: string | null = null;
    if (save)
      try {
        savedId = await save(parsed.data, requestId, request);
      } catch {
        console.error(JSON.stringify({ event: "lead_save_failed", requestId }));
      }
    let delivered = false;
    if (webhook)
      try {
        try {
          await webhook(parsed.data, requestId, options.document);
          if (options.result && options.document) options.result.documentDelivered = true;
        } catch (err) {
          // a receiver that refuses or times out on the document still gets the lead: once more
          // without it, under the same requestId (Idempotency-Key), so the brief is never lost to it
          if (!options.document) throw err;
          console.error(JSON.stringify({ event: "lead_document_delivery_failed", requestId }));
          await webhook(parsed.data, requestId);
        }
        delivered = true;
        if (options.result) options.result.delivered = true;
        if (savedId) await markDelivered(savedId).catch(() => {});
      } catch {
        console.error(JSON.stringify({ event: "lead_delivery_failed", requestId }));
      }
    try {
      if (!savedId && !delivered) throw new Error("not saved or delivered");
      console.info(JSON.stringify({ event: "lead_accepted", requestId, saved: Boolean(savedId), delivered }));
      return json(
        200,
        { ok: true, requestId },
        {
          "Set-Cookie": `in2it-lead-receipt=${requestId}; Path=/thank-you/; Max-Age=300; HttpOnly; SameSite=Lax${secureRequest(request) ? "; Secure" : ""}`,
        },
      );
    } catch {
      return json(503, {
        ok: false,
        error: "We could not deliver your request. Please retry or email info@in2itebs.com.",
      });
    }
  } catch {
    return json(400, { ok: false, error: "Invalid request." });
  }
}
