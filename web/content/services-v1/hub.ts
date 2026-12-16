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
  // V2 COPY (16 Dec 2026): every line below was rewritten to remove AI-sounding phrasing, for the
  // owner's review. The practice lines match the homepage's (content/home-v1.ts glance).
  metaDescription:
    "See every In2IT EBS service, grouped under Advisory, Enterprise Platforms, and Digital, Data & AI, and the packaged Fast track offers.",
  h1: "Our services",
  accent: "services",
  sub: "Our services sit in three practices. You can use one on its own, or combine them on a single programme.",
  practices: [
    practice(
      advisoryPillar,
      "course",
      "We help leadership teams plan a major change, including where AI and data fit in, and design the architecture to deliver it.",
    ),
    practice(
      enterprisePlatformsPillar,
      "core",
      "Our consultants implement and support SAP, Salesforce and Workday, including SAP ECC migrations to S/4HANA.",
    ),
    practice(
      digitalDataAiPillar,
      "neural",
      "Our engineers build the applications, data platforms and AI tools that sit alongside your core business systems.",
    ),
  ],
  catalogue: {
    lede: "Open a service to see its scope and what you receive.",
  },
  tracks: {
    heading: "Fast tracks",
    lede: "These are packaged offers with a defined scope, and most have a fixed timeline or price agreed before you sign.",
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
        body: "A review of your applications, their cost and risk, and where to start.",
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
    heading: "Tell us what you want to change.",
    accent: "change",
    body: "We will bring a lead from each relevant practice to the first meeting.",
  },
};
