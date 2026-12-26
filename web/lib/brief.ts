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
    id: "data",
    label: "Our data, reporting or analytics",
    pillar: "ddai",
    start: { label: "Data engineering and analytics", href: `${S}data-engineering-analytics/` },
  },
  {
    id: "ai",
    label: "Using AI in a business process",
    pillar: "ddai",
    start: { label: "Applied AI", href: `${S}applied-ai/` },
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
  pulse: { label: "Converged Pulse", term: "Live in 12 weeks", href: `${S}converged-pulse/` },
  flow: { label: "Converged Flow", term: "Live in 16 weeks", href: `${S}converged-flow/` },
  momentum: { label: "Converged Momentum", term: "Live in 16 weeks", href: `${S}converged-momentum/` },
  "smart-meter": { label: "Smart Meter to Cash", term: "End to end", href: `${S}smart-meter-to-cash/` },
} as const;
export type FastTrackId = keyof typeof fastTracks;

export type ChangeId = (typeof changeOptions)[number]["id"];
export type DriverId = (typeof driverOptions)[number]["id"];
export type StartId = (typeof startOptions)[number]["id"];
export type RegionId = (typeof regionOptions)[number]["id"];
export type IndustryId = (typeof industryOptions)[number]["id"];

export type Answers = {
  change: ChangeId[];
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
}): Answers {
  const list = Array.isArray(raw.change) ? raw.change : typeof raw.change === "string" ? raw.change.split(",") : [];
  const change = [...new Set(list.map(String))]
    .filter((id): id is ChangeId => changeOptions.some((o) => o.id === id))
    .slice(0, MAX_CHANGES);
  const pick = <T extends { id: string }>(opts: readonly T[], v: unknown) =>
    (typeof v === "string" && opts.some((o) => o.id === v) ? v : "") as T["id"] | "";
  return {
    change,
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

export function buildBrief(a: Answers): Brief {
  const picked = a.change.map((id) => byId(changeOptions, id)!).filter(Boolean);
  const ids = new Set(picked.map((o) => o.pillar as PillarId));
  // AI in a process also brings in Advisory's AI governance
  if (a.change.includes("ai")) ids.add("advisory");
  const practices = pillarOrder.filter((p) => ids.has(p)).map((id) => ({ id, ...pillars[id] }));
  const starts: Page[] = [];
  for (const o of picked) if (!starts.some((s) => s.href === o.start.href)) starts.push(o.start);
  if (a.change.includes("ai") && starts.length < 3)
    starts.push({ label: "AI governance", href: `${S}advisory/ai-governance/` });
  const tracks = suggestTracks(a).map((id) => ({ id, ...fastTracks[id] }));
  const first = picked.find((o) => o.id !== "unsure");
  return {
    change: picked.map((o) => o.label),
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

/** The brief as plain text: the lead's message and the email body. */
export function briefText(b: Brief, extra: { company?: string; note?: string; document?: string } = {}) {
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
