import { advisoryPillar } from "./advisory";
import { digitalDataAiPillar } from "./digital-data-ai";
import { enterpriseSystemsPillar } from "./enterprise-systems";
import type { PillarPage } from "./types";

/**
 * The Services hub, /services/ (v1, 16 December 2026). Every service name, link and one-liner
 * comes from the three pillar files, so the hub, the pillar pages and the menu say one thing one
 * way. Only the hub's own lines and the Fast tracks live here.
 *
 * Fast tracks: the six named offers of the Services menu, in its order. Their lines and terms are
 * taken from each offer's own page (content/legacy-services.ts and content/ecc-prism-brief.ts):
 * Converged Pulse about 12 weeks, Flow and Momentum about 16 weeks (planned, not promised: owner,
 * 26 Dec 2026), ECC Prism's first stage six weeks, the Estate Review fixed scope, duration and
 * price. No price is shown (MD Office, 4 Dec 2026).
 */

export type HubPractice = {
  name: string;
  href: string;
  /** The live drawing from the pillar's own hero. */
  visual: "course" | "core" | "neural";
  line: string;
  services: { name: string; body: string; href: string }[];
};

const practice = (pillar: PillarPage, visual: HubPractice["visual"], line: string): HubPractice => ({
  name: pillar.name,
  href: `/services/${pillar.slug}/`,
  visual,
  line,
  services: pillar.services.items,
});

export const servicesHub = {
  // V2 COPY (16 Dec 2026): every line below was rewritten to remove AI-sounding phrasing, for the
  // owner's review. The practice lines match the homepage's (content/home-v1.ts glance).
  metaDescription:
    "See every In2IT EBS service, grouped under Advisory, Enterprise Systems, and Digital, Data & AI, and our pre-built Fast track offerings.",
  h1: "Our services",
  // set upright, in colour (owner, 16 Dec 2026: no italics in the hero)
  accent: "services",
  // no line under the heading (owner, 16 Dec 2026): the buttons sit beside it
  practices: [
    practice(
      advisoryPillar,
      "course",
      "We help leadership teams plan a major change, including where AI and data fit in, and design the architecture to deliver it.",
    ),
    practice(
      enterpriseSystemsPillar,
      "core",
      "Our consultants implement and support the systems behind finance, supply chain, manufacturing, sales and HR, including moves from ECC to S/4HANA.",
    ),
    practice(
      digitalDataAiPillar,
      "neural",
      "Our engineers build the AI tools, data platforms and applications that sit alongside your core business systems.",
    ),
  ],
  catalogue: {
    // owner, 16 Dec 2026: "All our services" (it counted them before), with no line under it
    heading: "All our services",
  },
  tracks: {
    heading: "Fast tracks",
    // owner, 26 Dec 2026: say what they are, along the lines of "Supercharge your transformation with
    // our pre-built offerings. Fixed scope with fixed pricing". The menu card says the same (content/nav.ts).
    lede: "Accelerate your transformation with our pre-built offerings, each with a fixed scope and fixed pricing.",
    more: { label: "How we price", href: "/services/how-we-price/" },
    items: [
      {
        name: "ECC Prism",
        body: "An assessment of SAP ECC support options and operating costs.",
        term: "Six-week assessment",
        href: "/services/ecc-prism/",
      },
      {
        name: "The Application Estate Review",
        body: "A review of application ownership, cost and risk.",
        term: "Fixed price",
        href: "/services/application-estate-review/",
      },
      {
        name: "Converged Pulse",
        body: "SAP Cloud ERP for finance, sales, procurement and HR.",
        term: "Live in about 12 weeks",
        href: "/services/converged-pulse/",
      },
      {
        name: "Converged Flow",
        body: "SAP Cloud ERP for mills, including batch traceability and quality.",
        term: "Live in about 16 weeks",
        href: "/services/converged-flow/",
      },
      {
        name: "Converged Momentum",
        body: "SAP Cloud ERP for businesses that plan, staff and bill by project.",
        term: "Live in about 16 weeks",
        href: "/services/converged-momentum/",
      },
      {
        name: "Smart Meter to Cash",
        body: "Meter integration, billing and collections for utilities.",
        term: "Starts with a pilot",
        href: "/services/smart-meter-to-cash/",
      },
    ],
  },
  closing: {
    heading: "Tell us what you want to change.",
    accent: "change",
    // owner, 16 Dec 2026: asked for a better line than the one about bringing a lead from each practice
    body: "Your first meeting is with the people who would lead the work.",
    // owner, 19 Dec 2026 (copy v2 doc): standard contact button, replacing "Get in touch"
    primary: { label: "Plan your next change", href: "/contact/" },
  },
};
