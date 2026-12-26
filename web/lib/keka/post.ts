import { htmlToText } from "./map";

/**
 * A job description from Keka's careers feed, laid out for our job page.
 *
 * HR writes each post by hand in Keka, so the markup differs from job to job: real headings, bold
 * lines used as headings, plain lines, <li> items, or lines that start with "•". This reads all of
 * them into the same few parts. The words are HR's; only the markup and leftovers of pasting (page
 * footers, heading numbers, a first heading that repeats the job title) are dropped.
 */
export type PostPart =
  | { kind: "text"; text: string }
  | { kind: "sub"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "facts"; facts: [string, string][] };
export type PostSection = { title: string; parts: PostPart[] };

const KNOWN =
  /^((job|role|position) )?(overview|summary|purpose|description)$|^about\b|^(key |main |core )?responsibilit|^(roles? (and|&) )responsibilit|^(required|preferred|desired|technical|key|core|mandatory|soft)( technical)? (skills?|qualifications?|experience)|^(qualifications?|requirements?|eligibility|education|skills|preferred|good to have|nice to have|certifications?|how to apply|measures of success|what you('ll| will) do|what we offer|benefits)\b/i;
const BULLET = /^[-•●▪◦*]\s*/;
const FACT = /^([A-Z][A-Za-z &/()-]{1,30}):\s+(\S.{0,140})$/;
const PAGE_FOOTER = /^p\s?a\s?g\s?e\s+\d+(\s*(\||of)\s*\d+)?$/i;

type Line =
  | { kind: "heading"; level: number; text: string }
  | { kind: "item"; text: string }
  | { kind: "text"; text: string };

function toLines(html: string): Line[] {
  // Mark headings and bold runs before the markup goes, so a line can still be told apart after.
  const marked = html
    .replace(/<h([1-6])[^>]*>/gi, "<div>\u0001$1")
    .replace(/<\/h[1-6]>/gi, "</div>")
    .replace(/<(strong|b)(\s[^>]*)?>/gi, "\u0002")
    .replace(/<\/(strong|b)>/gi, "\u0003");
  const out: Line[] = [];
  for (const raw of htmlToText(marked).split("\n")) {
    const level = /^\u0001([1-6])/.exec(raw)?.[1];
    const body = raw.replace(/^\u0001[1-6]/, "").trim();
    const bold = /^\u0002[^\u0002\u0003]+\u0003\s*:?$/.test(body);
    const text = body
      .replace(/[\u0001-\u0003]/g, "")
      .replace(/\s+/g, " ")
      .trim();
    if (!text || PAGE_FOOTER.test(text)) continue;
    const plain = text
      .replace(/^\d+[.)]\s+/, "")
      .replace(/\s*:$/, "")
      .trim();
    if (level) out.push({ kind: "heading", level: Number(level), text: plain });
    else if (BULLET.test(text)) {
      const item = text.replace(BULLET, "").trim();
      if (item) out.push({ kind: "item", text: item });
    } else if (plain.length <= 70 && !/[.!?,;]$/.test(plain) && (bold || KNOWN.test(plain)))
      out.push({ kind: "heading", level: 7, text: plain });
    else out.push({ kind: "text", text });
  }
  return out;
}

/** Lines of plain text: "Label: value" runs become facts, runs that end in commas become a list. */
function textParts(lines: string[]): PostPart[] {
  const out: PostPart[] = [];
  for (let i = 0; i < lines.length; ) {
    let j = i;
    while (j < lines.length && FACT.test(lines[j]!)) j++;
    if (j - i >= 2) {
      out.push({
        kind: "facts",
        facts: lines.slice(i, j).map((l) => {
          const m = FACT.exec(l)!;
          return [m[1]!, m[2]!];
        }),
      });
      i = j;
      continue;
    }
    j = i;
    while (j < lines.length && /[,;]$/.test(lines[j]!)) j++;
    if (j - i >= 3) {
      // the last item of such a list usually ends without a comma
      const end = j < lines.length && lines[j]!.length <= 160 ? j + 1 : j;
      out.push({ kind: "list", items: lines.slice(i, end).map((l) => l.replace(/[,;.]$/, "")) });
      i = end;
      continue;
    }
    out.push({ kind: "text", text: lines[i]! });
    i++;
  }
  return out;
}

export function postSections(html: string, jobTitle = ""): PostSection[] {
  const lines = toLines(html);
  const first = lines[0];
  if (first?.kind === "heading") {
    const same = first.text.toLowerCase() === jobTitle.trim().toLowerCase();
    if (same || /^job description\b/i.test(first.text)) lines.shift();
  }
  // The highest heading level the post uses opens a section; anything deeper is a sub-heading. A post
  // may open or close with an <h1> line, so that level counts only when it is the only one.
  const levels = lines.flatMap((l) => (l.kind === "heading" ? [l.level] : []));
  const top = Math.min(...(levels.some((l) => l > 1) ? levels.filter((l) => l > 1) : levels), 7);

  const out: PostSection[] = [];
  let section: PostSection = { title: "About the role", parts: [] };
  let text: string[] = [];
  const flush = () => {
    section.parts.push(...textParts(text));
    text = [];
  };
  const close = () => {
    flush();
    if (section.parts.length) out.push(section);
  };
  lines.forEach((line, i) => {
    if (line.kind === "heading") {
      // a heading with nothing under it at the very end is a closing line, not a section
      if (i === lines.length - 1) {
        text.push(line.text);
      } else if (line.level <= top) {
        close();
        section = { title: line.text, parts: [] };
      } else {
        flush();
        section.parts.push({ kind: "sub", text: line.text });
      }
    } else if (line.kind === "item") {
      flush();
      const last = section.parts.at(-1);
      if (last?.kind === "list") last.items.push(line.text);
      else section.parts.push({ kind: "list", items: [line.text] });
    } else text.push(line.text);
  });
  close();
  return out;
}

/** The first paragraph of the post, for the search description. */
export function postLead(sections: PostSection[]): string {
  for (const s of sections) for (const p of s.parts) if (p.kind === "text" && p.text.length >= 60) return p.text;
  return "";
}
