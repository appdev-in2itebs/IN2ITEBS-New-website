import type { CSSProperties } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Arrow, SvClosing, Words } from "@/components/services-v1/parts";
import { SvMotion } from "@/components/services-v1/sv-motion";
import { NameWall } from "@/components/our-work/name-wall";
import { WorkFinder } from "@/components/our-work/work-finder";
import { getCaseStudy } from "@/content/case-studies";
import {
  featuredSlugs,
  ourWorkCopy as copy,
  pillarName,
  pillars,
  regions,
  relationships,
  sectorName,
  sectors,
  storyPlacement,
  workCards,
} from "@/content/our-work";
import "@/components/services-v1/services-v1.css";
import "@/components/our-work/our-work.css";

const i = (n: number) => ({ "--i": n }) as CSSProperties;

/**
 * Our work (December 2026). Navy hero with every named client set in type; one featured story per
 * pillar; the finder over all stories and short entries; three long-running accounts; how we report
 * numbers; closing. Grounds: navy, white, off-white, white, off-white, navy. No images anywhere.
 */
export function OurWorkPage() {
  const cards = workCards().map((c) => ({
    ...c,
    sectorName: sectorName(c.sector),
    pillarName: pillarName(c.pillar),
    regionNames: c.regions.map((r) => regions.find((x) => x.id === r)?.name ?? r).join(", "),
  }));
  const wall = cards
    .filter((c) => c.named)
    .map((c) => ({ client: c.client, sector: c.sector, href: c.href }))
    .sort(
      (a, b) =>
        sectors.findIndex((s) => s.id === a.sector) - sectors.findIndex((s) => s.id === b.sector) ||
        a.client.localeCompare(b.client),
    );
  const featured = pillars.flatMap((p) => {
    const study = getCaseStudy(featuredSlugs[p.id]);
    return study ? [{ pillar: p, study, place: storyPlacement(study.slug) }] : [];
  });

  return (
    <>
      <SvMotion />
      <section aria-labelledby="sv-hero-title" className="sv sv--navy sv-hero ow-hero" data-theme="dark">
        <span aria-hidden className="sv-hero__glow" />
        <span aria-hidden className="sv-hero__dots" />
        <Container>
          <nav aria-label="Breadcrumb" className="sv-enter" style={{ "--d": "150ms" } as CSSProperties}>
            <ol className="sv-crumbs">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <span aria-current="page">Our work</span>
              </li>
            </ol>
          </nav>
          <div className="ow-hero__head">
            <h1 id="sv-hero-title" className="sv-h1" aria-label={copy.h1}>
              <Words text={copy.h1} />
            </h1>
            <p className="sv-hero__sub sv-enter" style={{ "--d": "450ms" } as CSSProperties}>
              {copy.sub}
            </p>
          </div>
          <NameWall names={wall} sectors={sectors} label={copy.wallLabel} />
        </Container>
      </section>

      <section aria-labelledby="ow-featured" className="sv">
        <Container>
          <div className="sv-head sv-head--split" data-sv-reveal>
            <h2 id="ow-featured" className="sv-h2">
              {copy.featured.heading}
            </h2>
            <p className="sv-lede">{copy.featured.lede}</p>
          </div>
          <ul className="ow-featured">
            {featured.map(({ pillar, study, place }, n) => (
              <li key={pillar.id} data-sv-reveal style={i(n)}>
                <Link href={`/our-work/${study.slug}/`} className="ow-feature">
                  <span className="ow-feature__pillar">{pillar.name}</span>
                  <span className="ow-feature__client">{study.client}</span>
                  <span className="ow-feature__meta">
                    {sectorName(place?.sector ?? null)} · {study.region}
                  </span>
                  <span className="ow-feature__line">{study.summary}</span>
                  <span className="ow-feature__more">
                    Read the story
                    <Arrow />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="all" aria-labelledby="ow-all" className="sv sv--off">
        <Container>
          <div className="sv-head" data-sv-reveal>
            <h2 id="ow-all" className="sv-h2">
              {copy.all.heading}
            </h2>
          </div>
          <WorkFinder
            cards={cards}
            sectors={sectors}
            pillars={pillars.map(({ id, name }) => ({ id, name }))}
            regions={regions}
            copy={copy.all}
          />
        </Container>
      </section>

      <section aria-labelledby="ow-accounts" className="sv">
        <Container>
          <div className="sv-head sv-head--split" data-sv-reveal>
            <h2 id="ow-accounts" className="sv-h2">
              {copy.relationships.heading}
            </h2>
            <p className="sv-lede">{copy.relationships.lede}</p>
          </div>
          <ul className="ow-accounts">
            {relationships.map((r, n) => (
              <li key={r.slug} className="ow-account" data-sv-reveal style={i(n)}>
                <p className="ow-account__since">
                  <span>Since</span> {r.since}
                </p>
                <h3 className="ow-account__client">
                  <Link href={`/our-work/${r.slug}/`}>{r.client}</Link>
                </h3>
                <ol className="ow-account__steps">
                  {r.steps.map((s, k) => (
                    <li key={k} style={i(k)}>
                      <span className="ow-account__when">{s.when ?? ""}</span>
                      <span className="ow-account__what">{s.what}</span>
                    </li>
                  ))}
                </ol>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="ow-numbers" className="sv sv--off ow-numbers">
        <Container className="ow-numbers__grid">
          <div data-sv-reveal>
            <h2 id="ow-numbers" className="sv-h2">
              {copy.numbers.heading}
            </h2>
            <p className="sv-lede ow-numbers__body">{copy.numbers.body}</p>
          </div>
          <figure className="ow-figure" data-sv-reveal aria-label="What a published figure carries">
            <span className="ow-figure__value">70–75%</span>
            <dl className="ow-figure__slots">
              <div>
                <dt>Of what</dt>
                <dd>700+ requirements tested against standard</dd>
              </div>
              <div>
                <dt>Over what</dt>
                <dd>The fit-to-standard assessment</dd>
              </div>
              <div>
                <dt>Measured by</dt>
                <dd>Us, requirement by requirement</dd>
              </div>
            </dl>
            <figcaption>
              From the <Link href="/our-work/proximus-nxt/">Proximus NXT</Link> story.
            </figcaption>
          </figure>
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
