/**
 * Copy for the v1 homepage (December 2026 redesign). Lines marked DRAFT are placeholders the owner
 * has not approved yet. Lines marked V2 COPY were rewritten on 16 Dec 2026 to remove AI-sounding
 * phrasing and are awaiting the owner's review. The hero (components/home-v1/home-hero.tsx), its
 * buttons and the three pillar names are owner-approved and were not changed.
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
  /** V2 COPY. The owner's own name for this section (12 Dec), shown as two lines that rise in turn. */
  headingLines: ["Our services", "at a glance"],
  /** V2 COPY. */
  lede: "We start with what your business needs to achieve, and plan the technology around that. Once it is live, we can stay on to run and improve it.",
  pillars: [
    {
      slug: "advisory",
      name: "Advisory",
      body: "We help leadership teams decide what to change first, and set up the architecture and governance to see it through.",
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
      body: "Our consultants implement and support SAP, Salesforce and Workday, including SAP ECC migrations to S/4HANA.",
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
      body: "Our engineers build applications and data platforms around your core systems, and apply AI where the payback is clear.",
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

/** V2 COPY: heading and link for the client logo grid, for the owner's review. */
export const clientGrid = {
  heading: "Some of our clients",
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
  /** V2 COPY. The "All industries" link follows it. */
  lede: "We work across nine industries.",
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
