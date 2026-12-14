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
  // Round 2: the italic accent is kept only in the hero and the closing line.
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
  heading: "Organisations we work with.",
  /** How many marks the grid shows: six rows of four. */
  count: 24,
  /**
   * Marks left out of the grid: in one navy tint they still read as a filled box or badge
   * (round 2, December 2026). They stay on the case-study pages in their own colours.
   */
  boxed: [
    "bhel",
    "english-oven",
    "human-health",
    "mcpi",
    "mrs-bectors",
    "natural-remedies",
    "panchshil",
    "shyam-steel",
    "st-johns",
  ],
};

/** DRAFT — the industries photo grid. Names are the industry pages' own. */
export const industriesBand = {
  heading: "Find your sector.",
  lede: "Nine industries, each with a page written for the people who run them.",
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

/**
 * One photograph a pillar in the services chapters (round 3, replacing the node diagrams). The
 * site's own Adobe Firefly frames (content/image-licences.ts), the closest fit in the repo:
 * - Advisory: a glass-walled office of people at their screens, the nearest the set has to a
 *   consulting team at work;
 * - Enterprise Platforms: an operator working beside automated production, the enterprise systems
 *   running the floor;
 * - Digital, Data & AI: an engineer working in a data centre.
 * They also appear in the industries grid below; purpose-made photographs would replace them.
 */
/**
 * Each pillar's own hero visual, as a still (round 9): the settled frame of the live canvas on its
 * pillar page (components/services-v1), rendered on the homepage navy at 2x. Square for the pinned
 * frame, 16:10 for the phone layout.
 */
export const pillarStills: Record<GlancePillar["slug"], { square: string; wide: string }> = {
  advisory: { square: "/home/pillars/advisory.webp", wide: "/home/pillars/advisory-wide.webp" },
  "enterprise-platforms": {
    square: "/home/pillars/enterprise-platforms.webp",
    wide: "/home/pillars/enterprise-platforms-wide.webp",
  },
  "digital-data-ai": {
    square: "/home/pillars/digital-data-ai.webp",
    wide: "/home/pillars/digital-data-ai-wide.webp",
  },
};
