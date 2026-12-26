import type { CSSProperties } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { SvHero } from "@/components/services-v1/parts";
import { SvMotion } from "@/components/services-v1/sv-motion";
import { BriefBuilder } from "@/components/plan-v1/brief-builder";
import { BriefSheet } from "@/components/plan-v1/brief-sheet";
import { HubPicker, type Hub } from "@/components/plan-v1/hub-picker";
import { briefDate, buildBrief, type StoryLite } from "@/lib/brief";
import { planBuilder, planHero, planHubs, planNext } from "@/content/plan-v1";
import "@/components/services-v1/services-v1.css";
import "@/components/plan-v1/plan-v1.css";

/**
 * Plan your next change (/contact/, v1, December 2026), the page behind the header button.
 *
 * Grounds: navy hero -> white brief builder -> off-white "after you send" -> navy hubs. No closing
 * band: the page is the close. Two authored moments: the brief sheet writing itself in as the
 * visitor answers, and the globe turning to the office they pick. The rest is the site's one soft rise.
 */
export function PlanPage({ hubs, stories }: { hubs: Hub[]; stories: StoryLite[] }) {
  const today = briefDate(new Date());
  const example = buildBrief({ change: ["erp", "data"], driver: "growth", start: "quarter", region: "IN" });

  return (
    <>
      <SvMotion />
      <SvHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Plan your next change" }]}
        h1={planHero.h1}
        accent={planHero.accent}
        sub={planHero.sub}
        className="pn-hero"
        live={
          <div className="pn-hero__paper">
            <span className="pn-hero__under" aria-hidden />
            <BriefSheet brief={example} date={today} example links={false} />
          </div>
        }
        actions={
          <>
            <a href={planHero.primary.href} className="sv-btn sv-btn--primary">
              {planHero.primary.label}
            </a>
            <a href={planHero.secondary.href} className="sv-btn sv-btn--secondary">
              {planHero.secondary.label}
            </a>
            <ul className="pn-doors">
              {planHero.doors.map((d) => (
                <li key={d.label}>
                  {d.href.startsWith("/") ? (
                    <Link href={d.href} className="pn-doors__link">
                      {d.label}
                    </Link>
                  ) : (
                    <a href={d.href} className="pn-doors__link">
                      {d.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </>
        }
      />

      {/* THE BRIEF BUILDER */}
      <section aria-labelledby="pn-brief" className="sv pn-brief-section" id="brief">
        <Container>
          <div className="sv-head sv-head--split" data-sv-reveal>
            <h2 id="pn-brief" className="sv-h2">
              {planBuilder.heading}
            </h2>
            <p className="sv-lede">{planBuilder.lede}</p>
          </div>
          <BriefBuilder date={today} stories={stories} />
        </Container>
      </section>

      {/* AFTER YOU SEND */}
      <section aria-labelledby="pn-next" className="sv sv--off pn-next-section">
        <Container>
          <h2 id="pn-next" className="sv-h2 pn-next__heading" data-sv-reveal>
            {planNext.heading}
          </h2>
          <ol className="pn-next" data-sv-reveal>
            {planNext.steps.map((s, i) => (
              <li key={s.title} className="pn-next__step" style={{ "--i": i } as CSSProperties}>
                <span className="pn-next__dot" aria-hidden />
                <h3 className="sv-h3">{s.title}</h3>
                <p className="sv-body">{s.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* THE HUBS */}
      <section aria-labelledby="pn-hubs" className="sv sv--navy pn-hubs-section" data-theme="dark">
        <Container>
          <div className="sv-head sv-head--split" data-sv-reveal>
            <h2 id="pn-hubs" className="sv-h2">
              {planHubs.heading}
            </h2>
            <p className="sv-lede">{planHubs.lede}</p>
          </div>
          <HubPicker hubs={hubs} />
        </Container>
      </section>
    </>
  );
}
