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
    "How In2IT EBS prices fixed-scope projects and managed services, and how responsibilities are divided between both parties under each model.",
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
 *
 * COPY: rewritten 26 Dec 2026 with the six Fast track pages, in the register described in
 * content/services-v1/fast-tracks.ts. The hero and closing lines are the owner's (19 Dec 2026).
 */

const i = (n: number) => ({ "--i": n }) as CSSProperties;

const models = [
  {
    name: "Fixed-scope projects",
    when: "We use this model for work that can be specified before it starts, such as an implementation with a defined set of modules, a migration of a known estate, an assessment or a defined build.",
    weCarry: [
      "The estimate, including any extra cost if we have misjudged the effort",
      "Rework caused by our own defects, within the agreed quality gates",
      "The delivery plan and the project team, including replacing team members when necessary",
    ],
    youCarry: [
      "Decisions within the timescales in the plan, as a late decision moves the delivery date",
      "Changes to what was agreed, managed through change control",
    ],
    youSupply: [
      "A business owner with the authority to make decisions",
      "Environments and access on the planned dates",
      "Subject matter experts for the hours agreed in the plan",
    ],
  },
  {
    name: "Managed services",
    when: "This model applies to continuous work that is measured by availability and response times, such as application management, support and operations.",
    weCarry: [
      "Contracted service levels, with service credits if we miss them",
      "Access to the skills you need, including those required only a few times a year",
      "Continuity of the team and its knowledge of your systems",
    ],
    youCarry: [
      "The cost of volumes above the agreed range, reported monthly",
      "Changes to your systems that affect the work, such as new modules, entities or integrations",
    ],
    youSupply: [
      "A named service owner",
      "Access, environments and standing approvals for the runbook",
      "Advance notice of changes to your systems",
    ],
  },
];

const terms = [
  {
    title: "Change requests",
    body: "A change request covers work outside the scope agreed at signature. If we have underestimated the effort, we absorb the cost. If your requirements change, we confirm this in writing, with the contract clause that applies, before the additional work starts.",
  },
  {
    title: "Response and resolution times",
    body: "In a managed service, response and resolution times are paused only while we wait for your approval, access or input. Every pause is recorded in the ticket. Service credits apply if targets are missed for two consecutive months.",
  },
  {
    title: "Shared specialist team",
    body: "Application management is delivered by a shared team of specialists, which gives mid-sized organisations access to skills they would not employ full time. Service levels are contracted separately for each client.",
  },
  {
    title: "Assessments",
    body: "When we propose an assessment first, it has a fixed price and carries no commitment to further work. You own the output, including any finding that nothing should change yet.",
  },
  {
    title: "Projects with an unclear scope",
    body: "If there is not enough information to estimate the work, we suggest a short assessment first and price the main project from its findings.",
  },
];

const caseByCase = [
  {
    title: "Day rates",
    body: "Day rates depend on the scope, so we quote them for a defined piece of work.",
  },
  {
    title: "Outcome-linked and gain-share pricing",
    body: "These models are available for suitable engagements, with the measurement agreed before work starts.",
  },
  {
    title: "Hardware and hosting",
    body: "Infrastructure is priced as a managed operation, and we add no margin to hardware or hosting.",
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
              Our commercial models
            </h2>
          </div>
          <div className="ft-models">
            {models.map((m, n) => (
              <article key={m.name} className="ft-model" data-sv-reveal style={i(n)}>
                <h3 className="ft-model__name">{m.name}</h3>
                <p className="sv-body ft-model__when">{m.when}</p>
                <div className="ft-model__group ft-model__group--ours">
                  <span className="ft-model__label">Our responsibilities</span>
                  <ul>
                    {m.weCarry.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
                <div className="ft-model__group">
                  <span className="ft-model__label">Your responsibilities</span>
                  <ul>
                    {m.youCarry.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
                <div className="ft-model__group">
                  <span className="ft-model__label">What we need from you</span>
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
              Commercial terms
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
              Other pricing arrangements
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
