/**
 * Our work (December 2026): the index of client stories and the data its finder filters on.
 *
 * Stories come in three tiers (owner's choice, 14 Dec 2026):
 *   - full stories, with a page of their own (content/our-work.ts + case-studies-2026.ts);
 *   - account stories, which are full stories with `chapters`, one per engagement;
 *   - short entries, below, which open in place on the index and have no page.
 *
 * Every entry is classed by the three service pillars only (the site's one service structure),
 * one of the nine industries on /industries/, and a region. Facts come from the Case Study
 * Library, December 2026 v10.
 */
import { caseStudies, publicCaseStudies, type CaseStudy } from "./case-studies";

export type Pillar = "advisory" | "enterprise-platforms" | "digital-data-ai";
export const pillars: { id: Pillar; name: string; href: string }[] = [
  { id: "advisory", name: "Advisory", href: "/services/advisory/" },
  { id: "enterprise-platforms", name: "Enterprise Platforms", href: "/services/enterprise-platforms/" },
  { id: "digital-data-ai", name: "Digital, Data & AI", href: "/services/digital-data-ai/" },
];

export type SectorSlug =
  | "metals-mining-steel"
  | "power-utilities"
  | "government-public-sector"
  | "manufacturing"
  | "consumer-goods-distribution"
  | "pharma-healthcare-life-sciences"
  | "technology-digital-natives"
  | "banking-financial-services"
  | "real-estate-infrastructure";

export const sectors: { id: SectorSlug; name: string }[] = [
  { id: "metals-mining-steel", name: "Metals, mining and steel" },
  { id: "power-utilities", name: "Power and utilities" },
  { id: "government-public-sector", name: "Government and public sector" },
  { id: "manufacturing", name: "Manufacturing" },
  { id: "consumer-goods-distribution", name: "Consumer goods and distribution" },
  { id: "pharma-healthcare-life-sciences", name: "Pharma, healthcare and life sciences" },
  { id: "technology-digital-natives", name: "Technology and digital natives" },
  { id: "banking-financial-services", name: "Banking and financial services" },
  { id: "real-estate-infrastructure", name: "Real estate and infrastructure" },
];

export type Region = "india" | "africa" | "middle-east" | "south-east-asia" | "europe" | "americas";
export const regions: { id: Region; name: string }[] = [
  { id: "india", name: "India" },
  { id: "africa", name: "Africa" },
  { id: "middle-east", name: "Middle East" },
  { id: "south-east-asia", name: "South-East Asia" },
  { id: "europe", name: "Europe" },
  { id: "americas", name: "Americas" },
];

/** Where each full story sits. Keyed by the named slug; anonymous versions resolve through it. */
const storyMeta: Record<string, { sector: SectorSlug; pillar: Pillar; regions: Region[] }> = {
  "nippon-koei-india": { sector: "real-estate-infrastructure", pillar: "enterprise-platforms", regions: ["india"] },
  "proximus-nxt": { sector: "technology-digital-natives", pillar: "advisory", regions: ["europe"] },
  tgnpdcl: { sector: "power-utilities", pillar: "enterprise-platforms", regions: ["india"] },
  "wipro-infrastructure-engineering": {
    sector: "manufacturing",
    pillar: "enterprise-platforms",
    regions: ["india", "europe", "americas"],
  },
  "waycool-foods": { sector: "consumer-goods-distribution", pillar: "enterprise-platforms", regions: ["india"] },
  "vahdam-india": {
    sector: "consumer-goods-distribution",
    pillar: "enterprise-platforms",
    regions: ["india", "americas"],
  },
  "triveni-turbines": { sector: "manufacturing", pillar: "enterprise-platforms", regions: ["india"] },
  "kenya-railways": { sector: "government-public-sector", pillar: "enterprise-platforms", regions: ["africa"] },
  "devyani-food-industries-kenya": {
    sector: "consumer-goods-distribution",
    pillar: "enterprise-platforms",
    regions: ["africa"],
  },
  aptransco: { sector: "power-utilities", pillar: "enterprise-platforms", regions: ["india"] },
  "delhi-transco": { sector: "power-utilities", pillar: "enterprise-platforms", regions: ["india"] },
  "welspun-group": {
    sector: "manufacturing",
    pillar: "enterprise-platforms",
    regions: ["india", "americas", "middle-east"],
  },
  "odisha-mining-corporation": { sector: "metals-mining-steel", pillar: "digital-data-ai", regions: ["india"] },
  "varun-beverages": {
    sector: "consumer-goods-distribution",
    pillar: "enterprise-platforms",
    regions: ["india", "africa"],
  },
  nalco: { sector: "metals-mining-steel", pillar: "enterprise-platforms", regions: ["india"] },
  powergrid: { sector: "power-utilities", pillar: "enterprise-platforms", regions: ["india"] },
  nmdc: { sector: "metals-mining-steel", pillar: "enterprise-platforms", regions: ["india"] },
  "nmdc-steel": { sector: "metals-mining-steel", pillar: "enterprise-platforms", regions: ["india"] },
  "hero-motocorp": { sector: "manufacturing", pillar: "enterprise-platforms", regions: ["india"] },
  "bata-india": { sector: "consumer-goods-distribution", pillar: "enterprise-platforms", regions: ["india"] },
  "transnet-port-terminals": {
    sector: "government-public-sector",
    pillar: "enterprise-platforms",
    regions: ["africa"],
  },
  "ceda-botswana": { sector: "government-public-sector", pillar: "enterprise-platforms", regions: ["africa"] },
  tredence: {
    sector: "technology-digital-natives",
    pillar: "enterprise-platforms",
    regions: ["india", "americas", "europe"],
  },
  livspace: {
    sector: "technology-digital-natives",
    pillar: "enterprise-platforms",
    regions: ["india", "south-east-asia", "middle-east"],
  },
  "avaso-technology": {
    sector: "technology-digital-natives",
    pillar: "enterprise-platforms",
    regions: ["india", "americas", "europe"],
  },
  "ecc-prism-mining-psu": { sector: "metals-mining-steel", pillar: "advisory", regions: ["india"] },
  "airports-authority-of-india": {
    sector: "government-public-sector",
    pillar: "enterprise-platforms",
    regions: ["india"],
  },
  "cochin-shipyard": { sector: "government-public-sector", pillar: "enterprise-platforms", regions: ["india"] },
  "manipal-hospitals": {
    sector: "pharma-healthcare-life-sciences",
    pillar: "enterprise-platforms",
    regions: ["india"],
  },
  "acg-worldwide": { sector: "pharma-healthcare-life-sciences", pillar: "enterprise-platforms", regions: ["india"] },
  jubilee: { sector: "banking-financial-services", pillar: "enterprise-platforms", regions: ["africa"] },
  bookmyshow: { sector: "technology-digital-natives", pillar: "enterprise-platforms", regions: ["india"] },
  "physics-wallah": { sector: "technology-digital-natives", pillar: "enterprise-platforms", regions: ["india"] },
  avaya: { sector: "technology-digital-natives", pillar: "digital-data-ai", regions: ["americas"] },
  "arjas-steel": { sector: "metals-mining-steel", pillar: "enterprise-platforms", regions: ["india"] },
  "waaree-energies": { sector: "manufacturing", pillar: "enterprise-platforms", regions: ["india"] },
  lumax: { sector: "manufacturing", pillar: "enterprise-platforms", regions: ["india"] },
  swiggy: { sector: "technology-digital-natives", pillar: "enterprise-platforms", regions: ["india"] },
  redington: {
    sector: "consumer-goods-distribution",
    pillar: "enterprise-platforms",
    regions: ["india", "middle-east"],
  },
  "kolte-patil": { sector: "real-estate-infrastructure", pillar: "enterprise-platforms", regions: ["india"] },
};

/** Short entries: a card that opens in place, no page. Thin library studies go here. */
export type ShortEntry = {
  client: string;
  sector: SectorSlug | null;
  pillar: Pillar;
  regions: Region[];
  what: string;
  detail: string;
};

export const shortEntries: ShortEntry[] = [
  {
    client: "Valvoline Cummins",
    sector: "manufacturing",
    pillar: "enterprise-platforms",
    regions: ["india"],
    what: "SAP SuccessFactors",
    detail:
      "Employee Central as the core HR record, with Onboarding and Compensation, integrated with the company's existing systems.",
  },
  {
    client: "Gulbrandsen Technologies",
    sector: "manufacturing",
    pillar: "enterprise-platforms",
    regions: ["india"],
    what: "SAP SuccessFactors and support",
    detail:
      "Recruiting with a branded career portal and rule-based headcount approvals, and Onboarding with digital offer letters. SuccessFactors support since June 2020, renewed in January 2024.",
  },
  {
    client: "Adventz Group",
    sector: "manufacturing",
    pillar: "digital-data-ai",
    regions: ["india"],
    what: "Application development and support",
    detail:
      "An agri sales portal, point-of-sale and mobile apps, a performance management system and a safety work-permit system in Java and Angular, with on-site support across a group of 26 companies.",
  },
  {
    client: "Deepak Fertilisers",
    sector: "manufacturing",
    pillar: "enterprise-platforms",
    regions: ["india"],
    what: "SAP SuccessFactors support",
    detail:
      "SuccessFactors support from November 2021 to September 2025, and automated 360-degree appraisal forms, for about 3,000 employees across plant and corporate sites.",
  },
  {
    client: "PCBL",
    sector: "manufacturing",
    pillar: "enterprise-platforms",
    regions: ["india"],
    what: "SAP SuccessFactors support",
    detail:
      "Support for Employee Central, Performance & Goals and Recruiting since 2023, with quarterly reviews and enhancements in line with PCBL's HR plans.",
  },
  {
    client: "RA Chem Pharma",
    sector: "pharma-healthcare-life-sciences",
    pillar: "enterprise-platforms",
    regions: ["india"],
    what: "SAP SuccessFactors",
    detail:
      "Employee Central, Recruiting, Onboarding, Performance & Goals and Learning, replacing fully manual HR at a specialty chemicals and pharma intermediates business.",
  },
  {
    client: "Tide Water Oil",
    sector: "manufacturing",
    pillar: "enterprise-platforms",
    regions: ["india"],
    what: "SAP SuccessFactors",
    detail:
      "Employee Central, Performance & Goals with calibration, and Learning, with connectors to payroll and legacy systems, for the maker of Veedol lubricants.",
  },
  {
    client: "MCPI",
    sector: "manufacturing",
    pillar: "enterprise-platforms",
    regions: ["india"],
    what: "SAP SuccessFactors and support",
    detail:
      "Succession & Development, Recruiting and Onboarding on an existing Employee Central, with support from July 2025 close to the Haldia plant.",
  },
  {
    client: "DENSO International India",
    sector: "manufacturing",
    pillar: "enterprise-platforms",
    regions: ["india"],
    what: "SAP SuccessFactors",
    detail:
      "The full suite, from Employee Central to Succession & Development, for more than 4,000 associates across six group companies in India.",
  },
  {
    client: "Wipro Kawasaki Precision Machinery",
    sector: "manufacturing",
    pillar: "enterprise-platforms",
    regions: ["india"],
    what: "SAP S/4HANA",
    detail:
      "S/4HANA for a new hydraulics facility, across finance, materials, sales, EXIM, production, quality, projects and maintenance.",
  },
  {
    client: "Maini Precision Products",
    sector: "manufacturing",
    pillar: "enterprise-platforms",
    regions: ["india", "europe"],
    what: "SAP SuccessFactors and support",
    detail:
      "Employee Central, Performance & Goals and Compensation for operations in India and Austria, followed by support.",
  },
  {
    client: "Napino Auto & Electronics",
    sector: "manufacturing",
    pillar: "enterprise-platforms",
    regions: ["india"],
    what: "SAP SuccessFactors",
    detail: "Employee Central, Recruiting and Onboarding for a fast-growing automotive electronics maker.",
  },
  {
    client: "PSA AVTEC Powertrain",
    sector: "manufacturing",
    pillar: "enterprise-platforms",
    regions: ["india"],
    what: "SAP SuccessFactors and support",
    detail: "Employee Central with self-service, workflows and alerts, set up to grow with the plant's ramp-up.",
  },
  {
    client: "Indo Autotech",
    sector: "manufacturing",
    pillar: "enterprise-platforms",
    regions: ["india"],
    what: "SAP SuccessFactors and SAP HCM Payroll",
    detail:
      "Employee Central, Performance & Goals, Learning and Time Management feeding SAP HCM Payroll, contracted in December 2024 as a six-month implementation.",
  },
  {
    client: "Himatsingka Seide",
    sector: "manufacturing",
    pillar: "enterprise-platforms",
    regions: ["india"],
    what: "SAP SuccessFactors",
    detail:
      "Employee Central, Recruiting, Onboarding, Performance & Goals and Compensation for a home textiles maker with global operations.",
  },
  {
    client: "KARAM Group",
    sector: "manufacturing",
    pillar: "enterprise-platforms",
    regions: ["india"],
    what: "SAP SuccessFactors and support",
    detail:
      "Employee Central, Recruiting, Onboarding and Offboarding, and Performance & Goals, integrated with the existing SAP ERP, for offices in more than eight Indian cities.",
  },
  {
    client: "Synaptics",
    sector: "technology-digital-natives",
    pillar: "enterprise-platforms",
    regions: ["india"],
    what: "SAP SuccessFactors and support",
    detail:
      "Employee Central, Recruiting, Onboarding, Learning and Performance & Goals, with support over a relationship of more than two years.",
  },
  {
    client: "Accion Labs",
    sector: "technology-digital-natives",
    pillar: "enterprise-platforms",
    regions: ["americas", "india"],
    what: "SAP SuccessFactors",
    detail:
      "Employee Central, Recruiting, Onboarding, Performance & Goals and SAP Jam for more than 2,000 people in 12 offices.",
  },
  {
    client: "Chargebee",
    sector: "technology-digital-natives",
    pillar: "enterprise-platforms",
    regions: ["india"],
    what: "SAP SuccessFactors",
    detail:
      "Employee Central, Recruiting, Onboarding, Performance & Goals, Compensation and Succession for a fast-growing SaaS company.",
  },
  {
    client: "MX Business Media",
    sector: "technology-digital-natives",
    pillar: "enterprise-platforms",
    regions: ["india"],
    what: "SAP Business ByDesign",
    detail: "Business ByDesign as one cloud ERP across every function of a technical publishing business.",
  },
  {
    client: "STL Networks",
    sector: "technology-digital-natives",
    pillar: "enterprise-platforms",
    regions: ["india"],
    what: "SAP SuccessFactors migration and support",
    detail:
      "Five SuccessFactors modules moved to an instance of STL Networks' own in early 2025, a new Onboarding module, and support from October 2025.",
  },
  {
    client: "ARAI",
    sector: "government-public-sector",
    pillar: "enterprise-platforms",
    regions: ["india"],
    what: "SAP S/4HANA support",
    detail:
      "Offsite S/4HANA support for the Automotive Research Association of India, with a 60-minute response for critical issues.",
  },
  {
    client: "BHEL Solar Business Division",
    sector: "power-utilities",
    pillar: "enterprise-platforms",
    regions: ["india"],
    what: "SAP functional, ABAP and Basis capacity",
    detail:
      "A two-year contract of 400 man-days drawn down on demand, won on open tender and reverse auction, with every work package certified by BHEL.",
  },
  {
    client: "Sentiss Pharma",
    sector: "pharma-healthcare-life-sciences",
    pillar: "enterprise-platforms",
    regions: ["india"],
    what: "SAP SuccessFactors",
    detail:
      "Employee Central, Recruiting, Onboarding, Performance & Goals, Learning and Succession for an ophthalmic pharma company of more than 900 people.",
  },
  {
    client: "Narayan Seva Sansthan",
    sector: "pharma-healthcare-life-sciences",
    pillar: "enterprise-platforms",
    regions: ["india"],
    what: "SAP S/4HANA and SAP HCM Payroll",
    detail:
      "S/4HANA for finance, materials, sales, projects and maintenance, with payroll linked to HR, time and finance, for a non-profit running more than 12 hospitals.",
  },
  {
    client: "NCDEX",
    sector: "banking-financial-services",
    pillar: "enterprise-platforms",
    regions: ["india"],
    what: "SAP SuccessFactors and support",
    detail:
      "Performance & Goals with cascading goals and real-time feedback, and Compensation, for the National Commodity & Derivatives Exchange.",
  },
  {
    client: "Pavai Infra Geotech",
    sector: "real-estate-infrastructure",
    pillar: "enterprise-platforms",
    regions: ["india"],
    what: "SAP Business ByDesign",
    detail: "Business ByDesign as one cloud ERP for an infrastructure projects business working in India and Bhutan.",
  },
  {
    client: "Trilegal",
    sector: null,
    pillar: "enterprise-platforms",
    regions: ["india"],
    what: "SAP SuccessFactors",
    detail:
      "Employee Central with self-service, Recruiting, Onboarding and Performance & Goals for one of India's leading law firms.",
  },
];

/** Long-running accounts, shown as engagement lists on the index. Years only where the library gives them. */
export const relationships: {
  slug: string;
  client: string;
  since: string;
  steps: { when?: string; what: string }[];
}[] = [
  {
    slug: "varun-beverages",
    client: "Varun Beverages",
    since: "2020",
    steps: [
      { when: "2021", what: "SuccessFactors and SAP HCM live in Zimbabwe, Zambia and Sri Lanka" },
      { when: "2021", what: "Annual support begins" },
      { what: "SAP Ariba for sourcing, contracts and invoicing" },
      { what: "SAP Concur across six countries" },
      { what: "E-invoicing for revenue authorities in Zambia, Kenya and DR Congo" },
    ],
  },
  {
    slug: "welspun-group",
    client: "Welspun Group",
    since: "2018",
    steps: [
      { when: "2018", what: "Two ABAP consultants on a data-entry automation project" },
      { what: "SuccessFactors across the group" },
      { when: "2020", what: "SuccessFactors support, renewed each year to 2023" },
      { what: "SAP Analytics Cloud across India, the USA and Saudi Arabia" },
    ],
  },
  {
    slug: "vahdam-india",
    client: "VAHDAM India",
    since: "2022",
    steps: [
      { when: "2022", what: "S/4HANA Cloud Public Edition ordered" },
      { when: "2023", what: "Support begins" },
      { when: "2024", what: "Support renewed" },
      { when: "2025", what: "Support renewed" },
      { when: "2026", what: "Support renewed, to January 2027" },
    ],
  },
];

/** One featured story per pillar. */
export const featuredSlugs: Record<Pillar, string> = {
  advisory: "ecc-prism-mining-psu",
  "enterprise-platforms": "kenya-railways",
  "digital-data-ai": "avaya",
};

export const ourWorkCopy = {
  metaTitle: "Our work",
  metaDescription:
    "Client stories from In2IT EBS: SAP, SuccessFactors, data and application work for organisations in India, Africa, the Middle East, Europe and South-East Asia.",
  h1: "Our work.",
  sub: "Projects we have delivered and systems we still run, for clients in nine industries across India, Africa, the Middle East, Europe and South-East Asia.",
  wallLabel: "Clients in these stories",
  featured: { heading: "Featured stories.", lede: "One from each part of what we do." },
  all: {
    heading: "All client stories.",
    search: "Search by client",
    empty: "No stories match these filters.",
    clear: "Clear filters",
    shortNote: "Short entry",
  },
  relationships: {
    heading: "Long-running accounts.",
    lede: "Some clients started with one piece of work and kept adding more. Three examples.",
  },
  numbers: {
    heading: "How we report numbers.",
    body: "A figure goes into a story as a result only when we can say what it measures, over what period, and who measured it. Figures the client or the project records state without those details stay in the text, worded as they were given to us.",
  },
};

export type WorkCard = {
  key: string;
  client: string;
  named: boolean;
  sector: SectorSlug | null;
  pillar: Pillar;
  regions: Region[];
  what: string;
  line: string;
  href?: string;
  account?: boolean;
};

/** Anonymous slug to named slug, so a withheld study still finds its place. */
const anonToNamed: Record<string, string> = Object.fromEntries(
  caseStudies.flatMap((c) => (c.anonymous ? [[c.anonymous.slug, c.slug]] : [])),
);

const metaFor = (study: CaseStudy) => storyMeta[study.slug] ?? storyMeta[anonToNamed[study.slug] ?? ""];

export function workCards(): WorkCard[] {
  const full: WorkCard[] = publicCaseStudies.flatMap((study) => {
    const meta = metaFor(study);
    if (!meta) return [];
    return [
      {
        key: study.slug,
        client: study.client,
        named: study.named,
        sector: meta.sector,
        pillar: meta.pillar,
        regions: meta.regions,
        what: study.featuredSolution,
        line: study.summary ?? study.scenario,
        href: `/our-work/${study.slug}/`,
        account: Boolean(study.chapters?.length),
      },
    ];
  });
  const short: WorkCard[] = shortEntries.map((e) => ({
    key: `short-${e.client}`,
    client: e.client,
    named: true,
    sector: e.sector,
    pillar: e.pillar,
    regions: e.regions,
    what: e.what,
    line: e.detail,
  }));
  return [...full, ...short].sort((a, b) => Number(Boolean(b.href)) - Number(Boolean(a.href)));
}

export const sectorName = (id: SectorSlug | null) => sectors.find((s) => s.id === id)?.name ?? "Other";
export const pillarName = (id: Pillar) => pillars.find((p) => p.id === id)?.name ?? id;
export function storyPlacement(slug: string) {
  const study = publicCaseStudies.find((c) => c.slug === slug);
  return study ? metaFor(study) : undefined;
}

/**
 * The published face of a story, given any of its slugs (named or anonymous). Pages that list
 * stories by hand (industry pages, the Industries hub) go through this, so a client switched to
 * anonymous (`withhold`) is shown under its anonymous name and link everywhere at once.
 */
export function publicStory(slug: string): { slug: string; client: string } | undefined {
  const direct = publicCaseStudies.find((c) => c.slug === slug);
  if (direct) return { slug: direct.slug, client: direct.client };
  const source = caseStudies.find((c) => c.slug === slug);
  const anonSlug = source?.anonymous?.slug;
  const anon = anonSlug ? publicCaseStudies.find((c) => c.slug === anonSlug) : undefined;
  return anon ? { slug: anon.slug, client: anon.client } : undefined;
}

/** Published full stories in one industry, for the Industries hub's counts and client names. */
export function storiesInSector(sector: SectorSlug) {
  return publicCaseStudies.filter((c) => storyPlacement(c.slug)?.sector === sector);
}
