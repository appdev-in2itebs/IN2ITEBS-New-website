/**
 * Copy for the v1 homepage (December 2026 redesign). Lines marked DRAFT are placeholders the owner
 * has not approved yet; everything else is owner-approved wording.
 *
 * The three pillars appear in the owner's order: Advisory, Enterprise Platforms, Digital, Data & AI.
 * Every link points at an existing /services/ route; ids and slugs are unchanged.
 */

export type GlancePillar = {
  slug: "advisory" | "enterprise-platforms" | "digital-data-ai";
  name: string;
  body: string;
  href: string;
  links: { label: string; href: string }[];
};

export const glance = {
  label: "Our services at a glance",
  // "steady state" carries the italic accent (suggested in the brief; owner to confirm).
  heading: { before: "From strategy to ", accent: "steady state", after: "." },
  lede: "We support organisations across the full life of their technology, from planning and implementation to long-term operation and support.",
  pillars: [
    {
      slug: "advisory",
      name: "Advisory",
      body: "Guidance on transformation strategy, enterprise architecture, governance and data protection.",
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
      slug: "enterprise-platforms",
      name: "Enterprise Platforms",
      body: "Implementation, migration and ongoing management of core business platforms, including SAP, Salesforce and Workday.",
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
      slug: "digital-data-ai",
      name: "Digital, Data & AI",
      body: "Applications, data and AI built around your core systems, and the integration that connects them.",
      href: "/services/digital-data-ai/",
      links: [
        { label: "Application Engineering", href: "/services/application-engineering/" },
        { label: "Data Engineering and Analytics", href: "/services/data-engineering-analytics/" },
        { label: "Enterprise Data Management", href: "/services/enterprise-data-management/" },
        { label: "Applied AI", href: "/services/applied-ai/" },
      ],
    },
  ] satisfies GlancePillar[],
};

/** DRAFT — heading for the client logo grid, for the owner's review. */
export const clientGrid = {
  label: "Our clients",
  heading: { before: "Organisations we ", accent: "work", after: " with." },
  /** How many marks the grid shows: four full rows at six across, three at four, eight at three. */
  count: 24,
};

/** Section 5 — brought together from the existing claims band and partner row; edited later. */
export const trust = {
  label: "Why clients trust us",
  heading: { before: "Three claims you can ", accent: "check", after: "." },
  lede: "Each one links to the evidence itself, so you can test it without asking us.",
};

/** News and articles, merged under one heading (owner's brief). */
export const insightsBand = {
  heading: "Insights",
  count: 3,
};

/** DRAFT — closing band. */
export const closing = {
  heading: { before: "Plan your next ", accent: "change", after: "." },
};
