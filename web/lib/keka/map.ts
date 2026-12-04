import type { KekaJob } from "./client";
import { kekaExperience } from "@/lib/keka";

/**
 * Turning a Keka Hire job into a row of job_openings, laid out the way the careers pages already
 * read it: an overview, the Job Description, Key Responsibilities and Required Qualifications (one
 * item per line) and Key Skills (comma separated).
 *
 * Keka's job list (GET /v1/hire/jobs) has no skills field and no "closed on" date, and its status
 * codes are numbers it does not name in the docs. So:
 *   - skills come from a custom field whose name contains "skill", or a "Skills" section of the text;
 *   - closed_at is set by the sync when a job stops being listed (see sync.ts);
 *   - a job is shown only if Keka lists it on the careers site, it has been published, and its status
 *     is not an archived/closed one. KEKA_OPEN_STATUSES (e.g. "1") narrows this once Keka confirms
 *     which numbers mean "published".
 */
export type OpeningFromKeka = {
  keka_job_id: string;
  source: "keka";
  title: string;
  department: string | null;
  employment_type: string;
  location: string;
  overview: string;
  description: string;
  responsibilities: string;
  requirements: string;
  skills: string;
  experience: string;
  posted_at: string;
  /** The job on Keka's own careers site (its full description lives there in the no-key mode). */
  keka_url: string | null;
};

const CLOSED_WORDS = /archiv|clos|draft|hold|cancel|inactive|fill/i;

export function isListed(job: KekaJob, openStatuses: string[] = []): boolean {
  if (job.canListOnCareersSite !== true) return false;
  if (!job.publishedOn) return false;
  const status = job.status == null ? "" : String(job.status).trim();
  if (status && CLOSED_WORDS.test(status)) return false;
  if (openStatuses.length && !openStatuses.includes(status)) return false;
  return true;
}

export const openStatusesFromEnv = (env: Record<string, string | undefined> = process.env) =>
  (env.KEKA_OPEN_STATUSES ?? "")
    .split(/[,\s]+/)
    .map((s) => s.trim())
    .filter(Boolean);

export function mapJob(job: KekaJob, now = new Date()): OpeningFromKeka {
  const text = htmlToText(job.description ?? "");
  const s = sections(text);
  const customSkills = (job.customFields ?? [])
    .filter((f) => /skill/i.test(f.fieldName ?? ""))
    .flatMap((f) => (Array.isArray(f.value) ? f.value : [f.value]))
    .map((v) => (typeof v === "string" ? v : v == null ? "" : String(v)))
    .join(", ");
  const published = validDate(job.publishedOn) ?? validDate(job.createdOn) ?? now.toISOString();
  return {
    keka_job_id: job.id,
    source: "keka",
    title: clean(job.title, 200) || "Open role",
    department: clean(job.departmentName, 120) || null,
    employment_type: jobType(job.jobType),
    location: locations(job.jobLocations) || "India",
    overview: s.overview.slice(0, 1200),
    description: s.description.slice(0, 12_000),
    responsibilities: s.responsibilities.slice(0, 8000),
    requirements: s.requirements.slice(0, 8000),
    skills: (customSkills || s.skills).replace(/\n+/g, ", ").slice(0, 1000),
    experience: clean(kekaExperience({ id: String(job.id), title: "", experience: job.experience }), 80),
    posted_at: published,
    keka_url: /^https:\/\/[a-z0-9-]+\.keka(demo)?\.com\//.test(job.careerPortalUrl ?? "")
      ? (job.careerPortalUrl as string).slice(0, 500)
      : null,
  };
}

function clean(v: unknown, max: number): string {
  return typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "";
}

function validDate(v: unknown): string | null {
  if (typeof v !== "string" || !v) return null;
  const t = Date.parse(v);
  return Number.isFinite(t) ? new Date(t).toISOString() : null;
}

function locations(list: KekaJob["jobLocations"]): string {
  const names = (list ?? [])
    .map((l) => clean(l?.city, 80) || clean(l?.name, 80) || clean(l?.state, 80))
    .filter(Boolean);
  return [...new Set(names)].join(", ").slice(0, 300);
}

const JOB_TYPES: Record<string, string> = {
  fulltime: "Full Time",
  parttime: "Part Time",
  contract: "Contract",
  contractual: "Contract",
  internship: "Internship",
  intern: "Internship",
  temporary: "Temporary",
  walkin: "Walk-in",
  freelance: "Freelance",
};

// Keka's API sends the job type as a code, a number or the same number as text ("2" on 3 Dec 2026).
// Its docs do not name the codes; Keka's careers page shows 2 as Full Time and 1 as Part Time.
const JOB_TYPE_CODES: Record<string, string> = { "1": "Part Time", "2": "Full Time" };

function jobType(v: KekaJob["jobType"]): string {
  if (v == null) return "Full Time";
  const code = String(v).trim();
  if (/^\d+$/.test(code)) return JOB_TYPE_CODES[code] ?? "Full Time";
  if (typeof v !== "string") return "Full Time";
  const key = v.toLowerCase().replace(/[^a-z]/g, "");
  return JOB_TYPES[key] ?? (clean(v, 40) || "Full Time");
}

const ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  rsquo: "’",
  lsquo: "‘",
  ldquo: "“",
  rdquo: "”",
  ndash: "–",
  mdash: "—",
  bull: "•",
  hellip: "…",
};

/** Keka job descriptions are HTML. Keep the structure (paragraphs, list items), drop the markup. */
export function htmlToText(html: string): string {
  return html
    .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, "")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<li[^>]*>/gi, "\n- ")
    .replace(/<\/li>/gi, "")
    .replace(/<\/(p|div|h[1-6]|ul|ol|tr)>/gi, "\n\n")
    .replace(/<(h[1-6]|ul|ol)[^>]*>/gi, "\n\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (m, e: string) => {
      if (e[0] === "#") {
        const code = e[1]?.toLowerCase() === "x" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
        return Number.isFinite(code) && code > 0 && code < 0x10ffff ? String.fromCodePoint(code) : "";
      }
      return ENTITIES[e.toLowerCase()] ?? m;
    })
    .replace(/[ \t ]+/g, " ")
    .split("\n")
    .map((l) => l.trim())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

type Key = "overview" | "description" | "responsibilities" | "requirements" | "skills";
const HEADINGS: [Key, RegExp][] = [
  [
    "responsibilities",
    /^(key |main |your |job |roles? (and|&) )?responsibilit|^what you('ll| will) do|^duties|^role (and|&) responsibilit/i,
  ],
  [
    "requirements",
    /^(required |minimum |preferred |basic )?(qualification|requirement|eligibility)|^what we('re| are) looking for|^who you are|^education/i,
  ],
  ["skills", /^(key |required |technical |core |desired )?skills?( set| required)?\b/i],
  ["overview", /^(job |role |position )?(overview|summary|about the (role|job|position))/i],
  ["description", /^(job |role )?description/i],
];

/** Split the description on headings such as "Key Responsibilities:" into the post's sections. */
export function sections(text: string): Record<Key, string> {
  const out: Record<Key, string[]> = {
    overview: [],
    description: [],
    responsibilities: [],
    requirements: [],
    skills: [],
  };
  let current: Key = "description";
  for (const raw of text.split("\n")) {
    const line = raw.trim();
    const bare = line.replace(/^[-•*]\s*/, "").replace(/[:：]\s*$/, "");
    const heading = bare.length <= 60 && !/[.!?]$/.test(bare) ? HEADINGS.find(([, re]) => re.test(bare)) : undefined;
    if (heading) {
      current = heading[0];
      continue;
    }
    out[current].push(line);
  }
  const join = (k: Key, list: boolean) => {
    const rows = list ? out[k].map((l) => l.replace(/^[-•*]\s*/, "")).filter(Boolean) : out[k];
    return rows
      .join("\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  };
  let overview = join("overview", false);
  let description = join("description", false);
  if (!overview && description) {
    // No "Overview" heading: the first paragraph becomes the overview, the rest the description.
    const [first, ...rest] = description.split(/\n\s*\n/);
    if (first && first.length <= 700 && rest.length) {
      overview = first.trim();
      description = rest.join("\n\n").trim();
    }
  }
  return {
    overview,
    description,
    responsibilities: join("responsibilities", true),
    requirements: join("requirements", true),
    skills: join("skills", true),
  };
}
