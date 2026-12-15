import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Arrow, SvClosing, SvHero } from "@/components/services-v1/parts";
import { SvMotion } from "@/components/services-v1/sv-motion";
import { PartnershipsBand } from "@/components/home-v1/partnerships-band";
import { MarkField } from "@/components/about-v1/mark-field";
import { WhereMap } from "@/components/about-v1/where-map";
import { aboutClosing, aboutHero, aboutHow, aboutLeaders, aboutWhere, aboutWho } from "@/content/about-v1";
import { aboutMapDots, aboutMapPins } from "@/content/about-map";
import type { Leader } from "@/content/types";
import "@/components/services-v1/services-v1.css";
import "@/components/home-v1/home-v1.css";
import "@/components/about-v1/about-v1.css";

/**
 * About (v1, December 2026). The approved About structure: who we are, how we work, partners,
 * leadership, where we are; then the closing band.
 *
 * Grounds: navy hero -> white -> off-white -> navy partners -> white leadership -> navy map ->
 * navy close. No photographs anywhere. Two authored moments only: the mark assembling in the hero
 * and the map drawing itself; everything else is a single soft rise as it enters.
 */
export function AboutPage({ leaders }: { leaders: Leader[] }) {
  const map = aboutMapDots();
  const pins = aboutMapPins();
  const centres = pins.filter((p) => p.kind === "centre");
  const offices = pins.filter((p) => p.kind === "office");
  const i = (n: number) => ({ "--i": n }) as CSSProperties;

  return (
    <>
      <SvMotion />
      <SvHero
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        h1={aboutHero.h1}
        accent={aboutHero.accent}
        sub={aboutHero.sub}
        live={<MarkField />}
        className="av-hero"
        actions={
          <>
            <Link href="/contact/" className="sv-btn sv-btn--primary">
              Plan your next change
            </Link>
            <Link href="/careers/" className="sv-btn sv-btn--secondary">
              Join us
            </Link>
          </>
        }
      />

      {/* WHO WE ARE: the statement, the fact sheet, the three practices */}
      <section aria-labelledby="av-who" className="sv av-who">
        <Container>
          <div className="av-split" data-sv-reveal>
            <h2 id="av-who" className="sv-h2">
              {aboutWho.heading}
            </h2>
            <p className="av-statement">{aboutWho.body}</p>
          </div>
          <dl className="av-facts" data-sv-reveal aria-label="In2IT EBS at a glance">
            {aboutWho.facts.map((f, n) => (
              <div key={f.label} className="av-fact" style={i(n)}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
          <ul className="av-pillars" aria-label="Our three practices">
            {aboutWho.pillars.map((p, n) => (
              <li key={p.name} data-sv-reveal style={i(n)}>
                <Link href={p.href} className="av-pillar">
                  <span className="av-pillar__name">{p.name}</span>
                  <span className="av-pillar__line">{p.line}</span>
                  <Arrow />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* HOW WE WORK */}
      <section aria-labelledby="av-how" className="sv sv--off av-how">
        <Container className="av-split av-split--top">
          <h2 id="av-how" className="sv-h2 av-sticky" data-sv-reveal>
            {aboutHow.heading}
          </h2>
          <ol className="av-how__list">
            {aboutHow.items.map((item) => (
              <li key={item.title} className="av-how__item" data-sv-reveal>
                <h3 className="sv-h3">{item.title}</h3>
                <p className="sv-body">{item.body}</p>
                {item.link ? (
                  <Link href={item.link.href} className="av-u av-how__link">
                    {item.link.label}
                  </Link>
                ) : null}
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <PartnershipsBand />

      {/* LEADERSHIP: portrait, name, role, a bio on open. Portraits kept as supplied (owner, 15 Dec
          2026: the one exception to the no-photographs rule). */}
      <section aria-labelledby="av-leaders" className="sv av-leaders" id="leadership">
        <Container className="av-split av-split--top">
          <h2 id="av-leaders" className="sv-h2 av-sticky" data-sv-reveal>
            {aboutLeaders.heading}
          </h2>
          <ul className="av-roster">
            {leaders.map((leader) => (
              <li key={leader.slug} data-sv-reveal>
                <details className="av-leader">
                  <summary>
                    {leader.photo ? (
                      <Image
                        src={leader.photo}
                        alt=""
                        width={112}
                        height={112}
                        sizes="(min-width: 768px) 112px, 72px"
                        className="av-leader__photo"
                      />
                    ) : null}
                    <span className="av-leader__name">{leader.name}</span>
                    <span className="av-leader__title">{leader.title}</span>
                    <span className="av-leader__toggle" aria-hidden>
                      <svg
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      >
                        <path d="M4 10h12" />
                        <path className="av-leader__vert" d="M10 4v12" />
                      </svg>
                    </span>
                  </summary>
                  <div className="av-leader__bio">
                    {leader.bio.split(/\n\n+/).map((para) => (
                      <p key={para.slice(0, 24)}>{para}</p>
                    ))}
                    {leader.linkedin ? (
                      <a href={leader.linkedin} className="av-u" target="_blank" rel="noopener noreferrer">
                        LinkedIn<span className="sr-only"> profile of {leader.name} (opens in a new tab)</span>
                      </a>
                    ) : null}
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* WHERE WE ARE */}
      <section aria-labelledby="av-where" className="sv sv--navy av-where" id="footprint" data-theme="dark">
        <Container>
          <div className="av-split" data-sv-reveal>
            <h2 id="av-where" className="sv-h2">
              {aboutWhere.heading}
            </h2>
            <p className="av-statement av-statement--navy">{aboutWhere.body}</p>
          </div>
          <div className="av-where__grid">
            <div className="av-places" data-sv-reveal>
              <div>
                <h3 className="av-places__label">
                  <span className="av-key av-key--centre" aria-hidden />
                  {aboutWhere.centresLabel}
                </h3>
                <ul>
                  {centres.map((p) => (
                    <li key={p.city}>
                      {p.city}
                      {p.note ? <span> {p.note}</span> : null}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="av-places__label">
                  <span className="av-key av-key--office" aria-hidden />
                  {aboutWhere.officesLabel}
                </h3>
                <ul>
                  {offices.map((p) => (
                    <li key={p.city}>{p.city}</li>
                  ))}
                </ul>
              </div>
              <Link href={aboutWhere.more.href} className="av-u av-places__more">
                {aboutWhere.more.label}
              </Link>
            </div>
            <WhereMap cols={map.cols} rows={map.rows} hex={map.hex} aspect={map.aspect} pins={pins} />
          </div>
        </Container>
      </section>

      <SvClosing
        heading={aboutClosing.heading}
        accent={aboutClosing.accent}
        body={aboutClosing.body}
        secondary={aboutClosing.secondary}
      />
    </>
  );
}
