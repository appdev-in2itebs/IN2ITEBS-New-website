import type { CSSProperties } from "react";
import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd, FaqJsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { SvClosing, SvHero, two } from "@/components/services-v1/parts";
import { SvMotion } from "@/components/services-v1/sv-motion";
import "@/components/services-v1/services-v1.css";
import "@/components/services-v1/fast-tracks.css";

export const metadata = pageMetadata("/services/how-we-price/", {
  title: "How we price",
  description:
    "Our two commercial models, fixed-scope projects and managed services, with what we carry, what you carry and what you supply in each.",
});

/**
 * How we price, on the v1 templates (16 Dec 2026). Linked from the Fast tracks on /services/ and
 * from each Fast track page.
 *
 * Standing decisions carried over from the earlier page: no day rates or rate cards on the public
 * site, and outcome-linked or gain-share pricing is negotiated per deal and not offered here (MD,
 * November 2026). Do not add either without that decision being reversed.
 *
 * The two FAQ answers in content/faqs.ts quote the change-request and assessment lines below word
 * for word; a test checks they still match.
 */

const i = (n: number) => ({ "--i": n }) as CSSProperties;

const models = [
  {
    name: "Fixed-scope projects",
    when: "For work that can be specified before it starts, such as an implementation with a defined module set, a migration of a known estate, an assessment or a defined build.",
    weCarry: [
      "The estimate. If we misjudge the effort, we absorb the cost.",
      "Rework caused by our own defects, within the agreed quality gates.",
      "The delivery plan and the team, including replacing anyone who is not working out.",
    ],
    youCarry: [
      "Decisions within the timescales in the plan. A late decision moves the date.",
      "Changes to what was agreed, handled through change control.",
    ],
    youSupply: [
      "A business owner who can take decisions",
      "Environments and access on the planned dates",
      "Subject matter experts for the hours agreed in the plan",
    ],
  },
  {
    name: "Managed services",
    when: "For continuous work measured by availability and response times, such as application management, support and operations.",
    weCarry: [
      "The service levels, with service credits written into the contract if we miss them.",
      "The right skills when you need them, including those needed only a few times a year.",
      "Continuity of the team and its knowledge of your systems.",
    ],
    youCarry: [
      "Volumes above the agreed range, priced and reported each month.",
      "Changes to the estate that change the work, such as new modules, entities or integrations.",
    ],
    youSupply: [
      "A named service owner",
      "Access, environments and the standing approvals the runbook needs",
      "Notice of estate changes before they happen",
    ],
  },
];

const terms = [
  {
    title: "Change requests are defined in the contract",
    body: "A change request covers work outside what was written down at signature. If we underestimated the effort, that cost is ours. If the requirement changes, we confirm in writing that it is a change, with the clause that applies, before any work on it starts.",
  },
  {
    title: "Service clocks pause only on agreed grounds",
    body: "On a managed service, response and resolution timers pause while we wait on your approval, access or input. Every pause is recorded in the ticket. If targets are missed two months running, service credits apply.",
  },
  {
    title: "A shared specialist pool, with service levels per client",
    body: "Application management runs from a shared pool of specialists, which gives a mid-sized estate access to skills it would not employ full time. Service levels are contracted separately for each client.",
  },
  {
    title: "Assessments are priced on their own",
    body: "Where we propose an assessment first, it has a fixed price and no onward commitment. You own the output, including a finding that nothing should change yet.",
  },
  {
    title: "Unclear scope is assessed before it is priced",
    body: "Where we cannot see enough of the estate to estimate the work, we suggest a short assessment first and price the main work from its findings.",
  },
];

const caseByCase = [
  {
    title: "Day rates",
    body: "Rates depend on scope, so we quote them against a defined piece of work.",
  },
  {
    title: "Outcome-linked and gain-share pricing",
    body: "Available in the right engagement, with the measurement agreed before work starts.",
  },
  {
    title: "Hardware and hosting",
    body: "Infrastructure is priced as a managed operation, with no margin on hardware or hosting.",
  },
];

export default function HowWePricePage() {
  return (
    <>
      <BreadcrumbJsonLd path="/services/how-we-price/" name="How we price" />
      <FaqJsonLd route="/services/how-we-price/" />
      <SvMotion />
      <SvHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services/" }, { label: "How we price" }]}
        h1="Choose a commercial model with responsibilities defined upfront."
        accent="responsibilities defined upfront"
        sub="We deliver fixed-scope projects and managed services. Each contract sets out the work, assumptions, responsibilities and risks assigned to both parties before delivery begins."
        actions={
          <a href="#models" className="sv-btn sv-btn--primary">
            Compare the two models
          </a>
        }
      />

      <section id="models" aria-labelledby="ft-models" className="sv sv--off" style={{ scrollMarginTop: "5rem" }}>
        <Container>
          <div className="sv-head" data-sv-reveal>
            <h2 id="ft-models" className="sv-h2">
              Two commercial models
            </h2>
          </div>
          <div className="ft-models">
            {models.map((m, n) => (
              <article key={m.name} className="ft-model" data-sv-reveal style={i(n)}>
                <h3 className="ft-model__name">{m.name}</h3>
                <p className="sv-body ft-model__when">{m.when}</p>
                <div className="ft-model__group ft-model__group--ours">
                  <span className="ft-model__label">What we carry</span>
                  <ul>
                    {m.weCarry.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
                <div className="ft-model__group">
                  <span className="ft-model__label">What you carry</span>
                  <ul>
                    {m.youCarry.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
                <div className="ft-model__group">
                  <span className="ft-model__label">What you supply</span>
                  <ul>
                    {m.youSupply.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="ft-terms-h" className="sv sv--navy" data-theme="dark">
        <Container className="sv-split">
          <div className="sv-sticky" data-sv-reveal>
            <h2 id="ft-terms-h" className="sv-h2">
              Terms we hold to
            </h2>
          </div>
          <ol className="sv-list">
            {terms.map((t, n) => (
              <li key={t.title} data-sv-reveal>
                <span className="sv-list__num" aria-hidden>
                  {two(n + 1)}
                </span>
                <h3 className="sv-h3">{t.title}</h3>
                <p className="sv-body">{t.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="ft-case" className="sv">
        <Container className="sv-split">
          <div className="sv-sticky" data-sv-reveal>
            <h2 id="ft-case" className="sv-h2">
              Agreed case by case
            </h2>
          </div>
          <ul className="sv-list ft-plain">
            {caseByCase.map((t) => (
              <li key={t.title} data-sv-reveal>
                <h3 className="sv-h3">{t.title}</h3>
                <p className="sv-body">{t.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <SvClosing
        heading="Discuss the right commercial model."
        accent="commercial model"
        body="Tell us what needs to change, what is already defined and where you need flexibility. We will explain the commercial model that best fits the work."
      />
    </>
  );
}
