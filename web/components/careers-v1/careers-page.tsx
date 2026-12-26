import type { CSSProperties } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Arrow, SvClosing } from "@/components/services-v1/parts";
import { SvMotion } from "@/components/services-v1/sv-motion";
import { ShowcaseHero } from "@/components/showcase/showcase-hero";
import { RoleDeck } from "@/components/careers-v1/role-deck";
import { RolesList } from "@/components/careers-v1/roles-list";
import { ValuesLit } from "@/components/careers-v1/values-lit";
import type { Role } from "@/components/careers-v1/types";
import {
  careersApply,
  careersClosing,
  careersHero,
  careersPractices,
  careersRoles,
  careersValues,
  careersWork,
} from "@/content/careers-v1";
import { social } from "@/content/site";
import "@/components/services-v1/services-v1.css";
import "@/components/about-v1/about-v1.css";
import "@/components/careers-v1/careers-v1.css";

/**
 * Careers (v1, December 2026). One page in place of the old hub, Our culture, Events and
 * Current openings: the roles open today, why people work here, our values, the practices
 * they would join, and how to apply.
 *
 * Grounds: navy hero -> white roles -> off-white working here -> navy values -> white practices
 * -> off-white apply -> navy close. No photographs. Two authored moments: the deck of live roles
 * moving in the hero, and the values lighting as they scroll through; everything else is the
 * site's single soft rise.
 *
 * The roles are Keka's (lib/cms/store.ts getListedOpenings), so `state` says whether the list is
 * live with roles, live and empty, or could not be read.
 */
export function CareersPage({
  roles,
  state,
  portal,
}: {
  roles: Role[];
  state: "live" | "none" | "offline";
  /** The Keka careers portal home, when Keka is configured. */
  portal: string | null;
}) {
  const i = (n: number) => ({ "--i": n }) as CSSProperties;
  const has = roles.length > 0;
  const viaPortal = roles.some((r) => r.external);
  const all = ["", "the open role", "both open roles"][roles.length] || `all ${roles.length} open roles`;

  return (
    <>
      <SvMotion />
      <ShowcaseHero
        page="Careers"
        h1={careersHero.h1}
        accent={careersHero.accent}
        sub={careersHero.sub}
        className="cr-hero"
        actions={
          <>
            <a href="#roles" className="sv-btn sv-btn--primary">
              {has ? `View ${all}` : "View open roles"}
            </a>
            <a href="#apply" className="sv-btn sv-btn--secondary">
              How to apply
            </a>
          </>
        }
      >
        <RoleDeck roles={roles} />
      </ShowcaseHero>

      {/* OPEN ROLES */}
      <section aria-labelledby="cr-roles" className="sv cr-roles-section" id="roles">
        <Container>
          <div className="av-split cr-head" data-sv-reveal>
            <h2 id="cr-roles" className="sv-h2">
              {careersRoles.heading}
            </h2>
            <p className="sv-lede">{careersRoles.body}</p>
          </div>
          {has ? (
            <div data-sv-reveal>
              <RolesList roles={roles} />
              {viaPortal ? <p className="cr-small">{careersRoles.viaPortal}</p> : null}
            </div>
          ) : (
            <div className="cr-empty" data-sv-reveal>
              <p className="cr-empty__title">
                {state === "none" ? careersRoles.none.title : careersRoles.offline.title}
              </p>
              <p className="sv-body">{state === "none" ? careersRoles.none.body : careersRoles.offline.body}</p>
              <div className="cr-empty__links">
                {portal ? (
                  <a href={portal} className="av-u" target="_blank" rel="noopener noreferrer">
                    Our careers portal<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : null}
                <a href={social.linkedin} className="av-u" target="_blank" rel="noopener noreferrer">
                  In2IT EBS on LinkedIn<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </div>
          )}
        </Container>
      </section>

      {/* WORKING HERE */}
      <section aria-labelledby="cr-work" className="sv sv--off">
        <Container className="av-split av-split--top">
          <h2 id="cr-work" className="sv-h2 av-sticky" data-sv-reveal>
            {careersWork.heading}
          </h2>
          <ul className="av-how__list">
            {careersWork.items.map((item) => (
              <li key={item.title} className="av-how__item" data-sv-reveal>
                <h3 className="sv-h3">{item.title}</h3>
                <p className="sv-body">{item.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* VALUES: the scroll-lit moment */}
      <section aria-labelledby="cr-values" className="sv sv--navy cr-values-section" data-theme="dark">
        <Container>
          <ValuesLit id="cr-values" lead={careersValues.lead} values={careersValues.values} />
        </Container>
      </section>

      {/* WHERE YOU COULD WORK: the practices */}
      <section aria-labelledby="cr-practices" className="sv">
        <Container>
          <div className="av-split" data-sv-reveal>
            <h2 id="cr-practices" className="sv-h2">
              {careersPractices.heading}
            </h2>
            <p className="av-statement">{careersPractices.body}</p>
          </div>
          <dl className="av-facts cr-facts" data-sv-reveal aria-label="Our people at a glance">
            {careersPractices.facts.map((f, n) => (
              <div key={f.label} className="av-fact" style={i(n)}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
          <ul className="av-pillars" aria-label="Our three practices">
            {careersPractices.pillars.map((p, n) => (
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

      {/* HOW TO APPLY */}
      <section aria-labelledby="cr-apply" className="sv sv--off" id="apply">
        <Container>
          <h2 id="cr-apply" className="sv-h2" data-sv-reveal>
            {careersApply.heading}
          </h2>
          <ol className="cr-steps">
            {careersApply.steps.map((step, n) => (
              <li key={step.title} className="cr-step" data-sv-reveal style={i(n)}>
                <span className="cr-step__num" aria-hidden>
                  {n + 1}
                </span>
                <h3 className="sv-h3">{step.title}</h3>
                <p className="sv-body">{step.body}</p>
              </li>
            ))}
          </ol>
          <p className="cr-small cr-apply__note" data-sv-reveal>
            {careersApply.note}
          </p>
        </Container>
      </section>

      <SvClosing
        heading={careersClosing.heading}
        accent={careersClosing.accent}
        body={careersClosing.body}
        primary={{ label: "View open roles", href: "#roles" }}
        secondary={{ label: "Follow us on LinkedIn", href: social.linkedin }}
      />
    </>
  );
}
