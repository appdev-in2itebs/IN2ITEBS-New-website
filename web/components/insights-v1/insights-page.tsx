import type { CSSProperties } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Arrow, SvClosing, Words, h1Class } from "@/components/services-v1/parts";
import { SvMotion } from "@/components/services-v1/sv-motion";
import { FlagshipSlot } from "@/components/insights-v1/flagship-slot";
import { InsightsFinder } from "@/components/insights-v1/insights-finder";
import {
  flagshipSeries,
  insightPillars,
  newestFirst,
  pillarCounts,
  toListItem,
  type InsightListItem,
} from "@/content/insights-v1";
import type { Article } from "@/lib/cms/content";
import "@/components/services-v1/services-v1.css";
import "@/components/insights-v1/insights-v1.css";

export const insightsCopy = {
  h1: "Insights on enterprise technology, data and AI",
  accent: "data and AI",
  sub: "Analysis and practical guidance on enterprise systems, software engineering, data, AI and the decisions involved in technology programmes.",
};

function Byline({ item }: { item: InsightListItem }) {
  // Two short lines rather than one long wrapping run, so no separator ever starts a line.
  return (
    <>
      <p className="iv-meta">
        {item.pillarName ? <span className="iv-meta__pillar">{item.pillarName}</span> : null}
        {item.format ? <span>{item.format}</span> : null}
      </p>
      {/* the byline gets a line of its own: a long role would wrap a separator to a line start */}
      {item.authorName ? (
        <p className="iv-meta iv-meta--second">
          <span>
            {item.authorName}
            {item.authorRole ? `, ${item.authorRole}` : ""}
          </span>
        </p>
      ) : null}
      <p className="iv-meta iv-meta--second">
        {item.date ? <time dateTime={item.date}>{item.dateText}</time> : <span>{item.dateText}</span>}
        <span>{item.minutes} min read</span>
      </p>
    </>
  );
}

/**
 * Insights (v1, December 2026): a curated point-of-view page.
 *
 * Navy, text-only hero with the newest piece as the lead story; the pillar filter over an editorial
 * list; a flagship-series slot that stays empty until there is a series; the closing band. Grounds:
 * navy, white, (navy), navy. No images anywhere on the page.
 */
export function InsightsPage({ articles }: { articles: Article[] }) {
  const items = newestFirst(articles.map(toListItem));
  const [lead] = items;
  const leadNoun = lead?.format === "White paper" ? "white paper" : "article";
  const counts = pillarCounts(items);
  const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
  const words = insightsCopy.h1.split(" ").length;

  return (
    <>
      <SvMotion />
      <section aria-labelledby="sv-hero-title" className="sv sv--navy sv-hero iv-hero" data-theme="dark">
        <span aria-hidden className="sv-hero__glow" />
        <span aria-hidden className="sv-hero__dots" />
        <Container>
          <nav aria-label="Breadcrumb" className="sv-enter" style={d(150)}>
            <ol className="sv-crumbs">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <span aria-current="page">Insights</span>
              </li>
            </ol>
          </nav>
          <div className="iv-hero__grid">
            <div className="iv-hero__text">
              <h1 id="sv-hero-title" className={`${h1Class(insightsCopy.h1)} iv-hero__h1`} aria-label={insightsCopy.h1}>
                <Words text={insightsCopy.h1} accent={insightsCopy.accent} />
              </h1>
              <p className="sv-hero__sub sv-enter" style={d(400 + words * 55)}>
                {insightsCopy.sub}
              </p>
            </div>
            {lead ? (
              <article className="iv-lead sv-enter" style={d(560 + words * 55)} aria-labelledby="iv-lead-title">
                <h2 id="iv-lead-title" className="iv-lead__title">
                  <Link href={lead.href}>{lead.title}</Link>
                </h2>
                <p className="iv-lead__stand">{lead.standfirst}</p>
                <Byline item={lead} />
                <Link href={lead.href} className="iv-lead__more" aria-label={`Read the ${leadNoun}: ${lead.title}`}>
                  Read the {leadNoun}
                  <Arrow />
                </Link>
              </article>
            ) : null}
          </div>
        </Container>
      </section>

      <section aria-labelledby="iv-all" className="sv iv-list">
        <Container>
          <div className="sv-head sv-head--split">
            <h2 id="iv-all" className="sv-h2">
              All insights
            </h2>
            <p className="sv-lede">
              Filed under the three practices that do the work: Advisory, Enterprise Systems, and Digital, Data &amp;
              AI.
            </p>
          </div>
          <div>
            <InsightsFinder items={items} pillars={insightPillars} counts={counts} />
          </div>
        </Container>
      </section>

      <FlagshipSlot series={flagshipSeries} />

      <SvClosing heading="Plan your next change." accent="next change" body="Tell us what you need." />
    </>
  );
}
