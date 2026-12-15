import type { CSSProperties } from "react";
import { Container } from "@/components/ui/container";
import { SvClosing } from "@/components/services-v1/parts";
import { SvMotion } from "@/components/services-v1/sv-motion";
import { AboutMore, SubHead, SubHero } from "@/components/about-v1/sub/parts";
import { RegisterShape, type ShapeColumn } from "@/components/about-v1/sub/register-shape";
import { RegisterBoard } from "@/components/about-v1/sub/register-board";
import {
  capabilities,
  capabilityExpires,
  capabilityOwner,
  capabilityReviewed,
  longDate,
  STATUS_LABELS,
  type CapabilityStatus,
} from "@/content/capability-status";
import { standClosing, standHero, standRegister, standUpkeep, standUse, standWhy } from "@/content/about-sub";

/**
 * Where we stand (v1, December 2026). The page that keeps the positioning honest: every capability
 * with one of four statuses, the gaps printed beside the strengths. Read the rules at the top of
 * content/capability-status.ts before editing: a stale register is worse than none.
 *
 * Deliberately not in the main navigation. A buyer arrives here from a service page or from
 * Credentials, at the moment they are weighing a specific claim.
 *
 * Grounds: navy hero (the register as a shape) -> white why -> off-white statuses -> white
 * register -> off-white uses -> navy upkeep -> off-white index -> navy close.
 */
const ORDER: CapabilityStatus[] = ["delivered", "partner", "building", "ahead"];

export function StandPage({ feed }: { feed: { path: string; line: string; label: string } }) {
  const count = (s: CapabilityStatus) => capabilities.filter((c) => c.status === s).length;
  const columns: ShapeColumn[] = ORDER.map((s) => ({ status: s, count: count(s), label: STATUS_LABELS[s].label }));
  const labels = Object.fromEntries(ORDER.map((s) => [s, STATUS_LABELS[s].label])) as Record<CapabilityStatus, string>;
  const i = (n: number) => ({ "--i": n }) as CSSProperties;

  return (
    <>
      <SvMotion />
      <SubHero
        page="stand"
        h1={standHero.h1}
        accent={standHero.accent}
        sub={standHero.sub}
        visual={<RegisterShape columns={columns} />}
        className="as-hero--long as-hero--shape"
      />

      {/* WHY WE PUBLISH THIS */}
      <section aria-labelledby="as-why" className="sv as-why">
        <Container>
          <div className="as-alliances__grid">
            <h2 id="as-why" className="sv-h2" data-sv-reveal>
              {standWhy.heading}
            </h2>
            <div className="as-alliances__body">
              {standWhy.body.map((p, n) => (
                <p key={n} className="as-alliances__line" data-sv-reveal style={i(n)}>
                  {p}
                </p>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* THE FOUR STATUSES */}
      <section aria-labelledby="as-statuses" className="sv sv--off as-statuses">
        <Container>
          <SubHead id="as-statuses" heading="Four statuses." body={standWhy.strict} />
          <dl className="as-legend">
            {ORDER.map((s, n) => (
              <div key={s} className="as-legend__item" data-sv-reveal style={i(n)}>
                <dt>
                  <span className={`as-sglyph as-sglyph--${s} as-sglyph--lg`} aria-hidden />
                  <span className="as-legend__count">{count(s)}</span>
                  <span className="as-legend__label">{STATUS_LABELS[s].label}</span>
                </dt>
                <dd>{STATUS_LABELS[s].meaning}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* THE REGISTER */}
      <section aria-labelledby="as-register" className="sv as-register-sec">
        <Container>
          <SubHead id="as-register" heading={standRegister.heading}>
            <p className="sv-lede">
              Last checked against delivery evidence on {longDate(capabilityReviewed)}. A line changes when the evidence
              changes, not when the wording does.
            </p>
          </SubHead>
          <RegisterBoard
            rows={capabilities}
            order={ORDER}
            labels={labels}
            allLabel={standRegister.all}
            groupLabel={standRegister.filterLabel}
          />
          <p className="as-note">
            {feed.line}{" "}
            <a href={feed.path} className="as-inline">
              {feed.label}
            </a>
            .
          </p>
        </Container>
      </section>

      {/* THREE WAYS TO USE IT */}
      <section aria-labelledby="as-use" className="sv sv--off as-use">
        <Container>
          <SubHead id="as-use" heading={standUse.heading} />
          <ul className="as-use__grid">
            {standUse.items.map((item, n) => (
              <li key={item.title} className="as-use__item" data-sv-reveal style={i(n)}>
                <h3 className="as-use__title">{item.title}</h3>
                <p className="sv-body">{item.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* UPKEEP: two fixed dates, never a countdown */}
      <section aria-labelledby="as-upkeep" className="sv sv--navy as-upkeep" data-theme="dark">
        <Container>
          <div className="as-upkeep__grid">
            <h2 id="as-upkeep" className="sv-h2" data-sv-reveal>
              {standUpkeep.heading}
            </h2>
            <div data-sv-reveal>
              <dl className="as-upkeep__dates">
                <div>
                  <dt>{standUpkeep.checked}</dt>
                  <dd>{longDate(capabilityReviewed)}</dd>
                </div>
                <div>
                  <dt>{standUpkeep.stops}</dt>
                  <dd>{longDate(capabilityExpires)}</dd>
                </div>
              </dl>
              <p className="sv-body as-upkeep__body">{standUpkeep.body}</p>
              <p className="sv-body as-upkeep__body">{capabilityOwner} owns the check.</p>
              <p className="as-note">
                The whole register, with its dates, is also published as JSON at{" "}
                <a href={feed.path} className="as-inline">
                  {feed.path}
                </a>
                . No key, no rate limit.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <AboutMore current="stand" />
      <SvClosing
        heading={standClosing.heading}
        accent={standClosing.accent}
        body={standClosing.body}
        secondary={{ label: "Credentials", href: "/about/credentials/" }}
      />
    </>
  );
}
