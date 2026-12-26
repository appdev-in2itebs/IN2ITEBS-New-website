import { Container } from "@/components/ui/container";
import { SvClosing } from "@/components/services-v1/parts";
import { SvMotion } from "@/components/services-v1/sv-motion";
import { ShowcaseHero } from "@/components/showcase/showcase-hero";
import { FlagshipSlot } from "@/components/insights-v1/flagship-slot";
import { InsightWindow } from "@/components/insights-v1/insight-window";
import { InsightsFinder } from "@/components/insights-v1/insights-finder";
import { flagshipSeries, insightPillars, newestFirst, pillarCounts, toListItem } from "@/content/insights-v1";
import type { Article } from "@/lib/cms/content";
import "@/components/services-v1/services-v1.css";
import "@/components/insights-v1/insights-v1.css";

export const insightsCopy = {
  h1: "Insights on enterprise technology, data and AI",
  accent: "data and AI",
  sub: "Analysis and practical guidance on enterprise systems, software engineering, data, AI and the decisions involved in technology programmes.",
};

/** How many of the newest pieces move past in the hero. */
const IN_WINDOW = 6;

/**
 * Insights (v1, December 2026): a curated point-of-view page.
 *
 * Navy hero with the newest pieces moving past beside the headline (owner, 26 Dec 2026; the newest
 * one stood there alone before); the pillar filter over an editorial list; a flagship-series slot
 * that stays empty until there is a series; the closing band. Grounds: navy, white, (navy), navy.
 * The only pictures are the homepage's metal renders, in the hero.
 */
export function InsightsPage({ articles }: { articles: Article[] }) {
  const items = newestFirst(articles.map(toListItem));
  const counts = pillarCounts(items);

  return (
    <>
      <SvMotion />
      <ShowcaseHero page="Insights" h1={insightsCopy.h1} accent={insightsCopy.accent} sub={insightsCopy.sub}>
        {items.length ? <InsightWindow items={items.slice(0, IN_WINDOW)} /> : null}
      </ShowcaseHero>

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
