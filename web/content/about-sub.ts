/**
 * About sub-pages (v1, December 2026): copy and data for components/about-v1/sub.
 *
 * Every fact here is one the site already publishes: corporate figures from content/site.ts,
 * markets from content/regions.ts, addresses from content/offices.ts, the register from
 * content/capability-status.ts, awards from content/awards.ts. Headings and short connecting lines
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
import { partners } from "./partners";

const stat = (label: string) => stats.find((s) => s.label === label)?.value ?? "";

export const longDay = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

// ------------------------------------------------------------------ the About section's pages

export type AboutPageKey = "who" | "leadership" | "credentials" | "awards" | "partnerships" | "markets" | "stand";

/** The index at the foot of every About sub-page: the other six, in reading order (the hub is in the breadcrumb). */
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
    key: "credentials",
    label: "Credentials",
    href: "/about/credentials/",
    line: "Partner designations, certifications, and how we handle security and audit.",
  },
  {
    key: "awards",
    label: "Awards",
    href: "/about/credentials/awards/",
    line: "Partner awards from SAP, and the registrations we hold in India.",
  },
  {
    key: "partnerships",
    label: "Partnerships",
    href: "/about/partnerships/",
    line: "The tier we hold with each partner, and what we deliver under it.",
  },
  {
    key: "markets",
    label: "Where we operate",
    href: "/about/markets/",
    line: "Entities, delivery centres and data residency, market by market.",
  },
  {
    key: "stand",
    label: "Where we stand",
    href: "/about/where-we-stand/",
    line: "Every capability we are asked about, with its status.",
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
      link: { label: "Credentials", href: "/about/credentials/" },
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

// ------------------------------------------------------------------ Credentials

export const credentialsHero = {
  h1: "What we have been assessed on.",
  accent: "assessed",
  sub: "A credential is only worth the independence of whoever issued it. Each one here names the body that granted it, and we send the current certificate on request.",
};

export const sapRelationship = {
  heading: "Our SAP relationship.",
  body: "Three designations from SAP. SAP is where our bench, our certifications and our record are deepest.",
  designations: ["SAP Gold Partner", "RISE with SAP Partnership (BTaaS)", "SAP Co-Innovation Partner"],
  bench: `${stat("SAP consultants, across eleven practices")} SAP consultants across eleven practices. Each practice has a named lead, and the leads are listed on request.`,
  awardsLine: "SAP has also recognised our work with five partner awards.",
};

export const assessed = {
  heading: "How our delivery is assessed.",
  body: "Appraised and audited by outside bodies, and re-assessed on a cycle rather than granted once.",
  items: [
    {
      code: "CMMI Level 3",
      title: "Delivery process",
      body: "An external appraisal of how we actually run delivery: defined processes, applied consistently, measured. Appraisals are valid for three years.",
    },
    {
      code: "ISO 9001",
      title: "Quality management",
      body: "Certified on a three-year cycle with annual surveillance audits. We name the standard without an edition year: the edition and validity dates come from the certificate.",
    },
    {
      code: "ISO/IEC 27001",
      title: "Information security",
      body: "Certified on a three-year cycle with annual surveillance audits. We will give you the current certificate on request.",
    },
  ],
};

export const posture = {
  heading: "Security and audit.",
  body: "Built for regulated and state-owned buyers, and designed for statutory audit from the start.",
  items: [
    {
      title: "Access and segregation of duties",
      body: "SAP GRC access control, segregation-of-duties rules and privileged-access monitoring, with quarterly access review.",
    },
    {
      title: "Change control with a named approver",
      body: "Every configuration change and workflow approval is logged, reviewable and mapped to a person.",
    },
    {
      title: "Segregation that holds commercially",
      body: "On our mining estate, no single role can move a lot from contract through laboratory result and usage decision to invoice. That is a design choice, and it is the kind of control an auditor asks about.",
    },
    {
      title: "Operational technology boundary",
      body: "Where we integrate to operational technology, the design follows IEC 62443 zones and conduits. There are no direct paths from a control system to the ERP.",
    },
    {
      title: "Data residency",
      body: "In-country hosting through RISE hyperscaler regions, with data centre and disaster recovery in the same jurisdiction where the client or the regulator requires it.",
    },
    {
      title: "Secure delivery",
      body: "CMMI Level 3 appraised, ISO 9001 and ISO/IEC 27001 certified processes, secured delivery centres and vetted consultants.",
    },
  ],
};

export const notClaimed = {
  heading: "What we do not claim.",
  items: [
    {
      title: "We are not a RISE with SAP Validated Partner.",
      body: "Some Indian public-sector tenders use that designation as a pre-qualification. Where they do, we are not eligible unless we bid with a partner who holds it, and we will tell you so at the start of a pursuit.",
    },
    {
      title: "We do not claim an SAP PCE partnership.",
      body: "It returns to this page only when it can be shown in SAP's own wording, with a date.",
    },
    {
      title: "No designation from Oracle, ServiceNow, Microsoft Dynamics or Adobe.",
      body: "We hold no designation from any of them, and we do not implement them.",
    },
  ],
};

export const credentialsClosing = {
  heading: "Ask for the certificate.",
  accent: "certificate",
  body: "Every credential on this page has a reference, an issuing body and a validity period behind it. Ask, and we will send the document itself.",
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

// ------------------------------------------------------------------ Partnerships

export const partnershipsHero = {
  h1: "Our partnerships, tier by tier.",
  accent: "tier by tier",
  sub: "For each partner: the tier we hold, what we deliver under it, and where we have delivered it. Every tier can be confirmed with the vendor.",
};

export const platformPartners = {
  heading: "Platform partners.",
  body: "The enterprise platforms we implement, run and support.",
  sap: {
    tier: ["Gold Partner", "RISE with SAP Partnership (BTaaS)", "Co-Innovation Partner"],
    delivers: [
      "RISE with SAP",
      "S/4HANA Cloud Public Edition",
      "Business Technology Platform",
      "SuccessFactors",
      "Ariba",
      "Analytics Cloud",
      "Signavio",
      "Concur",
    ],
    service: { label: "SAP services", href: "/services/sap/" },
  },
  others: [
    {
      name: "Salesforce",
      logo: "/logos/partners/salesforce.svg",
      tier: "Partner, India",
      delivers: "Sales Cloud, Service Cloud and Platform: implementation, integration and support.",
      service: { label: "Salesforce services", href: "/services/salesforce/" },
    },
    {
      name: "Workday",
      logo: "/logos/partners/workday.svg",
      tier: "Partner, India",
      delivers: "HCM and Financials: implementation, integration and support.",
      service: { label: "Workday services", href: "/services/workday/" },
    },
  ],
  standNote: "Salesforce and Workday are partnerships with a trained bench. The status of each is on",
};

export const cloudPartners = {
  heading: "Where RISE runs.",
  body: "RISE with SAP is delivered on Microsoft Azure, Amazon Web Services and Google Cloud. The hyperscaler is chosen on the client's data residency requirement, existing cloud commitments and regional availability.",
  proof: "We have delivered a brownfield ECC to S/4HANA conversion onto RISE on Azure in five months.",
  /** The three hyperscalers, from the partner list in content/partners.ts. */
  logos: ["microsoft-azure", "aws", "google-cloud"].flatMap((slug) => {
    const p = partners.find((x) => x.slug === slug);
    return p?.logo ? [{ name: p.name, logo: p.logo }] : [];
  }),
};

export const dataPartners = {
  heading: "Data and content platforms.",
  body: "The platforms behind our migration, archiving and content work. We are licence-agnostic across all four and recommend the one that fits your landscape.",
  columns: ["Platform", "What it does", "Where we use it"],
  items: [
    {
      name: "Syniti ADMM",
      what: "The SAP-endorsed data migration platform: rules, mappings, dashboards, reconciliation and governance.",
      where: "Migration waves, alongside SAP's own Migration Cockpit.",
    },
    {
      name: "JiVS IMP",
      what: "Historical data retention and legacy system decommissioning, including ECC and IS-U history.",
      where: "Lean migrations where decades of history must stay accessible.",
    },
    {
      name: "Solix",
      what: "Enterprise archiving, application retirement, data masking and test data management.",
      where: "Archiving programmes and safe test environments.",
    },
    {
      name: "OpenText for SAP",
      what: "Content and document management.",
      where: "Configured, and content migrated, on a state distribution utility.",
    },
  ],
};

export const integratedSystems = {
  heading: "Systems we integrate with.",
  body: "A utility never runs on SAP alone, and neither does a mine. We integrate, vendor-neutrally, to the operational systems around the ERP.",
  items: [
    "Geographic information systems",
    "Metering head-ends",
    "Meter data management",
    "Control and outage management",
    "Prepaid vending and mobile money",
    "Laboratory information management",
    "Fleet management",
    "Manufacturing execution systems",
  ],
  note: "We do not resell any of them, and we do not take a margin on them.",
};

export const alliances = {
  heading: "Working alongside other firms.",
  items: [
    "We co-deliver with global and regional system integrators, as prime contractor or as the specialist partner inside another firm's programme. Both are normal for us.",
    "Where a tender requires a designation we do not hold, we say so and propose the partner who does.",
  ],
  absent:
    "Oracle, ServiceNow, Microsoft Dynamics and Adobe are not on this list because we hold no designation from any of them.",
};

export const partnershipsClosing = {
  heading: "Checking a designation?",
  accent: "designation",
  body: "Every tier on this page can be confirmed with the vendor. If a tender needs evidence of a partnership, we will send the certificate.",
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

// ------------------------------------------------------------------ Where we stand

export const standHero = {
  h1: "What we have delivered, what we are building, and what we do not do.",
  accent: "what we do not do",
  sub: "Every capability we are asked about, with one of four statuses against it. The register is checked against delivery evidence and has a fixed review date.",
};

export const standWhy = {
  heading: "Why we publish this.",
  body: [
    "We advise independently, and we recommend what fits rather than what we happen to sell. That is a statement about conduct.",
    "What we can build is a different question, and it has a different answer in every area. SAP is where the bench, the certifications and the record are. Elsewhere the answer ranges from a reference in production to the fact that we do not do it at all.",
  ],
  strict:
    "Delivered is the strict one. It means in production at a named client, signed off, with a named person here accountable for it. A pilot is not delivered. A proof of concept is not delivered.",
};

export const standRegister = {
  heading: "The register.",
  all: "All",
  filterLabel: "Show capabilities by status",
};

export const standUse = {
  heading: "Three ways to use it.",
  items: [
    {
      title: "Check a claim",
      body: "If somebody from here has told you we do something, this page says what kind of “do” that is. If the two disagree, this page is right.",
    },
    {
      title: "Qualify us out early",
      body: "If what you need sits under Ahead of us, you have saved a meeting. That is a fair trade for us too.",
    },
    {
      title: "Ask the follow-up",
      body: "Building is an invitation. Ask what is in production today and who is accountable for it, and you will get a straight answer with a name in it.",
    },
  ],
};

export const standUpkeep = {
  heading: "This page has an expiry date.",
  checked: "Last checked",
  stops: "Stops publishing",
  body: "If nobody here re-checks every line against delivery evidence before the second date, the site stops building until it is done. We print two fixed dates rather than a countdown, because fixed dates stay true for as long as they are on the screen.",
};

export const standClosing = {
  heading: "Found a gap that matters to you?",
  accent: "matters to you",
  body: "A gap on this page is not the end of a conversation. It usually means a partner, a different sequence, or a recommendation that another firm is the better fit.",
};
