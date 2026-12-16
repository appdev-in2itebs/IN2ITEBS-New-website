import type { CSSProperties } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Arrow, SvClosing } from "@/components/services-v1/parts";
import { SvMotion } from "@/components/services-v1/sv-motion";
import { AboutMore, SubHead, SubHero } from "@/components/about-v1/sub/parts";
import { ConvergeStory, HeroPieces, PieceMarker } from "@/components/about-v1/sub/converge";
import { aboutWho } from "@/content/about-v1";
import { whoBelief, whoClosing, whoCommitments, whoCompany, whoHero, whoPractices } from "@/content/about-sub";
import { advisoryPillar } from "@/content/services-v1/advisory";
import { enterprisePlatformsPillar } from "@/content/services-v1/enterprise-platforms";
import { digitalDataAiPillar } from "@/content/services-v1/digital-data-ai";
import "@/components/about-v1/who-v1.css";

/**
 * Who we are (v2, 16 December 2026): what the firm stands for, then the company behind it.
 *
 * The page leads with the point of view, Converged intelligence, as four convictions read against
 * the brand device (The Converge: the mark's four pieces settle into place one by one). The three
 * practices follow, each with how it applies the view; then what clients can hold us to; then the
 * registered facts, kept short because Where we operate and Awards carry the detail.
 *
 * Grounds: navy hero -> white convictions -> navy practices -> off-white commitments -> white
 * company -> off-white index -> navy close. No photographs (owner, 14 December).
 */
const PILLARS = [advisoryPillar, enterprisePlatformsPillar, digitalDataAiPillar] as const;

export function WhoPage() {
  const i = (n: number) => ({ "--i": n }) as CSSProperties;
  return (
    <>
      <SvMotion />
      <SubHero page="who" h1={whoHero.h1} accent={whoHero.accent} sub={whoHero.sub}
        visual={<HeroPieces />}
        className="wy-hero"
      />

      {/* CONVERGED INTELLIGENCE: four convictions, read against the mark assembling */}
      <section aria-labelledby="wy-belief" className="sv wy-belief-section">
        <Container>
          <SubHead id="wy-belief" heading={whoBelief.heading} body={whoBelief.body} />
          <ConvergeStory items={whoBelief.items} />
        </Container>
      </section>

      {/* THE THREE PRACTICES: how each applies the view, and every service in it */}
      <section aria-labelledby="wy-practices" className="sv sv--navy wy-practices" data-theme="dark">
        <Container>
          <SubHead id="wy-practices" heading={whoPractices.heading} body={whoPractices.body} />
          <ul className="wy-practices__grid">
            {PILLARS.map((pillar, n) => {
              const meta = aboutWho.pillars[n];
              return (
                <li key={pillar.slug} className="wy-practice" data-sv-reveal style={i(n)}>
                  <PieceMarker index={n} size={56} />
                  <Link href={meta.href} className="wy-practice__name">
                    {meta.name}
                    <Arrow />
                  </Link>
                  <p className="wy-practice__line">{whoPractices.lines[n]}</p>
                  <ul className="wy-practice__services" aria-label={`${meta.name} services`}>
                    {pillar.services.items.map((s) => (
                      <li key={s.href}>
                        <Link href={s.href}>{s.name}</Link>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* COMMITMENTS: what the view means for a client, in specifics */}
      <section aria-labelledby="wy-commitments" className="sv sv--off wy-commitments">
        <Container>
          <h2 id="wy-commitments" className="sv-h2 wy-commitments__heading" data-sv-reveal>
            {whoCommitments.heading}
          </h2>
          <ul className="wy-commitments__list">
            {whoCommitments.items.map((item, n) => (
              <li key={item.title} className="wy-commitment" data-sv-reveal style={i(n % 2)}>
                <h3 className="sv-h3">{item.title}</h3>
                <p className="sv-body">{item.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* THE COMPANY: the registered facts, as one short register */}
      <section aria-labelledby="wy-company" className="sv wy-company">
        <Container>
          <SubHead id="wy-company" heading={whoCompany.heading} body={whoCompany.body} />
          <dl className="wy-facts" data-sv-reveal>
            {whoCompany.facts.map((f) => (
              <div key={f.label} className="wy-fact">
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
          <p className="as-note">{whoCompany.reviewed}</p>
        </Container>
      </section>

      <AboutMore current="who" />
      <SvClosing heading={whoClosing.heading} accent={whoClosing.accent} body={whoClosing.body} />
    </>
  );
}
