import type { CSSProperties } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import type { PillarPage as Pillar } from "@/content/services-v1/types";
import { Arrow, SvAreas, SvClosing, SvHero, SvPlatformGroups, two } from "@/components/services-v1/parts";
import { SvMotion } from "@/components/services-v1/sv-motion";
import { NeuralHero } from "@/components/services-v1/neural-hero";
import { PlatformsHero } from "@/components/services-v1/platforms-hero";
import { AdvisoryHero } from "@/components/services-v1/advisory-hero";
import "@/components/services-v1/services-v1.css";

const i = (n: number) => ({ "--i": n }) as CSSProperties;

const LIVE = { course: AdvisoryHero, core: PlatformsHero, neural: NeuralHero };

/**
 * The v1 pillar page (Advisory, Enterprise Systems, Digital, Data & AI): hero, the services as an
 * index, where each service fits across a programme (Enterprise Systems shows its business areas
 * there instead, 18 Dec 2026), selected work, standards, closing. Blocks
 * without content are left out. People and Insights wait for content (owner, 13 Dec 2026).
 */
export function PillarPageV1({ page }: { page: Pillar }) {
  const Live = page.heroVisual ? LIVE[page.heroVisual] : null;
  return (
    <>
      <SvMotion />
      <SvHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services/" }, { label: page.name }]}
        h1={page.h1}
        accent={page.accent}
        sub={page.sub}
        object={page.heroObject}
        live={Live ? <Live /> : undefined}
        actions={
          <>
            <Link href="/contact/" className="sv-btn sv-btn--primary">
              Plan your next change
            </Link>
            <Link href="/our-work/" className="sv-btn sv-btn--secondary">
              See our work
            </Link>
          </>
        }
      />

      <section aria-labelledby="sv-services" className="sv">
        <Container>
          <div className="sv-head" data-sv-reveal>
            <h2 id="sv-services" className="sv-h2">
              {page.services.heading}
            </h2>
          </div>
          <ol className="sv-index">
            {page.services.items.map((item, n) => (
              <li key={item.href} data-sv-reveal style={i(n)}>
                <Link href={item.href} className="sv-index__row">
                  <span className="sv-index__num" aria-hidden>
                    {two(n + 1)}
                  </span>
                  <span className="sv-index__name">{item.name}</span>
                  <span className="sv-index__body">{item.body}</span>
                  <Arrow />
                </Link>
              </li>
            ))}
          </ol>
          {page.services.platforms ? (
            <SvPlatformGroups heading={page.services.platforms.heading} groups={page.services.platforms.groups} />
          ) : null}
        </Container>
      </section>

      {page.areas ? (
        <section aria-labelledby="sv-areas" className="sv sv--navy" data-theme="dark">
          <Container>
            <div className={page.areas.intro ? "sv-head sv-head--split" : "sv-head"} data-sv-reveal>
              <h2 id="sv-areas" className="sv-h2">
                {page.areas.heading}
              </h2>
              {page.areas.intro ? <p className="sv-lede">{page.areas.intro}</p> : null}
            </div>
            <SvAreas items={page.areas.items} />
          </Container>
        </section>
      ) : null}

      {page.fit ? (
        <section aria-labelledby="sv-fit" className="sv sv--navy" data-theme="dark">
          <Container>
            <div className="sv-head sv-head--split" data-sv-reveal>
              <h2 id="sv-fit" className="sv-h2">
                {page.fit.heading}
              </h2>
              <p className="sv-lede">{page.fit.intro}</p>
            </div>
            <div className="sv-fit" data-sv-watch>
              <div className="sv-fit__grid" style={{ "--cols": page.fit.phases.length } as CSSProperties}>
                {page.fit.phases.map((phase, n) => (
                  <span
                    key={phase}
                    aria-hidden
                    className="sv-fit__line"
                    style={{ left: `${(n / page.fit!.phases.length) * 100}%` }}
                  />
                ))}
                {page.fit.phases.map((phase) => (
                  <span key={phase} className="sv-fit__phase">
                    {phase}
                  </span>
                ))}
                {page.fit.rows.map((row, n) => (
                  <Link
                    key={row.href}
                    href={row.href}
                    className={row.strong ? "sv-fit__bar sv-fit__bar--strong" : "sv-fit__bar"}
                    style={{ gridColumn: `${row.from + 1} / ${row.to + 1}`, gridRow: n + 2, "--i": n } as CSSProperties}
                  >
                    <span className="sv-fit__label">
                      {row.label}
                      <span className="sv-fit__range">
                        {row.to - row.from === 1
                          ? page.fit!.phases[row.from]
                          : `${page.fit!.phases[row.from]} to ${page.fit!.phases[row.to - 1]}`}
                      </span>
                    </span>
                    <Arrow />
                  </Link>
                ))}
              </div>
            </div>
          </Container>
        </section>
      ) : null}

      {page.work ? (
        <section aria-labelledby="sv-work" className="sv sv--off">
          <Container>
            <div className="sv-head" data-sv-reveal>
              <h2 id="sv-work" className="sv-h2">
                {page.work.heading}
              </h2>
            </div>
            <ul className="sv-work">
              {page.work.items.map((item, n) => (
                <li key={item.href} data-sv-reveal style={i(n % 2)}>
                  <Link href={item.href} className="sv-card">
                    <span className="sv-card__figure">{item.figure}</span>
                    <span className="sv-card__detail">{item.detail}</span>
                    <span className="sv-card__foot">
                      <span>
                        <span className="sv-card__client">{item.client}</span>
                        <span className="sv-card__service">{item.service}</span>
                      </span>
                      <Arrow />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      {page.standards ? (
        <section aria-labelledby="sv-standards" className="sv">
          <Container className="sv-split">
            <div className="sv-sticky" data-sv-reveal>
              <h2 id="sv-standards" className="sv-h2">
                {page.standards.heading}
              </h2>
              {page.standards.note ? <p className="sv-note">{page.standards.note}</p> : null}
            </div>
            <ul className="sv-standards">
              {page.standards.items.map((item, n) => (
                <li key={item.code} data-sv-reveal style={i(n)}>
                  <span className="sv-standards__code">{item.code}</span>
                  <span className="sv-standards__name">{item.name}</span>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      <SvClosing heading={page.closing.heading} accent={page.closing.accent} body={page.closing.body} />
    </>
  );
}
