import { advisoryPillar } from "./advisory";
import { digitalDataAiPillar } from "./digital-data-ai";
import { enterprisePlatformsPillar } from "./enterprise-platforms";
import type { PillarPage } from "./types";

/**
 * The Services hub, /services/ (v1, 16 December 2026). Every service name, link and one-liner
 * comes from the three pillar files, so the hub, the pillar pages and the menu say one thing one
 * way. Only the hub's own lines and the Fast tracks live here.
 *
 * Fast tracks: the six named offers of the Services menu, in its order. Their lines and terms are
 * taken from each offer's own page (content/legacy-services.ts and content/ecc-prism-brief.ts):
 * Converged Pulse 12 weeks, Flow and Momentum 16 weeks, ECC Prism's first stage six weeks, the
 * Estate Review fixed scope, duration and price. No price is shown (MD Office, 4 Dec 2026).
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
  metaDescription:
    "Advisory, Enterprise Platforms and Digital, Data & AI: every In2IT EBS service, and the Fast tracks with scope, duration and price set out before you sign.",
  h1: "Our services.",
  accent: "services",
  sub: "Three practices, each with its own services. Use one, or bring them together on a single programme.",
  practices: [
    practice(advisoryPillar, "course", "Strategy, architecture, data protection and AI governance."),
    practice(enterprisePlatformsPillar, "core", "SAP, Salesforce and Workday, implemented, modernised and run."),
    practice(digitalDataAiPillar, "neural", "Applications, data platforms and applied AI, built to run in production."),
  ],
  catalogue: {
    lede: "Each has its own page: what the work covers, how it runs and what you receive.",
  },
  tracks: {
    heading: "Fast tracks.",
    lede: "Scope, duration and price set out before you sign.",
    more: { label: "How we price", href: "/services/how-we-price/" },
    items: [
      {
        name: "ECC Prism",
        body: "Which SAP ECC support date you can reach, and a safe route to it.",
        term: "Six-week assessment",
        href: "/services/ecc-prism/",
      },
      {
        name: "The Application Estate Review",
        body: "What runs, what it costs, what is at risk, and what to change first.",
        term: "Fixed price",
        href: "/services/application-estate-review/",
      },
      {
        name: "Converged Pulse",
        body: "SAP Cloud ERP for finance, sales and procurement.",
        term: "Live in 12 weeks",
        href: "/services/converged-pulse/",
      },
      {
        name: "Converged Flow",
        body: "SAP Cloud ERP for mills, with batch traceability from field to invoice.",
        term: "Live in 16 weeks",
        href: "/services/converged-flow/",
      },
      {
        name: "Converged Momentum",
        body: "SAP Cloud ERP for firms that bill against projects.",
        term: "Live in 16 weeks",
        href: "/services/converged-momentum/",
      },
      {
        name: "Smart Meter to Cash",
        body: "Meter reads through to billed and collected revenue, for electricity and water utilities.",
        term: "End to end",
        href: "/services/smart-meter-to-cash/",
      },
    ],
  },
  closing: {
    heading: "Not sure which practice you need?",
    accent: "practice",
    body: "Tell us what you are changing, and we will bring the right people from each practice to the first conversation.",
  },
};
