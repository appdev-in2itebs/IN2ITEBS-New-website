import { createHash, randomUUID } from "node:crypto";
import { z } from "zod";
import { allowedOrigins } from "./lead-service";
import { supabaseConfigured } from "./supabase";
import { insights } from "@/content/insights";

/**
 * The reading gate on /insights/ articles (owner, 20 Dec 2026): a visitor reads the opening, gives
 * an email, and the rest of the piece opens on the page. This endpoint records that email.
 *
 * It is not the enquiry pipeline. An enquiry (lib/lead-service.ts) asks for a name, a company, a
 * region and an interest, and is mailed to sales; a reader gives one email address and wants to
 * keep reading. Each reader is saved as a row in the same `leads` table, with source "insights" and
 * the article in `details`, so sales sees readers in /admin/leads beside enquiries and can filter
 * them, and nobody is emailed per read.
 *
 * Failure policy: the article text is already in the page (it is hidden, not withheld, so search
 * engines and people without JavaScript can read it), so a failed save must not leave a reader
 * stuck behind the form. The save is attempted, a failure is logged, and the gate opens anyway.
 */

export const READER_COOKIE = "in2it_reader";
/** A year: the gate stays open on this device for every article. */
export const READER_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

const articleTitles = new Map(insights.map((i) => [i.slug, i.title]));

export const readerSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(254),
  slug: z
    .string()
    .max(200)
    .refine((s) => articleTitles.has(s)),
  /** Honeypot: hidden from people, filled in by form-filling bots. */
  website: z.string().max(200).optional().default(""),
});
export type Reader = z.infer<typeof readerSchema>;

/** Saves the reader and resolves when it is stored. */
export type ReaderStore = (reader: Reader, request: Request) => Promise<void>;

export const supabaseReaderStore: ReaderStore = async (reader, request) => {
  const { insertLead, hashIp } = await import("./cms/store");
  const address =
    request.headers.get("cf-connecting-ip") ??
    (process.env.TRUST_PROXY_HEADERS === "1" ? request.headers.get("x-forwarded-for")?.split(",")[0].trim() : null);
  const title = articleTitles.get(reader.slug) ?? reader.slug;
  await insertLead({
    name: "Insights reader",
    email: reader.email,
    message: `Opened the full text of "${title}".`,
    source: "insights",
    interest: "Insights",
    details: { kind: "reader", article: reader.slug, title },
    request_id: randomUUID(),
    ip_hash: hashIp(address),
    user_agent: request.headers.get("user-agent")?.slice(0, 300) ?? null,
  });
};

const MAX_BYTES = 2_048;
const windowMs = 60_000;
const buckets = new Map<string, { start: number; count: number }>();
export function resetReaderLimitsForTest() {
  buckets.clear();
}
function limited(key: string, max: number) {
  const now = Date.now();
  for (const [k, v] of buckets) if (now - v.start >= windowMs) buckets.delete(k);
  if (buckets.size >= 5000 && !buckets.has(key)) return true;
  const bucket = buckets.get(key) ?? { start: now, count: 0 };
  bucket.count++;
  buckets.set(key, bucket);
  return bucket.count > max;
}
const hash = (s: string) => createHash("sha256").update(s).digest("hex");

const json = (status: number, body: object, extra: Record<string, string> = {}) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store", ...extra } });

function readerCookie(request: Request) {
  const secure =
    new URL(request.url).protocol === "https:" ||
    (process.env.TRUST_PROXY_HEADERS === "1" && request.headers.get("x-forwarded-proto")?.startsWith("https"));
  // Readable by the page script (not HttpOnly): it only says "this browser has given an email",
  // which opens text that is already in the page.
  return `${READER_COOKIE}=1; Path=/; Max-Age=${READER_COOKIE_MAX_AGE}; SameSite=Lax${secure ? "; Secure" : ""}`;
}

export async function handleReader(request: Request, store?: ReaderStore) {
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return json(415, { ok: false, error: "Use JSON." });
  const origin = request.headers.get("origin");
  const sameSite = request.headers.get("sec-fetch-site") === "same-origin";
  if (origin && !sameSite && !allowedOrigins(request).has(origin))
    return json(403, { ok: false, error: "Invalid origin." });
  const tooMany = () =>
    json(429, { ok: false, error: "Too many tries. Please wait a minute and try again." }, { "Retry-After": "60" });
  const address =
    process.env.TRUST_PROXY_HEADERS === "1" ? request.headers.get("x-forwarded-for")?.split(",")[0].trim() : undefined;
  if (address && limited("ip:" + hash(address), 10)) return tooMany();
  if (limited("process", 120)) return tooMany();
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BYTES)
    return json(413, { ok: false, error: "Request is too large." });

  let raw: unknown;
  try {
    const text = await request.text();
    if (text.length > MAX_BYTES) return json(413, { ok: false, error: "Request is too large." });
    raw = JSON.parse(text);
  } catch {
    return json(400, { ok: false, error: "Invalid request." });
  }
  const parsed = readerSchema.safeParse(raw);
  if (!parsed.success) {
    const emailIssue = parsed.error.issues.some((i) => i.path[0] === "email");
    return json(400, {
      ok: false,
      field: emailIssue ? "email" : undefined,
      error: emailIssue ? "Enter an email address, like name@company.com." : "Invalid request.",
    });
  }
  if (limited("email:" + hash(parsed.data.email), 5)) return tooMany();

  // A filled honeypot gets the same answer as a person, and nothing is saved.
  if (!parsed.data.website) {
    const save = store ?? (supabaseConfigured() ? supabaseReaderStore : undefined);
    if (save)
      try {
        await save(parsed.data, request);
      } catch {
        console.error(JSON.stringify({ event: "reader_save_failed", slug: parsed.data.slug }));
      }
    else console.warn(JSON.stringify({ event: "reader_not_saved", reason: "no store configured" }));
  }
  return json(200, { ok: true }, { "Set-Cookie": readerCookie(request) });
}
