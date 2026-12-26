/**
 * The brief builder's rules (Plan your next change, /contact/). Plain lookups, no AI: each answer
 * names a pillar and a capability page, and a few answers (with the industry and the start date)
 * point to a Fast track. The page, the PDF and the server all build the brief from these ids, so
 * the copy the visitor keeps and the copy our team receives always match.
 */

export type PillarId = "advisory" | "enterprise-systems" | "ddai";
type Page = { label: string; href: string };

export const pillars: Record<PillarId, Page & { interest: "Advisory" | "Enterprise Systems" | "Digital, Data & AI" }> =
  {
    advisory: { label: "Advisory", href: "/services/advisory/", interest: "Advisory" },
    "enterprise-systems": {
      label: "Enterprise Systems",
      href: "/services/enterprise-systems/",
      interest: "Enterprise Systems",
    },
    ddai: { label: "Digital, Data & AI", href: "/services/digital-data-ai/", interest: "Digital, Data & AI" },
  };
const pillarOrder: PillarId[] = ["advisory", "enterprise-systems", "ddai"];

const S = "/services/";
export const changeOptions = [
  {
    id: "strategy",
    label: "Our technology strategy or architecture",
    pillar: "advisory",
    start: {
      label: "Transformation strategy and governance",
      href: `${S}advisory/transformation-strategy-and-governance/`,
    },
  },
  {
    id: "erp",
    label: "Our ERP or core business system",
    pillar: "enterprise-systems",
    start: { label: "ERP transformation", href: `${S}erp-transformation/` },
  },
  {
    id: "ecc",
    label: "Moving off SAP ECC",
    pillar: "enterprise-systems",
    start: { label: "ERP transformation", href: `${S}erp-transformation/` },
  },
  {
    id: "hr",
    label: "HR and payroll",
    pillar: "enterprise-systems",
    start: { label: "HR and payroll", href: `${S}hr-and-payroll/` },
  },
  {
    id: "cloud",
    label: "Moving systems to the cloud",
    pillar: "enterprise-systems",
    start: { label: "Cloud migration and modernisation", href: `${S}cloud-migration/` },
  },
  {
    id: "integration",
    label: "How our systems connect and hand off work",
    pillar: "enterprise-systems",
    start: { label: "Integration and automation", href: `${S}integration-and-automation/` },
  },
  {
    id: "support",
    label: "Support for systems we already run",
    pillar: "enterprise-systems",
    start: { label: "Managed services and support", href: `${S}managed-services/` },
  },
  {
    id: "ai",
    label: "Using AI in a business process",
    pillar: "ddai",
    start: { label: "Applied AI", href: `${S}applied-ai/` },
  },
  {
    id: "data",
    label: "Our data, reporting or analytics",
    pillar: "ddai",
    start: { label: "Data engineering and analytics", href: `${S}data-engineering-analytics/` },
  },
  {
    id: "software",
    label: "Software built for our business",
    pillar: "ddai",
    start: { label: "Application engineering", href: `${S}application-engineering/` },
  },
  {
    id: "privacy",
    label: "Data protection and privacy",
    pillar: "advisory",
    start: { label: "Data protection and privacy", href: `${S}advisory/data-protection-and-privacy/` },
  },
  {
    id: "unsure",
    label: "We are not sure yet",
    pillar: "advisory",
    start: { label: "Advisory", href: `${S}advisory/` },
  },
] as const satisfies readonly { id: string; label: string; pillar: PillarId; start: Page }[];

export const driverOptions = [
  { id: "deadline", label: "A date we have to meet" },
  { id: "cost", label: "Running costs are too high" },
  { id: "manual", label: "Too much manual work" },
  { id: "growth", label: "Growth our systems cannot keep up with" },
  { id: "trust", label: "Data we cannot rely on" },
  { id: "rules", label: "Audit, risk or new regulation" },
  { id: "skills", label: "Not enough people in-house" },
] as const;

export const startOptions = [
  { id: "now", label: "Within a month" },
  { id: "quarter", label: "In one to three months" },
  { id: "half", label: "In three to six months" },
  { id: "later", label: "We are planning further ahead" },
] as const;

/** `lead` is the region code the lead pipeline stores (lib/lead-schema.ts). */
export const regionOptions = [
  { id: "IN", label: "India" },
  { id: "ME", label: "Middle East" },
  { id: "KE", label: "East Africa" },
  { id: "ZA", label: "Southern Africa" },
  { id: "SG", label: "Singapore and South-East Asia" },
  { id: "OT", label: "Somewhere else" },
] as const;

/** The nine industries, as content/industries-v1.ts names them. */
export const industryOptions = [
  { id: "metals-mining-steel", label: "Metals, mining and steel" },
  { id: "power-utilities", label: "Power and utilities" },
  { id: "government-public-sector", label: "Government and public sector" },
  { id: "manufacturing", label: "Manufacturing" },
  { id: "consumer-goods-distribution", label: "Consumer goods and distribution" },
  { id: "pharma-healthcare-life-sciences", label: "Pharma, healthcare and life sciences" },
  { id: "technology-digital-natives", label: "Technology and digital natives" },
  { id: "banking-financial-services", label: "Banking and financial services" },
  { id: "real-estate-infrastructure", label: "Real estate and infrastructure" },
] as const;

export const fastTracks = {
  "ecc-prism": { label: "ECC Prism", term: "Six-week assessment", href: `${S}ecc-prism/` },
  "estate-review": {
    label: "The Application Estate Review",
    term: "Fixed price",
    href: `${S}application-estate-review/`,
  },
  pulse: { label: "Converged Pulse", term: "Live in about 12 weeks", href: `${S}converged-pulse/` },
  flow: { label: "Converged Flow", term: "Live in about 16 weeks", href: `${S}converged-flow/` },
  momentum: { label: "Converged Momentum", term: "Live in about 16 weeks", href: `${S}converged-momentum/` },
  "smart-meter": { label: "Smart Meter to Cash", term: "Starts with a pilot", href: `${S}smart-meter-to-cash/` },
} as const;
export type FastTrackId = keyof typeof fastTracks;

/** "Something else": the visitor types the change in their own words (owner, 26 Dec 2026). */
export const OTHER = "other";
export const OTHER_MAX = 120;
export type ChangeId = (typeof changeOptions)[number]["id"] | typeof OTHER;
export type DriverId = (typeof driverOptions)[number]["id"];
export type StartId = (typeof startOptions)[number]["id"];
export type RegionId = (typeof regionOptions)[number]["id"];
export type IndustryId = (typeof industryOptions)[number]["id"];

export type Answers = {
  change: ChangeId[];
  /** The words typed under "Something else"; read only when `change` holds "other". */
  other?: string;
  driver?: DriverId | "";
  start?: StartId | "";
  region?: RegionId | "";
  industry?: IndustryId | "";
};

export const MAX_CHANGES = 3;

/** "17 December 2026", for the sheet and the PDF. */
export const briefDate = (d: Date) => d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

const byId = <T extends { id: string }>(list: readonly T[], id?: string) => list.find((o) => o.id === id);

/** Keeps only known ids, at most three changes, in the order they were picked. */
export function cleanAnswers(raw: {
  change?: unknown;
  driver?: unknown;
  start?: unknown;
  region?: unknown;
  industry?: unknown;
  other?: unknown;
}): Answers {
  const list = Array.isArray(raw.change) ? raw.change : typeof raw.change === "string" ? raw.change.split(",") : [];
  const change = [...new Set(list.map(String))]
    .filter((id): id is ChangeId => id === OTHER || changeOptions.some((o) => o.id === id))
    .slice(0, MAX_CHANGES);
  const pick = <T extends { id: string }>(opts: readonly T[], v: unknown) =>
    (typeof v === "string" && opts.some((o) => o.id === v) ? v : "") as T["id"] | "";
  const other =
    change.includes(OTHER) && typeof raw.other === "string"
      ? raw.other.replace(/\s+/g, " ").trim().slice(0, OTHER_MAX)
      : "";
  return {
    change,
    other,
    driver: pick(driverOptions, raw.driver),
    start: pick(startOptions, raw.start),
    region: pick(regionOptions, raw.region),
    industry: pick(industryOptions, raw.industry),
  };
}

/**
 * The Fast tracks worth a look, at most two, most specific first:
 * - Moving off SAP ECC: ECC Prism.
 * - Not sure, or high running costs across applications: the Application Estate Review.
 * - An ERP change in power and utilities: Smart Meter to Cash; in manufacturing or metals (mills):
 *   Converged Flow; in real estate and infrastructure (project billing): Converged Momentum;
 *   otherwise, when the start is within three months: Converged Pulse.
 */
export function suggestTracks(a: Answers): FastTrackId[] {
  const has = (id: ChangeId) => a.change.includes(id);
  const out: FastTrackId[] = [];
  if (has("ecc")) out.push("ecc-prism");
  if (has("unsure") || (a.driver === "cost" && (has("software") || has("support") || has("integration"))))
    out.push("estate-review");
  if (has("erp")) {
    if (a.industry === "power-utilities") out.push("smart-meter");
    else if (a.industry === "manufacturing" || a.industry === "metals-mining-steel") out.push("flow");
    else if (a.industry === "real-estate-infrastructure") out.push("momentum");
    else if (a.start === "now" || a.start === "quarter") out.push("pulse");
  }
  return [...new Set(out)].slice(0, 2);
}

export type Brief = {
  change: string[];
  driver: string;
  start: string;
  region: string;
  industry: string;
  practices: (Page & { id: PillarId })[];
  starts: Page[];
  tracks: ((typeof fastTracks)[FastTrackId] & { id: FastTrackId })[];
  /** Lead-pipeline interest: the first practice, or "Not sure". */
  interest: "Advisory" | "Enterprise Systems" | "Digital, Data & AI" | "Not sure";
};

/**
 * Words that tie a change to a service and to client stories. They match the answer's own subject
 * and, for "Something else", the visitor's words: "an Ariba rollout" points to Enterprise Systems
 * and to stories that mention Ariba.
 */
export const changeWords: Record<Exclude<ChangeId, typeof OTHER>, RegExp> = {
  strategy: /\b(strategy|roadmap|architecture|assessment|governance|blueprint)\b/i,
  erp: /\b(erp|s\/?4\s?hana|s4|rise|grow|bydesign|business one|sap|oracle|dynamics|finance)\b/i,
  ecc: /\b(ecc|conversion|brownfield|greenfield)\b/i,
  hr: /\b(hr|hcm|payroll|successfactors|workday|people|talent|recruit\w*)\b/i,
  cloud: /\b(cloud|migrat\w*|rise|aws|azure|gcp|hosting|infrastructure)\b/i,
  integration: /\b(integrat\w*|btp|api|automat\w*|workflow|middleware|ariba|concur|salesforce|crm)\b/i,
  support: /\b(ams|support|managed|run|maintenance|basis|helpdesk|service desk)\b/i,
  data: /\b(data|analytics|reporting|dashboards?|bw|warehouse|lake|bi|power bi|insight\w*)\b/i,
  ai: /\b(ai|machine learning|ml|genai|generative|agents?|copilot|llm|prediction|predictive)\b/i,
  software: /\b(apps?|applications?|portal|software|mobile|custom|engineering)\b/i,
  privacy: /\b(privacy|dpdp|gdpr|protection|consent|compliance)\b/i,
  unsure: /$^/,
};

/** The options the typed words point to, so a typed change still names its practice. */
export function readOther(text: string) {
  return changeOptions.filter((o) => o.id !== "unsure" && changeWords[o.id].test(text));
}

export function buildBrief(a: Answers): Brief {
  const listed = a.change
    .filter((id) => id !== OTHER)
    .map((id) => byId(changeOptions, id)!)
    .filter(Boolean);
  const other = a.change.includes(OTHER) ? (a.other ?? "").trim() : "";
  const fromOther = other ? readOther(other) : [];
  const picked = listed;
  const ids = new Set([...listed, ...fromOther].map((o) => o.pillar as PillarId));
  // AI in a process also brings in Advisory's AI governance
  if (a.change.includes("ai")) ids.add("advisory");
  const practices = pillarOrder.filter((p) => ids.has(p)).map((id) => ({ id, ...pillars[id] }));
  const starts: Page[] = [];
  for (const o of picked) if (!starts.some((s) => s.href === o.start.href)) starts.push(o.start);
  if (a.change.includes("ai") && starts.length < 3)
    starts.push({ label: "AI governance", href: `${S}advisory/ai-governance/` });
  const tracks = suggestTracks(a).map((id) => ({ id, ...fastTracks[id] }));
  const first = [...listed, ...fromOther].find((o) => o.id !== "unsure");
  return {
    change: a.change.flatMap((id) => (id === OTHER ? (other ? [other] : []) : (byId(changeOptions, id)?.label ?? []))),
    driver: byId(driverOptions, a.driver)?.label ?? "",
    start: byId(startOptions, a.start)?.label ?? "",
    region: byId(regionOptions, a.region)?.label ?? "",
    industry: byId(industryOptions, a.industry)?.label ?? "",
    practices,
    starts: starts.slice(0, 3),
    tracks,
    interest: first ? pillars[first.pillar as PillarId].interest : "Not sure",
  };
}

/* ------------------------------------------------------------------ client stories */

/** A client story as the builder needs it (built from content/our-work.ts workCards on the server). */
export type StoryLite = {
  key: string;
  client: string;
  what: string;
  line: string;
  href: string;
  pillar: "advisory" | "enterprise-systems" | "digital-data-ai";
  sector: string | null;
  regions: string[];
};

const storyPillar: Record<PillarId, StoryLite["pillar"]> = {
  advisory: "advisory",
  "enterprise-systems": "enterprise-systems",
  ddai: "digital-data-ai",
};
const storyRegion: Partial<Record<RegionId, string>> = {
  IN: "india",
  ME: "middle-east",
  KE: "africa",
  ZA: "africa",
  SG: "south-east-asia",
};
const STOP = new Set(
  "about after also and are but can for from have into more need our over that the their them they this those want what when where which will with would your system systems change changes changing business company".split(
    " ",
  ),
);
/** The visitor's own words worth looking for in a story: four letters or more, common words left out. */
export const otherTokens = (text: string) =>
  [
    ...new Set(
      (text.toLowerCase().match(/[a-z0-9/]{4,}|\b(?:ai|hr|bi|bw|crm|erp|sap|ecc|ams|btp|s4)\b/g) ?? []).filter(
        (w) => !STOP.has(w),
      ),
    ),
  ].slice(0, 8);
const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * Client stories like the brief, at most three, best first. A story scores for what it shares
 * with the answers: the subject of a picked change (3), a word the visitor typed under "Something
 * else" (2 each, 3 when it is in the client's name, up to three words) or a subject those words point to (2), the industry (3), a practice
 * in the brief (2) and the region (1). It needs at least one of the specific matches (a subject,
 * a typed word or the industry) and a score of 4, so a brief that shares only a practice or a
 * region shows no stories rather than loose ones.
 */
export function matchStories(a: Answers, stories: StoryLite[], max = 3): StoryLite[] {
  const listed = a.change.filter((id): id is Exclude<ChangeId, typeof OTHER> => id !== OTHER && id !== "unsure");
  const other = a.change.includes(OTHER) ? (a.other ?? "").trim() : "";
  const tokens = other ? otherTokens(other) : [];
  const hinted = other ? readOther(other).map((o) => o.id) : [];
  if (!listed.length && !tokens.length && !a.industry) return [];
  const practices = new Set(buildBrief(a).practices.map((p) => storyPillar[p.id]));
  const region = a.region ? storyRegion[a.region] : undefined;
  return stories
    .map((story, order) => {
      const text = `${story.client} ${story.what} ${story.line}`;
      let score = 0;
      let specific = false;
      for (const id of listed)
        if (changeWords[id].test(text)) {
          score += 3;
          specific = true;
        }
      // a typed word scores 2, or 3 when it names the client's own business ("railway")
      const hits = tokens.filter((t) => new RegExp(`\\b${escapeRe(t)}`, "i").test(text)).slice(0, 3);
      for (const t of hits) score += new RegExp(`\\b${escapeRe(t)}`, "i").test(story.client) ? 3 : 2;
      if (hits.length) specific = true;
      for (const id of hinted)
        if (!listed.includes(id) && changeWords[id].test(text)) {
          score += 2;
          specific = true;
        }
      if (a.industry && story.sector === a.industry) {
        score += 3;
        specific = true;
      }
      if (practices.has(story.pillar)) score += 2;
      if (region && story.regions.includes(region)) score += 1;
      return { story, score, specific, order };
    })
    .filter((r) => r.specific && r.score >= 4)
    .sort((x, y) => y.score - x.score || x.order - y.order)
    .slice(0, max)
    .map((r) => r.story);
}

/** The brief as plain text: the lead's message and the email body. */
export function briefText(
  b: Brief,
  extra: { company?: string; note?: string; document?: string; stories?: string[] } = {},
) {
  const line = (k: string, v: string) => (v ? `${k}: ${v}` : null);
  return [
    `Brief from the website${extra.company ? ` (${extra.company})` : ""}`,
    "",
    line("What is changing", b.change.join("; ")),
    line("What is driving it", b.driver),
    line("Start", b.start),
    line("Where", b.region),
    line("Industry", b.industry),
    line("Practices involved", b.practices.map((p) => p.label).join(", ")),
    line("Where we would start", b.starts.map((s) => s.label).join(", ")),
    line("Fast track to look at", b.tracks.map((t) => t.label).join(", ")),
    line("Client stories shown", (extra.stories ?? []).join("; ")),
    line("Document", extra.document ?? ""),
    extra.note ? `\nNote:\n${extra.note}` : null,
  ]
    .filter((l): l is string => l !== null)
    .join("\n");
}

/* ------------------------------------------------------------------ documents */

export const DOC_MAX_BYTES = 10 * 1024 * 1024;
export const docAccept = ".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx";
const docMime: Record<string, string> = {
  pdf: "application/pdf",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ppt: "application/vnd.ms-powerpoint",
  pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  xls: "application/vnd.ms-excel",
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
};

/**
 * The document's real type from its first bytes and its name, so a renamed file cannot pass: a
 * PDF must start %PDF, the older Office files are OLE containers and the newer ones zip files.
 */
export function docType(bytes: Uint8Array, name: string): { ext: string; mime: string } | null {
  const ext = name.toLowerCase().split(".").pop() ?? "";
  const starts = (sig: number[]) => sig.every((b, i) => bytes[i] === b);
  if (starts([0x25, 0x50, 0x44, 0x46])) return ext === "pdf" ? { ext, mime: docMime.pdf } : null;
  if (starts([0xd0, 0xcf, 0x11, 0xe0])) return ["doc", "ppt", "xls"].includes(ext) ? { ext, mime: docMime[ext] } : null;
  if (starts([0x50, 0x4b, 0x03, 0x04]))
    return ["docx", "pptx", "xlsx"].includes(ext) ? { ext, mime: docMime[ext] } : null;
  return null;
}

/** A quick check in the browser before upload (the server checks the bytes). */
export function docNameOk(name: string) {
  const ext = name.toLowerCase().split(".").pop() ?? "";
  return ext in docMime;
}
