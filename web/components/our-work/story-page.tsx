import type { CSSProperties } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { SvClosing } from "@/components/services-v1/parts";
import { SvMotion } from "@/components/services-v1/sv-motion";
import { Explainer, isExplainer } from "@/components/explainers/explainer";
import { StoryRows } from "@/components/our-work/story-rows";
import { ATTRIBUTION_LABELS } from "@/content/evidence";
import { publicCaseStudies, type CaseStudy } from "@/content/case-studies";
import { ourWorkCopy, pillars, rowMeta, sectorName, storyPlacement } from "@/content/our-work";
import "@/components/services-v1/services-v1.css";
import "@/components/insights-v1/insights-v1.css";
import "@/components/our-work/our-work.css";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
const t = ourWorkCopy.story;

/**
 * One client story (refined 16 Dec 2026), set like an Insights article so the two read as one
 * site: a navy, text-only header with the client, one line on the work and the facts in a row;
 * then a single reading column with background, what we did, the engagements of an account story,
 * any sourced figures and the result; three more stories as rows; the closing band. No images,
 * kickers, numbered lists or scroll fade-ins.
 */
export function StoryPage({ study }: { study: CaseStudy }) {
  const place = storyPlacement(study.slug);
  const pillar = place ? pillars.find((p) => p.id === place.pillar) : undefined;
  const facts = [
    { label: "Industry", value: place ? sectorName(place.sector) : undefined },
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

  return (
    <>
      <SvMotion />
      <section
        aria-labelledby="sv-hero-title"
        className="sv sv--navy sv-hero iv-hero iv-hero--article ow-story-hero"
        data-theme="dark"
      >
        <span aria-hidden className="sv-hero__glow" />
        <span aria-hidden className="sv-hero__dots" />
        <Container>
          <div className="iv-article-head">
            <nav aria-label="Breadcrumb" className="sv-enter" style={d(150)}>
              <ol className="sv-crumbs">
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li>
                  <Link href="/our-work/">Our work</Link>
                </li>
              </ol>
            </nav>
            <h1 id="sv-hero-title" className="iv-article-head__title sv-enter" style={d(250)}>
              {study.client}
            </h1>
            <p className="iv-article-head__stand sv-enter" style={d(400)}>
              {study.summary ?? study.featuredSolution}
            </p>
            <dl className="iv-article-head__meta ow-facts sv-enter" style={d(520)}>
              {pillar ? (
                <div>
                  <dt>Service</dt>
                  <dd>
                    <Link href={pillar.href}>{pillar.name}</Link>
                  </dd>
                </div>
              ) : null}
              {facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      <section aria-label="Client story" className="sv iv-body ow-body">
        <Container>
          <div className="iv-prose">
            <h2 className="iv-prose__h2 ow-first">{t.background}</h2>
            <p>{study.scenario}</p>

            <h2 className="iv-prose__h2">{t.did}</h2>
            <ul className="ow-list-plain">
              {study.benefits.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            {study.solution.length ? (
              <>
                <h3 className="ow-h3">{t.scope}</h3>
                <ul className="ow-scope">
                  {study.solution.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </>
            ) : null}

            {study.chapters?.length ? (
              <>
                <h2 className="iv-prose__h2">{t.engagements}</h2>
                <ol className="ow-chapters">
                  {study.chapters.map((ch) => (
                    <li key={ch.title}>
                      <h3 className="ow-chapters__title">{ch.title}</h3>
                      {ch.when ? <p className="ow-chapters__when">{ch.when}</p> : null}
                      <p>{ch.body}</p>
                    </li>
                  ))}
                </ol>
              </>
            ) : null}

            {study.metrics?.length ? (
              <>
                <h2 className="iv-prose__h2">{t.figures}</h2>
                <ul className="ow-figures">
                  {study.metrics.map((m) => (
                    <li key={m.value + m.of}>
                      <span className="ow-figures__value">{m.value}</span>
                      <span className="ow-figures__text">
                        {m.of}
                        <span>
                          {m.window}. {ATTRIBUTION_LABELS[m.attribution].label}.
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}

            {study.outcome ? (
              <>
                <h2 className="iv-prose__h2">{t.result}</h2>
                <p>{study.outcome}</p>
                <h3 className="ow-h3">{t.how}</h3>
                <p>{study.differentiator}</p>
              </>
            ) : (
              <>
                <h2 className="iv-prose__h2">{t.how}</h2>
                <p>{study.differentiator}</p>
              </>
            )}
          </div>
        </Container>
      </section>

      {study.diagram && isExplainer(study.diagram) ? <Explainer spec={study.diagram} tone="subtle" /> : null}

      {related.length ? (
        <section aria-labelledby="ow-related" className="sv sv--off">
          <Container>
            <div className="sv-head sv-head--split">
              <h2 id="ow-related" className="sv-h2">
                {t.more}
              </h2>
              <p className="sv-lede">
                <Link href="/our-work/" className="iv-link">
                  {t.all}
                </Link>
              </p>
            </div>
            <StoryRows
              items={related.map(({ c, p }) => ({
                key: c.slug,
                client: c.client,
                line: c.summary ?? c.featuredSolution,
                meta: p ? rowMeta(p.sector, p.pillar, c.region) : [c.region],
                href: `/our-work/${c.slug}/`,
              }))}
            />
          </Container>
        </section>
      ) : null}

      <SvClosing
        heading="Discuss a project like this."
        accent="a project like this"
        body="Tell us about the systems, users and business requirements involved in your programme. We will connect you with a consultant experienced in similar work."
        secondary={null}
      />
    </>
  );
}
