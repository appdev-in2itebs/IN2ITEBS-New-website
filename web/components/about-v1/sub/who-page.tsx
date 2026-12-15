import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Arrow, SvClosing } from "@/components/services-v1/parts";
import { SvMotion } from "@/components/services-v1/sv-motion";
import { AboutMore, SubHead, SubHero } from "@/components/about-v1/sub/parts";
import { aboutWho } from "@/content/about-v1";
import { whoClosing, whoHero, whoIndustries, whoPractices, whoProfile } from "@/content/about-sub";
import { industriesV1 } from "@/content/industries-v1";
import { pillarStills } from "@/content/home-v1";
import { advisoryPillar } from "@/content/services-v1/advisory";
import { enterprisePlatformsPillar } from "@/content/services-v1/enterprise-platforms";
import { digitalDataAiPillar } from "@/content/services-v1/digital-data-ai";

/**
 * Who we are (v1, December 2026): the company profile. The About hub tells the story in brief;
 * this page is the reference a buyer, a bid team or a new colleague comes back to: the registered
 * facts, every service by practice, and the industries we publish work for.
 *
 * Grounds: navy hero -> white profile -> navy practices (the pillar stills are cut to sit on the
 * navy) -> white industries -> off-white index -> navy close.
 */
const PILLARS = [advisoryPillar, enterprisePlatformsPillar, digitalDataAiPillar] as const;

export function WhoPage() {
  const i = (n: number) => ({ "--i": n }) as CSSProperties;
  return (
    <>
      <SvMotion />
      <SubHero page="who" h1={whoHero.h1} accent={whoHero.accent} sub={whoHero.sub} />

      {/* COMPANY PROFILE: the facts, grouped, as a register */}
      <section aria-labelledby="as-profile" className="sv as-profile">
        <Container>
          <SubHead id="as-profile" heading={whoProfile.heading} body={whoProfile.body} />
          <div className="as-profile__grid">
            {whoProfile.groups.map((group, n) => (
              <div key={group.title} className="as-profile__group" data-sv-reveal style={i(n)}>
                <h3 className="as-profile__title">{group.title}</h3>
                <dl className={group.figures ? "as-profile__rows as-profile__rows--figures" : "as-profile__rows"}>
                  {group.rows.map((row) => (
                    <div key={row.label} className="as-profile__row">
                      <dt>{row.label}</dt>
                      <dd>
                        <span className="as-profile__value">{row.value}</span>
                        {row.note ? <span className="as-profile__note">{row.note}</span> : null}
                      </dd>
                    </div>
                  ))}
                </dl>
                {group.link ? (
                  <Link href={group.link.href} className="as-link">
                    {group.link.label}
                    <Arrow />
                  </Link>
                ) : null}
              </div>
            ))}
          </div>
          <p className="as-note">{whoProfile.reviewed}</p>
        </Container>
      </section>

      {/* THREE PRACTICES: each pillar's still, its line and every service in it */}
      <section aria-labelledby="as-practices" className="sv sv--navy as-practices" data-theme="dark">
        <Container>
          <SubHead id="as-practices" heading={whoPractices.heading} body={whoPractices.body} />
          <ul className="as-practices__grid">
            {PILLARS.map((pillar, n) => {
              const meta = aboutWho.pillars[n];
              const still = pillarStills[pillar.slug as keyof typeof pillarStills];
              return (
                <li key={pillar.slug} className="as-practice" data-sv-reveal style={i(n)}>
                  <Link href={meta.href} className="as-practice__head">
                    <span className="as-practice__still">
                      <Image
                        src={still.square}
                        alt=""
                        width={640}
                        height={640}
                        sizes="(min-width: 1024px) 26vw, 70vw"
                      />
                    </span>
                    <span className="as-practice__name">
                      {meta.name}
                      <Arrow />
                    </span>
                  </Link>
                  <p className="as-practice__line">{meta.line}</p>
                  <ul className="as-practice__services" aria-label={`${meta.name} services`}>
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

      {/* NINE INDUSTRIES */}
      <section aria-labelledby="as-industries" className="sv as-industries">
        <Container>
          <SubHead id="as-industries" heading={whoIndustries.heading} body={whoIndustries.body} />
          <ul className="as-industries__grid">
            {industriesV1.sectors.items.map((s, n) => (
              <li key={s.slug} data-sv-reveal style={i(n % 3)}>
                <Link href={`/industries/${s.slug}/`} className="as-industry">
                  <span className="as-industry__name">{s.name}</span>
                  <span className="as-industry__line">{s.line}</span>
                  <Arrow />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <AboutMore current="who" />
      <SvClosing heading={whoClosing.heading} accent={whoClosing.accent} body={whoClosing.body} />
    </>
  );
}
