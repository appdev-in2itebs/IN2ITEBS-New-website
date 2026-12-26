/**
 * Copy for the v1 homepage (December 2026 redesign). Lines marked DRAFT are placeholders the owner
 * has not approved yet. Lines marked V2 COPY were rewritten on 16 Dec 2026 to remove AI-sounding
 * phrasing and are awaiting the owner's review. The hero (components/home-v1/home-hero.tsx), its
 * buttons and the three pillar names are owner-approved and were not changed.
 *
 * The three pillars appear in the owner's order: Advisory, Enterprise Systems, Digital, Data & AI.
 * Every link points at an existing /services/ route; ids and slugs are unchanged.
 */

export type GlancePillar = {
  slug: "advisory" | "enterprise-systems" | "digital-data-ai";
  name: string;
  body: string;
  href: string;
  links: { label: string; href: string }[];
};

export const glance = {
  /** Owner, 16 Dec 2026 (round 2 of homepage edits): "Our services", one line. */
  heading: "Our services",
  /* No intro line under the heading: the owner chose to lead straight into the practices (16 Dec 2026). */
  pillars: [
    {
      slug: "advisory",
      name: "Advisory",
      /** From the owner's pick, reworked to name AI and data (16 Dec 2026). Also the services hub practice line. */
      body: "We help leadership teams plan a major change, including where AI and data fit in, and design the architecture to deliver it.",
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
      slug: "enterprise-systems",
      name: "Enterprise Systems",
      body: "Our consultants implement and support the systems behind finance, supply chain, manufacturing, sales and HR, including moves from ECC to S/4HANA.",
      href: "/services/enterprise-systems/",
      links: [
        { label: "ERP transformation", href: "/services/erp-transformation/" },
        { label: "HR and payroll", href: "/services/hr-and-payroll/" },
        { label: "Cloud migration and modernisation", href: "/services/cloud-migration/" },
        { label: "Integration and automation", href: "/services/integration-and-automation/" },
        { label: "Managed services and support", href: "/services/managed-services/" },
        { label: "Industry solutions", href: "/services/industry-solutions/" },
      ],
    },
    {
      slug: "digital-data-ai",
      name: "Digital, Data & AI",
      /** Owner picked, 16 Dec 2026 (round 2), with AI first since 26 Dec. Also the services hub practice line. */
      body: "Our engineers build the AI tools, data platforms and applications that sit alongside your core business systems.",
      href: "/services/digital-data-ai/",
      links: [
        { label: "Applied AI", href: "/services/applied-ai/" },
        { label: "Application Engineering", href: "/services/application-engineering/" },
        { label: "Data Engineering and Analytics", href: "/services/data-engineering-analytics/" },
        { label: "Enterprise Data Management", href: "/services/enterprise-data-management/" },
      ],
    },
  ] satisfies GlancePillar[],
};

/** V2 COPY: heading and link for the client logo grid, for the owner's review. */
export const clientGrid = {
  /** Owner's wording, 16 Dec 2026. */
  heading: "A glimpse of our clientele",
  link: "Read client stories",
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

/** DRAFT — the industries grid (drawn sector illustrations, no photographs). Names are the industry pages' own. */
export const industriesBand = {
  heading: "Find your sector.",
  /* The line under the heading was removed (owner, 16 Dec 2026); the "All industries" link stays. */
};

/** Section 5 — brought together from the existing claims band and partner row; edited later. */
export const trust = {
  label: "Why clients trust us",
  heading: { before: "Three claims you can ", accent: "check", after: "." },
  lede: "Each one links to the evidence itself, so you can test it without asking us.",
};

/**
 * Mean darkness of each client silhouette's ink on the off-white (0..1), measured from the files in
 * public/logos/ribbon-navy (round 11). The grid sets each mark's opacity from it so the tones match.
 */
export const clientTone: Record<string, number> = {
  "airports-authority-of-india": 0.555,
  ajinomoto: 0.782,
  "bio-pharma-services": 0.308,
  waycool: 0.529,
  breadtalk: 0.736,
  vahdam: 0.705,
  avra: 0.641,
  sentiss: 0.36,
  unichem: 0.553,
  "manipal-hospitals": 0.615,
  centrient: 0.58,
  "zcl-chemicals": 0.437,
  aknamed: 0.386,
  "tata-md": 0.666,
  rasasi: 0.297,
  "welspun-flooring": 0.505,
  "rp-apparels": 0.606,
  vishal: 0.657,
  vardhman: 0.532,
  "arjas-steel": 0.464,
  rungta: 0.496,
  omc: 0.637,
  "welspun-corp": 0.753,
  "jindal-steel-power": 0.541,
};

/** V2 COPY: partnerships band (round 10). The partnerships page's own heading is page-length. */
export const partnersBand = {
  heading: "Our technology partners",
};

/**
 * The newest insights, in a row straight after the hero (owner, 25 Dec 2026; inside the hero from
 * 20 Dec). The homepage no longer ships the Insights band below (lib/builder/blocks.ts); the band
 * and its copy stay for the builder.
 */
export const latestInsights = {
  heading: "Latest insights",
  link: "All insights",
  /** The row shows five from 1280px and four from 1024px (home-v1.css, "1b"). */
  count: 5,
  /**
   * Each card's art (owner, 20 Dec 2026: "reuse some of that metallic art work from the previous
   * site"): the previous design's navy 3D renders, matched to each piece much as that design matched
   * them (GROW takes the SAP cube: the old pulse render shows its cut-out edge on a light ground). Renders, not photographs, so the 14 Dec no-photos rule stands. A piece without an entry
   * gets `fallback`.
   */
  art: {
    // The white paper: the hub render reads as one core with every system wired to it once.
    "integrated-enterprise-harness": "/hero/advisory-enterprise-architecture.webp",
    "revolutionizing-hr-with-sap-successfactors-a-strategic-approach-to-modern-hcm-solutions":
      "/hero/service-successfactors.webp",
    "igniting-organizational-potential-sap-successfactors-ai-innovations-revealed-at-sap-successconnect-las-vegas":
      "/hero/service-applied-ai.webp",
    "grow-with-sap": "/hero/service-sap.webp",
    "how-rise-with-sap-s-4hana-cloud-can-transform-your-business": "/hero/service-rise-s4hana.webp",
  } as Record<string, string>,
  fallback: "/hero/service-converged-flow.webp",
};

/** News and articles, merged under one heading (owner's brief). */
export const insightsBand = {
  heading: "Insights",
  count: 3,
};

/** DRAFT — closing band. */
export const closing = {
  heading: { before: "Plan your next ", accent: "change", after: "." },
  /* owner, 19 Dec 2026 (copy v2 doc): a supporting line under the closing heading */
  body: "Bring us the business challenge, the systems involved and the outcome you need. We will help identify the right people to involve.",
};

/**
 * Each pillar's own hero visual, as a still (round 9): the settled frame of the live canvas on its
 * pillar page (components/services-v1), rendered on the homepage navy at 2x. Square for the pinned
 * frame, 16:10 for the phone layout.
 */
export const pillarStills: Record<GlancePillar["slug"], { square: string; wide: string }> = {
  advisory: { square: "/home/pillars/advisory.webp", wide: "/home/pillars/advisory-wide.webp" },
  "enterprise-systems": {
    square: "/home/pillars/enterprise-systems.webp",
    wide: "/home/pillars/enterprise-systems-wide.webp",
  },
  "digital-data-ai": {
    square: "/home/pillars/digital-data-ai.webp",
    wide: "/home/pillars/digital-data-ai-wide.webp",
  },
};
