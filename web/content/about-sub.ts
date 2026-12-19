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
    line: "Converged intelligence, the view behind our work, and the company in brief.",
  },
  {
    key: "leadership",
    label: "Leadership team",
    href: "/about/our-leadership/",
    line: "Meet the people responsible for In2IT EBS.",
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

/**
 * Who we are (v2, 16 December 2026): the firm's point of view, Converged intelligence, then the
 * company behind it. Refined from the owner's own statement (OT and IT unified, data that is not
 * siloed, a synchronised organisation, a route to the autonomous enterprise). All headings and
 * body lines in this block are NEW WORDING for the owner's sign-off. The figures are the ones the
 * site already publishes in content/site.ts; no AI delivery record is claimed.
 */
export const whoHero = {
  h1: "Technology expertise across the enterprise.",
  accent: "the enterprise",
  sub: "We help organisations connect business strategy with the systems, applications, data and AI that support their operations. Our teams work across advisory, implementation and ongoing technology services.",
};

export type WhoBelief = { title: string; body: string };

export const whoBelief: { heading: string; body: string; items: WhoBelief[] } = {
  heading: "Converged intelligence",
  body: "We hold four convictions about how an enterprise should be built. Read in order, they describe where we believe the organisations we work with are heading.",
  items: [
    {
      title: "Operations and information on one estate",
      body: "Operational technology controls equipment on the plant floor and in the field. Information technology runs finance, HR and procurement. Most organisations built the two apart, on different timelines and under different owners. We plan them as one estate, under a common architecture and security model, so that data can pass between them.",
    },
    {
      title: "Data that every function can use",
      body: "A sensor alarm, a work order and a cost line often describe the same event. When each sits in a separate system, people reconcile them by hand and decisions wait for the reconciliation. We design data so that each record is created once, keeps its business context and is available to every system and team that acts on it.",
    },
    {
      title: "A synchronised organisation",
      body: "When operations, finance and planning work from the same data, they respond to the same facts at the same time. A shift in demand reaches procurement while it can still be acted on, and a failing asset appears in the maintenance plan and the financial forecast together.",
    },
    {
      title: "A path to the autonomous enterprise",
      body: "Automation and AI agents are as reliable as the data and processes beneath them. A converged organisation can let software make routine decisions within limits it sets, with people accountable for the exceptions and for the limits themselves. We regard this as the next stage for the enterprises we serve, and we design platform and data programmes so they can support it.",
    },
  ],
};

export const whoPractices = {
  heading: "The view in our three practices",
  /** One line per practice, in pillar order. */
  lines: [
    "We design the target architecture for operational and business systems together, and set the governance under which data and AI are used across both.",
    "We implement and run SAP, Salesforce and Workday as connected parts of one estate, with integration to operational systems planned at the start of the programme.",
    "We build data platforms and applied AI on the same data model as the core systems, so that each recommendation can be traced to its source and acted on.",
  ],
};

type Fact = { label: string; value: string };

export const whoCompany: { heading: string; body: string; facts: Fact[]; reviewed: string } = {
  heading: "The company behind the view",
  body: `${headquarters.legalName} is an enterprise technology firm, incorporated in ${incorporatedYear} and headquartered in ${headquarters.city}.`,
  facts: [
    { label: "Founded", value: String(incorporatedYear) },
    { label: "Headquarters", value: `${headquarters.city}, ${headquarters.country}` },
    { label: "People", value: stat("People") },
    { label: "Clients", value: stat("Global customers") },
    { label: "Countries delivered in", value: stat("Countries delivered in") },
    { label: "Delivery centres", value: `${deliveryCentres.length}, in India` },
    { label: "Offices", value: internationalOffices.join(", ") },
    { label: "Legal entities", value: `${legalEntities.length}, in ${legalEntities.map((e) => e.country).join(", ")}` },
  ],
  reviewed: `As of ${new Date(`${statsReviewed}T00:00:00Z`).toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" })}.`,
};

export const whoClosing = {
  heading: "Discuss how your technology fits together.",
  accent: "fits together",
  body: "If your systems, data and applications have evolved separately, we can help assess the architecture and delivery work needed to bring them together.",
};

// ------------------------------------------------------------------ Leadership

export const leadershipHero = {
  h1: "Meet the leadership team at In2IT EBS.",
  accent: "leadership team",
  sub: "Our leadership team sets the firm's direction and is accountable for the quality and delivery of our client work.",
};

export const leadershipClosing = {
  heading: "Speak with our leadership team.",
  accent: "leadership team",
  body: "For a discussion about a strategic programme or partnership, contact us and we will direct your enquiry to the relevant leader.",
};

// ------------------------------------------------------------------ Awards

export const awardsHero = {
  h1: "Industry recognition and professional memberships.",
  accent: "professional memberships",
  sub: "Our credentials include five SAP partner awards and the registrations held by In2IT EBS in India.",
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
  heading: "Request our credentials.",
  accent: "credentials",
  body: "Contact our team for award documentation, membership details and current registration information.",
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
  heading: "Discuss delivery in your market.",
  accent: "your market",
  body: "Tell us where your programme will operate. We will confirm the relevant In2IT EBS entity, local presence and delivery arrangements.",
};
