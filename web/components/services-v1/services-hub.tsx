import type { CSSProperties } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { servicesHub as hub } from "@/content/services-v1/hub";
import { Arrow, SvClosing, Words } from "@/components/services-v1/parts";
import { SvMotion } from "@/components/services-v1/sv-motion";
import { AdvisoryHero } from "@/components/services-v1/advisory-hero";
import { PlatformsHero } from "@/components/services-v1/platforms-hero";
import { NeuralHero } from "@/components/services-v1/neural-hero";
import "@/components/services-v1/services-v1.css";

const LIVE = { course: AdvisoryHero, core: PlatformsHero, neural: NeuralHero };

const i = (n: number) => ({ "--i": n }) as CSSProperties;

/**
 * The Services hub (v1, 16 December 2026), on the same templates as the pillar pages it leads to.
 *
 * Hero: the three practices as doors, each running its own pillar's live drawing (the course, the
 * platform core, the neural layers), so the page shows what each practice is before a word of it
 * is read. Then every service under its practice, the Fast tracks, and the closing. The accent word
 * in the hero is upright, as on the homepage (owner, 16 Dec 2026).
 */
export function ServicesHub() {
  const words = hub.h1.split(" ").length;
  return (
    <>
      <SvMotion />
      <section aria-labelledby="sv-hero-title" className="sv sv--navy sv-hero sv-hero--hub" data-theme="dark">
        <span aria-hidden className="sv-hero__glow" />
        <span aria-hidden className="sv-hero__dots" />
        <Container className="sv-hub">
          <nav aria-label="Breadcrumb" className="sv-enter" style={{ "--d": "150ms" } as CSSProperties}>
            <ol className="sv-crumbs">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <span aria-current="page">Services</span>
              </li>
            </ol>
          </nav>
          <div className="sv-hub__head">
            <h1 id="sv-hero-title" className="sv-h1" aria-label={hub.h1}>
              <Words text={hub.h1} accent={hub.accent} />
            </h1>
            <div className="sv-hub__aside">
              <div className="sv-hero__actions sv-enter" style={{ "--d": `${380 + words * 55}ms` } as CSSProperties}>
                <Link href="/contact/" className="sv-btn sv-btn--primary">
                  Plan your next change
                </Link>
                <Link href="/our-work/" className="sv-btn sv-btn--secondary">
                  See our work
                </Link>
              </div>
            </div>
          </div>
          <ul className="sv-doors" aria-label="Our three practices">
            {hub.practices.map((p, n) => {
              const Live = LIVE[p.visual];
              return (
                <li key={p.href} className="sv-enter" style={{ "--d": `${620 + n * 90}ms` } as CSSProperties}>
                  <Link href={p.href} className="sv-door">
                    <span className="sv-door__visual" aria-hidden>
                      <Live />
                    </span>
                    <span className="sv-door__text">
                      <span className="sv-door__name">{p.name}</span>
                      <span className="sv-door__line">{p.line}</span>
                    </span>
                    <span className="sv-door__foot">
                      <span>
                        {p.services.length} {p.services.length === 1 ? "service" : "services"}
                      </span>
                      <Arrow />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="sv-all" className="sv">
        <Container>
          <div className="sv-head" data-sv-reveal>
            <h2 id="sv-all" className="sv-h2">
              {hub.catalogue.heading}
            </h2>
          </div>
          <div className="sv-catalog">
            {hub.practices.map((p, n) => (
              <section
                key={p.href}
                aria-labelledby={`sv-all-${n}`}
                className="sv-catalog__col"
                data-sv-reveal
                style={i(n)}
              >
                <h3 id={`sv-all-${n}`} className="sv-catalog__head">
                  <Link href={p.href}>
                    <span>{p.name}</span>
                    <Arrow />
                  </Link>
                </h3>
                <ul className="sv-catalog__list">
                  {p.services.map((s) => (
                    <li key={s.href}>
                      <Link href={s.href} className="sv-catalog__item">
                        <span className="sv-catalog__name">
                          <span>{s.name}</span>
                        </span>
                        <span className="sv-catalog__body">{s.body}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="sv-tracks" className="sv sv--off">
        <Container>
          {/* what Fast tracks are, set directly under the heading (owner, 16 Dec 2026) */}
          <div className="sv-head" data-sv-reveal>
            <h2 id="sv-tracks" className="sv-h2">
              {hub.tracks.heading}
            </h2>
            <p className="sv-lede">{hub.tracks.lede}</p>
          </div>
          <ol className="sv-index sv-index--tracks">
            {hub.tracks.items.map((item, n) => (
              <li key={item.href} data-sv-reveal style={i(n)}>
                <Link href={item.href} className="sv-index__row">
                  <span className="sv-index__name">{item.name}</span>
                  <span className="sv-index__body">{item.body}</span>
                  <span className="sv-index__term">{item.term}</span>
                  <Arrow />
                </Link>
              </li>
            ))}
          </ol>
          <Link href={hub.tracks.more.href} className="sv-more sv-more--after">
            {hub.tracks.more.label}
            <Arrow />
          </Link>
        </Container>
      </section>

      <SvClosing
        heading={hub.closing.heading}
        accent={hub.closing.accent}
        body={hub.closing.body}
        primary={hub.closing.primary}
      />
    </>
  );
}
