import { randomUUID } from "node:crypto";
import { handleLead, webhookDocumentsEnabled } from "@/lib/lead-service";
import { briefText, buildBrief, cleanAnswers, DOC_MAX_BYTES, docType, matchStories, OTHER } from "@/lib/brief";
import { briefStories } from "@/lib/brief-stories";
import { supabaseAdmin, supabaseConfigured } from "@/lib/supabase";
import { mailConfigured, sendMail } from "@/lib/mail/send";
import { defaultSettings } from "@/lib/cms/settings";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const json = (status: number, body: object) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

/**
 * A brief from "Plan your next change" (/contact/), with an optional document.
 *
 * The brief itself goes through the site's one lead pipeline (lib/lead-service.ts handleLead):
 * the same origin check, rate limits, database save and webhook delivery as every other form. The
 * brief text is rebuilt here from the answer ids, so what reaches the team is exactly what the
 * visitor saw. A document cannot travel in the webhook's JSON, so once the lead is accepted it is:
 * - kept in the private `enquiry-documents` bucket (supabase/migrations/0009) when Supabase is set
 *   up, its path on the lead, and
 * - emailed to the sales inbox (Settings > contact.salesEmail) with the brief, when SMTP is set up,
 * - and, with LEAD_WEBHOOK_DOCUMENTS=1, sent in the webhook itself as base64, so the CRM flow that
 *   creates the lead (Odoo) can attach the file to it (owner, 26 Dec 2026). Off by default: the
 *   receiving flow has to expect the extra "document" object first.
 * A document that cannot be stored or sent never loses the brief: the visitor is told to email it.
 */
export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.startsWith("multipart/form-data"))
    return json(415, { ok: false, error: "Use the form." });
  if (Number(request.headers.get("content-length") ?? 0) > DOC_MAX_BYTES + 64_000)
    return json(413, { ok: false, error: "The document must be 10 MB or smaller." });

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json(400, { ok: false, error: "Invalid form." });
  }
  const field = (k: string) => {
    const v = form.get(k);
    return typeof v === "string" ? v.trim() : "";
  };

  // the document, checked before anything is saved
  const file = form.get("document");
  let doc: { name: string; bytes: Uint8Array; ext: string; mime: string } | null = null;
  if (file instanceof File && file.size > 0) {
    if (file.size > DOC_MAX_BYTES) return json(413, { ok: false, error: "The document must be 10 MB or smaller." });
    const bytes = new Uint8Array(await file.arrayBuffer());
    const type = docType(bytes, file.name);
    if (!type) return json(400, { ok: false, error: "Attach a PDF, Word, PowerPoint or Excel file." });
    const name = file.name.replace(/[^\w.\- ]+/g, "_").slice(-120) || `document.${type.ext}`;
    doc = { name, bytes, ...type };
  }

  const answers = cleanAnswers({
    change: field("change"),
    driver: field("driver"),
    start: field("start"),
    region: field("region"),
    industry: field("industry"),
    other: field("other"),
  });
  if (!answers.change.length) return json(400, { ok: false, error: "Choose at least one thing you want to change." });
  if (answers.change.includes(OTHER) && !answers.other)
    return json(400, { ok: false, error: "Tell us what you want to change, or untick Something else." });
  const brief = buildBrief(answers);
  const company = field("company");
  const note = field("note").slice(0, 3000);
  const stories = matchStories(answers, briefStories()).map((s) => s.client);
  const message = briefText(brief, { company, note, document: doc?.name, stories }).slice(0, 5000);

  // hand the brief to the lead pipeline as the JSON lead it already accepts
  const headers = new Headers({ "content-type": "application/json" });
  for (const h of [
    "origin",
    "sec-fetch-site",
    "x-forwarded-for",
    "x-forwarded-proto",
    "x-forwarded-host",
    "host",
    "cf-connecting-ip",
    "user-agent",
  ]) {
    const v = request.headers.get(h);
    if (v) headers.set(h, v);
  }
  const toCrm: { delivered: boolean; documentDelivered?: boolean } = { delivered: false };
  const leadResponse = await handleLead(
    new Request(request.url, {
      method: "POST",
      headers,
      body: JSON.stringify({
        name: field("name"),
        email: field("email"),
        company,
        region: answers.region || "OT",
        interest: brief.interest,
        message,
        offer: "conversation",
        company_url: field("website"), // the honeypot
      }),
    }),
    undefined,
    undefined,
    {
      document:
        doc && webhookDocumentsEnabled()
          ? { name: doc.name, mimeType: doc.mime, contentBase64: Buffer.from(doc.bytes).toString("base64") }
          : undefined,
      result: toCrm,
    },
  );
  if (!leadResponse.ok || !doc) return leadResponse;

  const accepted = (await leadResponse.clone().json()) as { ok: boolean; requestId: string };
  let stored = false;
  let emailed = false;

  if (supabaseConfigured()) {
    try {
      const db = supabaseAdmin();
      const path = `${new Date().getUTCFullYear()}/${randomUUID()}.${doc.ext}`;
      const up = await db.storage
        .from("enquiry-documents")
        .upload(path, doc.bytes, { contentType: doc.mime, upsert: false });
      if (!up.error) {
        stored = true;
        await db
          .from("leads")
          .update({ document_path: path, document_name: doc.name })
          .eq("request_id", accepted.requestId);
      }
    } catch {
      console.error(JSON.stringify({ event: "brief_document_store_failed", requestId: accepted.requestId }));
    }
  }

  if (mailConfigured()) {
    try {
      const { getSettings } = await import("@/lib/cms/store");
      const to = await getSettings()
        .then((s) => s.contact.salesEmail)
        .catch(() => defaultSettings.contact.salesEmail);
      const subject = `New brief from the website: ${company || field("name")}`;
      await sendMail({
        to,
        replyTo: field("email"),
        subject,
        text: `${message}\n\nFrom: ${field("name")} <${field("email")}>\nReference: ${accepted.requestId}\n\nThe document is attached.`,
        html: `<pre style="font:14px/1.5 Arial,sans-serif;white-space:pre-wrap">${escapeHtml(message)}</pre><p style="font:14px Arial,sans-serif">From: ${escapeHtml(field("name"))} &lt;${escapeHtml(field("email"))}&gt;<br>Reference: ${accepted.requestId}<br>The document is attached.</p>`,
        attachments: [{ filename: doc.name, content: Buffer.from(doc.bytes), contentType: doc.mime }],
      });
      emailed = true;
    } catch {
      console.error(JSON.stringify({ event: "brief_document_mail_failed", requestId: accepted.requestId }));
    }
  }

  const inCrm = Boolean(toCrm.documentDelivered) && webhookDocumentsEnabled();
  const res = json(200, { ...accepted, document: stored || emailed || inCrm ? "received" : "failed" });
  const cookie = leadResponse.headers.get("set-cookie");
  if (cookie) res.headers.set("set-cookie", cookie);
  return res;
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}
