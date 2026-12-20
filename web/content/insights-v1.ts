import type { InsightBlock } from "./insight-bodies";
import type { Insight } from "./types";
import { pillars as workPillars, workCards, type Pillar } from "./our-work";
import { advisoryPillar } from "./services-v1/advisory";
import { enterpriseSystemsPillar } from "./services-v1/enterprise-systems";
import { digitalDataAiPillar } from "./services-v1/digital-data-ai";

/**
 * Helpers for the v1 Insights page, its article template and the homepage band (December 2026).
 * The article list itself is content/insights.ts; everything here is derived from it.
 */

export type { Pillar };
export const insightPillars: { id: Pillar; name: string; href: string }[] = workPillars;

export const pillarLabel = (id?: Pillar) => insightPillars.find((p) => p.id === id)?.name ?? "";
export const isPillar = (value: string | null | undefined): value is Pillar =>
  insightPillars.some((p) => p.id === value);

/** Words a reader gets through in a minute of reading for argument rather than skimming. */
export const WORDS_PER_MINUTE = 220;

const words = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;

/** The words a block puts in front of a reader: its text, lead-in, table cells, callout and captions. */
export function blockText(b: InsightBlock): string {
  switch (b.type) {
    case "heading":
    case "paragraph":
    case "listItem":
      return [b.lead, b.text].filter(Boolean).join(" ");
    case "table":
      return [...b.head, ...b.rows.flat()].join(" ");
    case "callout":
      return [b.title, b.lead, b.text, ...(b.items ?? []).flatMap((i) => [i.lead, i.text])].filter(Boolean).join(" ");
    case "columns":
      return b.items.flatMap((i) => [i.title, i.text]).join(" ");
    case "figure":
      return [b.label, b.caption].filter(Boolean).join(" ");
    case "note":
    case "link":
      return b.text;
    default:
      return "";
  }
}

/** Reading time in whole minutes, from the words of the body (never the header). Never 0. */
export function readingMinutes(blocks: InsightBlock[] = []): number {
  const count = blocks.reduce((n, b) => n + words(blockText(b).replace(/\*\*/g, "")), 0);
  return Math.max(1, Math.ceil(count / WORDS_PER_MINUTE));
}

/** How many paragraphs a visitor reads before the email form (owner, 20 Dec 2026: "the first, or first two"). */
export const GATE_PARAGRAPHS = 2;

/**
 * Splits a body at the reading gate: everything up to and including the second paragraph is the
 * preview, the rest opens once the reader gives an email. A body too short to hold anything back
 * comes back whole, with an empty `rest`, and the page shows no form.
 */
export function splitForGate(blocks: InsightBlock[], paragraphs = GATE_PARAGRAPHS) {
  let seen = 0;
  let cut = blocks.length;
  for (let i = 0; i < blocks.length; i++) {
    if (blocks[i].type === "paragraph" && ++seen === paragraphs) {
      cut = i + 1;
      break;
    }
  }
  const rest = blocks.slice(cut);
  const holdsText = rest.some((b) => b.type !== "link" && blockText(b).trim().length > 0);
  return holdsText ? { preview: blocks.slice(0, cut), rest } : { preview: blocks, rest: [] as InsightBlock[] };
}

const longDate = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const shortDate = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** "18 November 2026" from an ISO date; empty when the entry has no full date. */
export function formatLongDate(iso: string) {
  const d = new Date(`${iso}T00:00:00Z`);
  return iso && !Number.isNaN(d.getTime()) ? longDate.format(d) : "";
}
/** "18 Nov 2026", for list rows. */
export function formatShortDate(iso: string) {
  const d = new Date(`${iso}T00:00:00Z`);
  return iso && !Number.isNaN(d.getTime()) ? shortDate.format(d) : "";
}

/** What a list row, the hero lead and the homepage band need, and nothing they do not. */
export type InsightListItem = {
  slug: string;
  href: string;
  title: string;
  standfirst: string;
  pillar?: Pillar;
  pillarName: string;
  format?: string;
  authorName?: string;
  authorRole?: string;
  date: string;
  dateText: string;
  dateShort: string;
  minutes: number;
};

type WithBody = Insight & { body?: { blocks: InsightBlock[]; author?: string; authorRole?: string } };

export function toListItem(a: WithBody): InsightListItem {
  return {
    slug: a.slug,
    href: a.href ?? `/insights/${a.slug}/`,
    title: a.title,
    standfirst: a.standfirst || a.excerpt,
    pillar: a.pillar,
    pillarName: pillarLabel(a.pillar),
    format: a.format,
    authorName: a.authorName || a.body?.author || undefined,
    authorRole: (a.authorName ? a.authorRole : a.body?.authorRole) || undefined,
    date: a.date,
    dateText: formatLongDate(a.date) || a.dateLabel || "",
    dateShort: formatShortDate(a.date) || a.dateLabel || "",
    minutes: readingMinutes(a.body?.blocks),
  };
}

/** Newest first. Entries with the same date keep the order content/insights.ts gives them. */
export function newestFirst<T extends { date: string }>(list: T[]): T[] {
  return list
    .map((item, index) => ({ item, index }))
    .sort((a, b) => (b.item.date || "").localeCompare(a.item.date || "") || a.index - b.index)
    .map(({ item }) => item);
}

/** How many pieces sit in each pillar, plus the total, for the filter row. */
export function pillarCounts(items: { pillar?: Pillar }[]) {
  const counts: Record<Pillar | "all", number> = {
    all: items.length,
    advisory: 0,
    "enterprise-systems": 0,
    "digital-data-ai": 0,
  };
  for (const i of items) if (i.pillar) counts[i.pillar] += 1;
  return counts;
}

/**
 * The flagship series slot. Renders nothing until an entry exists here: a recurring report or a
 * named series the owner commissions. Set it to an object to switch the slot on.
 */
export type FlagshipSeries = {
  name: string;
  /** One line on what the series covers. */
  line: string;
  href: string;
  /** e.g. "Edition 1, March 2027". */
  edition?: string;
};
export const flagshipSeries: FlagshipSeries | null = null;

const pillarPages = {
  advisory: advisoryPillar,
  "enterprise-systems": enterpriseSystemsPillar,
  "digital-data-ai": digitalDataAiPillar,
} as const;

/**
 * The pillar's service pages, with any the article itself links to first, so a SuccessFactors
 * piece leads with the SuccessFactors page rather than with the pillar's running order.
 */
export function relatedServices(pillar: Pillar | undefined, blocks: InsightBlock[] = []) {
  if (!pillar) return [];
  const linked = new Set(blocks.flatMap((b) => (b.type === "link" ? [b.href] : [])));
  const items = pillarPages[pillar].services.items;
  return [...items.filter((s) => linked.has(s.href)), ...items.filter((s) => !linked.has(s.href))];
}

/**
 * Up to `max` published client stories from the same pillar, those whose delivered work matches
 * one of the article's topics first. Only stories with a page of their own: short entries have
 * nowhere to link to.
 */
export function relatedStories(pillar: Pillar | undefined, topics: string[] = [], max = 3) {
  if (!pillar) return [];
  const stories = workCards().filter((c) => c.href && c.pillar === pillar);
  const needles = topics.map((t) => t.toLowerCase());
  const matches = (what: string) => needles.some((n) => what.toLowerCase().includes(n));
  return [...stories.filter((s) => matches(s.what)), ...stories.filter((s) => !matches(s.what))].slice(0, max);
}
