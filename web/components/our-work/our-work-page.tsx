import type { CSSProperties } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Arrow, SvClosing, Words } from "@/components/services-v1/parts";
import { SvMotion } from "@/components/services-v1/sv-motion";
import { WorkFinder, type FinderItem } from "@/components/our-work/work-finder";
import { getCaseStudy } from "@/content/case-studies";
import {
  leadSlug,
  ourWorkCopy as copy,
  pillarName,
  pillars,
  regions,
  rowMeta,
  sectorName,
  sectors,
  storyPlacement,
  workCards,
} from "@/content/our-work";
import "@/components/services-v1/services-v1.css";
import "@/components/insights-v1/insights-v1.css";
import "@/components/our-work/our-work.css";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/**
 * Our work (v1, refined 16 Dec 2026). Built as the same editorial system as Insights: a navy,
 * text-only hero with one story beside the headline; the service filter over a list of rows, full
 * stories first, short notes after; the closing band. One authored motion moment (the headline
 * rising in); nothing fades in on scroll. No kickers, card grids, big-number panels or images.
 */
export function OurWorkPage() {
  const lead = getCaseStudy(leadSlug);
  const leadPlace = lead ? storyPlacement(lead.slug) : undefined;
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
  const words = copy.h1.split(" ").length;

  return (
    <>
      <SvMotion />
      <section aria-labelledby="sv-hero-title" className="sv sv--navy sv-hero iv-hero ow-hero" data-theme="dark">
        <span aria-hidden className="sv-hero__glow" />
        <span aria-hidden className="sv-hero__dots" />
        <Container>
          <nav aria-label="Breadcrumb" className="sv-enter" style={d(150)}>
            <ol className="sv-crumbs">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <span aria-current="page">Our work</span>
              </li>
            </ol>
          </nav>
          <div className="iv-hero__grid">
            <div>
              <h1 id="sv-hero-title" className="sv-h1 iv-hero__h1" aria-label={copy.h1}>
                <Words text={copy.h1} accent={copy.accent} />
              </h1>
              <p className="sv-hero__sub sv-enter" style={d(400 + words * 55)}>
                {copy.sub}
              </p>
            </div>
            {lead && leadPlace ? (
              <article className="iv-lead sv-enter" style={d(560 + words * 55)} aria-labelledby="ow-lead-title">
                <h2 id="ow-lead-title" className="iv-lead__title">
                  <Link href={`/our-work/${lead.slug}/`}>{lead.client}</Link>
                </h2>
                <p className="iv-lead__stand">{lead.summary ?? lead.featuredSolution}</p>
                <p className="iv-meta">
                  <span className="iv-meta__pillar">{pillarName(leadPlace.pillar)}</span>
                </p>
                <p className="iv-meta iv-meta--second ow-lead-where">
                  <span>{sectorName(leadPlace.sector)}</span>
                  <span>{lead.region}</span>
                </p>
                <Link
                  href={`/our-work/${lead.slug}/`}
                  className="iv-lead__more"
                  aria-label={`${copy.lead.more}: ${lead.client}`}
                >
                  {copy.lead.more}
                  <Arrow />
                </Link>
              </article>
            ) : null}
          </div>
        </Container>
      </section>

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

      <SvClosing
        heading="Plan your next change."
        accent="next change"
        body="Tell us what you are planning. We will put you in touch with a consultant who has done similar work."
        secondary={null}
      />
    </>
  );
}
