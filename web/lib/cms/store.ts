import { createHash } from "node:crypto";
import { supabaseAdmin, supabaseConfigured } from "@/lib/supabase";
import { defaultSettings, readSetting, type SettingKey, type Settings } from "./settings";
import type { Faq, Opening } from "@/lib/chatbot/engine";
import { feedJobId, idEndsWith, jobKey } from "@/lib/careers";
import { getKekaJobs, kekaExperience, kekaJobType, kekaJobUrl, kekaLocations, type KekaJob } from "@/lib/keka";
import type { KekaField } from "@/lib/keka/client";
import { kekaEnabled } from "@/lib/keka/config";
import { kekaSamplesOn, sampleClosedKekaOpening, sampleClosedList, sampleKekaOpenings } from "@/lib/keka/sample";

/**
 * Server-only reads and writes for the public site: settings, FAQs, openings, chat turns, leads and
 * applications. Every function degrades to a safe default when Supabase is not configured, so the
 * marketing site keeps working on a machine without the database keys.
 */

export const hashIp = (ip?: string | null) => (ip ? createHash("sha256").update(ip).digest("hex").slice(0, 32) : null);

export async function getSettings(): Promise<Settings> {
  if (!supabaseConfigured()) return defaultSettings;
  const { data, error } = await supabaseAdmin().from("site_settings").select("key, value");
  if (error || !data) return defaultSettings;
  const raw = Object.fromEntries(data.map((row) => [row.key, row.value]));
  return {
    announcement: readSetting("announcement", raw.announcement),
    contact: readSetting("contact", raw.contact),
    chatbot: readSetting("chatbot", raw.chatbot),
    assistant: readSetting("assistant", raw.assistant),
  };
}

export async function saveSetting(key: SettingKey, value: unknown, by: string) {
  const { error } = await supabaseAdmin()
    .from("site_settings")
    .upsert({ key, value, updated_at: new Date().toISOString(), updated_by: by });
  if (error) throw new Error(error.message);
}

export async function getActiveFaqs(): Promise<Faq[]> {
  if (!supabaseConfigured()) return [];
  const { data } = await supabaseAdmin()
    .from("chatbot_faqs")
    .select("id, question, answer, keywords, link_url, link_label")
    .eq("active", true)
    .order("sort_order");
  return data ?? [];
}

/**
 * One job opening as HR writes it in /admin/openings, laid out on the site like the Keka job post:
 * overview, Job Description (description), Key Responsibilities, Required Qualifications
 * (requirements) and Key Skills. Responsibilities and qualifications are one item per line; skills
 * are separated by commas or lines.
 */
export type OpeningRow = Opening & {
  description: string;
  requirements: string;
  department: string | null;
  overview: string;
  experience: string;
  responsibilities: string;
  skills: string;
  posted_at: string;
  /** "admin" (typed in /admin) or "keka" (synced from Keka Hire). Absent before migration 0007. */
  source?: string;
  status?: string;
  closed_at?: string | null;
  /** The job on Keka's careers site; in the no-key mode its full description is only there. */
  keka_url?: string | null;
  /** The job's Keka application questions, saved by the sync (migration 0008). */
  keka_fields?: KekaField[] | null;
  /** Set only on a role that cannot have a page here: its Keka page. */
  href?: string;
};

/** A role that closed recently: its page says so, and the assistant can tell candidates. */
export type ClosedOpening = { id: string; title: string; location: string; closed_at: string };

export async function getOpenOpenings(): Promise<OpeningRow[]> {
  const samples = kekaSamplesOn() ? sampleKekaOpenings() : [];
  if (!supabaseConfigured()) return samples;
  // "*" so the Keka columns (source) come through once migration 0007 has run, without breaking the
  // read on a database that does not have them yet.
  const { data } = await supabaseAdmin()
    .from("job_openings")
    .select("*")
    .eq("status", "open")
    .order("sort_order")
    .order("created_at", { ascending: false });
  return [...samples, ...((data as OpeningRow[] | null) ?? [])];
}

export async function getOpening(id: string): Promise<OpeningRow | null> {
  const row = await getOpeningAnyStatus(id);
  return row && row.status === "open" ? row : null;
}

/**
 * One opening whether open or closed. "*" rather than a column list, so the read works the same on a
 * database with or without the Keka columns (source, closed_at) from migration 0007.
 */
/**
 * The roles the site lists, everywhere: the careers pages, the region pages, the chat assistant
 * and the sitemap. While Keka's careers feed is live (lib/keka.ts) that is Keka's list only, so a
 * role HR has not published in Keka shows nowhere (owner, 2 December 2026: the demo listed Keka's
 * roles on Current Openings while the region pages, the assistant and the sitemap still offered
 * the roles typed in /admin, duplicates included). Without Keka, the /admin openings as before.
 */
export async function getListedOpenings(): Promise<OpeningRow[]> {
  // With the Keka API keys set, the roles are the ones the sync copied from Keka Hire (each with its
  // full description and its own page here, where the candidate applies); roles typed in /admin are
  // not listed, for the same reason as above.
  if (kekaEnabled()) return (await getOpenOpenings()).filter((o) => o.source === "keka");
  const keka = await getKekaJobs();
  return keka.ok ? keka.jobs.map(kekaRow) : getOpenOpenings();
}

/** True while the site's roles come from Keka (the API sync or the careers feed) rather than /admin. */
export async function kekaListing(): Promise<boolean> {
  return kekaEnabled() || (await getKekaJobs()).ok;
}

/**
 * True while the site's roles come from Keka's careers feed. Their pages here are read from the feed
 * too (getFeedOpening), never from the database.
 */
export async function kekaFeedLive(): Promise<boolean> {
  if (kekaEnabled()) return false;
  return (await getKekaJobs()).ok;
}

/** A role in Keka's feed by its address here, with the post HR wrote (HTML) and its skills. */
export async function getFeedOpening(slug: string): Promise<(OpeningRow & { post: string }) | null> {
  const id = feedJobId(slug);
  if (!id || kekaEnabled()) return null;
  const keka = await getKekaJobs();
  const job = keka.ok ? keka.jobs.find((j) => j.id === id) : undefined;
  if (!job) return null;
  return { ...kekaRow(job), skills: (job.skillNames ?? []).join(", "), post: job.description ?? "" };
}

function kekaRow(j: KekaJob): OpeningRow {
  const url = kekaJobUrl(j.id) ?? "";
  const days = Math.max(0, Math.round(Number(j.publishedSinceDays ?? 0)) || 0);
  return {
    id: `keka-${j.id}`,
    title: j.title.trim(),
    location: kekaLocations(j),
    employment_type: kekaJobType(j),
    department: j.departmentName ?? null,
    experience: kekaExperience(j),
    overview: "",
    description: "",
    requirements: "",
    responsibilities: "",
    skills: "",
    posted_at: new Date(Date.now() - days * 86_400_000).toISOString(),
    source: "keka",
    status: "open",
    keka_url: url,
    // a page here needs a number for its address; Keka has only ever sent numbers
    ...(/^\d+$/.test(j.id) ? {} : { href: url }),
  };
}

/** An opening by its full id or by its readable address (lib/careers.ts jobSlug). */
export async function getOpeningAnyStatus(idOrSlug: string): Promise<OpeningRow | null> {
  const key = jobKey(idOrSlug);
  if (!key) return null;
  const matches = (id: string) => ("uuid" in key ? id.toLowerCase() === key.uuid : idEndsWith(id, key.tail));
  if (kekaSamplesOn()) {
    const sample = [...sampleKekaOpenings(), sampleClosedKekaOpening()].find((o) => matches(o.id));
    if (sample) return sample;
  }
  if (!supabaseConfigured()) return null;
  let id = "uuid" in key ? key.uuid : null;
  if (!id) {
    // uuid columns cannot be filtered with LIKE through the API; the table is a few hundred rows.
    const { data: ids } = await supabaseAdmin().from("job_openings").select("id");
    const hits = ((ids as { id: string }[] | null) ?? []).filter((r) => matches(r.id));
    if (hits.length !== 1) return null;
    id = hits[0]!.id;
  }
  const { data } = await supabaseAdmin().from("job_openings").select("*").eq("id", id).maybeSingle();
  return (data as OpeningRow | null) ?? null;
}

/** True while a closed role should still show "This role closed on …" instead of disappearing. */
export function closedRecently(
  o: Pick<OpeningRow, "status" | "closed_at">,
  days = closedRetentionDays(),
  now = Date.now(),
) {
  if (o.status !== "closed" || !o.closed_at) return false;
  const t = Date.parse(o.closed_at);
  return Number.isFinite(t) && now - t <= days * 86_400_000;
}

export function closedRetentionDays(env: Record<string, string | undefined> = process.env) {
  const days = Number(env.KEKA_CLOSED_RETENTION_DAYS ?? 60);
  return Number.isFinite(days) && days >= 0 && days <= 365 ? Math.round(days) : 60;
}

/**
 * Roles closed in the last N days that have a closing date (Keka roles; /admin roles closed before
 * the integration have none). Empty when the database has no closed_at column yet.
 */
export async function getRecentlyClosedOpenings(days = closedRetentionDays()): Promise<ClosedOpening[]> {
  const samples = kekaSamplesOn() ? sampleClosedList() : [];
  if (!supabaseConfigured()) return samples;
  const since = new Date(Date.now() - days * 86_400_000).toISOString();
  const { data, error } = await supabaseAdmin()
    .from("job_openings")
    .select("id, title, location, closed_at")
    .eq("status", "closed")
    .gte("closed_at", since)
    .order("closed_at", { ascending: false })
    .limit(30);
  if (error || !data) return samples;
  return [...samples, ...(data as ClosedOpening[])];
}

/** Store one visitor message and the assistant's reply; starts the conversation on the first turn. */
export async function saveChatTurn(input: {
  conversationId?: string | null;
  pageUrl?: string;
  ipHash: string | null;
  userText: string;
  botText: string;
  intent: string;
}): Promise<string | null> {
  if (!supabaseConfigured()) return input.conversationId ?? null;
  const db = supabaseAdmin();
  let id = input.conversationId && /^[0-9a-f-]{36}$/i.test(input.conversationId) ? input.conversationId : null;
  if (id) {
    const { data } = await db.from("chat_conversations").select("id, message_count").eq("id", id).maybeSingle();
    if (!data) id = null;
    else
      await db
        .from("chat_conversations")
        .update({ last_message_at: new Date().toISOString(), message_count: (data.message_count ?? 0) + 2 })
        .eq("id", id);
  }
  if (!id) {
    const { data, error } = await db
      .from("chat_conversations")
      .insert({ channel: "text", page_url: input.pageUrl?.slice(0, 300), ip_hash: input.ipHash, message_count: 2 })
      .select("id")
      .single();
    if (error || !data) return null;
    id = data.id as string;
  }
  await db.from("chat_messages").insert([
    { conversation_id: id, role: "user", content: input.userText.slice(0, 2000) },
    { conversation_id: id, role: "assistant", content: input.botText.slice(0, 4000), model: `rules:${input.intent}` },
  ]);
  return id;
}

export type LeadInsert = {
  name: string;
  email: string;
  company?: string | null;
  phone?: string | null;
  message: string;
  /** "insights": a reader who gave an email to open an article (lib/reader-service.ts). */
  source: "website" | "chatbot" | "voice" | "insights";
  region?: string | null;
  interest?: string | null;
  offer?: string | null;
  assessment?: string | null;
  conversation_id?: string | null;
  request_id?: string | null;
  ip_hash?: string | null;
  user_agent?: string | null;
  details?: Record<string, unknown>;
};

export async function insertLead(lead: LeadInsert): Promise<string> {
  const { data, error } = await supabaseAdmin().from("leads").insert(lead).select("id").single();
  if (error || !data) throw new Error(error?.message ?? "lead not saved");
  if (lead.conversation_id)
    await supabaseAdmin()
      .from("chat_conversations")
      .update({ lead_id: data.id, visitor_name: lead.name, visitor_email: lead.email })
      .eq("id", lead.conversation_id);
  return data.id as string;
}
