/**
 * Turning what HR types in /admin/openings into what the careers pages show: one bullet per line,
 * skills as tags, paragraphs split on blank lines, and "posted N days ago".
 */

/** One item per line; leading bullets and numbering ("-", "•", "1.") are dropped. */
export function lines(text: string | null | undefined): string[] {
  return (text ?? "")
    .split(/\r?\n/)
    .map((l) => l.replace(/^\s*([-*•●▪◦]|\d+[.)])\s*/, "").trim())
    .filter(Boolean);
}

/** Skills separated by commas, semicolons or lines. */
export function skillList(text: string | null | undefined): string[] {
  const seen = new Set<string>();
  return (text ?? "")
    .split(/[,;\n]/)
    .map((s) => s.replace(/^\s*([-*•●]|\d+[.)])\s*/, "").trim())
    .filter((s) => s && !seen.has(s.toLowerCase()) && seen.add(s.toLowerCase()));
}

export function paragraphs(text: string | null | undefined): string[] {
  return (text ?? "")
    .split(/\r?\n\s*\r?\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

/** Whole days since the job was posted (0 on the day). */
export function daysSince(iso: string | null | undefined, now = Date.now()): number {
  const t = iso ? Date.parse(iso) : NaN;
  return Number.isFinite(t) ? Math.max(0, Math.floor((now - t) / 86_400_000)) : 0;
}

export function postedLabel(days: number): string {
  if (days === 0) return "Posted today";
  if (days === 1) return "Posted yesterday";
  return `Posted ${days} days ago`;
}

/** The individual places in "Bangalore, Bhubaneswar and Chennai", for the location filter. */
export function places(location: string): string[] {
  return location
    .split(/,|\/| - | and |\+/i)
    .map((p) => p.replace(/\b\d+\s*more\b/i, "").trim())
    .filter((p) => p.length > 1);
}

/**
 * A readable address for a job post (audit, 2 December 2026): the title as words, then the last
 * eight characters of the opening's id, e.g. /careers/current-openings/sap-fico-consultant-4f2a9c1e/.
 * The id part is what finds the role, so renaming a role keeps its link working (the page
 * redirects to the new words). The old addresses with the full id redirect here permanently.
 */
export function jobSlug(o: { id: string; title: string }): string {
  const feedId = /^keka-(\d+)$/.exec(o.id)?.[1];
  const words = o.title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+/, "")
    .slice(0, 60)
    .replace(/-+$/, "");
  // a role read live from Keka's feed keeps Keka's own number: sap-fiori-consultant-job-150869
  if (feedId) return `${words ? `${words}-` : ""}job-${feedId}`;
  const tail = o.id.replace(/-/g, "").slice(-8).toLowerCase();
  return words ? `${words}-${tail}` : tail;
}

export function jobPath(o: { id: string; title: string }): string {
  return `/careers/current-openings/${jobSlug(o)}/`;
}

/** Where a listed role opens: its page here, or its Keka page when Keka's id cannot be an address here. */
export function jobHref(o: { id: string; title: string; href?: string }): string {
  return o.href || jobPath(o);
}

/** The Keka feed's job number in an address such as sap-fiori-consultant-job-150869. */
export function feedJobId(param: string): string | null {
  return /(?:^|-)job-(\d+)$/.exec(param)?.[1] ?? null;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** What a job address points at: a full id (the old form) or the eight-character id ending. */
export function jobKey(param: string): { uuid: string } | { tail: string } | null {
  const p = decodeURIComponent(param).trim();
  if (UUID.test(p)) return { uuid: p.toLowerCase() };
  const m = /(?:^|-)([0-9a-f]{8})$/i.exec(p);
  return m ? { tail: m[1]!.toLowerCase() } : null;
}

/** True when this opening's id ends in the given eight characters. */
export function idEndsWith(id: string, tail: string): boolean {
  return id.replace(/-/g, "").toLowerCase().endsWith(tail);
}

/**
 * The search description (audit, 2 December 2026): the role's overview when it is long enough,
 * otherwise a sentence built from the title, place and experience, so that a role with a
 * one-line overview still gets a useful 120 to 160 character snippet.
 */
export function jobDescription(o: {
  title: string;
  location: string;
  experience?: string | null;
  overview?: string | null;
}): string {
  const overview = (o.overview ?? "").replace(/\s+/g, " ").trim();
  if (overview.length >= 120) return clip(overview, 160);
  const facts = `${o.title} at In2IT EBS, ${o.location}${o.experience ? `, ${o.experience}${/experience/i.test(o.experience) ? "" : " experience"}` : ""}.`;
  const more = "Read the responsibilities and skills we look for, and apply online in a few minutes.";
  return clip([overview, facts, more].filter(Boolean).join(" "), 160);
}

function clip(s: string, max: number) {
  if (s.length <= max) return s;
  const cut = s.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,.;:]$/, "")}…`;
}
