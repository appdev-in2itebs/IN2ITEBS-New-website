import type { CSSProperties } from "react";
import Link from "next/link";
import type { InsightListItem } from "@/content/insights-v1";

/**
 * One editorial row: date and reading time, title and standfirst, then pillar, format and byline
 * beside it (never as a label stacked above the title). Text only. Shared
 * by /insights/ and the homepage band so the two read as the same list. No hooks, so the client
 * finder can render it too.
 */
export function InsightRow({
  item,
  index = 0,
  headingLevel = 3,
}: {
  item: InsightListItem;
  index?: number;
  headingLevel?: 2 | 3;
}) {
  const Title = headingLevel === 2 ? "h2" : "h3";
  return (
    <li className="iv-rows__item" style={{ "--i": Math.min(index, 8) } as CSSProperties}>
      <Link href={item.href} className="iv-row" data-insight-row={item.slug}>
        <span className="iv-row__when">
          {item.date ? <time dateTime={item.date}>{item.dateShort}</time> : <span>{item.dateShort}</span>}
          <span>{item.minutes} min read</span>
        </span>
        <span className="iv-row__main">
          <Title className="iv-row__title">{item.title}</Title>
          <span className="iv-row__stand">{item.standfirst}</span>
        </span>
        <span className="iv-row__by">
          {item.pillarName ? <span className="iv-row__pillar">{item.pillarName}</span> : null}
          {item.format ? <span className="iv-row__format">{item.format}</span> : null}
          {item.authorName ? (
            <span className="iv-row__author">
              {item.authorName}
              {item.authorRole ? <span>{item.authorRole}</span> : null}
            </span>
          ) : null}
        </span>
        <span className="sv-arrow iv-row__arrow" aria-hidden>
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <path d="M4 10h12M11 5l5 5-5 5" />
          </svg>
        </span>
      </Link>
    </li>
  );
}

export function InsightRows({ items, headingLevel = 3 }: { items: InsightListItem[]; headingLevel?: 2 | 3 }) {
  return (
    <ul className="iv-rows">
      {items.map((item, n) => (
        <InsightRow key={item.slug} item={item} index={n} headingLevel={headingLevel} />
      ))}
    </ul>
  );
}
