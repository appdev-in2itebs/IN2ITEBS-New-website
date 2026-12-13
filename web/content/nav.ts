import type { NavItem, PracticeSummary } from "./types";
import { servicesMenu } from "./legacy-services";

/**
 * NAVIGATION — the approved architecture, November 2026.
 *
 * Six top-level items plus one persistent button, "Plan your next change" (the sections review,
 * 13 Dec 2026: Client work became "Our work" to match the hero's "See our work", and Contact left
 * the list to become the button). Every item resolves to a real hub page.
 * None points at a dropdown only, and none points at "#".
 *
 * Three rules this file enforces:
 *  1. Service URLs are FLAT — /services/<slug>/. The pillar is a grouping in the menu and on the
 *     hub page, never a path segment, so renaming or regrouping a pillar later moves no URL.
 *  2. No count appears in a label. "Industries", never "Our nine industries".
 *  3. A page is listed here only when it exists and has proof behind it. Build the slot, not the
 *     page: a capability without evidence belongs in the credentials register, not the menu.
 */

/** The three service pillars. Categories, not vendors — each absorbs new platforms without renaming. */
export const pillars: PracticeSummary[] = [
  {
    slug: "advisory",
    name: "Advisory",
    tagline: "Transformation strategy, enterprise architecture, governance, risk and data protection.",
    href: "/services/advisory/",
  },
  {
    slug: "enterprise-platforms",
    name: "Enterprise Platforms",
    tagline:
      "SAP, Salesforce and Workday — implementing, migrating, extending and running the packaged platforms that carry your core business processes.",
    href: "/services/enterprise-platforms/",
  },
  {
    slug: "digital-data-ai",
    name: "Digital, Data & AI",
    tagline: "Engineering around and beyond the packaged core — applications, data, AI and the integration spine.",
    href: "/services/digital-data-ai/",
  },
];

/** Enterprise Platforms — nine pages. Managed Services is its own page, not a paragraph on four others. */
export const enterprisePlatformsChildren: NavItem[] = [
  { label: "SAP", href: "/services/sap/" },
  { label: "Converged Pulse", href: "/services/converged-pulse/" },
  { label: "Converged Flow", href: "/services/converged-flow/" },
  { label: "Converged Momentum", href: "/services/converged-momentum/" },
  { label: "ECC Prism", href: "/services/ecc-prism/" },
  { label: "RISE and S/4HANA", href: "/services/rise-s4hana/" },
  { label: "SuccessFactors", href: "/services/successfactors/" },
  { label: "Smart Meter to Cash", href: "/services/smart-meter-to-cash/" },
  { label: "Managed Services", href: "/services/managed-services/" },
  { label: "Salesforce", href: "/services/salesforce/" },
  { label: "Workday", href: "/services/workday/" },
];

/**
 * Advisory — the hub and four service pages (owner's production brief, 27 Nov 2026). The four were
 * held back until each was scoped as a standalone offer with a case study behind it; the brief
 * settles that, and publishes them under /services/advisory/.
 */
export const advisoryChildren: NavItem[] = [
  {
    label: "Transformation strategy and governance",
    href: "/services/advisory/transformation-strategy-and-governance/",
  },
  { label: "Enterprise architecture", href: "/services/advisory/enterprise-architecture/" },
  { label: "Data protection and privacy", href: "/services/advisory/data-protection-and-privacy/" },
  { label: "AI governance", href: "/services/advisory/ai-governance/" },
];

/** Digital, Data & AI — five pages plus the hub. */
export const digitalDataAiChildren: NavItem[] = [
  { label: "Application Engineering", href: "/services/application-engineering/" },
  { label: "The Application Estate Review", href: "/services/application-estate-review/" },
  { label: "Data Engineering and Analytics", href: "/services/data-engineering-analytics/" },
  { label: "Enterprise Data Management", href: "/services/enterprise-data-management/" },
  { label: "Applied AI", href: "/services/applied-ai/" },
];

/**
 * The Services dropdown (redesigned 13 Dec 2026, after the owner found the 27 Nov version
 * cluttered). One job: get to the right page in one move. Three columns, one per pillar, each the
 * pillar's name and the same pages its homepage card links to, so the site says one thing one way.
 * The named, fixed-scope offers sit together in one quiet card on the right instead of being mixed
 * into the platform list. No heading, intro, taglines or repeated "Explore" links: the pillar name
 * is the way in, and the pillar page does the explaining.
 */
export const servicesMenuPractices = {
  practices: [
    {
      name: "Advisory",
      href: "/services/advisory/",
      links: [
        {
          label: "Transformation strategy and governance",
          href: "/services/advisory/transformation-strategy-and-governance/",
        },
        { label: "Enterprise architecture", href: "/services/advisory/enterprise-architecture/" },
        { label: "Data protection and DPDP", href: "/services/advisory/data-protection-and-privacy/" },
        { label: "AI governance", href: "/services/advisory/ai-governance/" },
      ],
    },
    {
      name: "Enterprise Platforms",
      href: "/services/enterprise-platforms/",
      links: [
        { label: "SAP", href: "/services/sap/" },
        { label: "RISE and S/4HANA", href: "/services/rise-s4hana/" },
        { label: "SuccessFactors", href: "/services/successfactors/" },
        { label: "Salesforce", href: "/services/salesforce/" },
        { label: "Workday", href: "/services/workday/" },
        { label: "Managed Services", href: "/services/managed-services/" },
      ],
    },
    {
      name: "Digital, Data & AI",
      href: "/services/digital-data-ai/",
      links: [
        { label: "Application Engineering", href: "/services/application-engineering/" },
        { label: "Data Engineering and Analytics", href: "/services/data-engineering-analytics/" },
        { label: "Enterprise Data Management", href: "/services/enterprise-data-management/" },
        { label: "Applied AI", href: "/services/applied-ai/" },
      ],
    },
  ],
  offers: {
    heading: "Fast tracks",
    body: "Scope, duration and price set out before you sign.",
    links: [
      { label: "ECC Prism", href: "/services/ecc-prism/" },
      { label: "The Application Estate Review", href: "/services/application-estate-review/" },
      { label: "Converged Pulse", href: "/services/converged-pulse/" },
      { label: "Converged Flow", href: "/services/converged-flow/" },
      { label: "Converged Momentum", href: "/services/converged-momentum/" },
      { label: "Smart Meter to Cash", href: "/services/smart-meter-to-cash/" },
    ],
    more: { label: "How we price", href: "/services/how-we-price/" },
  },
};

/** The Services mega-menu, grouped by pillar. */
export const whatWeDoMenu: NavItem[] = [
  { label: "Advisory", href: "/services/advisory/", children: advisoryChildren },
  { label: "Enterprise Platforms", href: "/services/enterprise-platforms/", children: enterprisePlatformsChildren },
  { label: "Digital, Data & AI", href: "/services/digital-data-ai/", children: digitalDataAiChildren },
];

/**
 * Industries — nine pages, down from fourteen.
 *
 * Every one of these has at least one named client engagement behind it, evidenced by a purchase
 * order or a signed contract. The five that were retired had navigation entries and nothing else.
 */
export const industriesMenu: NavItem[] = [
  { label: "Metals, mining and steel", href: "/industries/metals-mining-steel/" },
  { label: "Power and utilities", href: "/industries/power-utilities/" },
  { label: "Government and public sector", href: "/industries/government-public-sector/" },
  { label: "Manufacturing", href: "/industries/manufacturing/" },
  { label: "Consumer goods and distribution", href: "/industries/consumer-goods-distribution/" },
  { label: "Pharma, healthcare and life sciences", href: "/industries/pharma-healthcare-life-sciences/" },
  { label: "Technology and digital natives", href: "/industries/technology-digital-natives/" },
  { label: "Banking and financial services", href: "/industries/banking-financial-services/" },
  { label: "Real estate and infrastructure", href: "/industries/real-estate-infrastructure/" },
];

/**
 * Partners — one page, not ten.
 *
 * The old site gave each partner a page it could not fill. The Partnerships page states what tier
 * we hold, what we deliver under it and, where there is one, where we have delivered it. Partners
 * we hold no current designation from are named as absent rather than implied by a logo.
 */
export const partnersMenu: NavItem[] = [];

/** The header's one button, the same words as the hero's primary action. */
export const primaryCta: NavItem = { label: "Plan your next change", href: "/contact/" };

/** Primary navigation — six items. The button above is rendered separately, after them. */
export const primaryNav: NavItem[] = [
  { label: "Services", href: "/services/", children: whatWeDoMenu },
  { label: "Industries", href: "/industries/", children: industriesMenu },
  { label: "Our work", href: "/case-studies/" },
  { label: "Insights", href: "/insights/" },
  {
    label: "About",
    href: "/about/",
    children: [
      { label: "Who we are", href: "/about/who-we-are/" },
      { label: "Leadership", href: "/about/our-leadership/" },
      { label: "Credentials", href: "/about/credentials/" },
      { label: "Partnerships", href: "/about/partnerships/" },
      { label: "Where we operate", href: "/about/markets/" },
    ],
  },
  {
    label: "Careers",
    href: "/careers/",
    children: [
      { label: "Our culture", href: "/careers/our-culture/" },
      { label: "Events and celebrations", href: "/careers/events-celebrations/" },
      { label: "Current openings", href: "/careers/current-openings/" },
    ],
  },
];

/** Back-compat: some components import `platformPractices` / `practices`. */
export const platformPractices: PracticeSummary[] = pillars;
export const practices = platformPractices;

/** Back-compat for components that still import the SAP deep-dive list. */
export const sapChildren: NavItem[] = enterprisePlatformsChildren;

export const footerNav = {
  company: [
    { label: "Who we are", href: "/about/who-we-are/" },
    { label: "Credentials", href: "/about/credentials/" },
    { label: "Partnerships", href: "/about/partnerships/" },
    { label: "Where we operate", href: "/about/markets/" },
    { label: "Industries", href: "/industries/" },
    { label: "Our work", href: "/case-studies/" },
    { label: "Insights", href: "/insights/" },
    { label: "Careers", href: "/careers/" },
    { label: "Contact", href: "/contact/" },
  ],
  practices: [
    { label: "Enterprise Platforms", href: "/services/enterprise-platforms/" },
    { label: "SAP", href: "/services/sap/" },
    { label: "Managed Services", href: "/services/managed-services/" },
    { label: "Advisory", href: "/services/advisory/" },
    { label: "Digital, Data & AI", href: "/services/digital-data-ai/" },
  ],
  legal: [
    { label: "Privacy Notice", href: "/legal/privacy-policy/" },
    { label: "Disclaimer", href: "/legal/disclaimer/" },
  ],
};

export { servicesMenu };
