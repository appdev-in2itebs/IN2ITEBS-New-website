/**
 * About sub-pages (v1, December 2026): copy and data for components/about-v1/sub.
 *
 * Every fact here is one the site already publishes: corporate figures from content/site.ts,
 * markets from content/regions.ts, addresses from content/offices.ts, awards from
 * content/awards.ts. Headings and short connecting lines
 * are new wording (DRAFT, for the owner's review); none of them adds a claim.
 *
 * Copy rules for this file: plain and professional, no comparison with other firms, no eyebrows
 * above headings, and the three practices are the only service structure.
 */
import {
  deliveryCentres,
  headquarters,
  incorporatedYear,
  internationalOffices,
  legalEntities,
  stats,
  statsReviewed,
} from "./site";

const stat = (label: string) => stats.find((s) => s.label === label)?.value ?? "";

export const longDay = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

// ------------------------------------------------------------------ the About section's pages

export type AboutPageKey = "who" | "leadership" | "awards" | "markets";

/**
 * The index at the foot of every About sub-page, in reading order (the hub is in the breadcrumb).
 * Credentials, Partnerships and Where we stand were removed by the owner on 15 December 2026;
 * their old addresses redirect (content/redirects.mjs).
 */
export const aboutPages: { key: AboutPageKey; label: string; href: string; line: string }[] = [
  {
    key: "who",
    label: "Who we are",
    href: "/about/who-we-are/",
    line: "The company profile: what we do, who we do it for, and the figures behind it.",
  },
  {
    key: "leadership",
    label: "Leadership",
    href: "/about/our-leadership/",
    line: "The four people who lead In2IT EBS.",
  },
  {
    key: "awards",
    label: "Awards",
    href: "/about/awards/",
    line: "Partner awards from SAP, and the registrations we hold in India.",
  },
  {
    key: "markets",
    label: "Where we operate",
    href: "/about/markets/",
    line: "Entities, delivery centres and data residency, market by market.",
  },
];

export const aboutMoreHeading = "More about us.";

// ------------------------------------------------------------------ Who we are

export const whoHero = {
  h1: "In2IT EBS, in brief.",
  accent: "in brief",
  sub: "The facts people ask for first: what we do, who we do it for, where we work from and how we are assessed.",
};

type ProfileRow = { label: string; value: string; note?: string };
type ProfileGroup = { title: string; figures?: boolean; rows: ProfileRow[]; link?: { label: string; href: string } };

export const whoProfile: { heading: string; body: string; groups: ProfileGroup[]; reviewed: string } = {
  heading: "Company profile.",
  body: `${headquarters.legalName} is an enterprise technology firm, incorporated in ${incorporatedYear} and headquartered in ${headquarters.city}. We advise on, implement and run the platforms, data and AI that organisations depend on.`,
  groups: [
    {
      title: "The company",
      rows: [
        { label: "Registered name", value: headquarters.legalName },
        { label: "Incorporated", value: String(incorporatedYear) },
        { label: "Headquarters", value: `${headquarters.city}, ${headquarters.country}` },
        {
          label: "Legal entities",
          value: `${legalEntities.length}, in ${legalEntities.map((e) => e.country).join(", ")}`,
        },
        {
          label: "Delivery centres",
          value: `${deliveryCentres.length}, all in India: ${deliveryCentres.join(", ")}`,
        },
        { label: "Offices", value: internationalOffices.join(", ") },
      ],
    },
    {
      title: "People and clients",
      figures: true,
      rows: [
        { label: "People", value: stat("People") },
        {
          label: "SAP consultants",
          value: stat("SAP consultants, across eleven practices"),
          note: "across eleven practices",
        },
        {
          label: "Engineers",
          value: stat("Engineers in development, data, cloud and quality"),
          note: "in development, data, cloud and quality",
        },
        { label: "Clients", value: stat("Global customers") },
        { label: "SAP clients", value: stat("SAP clients") },
        { label: "Countries delivered in", value: stat("Countries delivered in") },
      ],
    },
    {
      title: "Assessed by others",
      rows: [
        { label: "SAP", value: "Gold Partner" },
        { label: "Delivery process", value: "CMMI Level 3" },
        { label: "Quality management", value: "ISO 9001" },
        { label: "Information security", value: "ISO/IEC 27001" },
      ],
    },
  ],
  reviewed: `Figures last checked ${longDay(statsReviewed)}.`,
};

export const whoPractices = {
  heading: "Three practices.",
  body: "Every service we offer sits in one of three practices. One team owns each programme, whichever practices it draws on.",
};

export const whoIndustries = {
  heading: "Nine industries.",
  body: "The sectors we publish work for. Each page shows the programmes we have delivered there.",
};

export const whoClosing = {
  heading: "Tell us what you are planning.",
  accent: "planning",
  body: "One conversation is usually enough to tell whether we are the right firm for it, and which practice should lead.",
};

// ------------------------------------------------------------------ Leadership

export const leadershipHero = {
  h1: "The people who lead In2IT EBS.",
  accent: "lead",
  sub: "Our Managing Director, with the leaders of revenue, operations and global business.",
};

export const leadershipClosing = {
  heading: "Talk to the people who run it.",
  accent: "run it",
  body: "Every programme we take on has a named leader here who is accountable for it. Tell us what you are planning and we will put you in touch.",
};

// ------------------------------------------------------------------ Awards

export const awardsHero = {
  h1: "Awards and memberships.",
  accent: "memberships",
  sub: "Five partner awards from SAP, each named as it appears on the award, and the registrations we hold in India.",
};

/**
 * What each award itself says, read from the award (the photographs in public/awards): the event
 * or programme it was presented at, and the year where the award prints one. Keyed by the slugs in
 * content/awards.ts. Two of the five print no year, and none is added for them.
 */
export const awardDetails: Record<string, { presented: string; by: string; year?: number }> = {
  "sap-apj-capability-award": {
    presented: "Asia Pacific Japan Award for Partner Excellence 2023, Capability Building",
    by: "SAP Asia Pacific Japan",
    year: 2023,
  },
  "hxm-mid-market-partner-2021": {
    presented: "SAP India Partner Success Summit 2022",
    by: "SAP Indian Subcontinent",
    year: 2021,
  },
  "hxm-2021-champions-mid-market": {
    presented: "SAP SuccessFactors Partner Meet 2022",
    by: "SAP SuccessFactors, Indian Subcontinent",
    year: 2021,
  },
  "successfactors-core-drive-award-h1": {
    presented: "For outstanding performance on SAP SuccessFactors",
    by: "SAP Indian Subcontinent",
  },
  "king-of-the-cluster": {
    presented: "Quarterly winners, SAP India partner programme",
    by: "SAP India, Channels and Ecosystem",
  },
};

export const awardsBoard = {
  heading: "Recognised by SAP.",
  body: "A partner award says the vendor has looked at our work and formed a view. It is not the same as a client reference, and the client work is on its own page.",
  view: "See the award",
};

export const registrations = {
  heading: "Registrations and memberships.",
  items: [
    {
      slug: "stpi",
      name: "Software Technology Parks of India",
      body: "In2IT EBS is registered with STPI as an export-oriented unit, with a public commitment to software quality standards, process capability and productivity.",
    },
    {
      slug: "nasscom",
      name: "NASSCOM",
      body: "In2IT EBS records membership of NASSCOM, the industry body for technology services in India, subject to NASSCOM's formal verification.",
    },
  ],
};

export const awardsClosing = {
  heading: "Need one of these for a bid?",
  accent: "bid",
  body: "Alliances holds the originals, with current validity dates, and can send the file the same day.",
};

// ------------------------------------------------------------------ Where we operate

export const marketsExplorer = {
  heading: "Choose a market.",
  labels: {
    entity: "Legal entity",
    office: "Office",
    delivery: "Delivery",
    residency: "Data residency",
    proof: "What we have delivered",
  },
  regionLink: (inName: string) => `In2IT EBS ${inName}`,
};

export const residency = {
  heading: "Data residency, by market.",
  body: [
    "Where your data sits, and which law governs it, is a procurement question in every market we work in. We answer it here rather than in a clarification round.",
    "Where a client or a regulator requires it, we deliver with both the data centre and the disaster recovery site inside the same jurisdiction, on hosting that meets that market's own compliance regime.",
  ],
};

export const addresses = {
  heading: "Our offices.",
  body: "Delivery centres are staffed and open to visit. The offices outside India hold the client relationship and the legal entity.",
};

export const marketsClosing = {
  heading: "Operating somewhere we are not?",
  accent: "we are not",
  body: "We open a market when there is an entity or a delivered engagement behind it. If you need us somewhere on this page, or somewhere that is not, that is a short conversation.",
};
