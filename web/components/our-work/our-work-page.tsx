import { Container } from "@/components/ui/container";
import { SvClosing } from "@/components/services-v1/parts";
import { SvMotion } from "@/components/services-v1/sv-motion";
import { ShowcaseHero } from "@/components/showcase/showcase-hero";
import { StoryShelf } from "@/components/our-work/story-shelf";
import { WorkFinder, type FinderItem } from "@/components/our-work/work-finder";
import { latestStories, ourWorkCopy as copy, pillars, regions, rowMeta, sectors, workCards } from "@/content/our-work";
import { storyCards } from "@/content/story-cards";
import "@/components/services-v1/services-v1.css";
import "@/components/insights-v1/insights-v1.css";
import "@/components/our-work/our-work.css";

/**
 * Our work (v1, refined 16 Dec 2026). Built as the same editorial system as Insights: a navy hero
 * with a moving shelf of client stories beside the headline (owner, 26 Dec 2026; one still story
 * before that); the service filter over a list of rows, full stories first, short notes after; the
 * closing band. Nothing fades in on scroll. No kickers, card grids or images.
 */
export function OurWorkPage() {
  const items: FinderItem[] = workCards().map((c) => ({
    key: c.key,
    client: c.client,
    line: c.line,
    meta: rowMeta(c.sector, c.pillar, c.place),
    href: c.href,
    sector: c.sector,
    pillar: c.pillar,
    regions: c.regions,
  }));

  return (
    <>
      <SvMotion />
      <ShowcaseHero page="Our work" h1={copy.h1} accent={copy.accent} sub={copy.sub}>
        <StoryShelf label={copy.showcase} stories={storyCards(latestStories)} />
      </ShowcaseHero>

      <section aria-labelledby="ow-all" className="sv ow-list">
        <Container>
          <div className="sv-head">
            <h2 id="ow-all" className="sv-h2">
              {copy.all.heading}
            </h2>
          </div>
          <WorkFinder
            items={items}
            sectors={sectors}
            pillars={pillars}
            regions={regions}
            copy={{
              search: copy.all.search,
              allIndustries: copy.all.allIndustries,
              allRegions: copy.all.allRegions,
              empty: copy.all.empty,
              clear: copy.all.clear,
              moreLabel: copy.all.more(items.length),
            }}
          />
        </Container>
      </section>

      <SvClosing heading="Plan your next change." accent="next change" body="Tell us what you need." secondary={null} />
    </>
  );
}
