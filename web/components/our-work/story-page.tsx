import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Arrow, SvClosing, Words, two } from "@/components/services-v1/parts";
import { SvMotion } from "@/components/services-v1/sv-motion";
import { Explainer, isExplainer } from "@/components/explainers/explainer";
import { ATTRIBUTION_LABELS } from "@/content/evidence";
import { publicCaseStudies, type CaseStudy } from "@/content/case-studies";
import { pillarName, pillars, sectorName, storyPlacement } from "@/content/our-work";
import { sectorArt } from "@/content/industries-v1";
import "@/components/services-v1/services-v1.css";
import "@/components/our-work/our-work.css";

const i = (n: number) => ({ "--i": n }) as CSSProperties;

/**
 * One client story (December 2026 template). Navy hero with the facts beside the headline; the
 * starting point beside the sector's drawing; any sourced figures; what we did; the chapters of an
 * account story; the result; related stories; closing. No photographs or renders (owner, 14 Dec 2026).
 */
export function StoryPage({ study }: { study: CaseStudy }) {
  const place = storyPlacement(study.slug);
  const pillar = place ? pillars.find((p) => p.id === place.pillar) : undefined;
  const facts = [
    { label: "Industry", value: place ? sectorName(place.sector) : undefined },
    { label: "Service", value: place ? pillarName(place.pillar) : undefined },
    { label: "Where", value: study.region },
    { label: "When", value: study.timeline },
    { label: "People", value: study.employees },
    { label: "Scale", value: study.scale },
  ].filter((f): f is { label: string; value: string } => Boolean(f.value));

  const related = publicCaseStudies
    .filter((c) => c.slug !== study.slug)
    .map((c) => ({ c, p: storyPlacement(c.slug) }))
    .filter(({ p }) => p && place && (p.sector === place.sector || p.pillar === place.pillar))
    .sort((a, b) => Number(b.p?.sector === place?.sector) - Number(a.p?.sector === place?.sector))
    .slice(0, 3);

  const words = study.client.split(" ").length;

  return (
    <>
      <SvMotion />
      <section aria-labelledby="sv-hero-title" className="sv sv--navy sv-hero ow-story-hero" data-theme="dark">
        <span aria-hidden className="sv-hero__glow" />
        <span aria-hidden className="sv-hero__dots" />
        <Container className="ow-story-hero__grid">
          <div className="ow-story-hero__text">
            <nav aria-label="Breadcrumb" className="sv-enter" style={{ "--d": "150ms" } as CSSProperties}>
              <ol className="sv-crumbs">
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li>
                  <Link href="/our-work/">Our work</Link>
                </li>
                <li>
                  <span aria-current="page">{study.client}</span>
                </li>
              </ol>
            </nav>
            <h1 id="sv-hero-title" className="sv-h1 ow-story-hero__h1" aria-label={study.client}>
              <Words text={study.client} />
            </h1>
            <p className="sv-hero__sub sv-enter" style={{ "--d": `${400 + words * 55}ms` } as CSSProperties}>
              {study.featuredSolution}
            </p>
          </div>
          <dl className="ow-facts sv-enter" style={{ "--d": `${560 + words * 55}ms` } as CSSProperties}>
            {facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.label === "Service" && pillar ? <Link href={pillar.href}>{f.value}</Link> : f.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section aria-labelledby="ow-start" className="sv">
        <Container className="sv-split">
          <div className="sv-sticky" data-sv-reveal>
            <h2 id="ow-start" className="sv-h2">
              Where they started.
            </h2>
            {place ? (
              <figure className="ow-story__art" aria-hidden>
                <Image
                  src={sectorArt(place.sector)}
                  alt=""
                  width={1200}
                  height={966}
                  sizes="(min-width: 1024px) 30vw, 70vw"
                  className="ow-art-img"
                />
              </figure>
            ) : null}
          </div>
          <p className="ow-story__scenario" data-sv-reveal>
            {study.scenario}
          </p>
        </Container>
      </section>

      {study.diagram && isExplainer(study.diagram) ? <Explainer spec={study.diagram} tone="subtle" /> : null}

      {study.metrics?.length ? (
        <section aria-labelledby="ow-figures" className="sv sv--off">
          <Container>
            <div className="sv-head" data-sv-reveal>
              <h2 id="ow-figures" className="sv-h2">
                {study.metrics.length === 1 ? "The figure, sourced." : "The figures, sourced."}
              </h2>
            </div>
            <ul className="ow-metrics">
              {study.metrics.map((m, n) => (
                <li key={m.value + m.of} className="ow-figure" data-sv-reveal style={i(n)}>
                  <span className="ow-figure__value">{m.value}</span>
                  <dl className="ow-figure__slots">
                    <div>
                      <dt>Of what</dt>
                      <dd>{m.of}</dd>
                    </div>
                    <div>
                      <dt>Over what</dt>
                      <dd>{m.window}</dd>
                    </div>
                    <div>
                      <dt>Measured by</dt>
                      <dd>{ATTRIBUTION_LABELS[m.attribution].label}</dd>
                    </div>
                  </dl>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      <section aria-labelledby="ow-did" className={study.metrics?.length ? "sv" : "sv sv--off"}>
        <Container className="sv-split">
          <div className="sv-sticky" data-sv-reveal>
            <h2 id="ow-did" className="sv-h2">
              What we did.
            </h2>
            <ul className="ow-scope" aria-label="Scope">
              {study.solution.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <ol className="ow-did">
            {study.benefits.map((b, n) => (
              <li key={b} data-sv-reveal style={i(n % 3)}>
                <span className="ow-did__num">{two(n + 1)}</span>
                <span className="ow-did__text">{b}</span>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {study.chapters?.length ? (
        <section aria-labelledby="ow-chapters" className="sv">
          <Container>
            <div className="sv-head" data-sv-reveal>
              <h2 id="ow-chapters" className="sv-h2">
                The account, engagement by engagement.
              </h2>
            </div>
            <ol className="ow-chapters">
              {study.chapters.map((ch, n) => (
                <li key={ch.title} data-sv-reveal style={i(n)}>
                  <span className="ow-chapters__dot" aria-hidden />
                  <p className="ow-chapters__when">{ch.when ?? two(n + 1)}</p>
                  <h3 className="sv-h3">{ch.title}</h3>
                  <p className="sv-body">{ch.body}</p>
                </li>
              ))}
            </ol>
          </Container>
        </section>
      ) : null}

      <section aria-labelledby="ow-result" className="sv sv--navy ow-result" data-theme="dark">
        <Container className="ow-result__grid">
          <div data-sv-reveal>
            <h2 id="ow-result" className="ow-result__label">
              What changed
            </h2>
            <p className="ow-result__text">{study.outcome ?? study.differentiator}</p>
          </div>
          {study.outcome ? (
            <div className="ow-result__how" data-sv-reveal style={i(1)}>
              <h3 className="ow-result__label">How we worked</h3>
              <p className="sv-body">{study.differentiator}</p>
            </div>
          ) : null}
        </Container>
      </section>

      {related.length ? (
        <section aria-labelledby="ow-related" className="sv">
          <Container>
            <div className="sv-head ow-head-row" data-sv-reveal>
              <h2 id="ow-related" className="sv-h2">
                Related stories.
              </h2>
              <Link href="/our-work/" className="ow-textlink">
                All client stories
                <Arrow />
              </Link>
            </div>
            <ul className="ow-related">
              {related.map(({ c, p }, n) => (
                <li key={c.slug} data-sv-reveal style={i(n)}>
                  <Link href={`/our-work/${c.slug}/`} className="ow-card ow-card--story">
                    <span className="ow-card__meta">
                      {sectorName(p?.sector ?? null)} · {c.region}
                    </span>
                    <span className="ow-card__client">{c.client}</span>
                    <span className="ow-card__line">{c.summary ?? c.featuredSolution}</span>
                    <Arrow />
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      <SvClosing
        heading="Plan your next change."
        accent="next change"
        body="Tell us what you are planning. We will put you in touch with a consultant who has done similar work."
        secondary={{ label: "See all client stories", href: "/our-work/" }}
      />
    </>
  );
}
