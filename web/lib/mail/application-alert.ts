import type { SupabaseClient } from "@supabase/supabase-js";
import { mailConfigured, sendMail } from "./send";
import { SITE_URL } from "@/lib/utils";

/**
 * An email to HR for every new application (apply form or assistant), with the CV attached, so HR
 * can act on it at once and add the candidate to Keka while the Keka API is not connected.
 *
 * Off unless APPLICATION_NOTIFY_EMAIL (one or more addresses, comma separated) and SMTP are set.
 * It runs after the candidate has their answer; a failed email never affects the saved application.
 */
export function applicationAlertTo(env: Record<string, string | undefined> = process.env): string[] {
  return (env.APPLICATION_NOTIFY_EMAIL ?? "")
    .split(/[,;\s]+/)
    .map((s) => s.trim())
    .filter((s) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s));
}

export async function sendApplicationAlert(db: SupabaseClient, applicationId: string): Promise<boolean> {
  const to = applicationAlertTo();
  if (!to.length || !mailConfigured()) return false;
  try {
    const { data: a } = await db.from("job_applications").select("*").eq("id", applicationId).maybeSingle();
    if (!a) return false;
    const { data: o } = a.opening_id
      ? await db.from("job_openings").select("*").eq("id", a.opening_id).maybeSingle()
      : { data: null };

    const attachments: { filename: string; content: Buffer; contentType?: string }[] = [];
    if (a.resume_path) {
      const file = await db.storage.from("resumes").download(String(a.resume_path));
      if (!file.error && file.data) {
        const ext = String(a.resume_path).split(".").pop()?.toLowerCase() ?? "pdf";
        attachments.push({
          filename: `${fileSafe(String(a.name ?? "candidate"))}-CV.${ext}`,
          content: Buffer.from(await file.data.arrayBuffer()),
          contentType: ext === "pdf" ? "application/pdf" : undefined,
        });
      }
    }

    const rows = applicationRows(a, o);
    const adminUrl = new URL(`/admin/applications/${a.id}/`, SITE_URL).toString();
    const kekaUrl = typeof o?.keka_url === "string" ? o.keka_url : null;
    const subject = `New application: ${a.role_applied ?? "a role"} · ${a.name ?? "candidate"}`;
    const text = [
      `New application received on the website.`,
      "",
      ...rows.map(([k, v]) => `${k}: ${v}`),
      "",
      `Open in Admin: ${adminUrl}`,
      ...(kekaUrl ? [`Job in Keka: ${kekaUrl}`] : []),
      attachments.length ? "The CV is attached." : "No CV was attached.",
    ].join("\n");
    const html = `<p>New application received on the website.</p>
<table cellpadding="6" style="border-collapse:collapse;font:14px Arial,sans-serif">${rows
      .map(
        ([k, v]) =>
          `<tr><td style="color:#566079;vertical-align:top">${esc(k)}</td><td style="color:#121a33"><strong>${esc(v)}</strong></td></tr>`,
      )
      .join("")}</table>
<p><a href="${esc(adminUrl)}">Open the application in Admin</a>${kekaUrl ? ` · <a href="${esc(kekaUrl)}">Job in Keka</a>` : ""}</p>
<p style="color:#566079">${attachments.length ? "The CV is attached." : "No CV was attached."}</p>`;

    await sendMail({
      to,
      subject: subject.slice(0, 200),
      text,
      html,
      replyTo: typeof a.email === "string" ? a.email : undefined,
      attachments,
    });
    return true;
  } catch (err) {
    console.error(
      JSON.stringify({ event: "application_alert_failed", message: err instanceof Error ? err.message : "" }),
    );
    return false;
  }
}

type Row = Record<string, unknown>;

export function applicationRows(a: Row, o: Row | null): [string, string][] {
  const val = (v: unknown) => (v == null ? "" : String(v).trim());
  const pairs: [string, string][] = [
    ["Role", val(a.role_applied)],
    ["Location of role", val(o?.location)],
    ["Name", val(a.name)],
    ["Email", val(a.email)],
    ["Phone", val(a.phone)],
    ["Candidate location", val(a.location)],
    ["Current role", val(a.current_position)],
    ["Notice period", val(a.notice_period)],
    ["Expected CTC", val(a.expected_ctc)],
    ["LinkedIn", val(a.linkedin_url)],
    ["Applied through", a.source === "chatbot" ? "Website assistant" : "Apply form"],
    ["Cover note", val(a.cover_note).slice(0, 1500)],
  ];
  return pairs.filter(([, v]) => v);
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const fileSafe = (s: string) =>
  s
    .replace(/[^A-Za-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60) || "candidate";
