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
    slug: "enterprise-systems",
    name: "Enterprise Systems",
    tagline: "The systems behind finance, supply chain, manufacturing, sales and HR, implemented and supported.",
    href: "/services/enterprise-systems/",
  },
  {
    slug: "digital-data-ai",
    name: "Digital, Data & AI",
    tagline: "Engineering around and beyond the packaged core — applications, data, AI and the integration spine.",
    href: "/services/digital-data-ai/",
  },
];

/**
 * Enterprise Systems: five capabilities (HR and payroll left out of the menu, owner 17 Dec 2026), then the Fast tracks that belong to the pillar
 * (owner, 17 Dec 2026). Vendor products are not menu items; they appear as platform tags.
 */
export const enterpriseSystemsChildren: NavItem[] = [
  { label: "ERP transformation", href: "/services/erp-transformation/" },
  { label: "Cloud migration and modernisation", href: "/services/cloud-migration/" },
  { label: "Integration and automation", href: "/services/integration-and-automation/" },
  { label: "Managed services and support", href: "/services/managed-services/" },
  { label: "Industry solutions", href: "/services/industry-solutions/" },
  { label: "Converged Pulse", href: "/services/converged-pulse/" },
  { label: "Converged Flow", href: "/services/converged-flow/" },
  { label: "Converged Momentum", href: "/services/converged-momentum/" },
  { label: "ECC Prism", href: "/services/ecc-prism/" },
  { label: "Smart Meter to Cash", href: "/services/smart-meter-to-cash/" },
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
  { label: "Applied AI", href: "/services/applied-ai/" },
  { label: "Application Engineering", href: "/services/application-engineering/" },
  { label: "The Application Estate Review", href: "/services/application-estate-review/" },
  { label: "Data Engineering and Analytics", href: "/services/data-engineering-analytics/" },
  { label: "Enterprise Data Management", href: "/services/enterprise-data-management/" },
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
      name: "Enterprise Systems",
      href: "/services/enterprise-systems/",
      links: [
        { label: "ERP transformation", href: "/services/erp-transformation/" },
        { label: "Cloud migration and modernisation", href: "/services/cloud-migration/" },
        { label: "Integration and automation", href: "/services/integration-and-automation/" },
        { label: "Managed services and support", href: "/services/managed-services/" },
        { label: "Industry solutions", href: "/services/industry-solutions/" },
      ],
    },
    {
      name: "Digital, Data & AI",
      href: "/services/digital-data-ai/",
      links: [
        { label: "Applied AI", href: "/services/applied-ai/" },
        { label: "Application Engineering", href: "/services/application-engineering/" },
        { label: "Data Engineering and Analytics", href: "/services/data-engineering-analytics/" },
        { label: "Enterprise Data Management", href: "/services/enterprise-data-management/" },
      ],
    },
  ],
  offers: {
    heading: "Fast tracks",
    body: "Pre-built offerings with a fixed scope and fixed pricing.",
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
  { label: "Enterprise Systems", href: "/services/enterprise-systems/", children: enterpriseSystemsChildren },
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
  { label: "Our work", href: "/our-work/" },
  { label: "Insights", href: "/insights/" },
  {
    label: "About",
    href: "/about/",
    children: [
      { label: "Who we are", href: "/about/who-we-are/" },
      { label: "Leadership", href: "/about/our-leadership/" },
      { label: "Awards", href: "/about/awards/" },
      { label: "Where we operate", href: "/about/markets/" },
    ],
  },
  {
    label: "Careers",
    href: "/careers/",
  },
];

/**
 * The phone menu (owner, 26 Dec 2026): the same structure as the desktop Services dropdown, so the
 * Fast tracks are their own group straight after Services instead of sitting inside Enterprise
 * Systems. Services lists each pillar with the links from its dropdown column. The Fast tracks
 * group has no page of its own (empty href), so its heading is a label, not a link.
 */
export const mobileNav: NavItem[] = primaryNav.flatMap((item) =>
  item.label === "Services"
    ? [
        {
          ...item,
          children: servicesMenuPractices.practices.map((practice) => ({
            label: practice.name,
            href: practice.href,
            children: practice.links,
          })),
        },
        {
          label: servicesMenuPractices.offers.heading,
          href: "",
          children: [...servicesMenuPractices.offers.links, servicesMenuPractices.offers.more],
        },
      ]
    : [item],
);

/** Back-compat: some components import `platformPractices` / `practices`. */
export const platformPractices: PracticeSummary[] = pillars;
export const practices = platformPractices;

/** Back-compat for components that still import the SAP deep-dive list. */
export const sapChildren: NavItem[] = enterpriseSystemsChildren;

/**
 * The site footer's three link columns (v1, 15 Dec 2026). Services lists the three pillars, the one
 * service structure used across the site, and nothing below them, so no pillar outweighs another.
 * Credentials, Partnerships and Where we stand were removed by the owner on 15 Dec 2026: do not add
 * them back.
 */
export const footerNav = {
  services: [
    { label: "Advisory", href: "/services/advisory/" },
    { label: "Enterprise Systems", href: "/services/enterprise-systems/" },
    { label: "Digital, Data & AI", href: "/services/digital-data-ai/" },
    { label: "How we price", href: "/services/how-we-price/" },
  ],
  company: [
    { label: "About us", href: "/about/" },
    { label: "Leadership", href: "/about/our-leadership/" },
    { label: "Awards", href: "/about/awards/" },
    { label: "Where we operate", href: "/about/markets/" },
    { label: "Careers", href: "/careers/" },
  ],
  explore: [
    { label: "Industries", href: "/industries/" },
    { label: "Our work", href: "/our-work/" },
    { label: "Insights", href: "/insights/" },
    { label: "Contact", href: "/contact/" },
  ],
  legal: [
    { label: "Privacy Notice", href: "/legal/privacy-policy/" },
    { label: "Disclaimer", href: "/legal/disclaimer/" },
  ],
};

export { servicesMenu };

/**
 * Whether the site links to the country pages (/in/, /ae/, /ke/, /za/, /sg/): the country lists in
 * the header and the phone menu, and the links on Where we operate. Off until the redesigned
 * country pages are released (owner, 23 Dec 2026); set it to true to bring them all back.
 */
export const COUNTRY_PAGES_SHOWN: boolean = false;

/** The new country pages: always in local development, otherwise once they are released. */
export const COUNTRY_PAGES_NEW =
  COUNTRY_PAGES_SHOWN || process.env.NODE_ENV === "development" || process.env.COUNTRY_PAGES_PREVIEW === "true";
