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

export type Pillar = "advisory" | "enterprise-systems" | "digital-data-ai";
export const pillars: { id: Pillar; name: string; href: string }[] = [
  { id: "advisory", name: "Advisory", href: "/services/advisory/" },
  { id: "enterprise-systems", name: "Enterprise Systems", href: "/services/enterprise-systems/" },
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
  "nippon-koei-india": { sector: "real-estate-infrastructure", pillar: "enterprise-systems", regions: ["india"] },
  "proximus-nxt": { sector: "technology-digital-natives", pillar: "advisory", regions: ["europe"] },
  tgnpdcl: { sector: "power-utilities", pillar: "enterprise-systems", regions: ["india"] },
  "wipro-infrastructure-engineering": {
    sector: "manufacturing",
    pillar: "enterprise-systems",
    regions: ["india", "europe", "americas"],
  },
  "waycool-foods": { sector: "consumer-goods-distribution", pillar: "enterprise-systems", regions: ["india"] },
  "vahdam-india": {
    sector: "consumer-goods-distribution",
    pillar: "enterprise-systems",
    regions: ["india", "americas"],
  },
  "triveni-turbines": { sector: "manufacturing", pillar: "enterprise-systems", regions: ["india"] },
  "kenya-railways": { sector: "government-public-sector", pillar: "enterprise-systems", regions: ["africa"] },
  "devyani-food-industries-kenya": {
    sector: "consumer-goods-distribution",
    pillar: "enterprise-systems",
    regions: ["africa"],
  },
  aptransco: { sector: "power-utilities", pillar: "enterprise-systems", regions: ["india"] },
  "delhi-transco": { sector: "power-utilities", pillar: "enterprise-systems", regions: ["india"] },
  "welspun-group": {
    sector: "manufacturing",
    pillar: "enterprise-systems",
    regions: ["india", "americas", "middle-east"],
  },
  "odisha-mining-corporation": { sector: "metals-mining-steel", pillar: "digital-data-ai", regions: ["india"] },
  "varun-beverages": {
    sector: "consumer-goods-distribution",
    pillar: "enterprise-systems",
    regions: ["india", "africa"],
  },
  nalco: { sector: "metals-mining-steel", pillar: "enterprise-systems", regions: ["india"] },
  powergrid: { sector: "power-utilities", pillar: "enterprise-systems", regions: ["india"] },
  nmdc: { sector: "metals-mining-steel", pillar: "enterprise-systems", regions: ["india"] },
  "nmdc-steel": { sector: "metals-mining-steel", pillar: "enterprise-systems", regions: ["india"] },
  "hero-motocorp": { sector: "manufacturing", pillar: "enterprise-systems", regions: ["india"] },
  "bata-india": { sector: "consumer-goods-distribution", pillar: "enterprise-systems", regions: ["india"] },
  "transnet-port-terminals": {
    sector: "government-public-sector",
    pillar: "enterprise-systems",
    regions: ["africa"],
  },
  "ceda-botswana": { sector: "government-public-sector", pillar: "enterprise-systems", regions: ["africa"] },
  tredence: {
    sector: "technology-digital-natives",
    pillar: "enterprise-systems",
    regions: ["india", "americas", "europe"],
  },
  livspace: {
    sector: "technology-digital-natives",
    pillar: "enterprise-systems",
    regions: ["india", "south-east-asia", "middle-east"],
  },
  "avaso-technology": {
    sector: "technology-digital-natives",
    pillar: "enterprise-systems",
    regions: ["india", "americas", "europe"],
  },
  "ecc-prism-mining-psu": { sector: "metals-mining-steel", pillar: "advisory", regions: ["india"] },
  "airports-authority-of-india": {
    sector: "government-public-sector",
    pillar: "enterprise-systems",
    regions: ["india"],
  },
  "cochin-shipyard": { sector: "government-public-sector", pillar: "enterprise-systems", regions: ["india"] },
  "manipal-hospitals": {
    sector: "pharma-healthcare-life-sciences",
    pillar: "enterprise-systems",
    regions: ["india"],
  },
  "acg-worldwide": { sector: "pharma-healthcare-life-sciences", pillar: "enterprise-systems", regions: ["india"] },
  jubilee: { sector: "banking-financial-services", pillar: "enterprise-systems", regions: ["africa"] },
  "physics-wallah": { sector: "technology-digital-natives", pillar: "enterprise-systems", regions: ["india"] },
  avaya: { sector: "technology-digital-natives", pillar: "digital-data-ai", regions: ["americas"] },
  "arjas-steel": { sector: "metals-mining-steel", pillar: "enterprise-systems", regions: ["india"] },
  lumax: { sector: "manufacturing", pillar: "enterprise-systems", regions: ["india"] },
  swiggy: { sector: "technology-digital-natives", pillar: "enterprise-systems", regions: ["india"] },
  redington: {
    sector: "consumer-goods-distribution",
    pillar: "enterprise-systems",
    regions: ["india", "middle-east"],
  },
  "kolte-patil": { sector: "real-estate-infrastructure", pillar: "enterprise-systems", regions: ["india"] },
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
    pillar: "enterprise-systems",
    regions: ["india"],
    what: "SAP SuccessFactors",
    detail:
      "Employee Central as the core HR record, with Onboarding and Compensation, integrated with the company's existing systems.",
  },
  {
    client: "Gulbrandsen Technologies",
    sector: "manufacturing",
    pillar: "enterprise-systems",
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
    pillar: "enterprise-systems",
    regions: ["india"],
    what: "SAP SuccessFactors support",
    detail:
      "SuccessFactors support from November 2021 to September 2025, and automated 360-degree appraisal forms, for about 3,000 employees across plant and corporate sites.",
  },
  {
    client: "PCBL",
    sector: "manufacturing",
    pillar: "enterprise-systems",
    regions: ["india"],
    what: "SAP SuccessFactors support",
    detail:
      "Support for Employee Central, Performance & Goals and Recruiting since 2023, with quarterly reviews and enhancements in line with PCBL's HR plans.",
  },
  {
    client: "RA Chem Pharma",
    sector: "pharma-healthcare-life-sciences",
    pillar: "enterprise-systems",
    regions: ["india"],
    what: "SAP SuccessFactors",
    detail:
      "Employee Central, Recruiting, Onboarding, Performance & Goals and Learning, replacing fully manual HR at a specialty chemicals and pharma intermediates business.",
  },
  {
    client: "Tide Water Oil",
    sector: "manufacturing",
    pillar: "enterprise-systems",
    regions: ["india"],
    what: "SAP SuccessFactors",
    detail:
      "Employee Central, Performance & Goals with calibration, and Learning, with connectors to payroll and legacy systems, for the maker of Veedol lubricants.",
  },
  {
    client: "MCPI",
    sector: "manufacturing",
    pillar: "enterprise-systems",
    regions: ["india"],
    what: "SAP SuccessFactors and support",
    detail:
      "Succession & Development, Recruiting and Onboarding on an existing Employee Central, with support from July 2025 close to the Haldia plant.",
  },
  {
    client: "DENSO International India",
    sector: "manufacturing",
    pillar: "enterprise-systems",
    regions: ["india"],
    what: "SAP SuccessFactors",
    detail:
      "SuccessFactors Employee Central through Succession & Development, for more than 4,000 associates across six group companies in India.",
  },
  {
    client: "Wipro Kawasaki Precision Machinery",
    sector: "manufacturing",
    pillar: "enterprise-systems",
    regions: ["india"],
    what: "SAP S/4HANA",
    detail:
      "S/4HANA for a new hydraulics facility, across finance, materials, sales, EXIM, production, quality, projects and maintenance.",
  },
  {
    client: "Maini Precision Products",
    sector: "manufacturing",
    pillar: "enterprise-systems",
    regions: ["india", "europe"],
    what: "SAP SuccessFactors and support",
    detail:
      "Employee Central, Performance & Goals and Compensation for operations in India and Austria, followed by support.",
  },
  {
    client: "Napino Auto & Electronics",
    sector: "manufacturing",
    pillar: "enterprise-systems",
    regions: ["india"],
    what: "SAP SuccessFactors",
    detail: "Employee Central, Recruiting and Onboarding for an automotive electronics maker.",
  },
  {
    client: "PSA AVTEC Powertrain",
    sector: "manufacturing",
    pillar: "enterprise-systems",
    regions: ["india"],
    what: "SAP SuccessFactors and support",
    detail: "Employee Central with self-service, workflows and alerts, sized for the plant's planned growth.",
  },
  {
    client: "Indo Autotech",
    sector: "manufacturing",
    pillar: "enterprise-systems",
    regions: ["india"],
    what: "SAP SuccessFactors and SAP HCM Payroll",
    detail:
      "Employee Central, Performance & Goals, Learning and Time Management feeding SAP HCM Payroll, contracted in December 2024 as a six-month implementation.",
  },
  {
    client: "KARAM Group",
    sector: "manufacturing",
    pillar: "enterprise-systems",
    regions: ["india"],
    what: "SAP SuccessFactors and support",
    detail:
      "Employee Central, Recruiting, Onboarding and Offboarding, and Performance & Goals, integrated with the existing SAP ERP, for offices in more than eight Indian cities.",
  },
  {
    client: "Synaptics",
    sector: "technology-digital-natives",
    pillar: "enterprise-systems",
    regions: ["india"],
    what: "SAP SuccessFactors and support",
    detail:
      "Employee Central, Recruiting, Onboarding, Learning and Performance & Goals, with support over a relationship of more than two years.",
  },
  {
    client: "Accion Labs",
    sector: "technology-digital-natives",
    pillar: "enterprise-systems",
    regions: ["americas", "india"],
    what: "SAP SuccessFactors",
    detail:
      "Employee Central, Recruiting, Onboarding, Performance & Goals and SAP Jam for more than 2,000 people in 12 offices.",
  },
  {
    client: "Chargebee",
    sector: "technology-digital-natives",
    pillar: "enterprise-systems",
    regions: ["india"],
    what: "SAP SuccessFactors",
    detail:
      "Employee Central, Recruiting, Onboarding, Performance & Goals, Compensation and Succession for a subscription billing software company.",
  },
  {
    client: "MX Business Media",
    sector: "technology-digital-natives",
    pillar: "enterprise-systems",
    regions: ["india"],
    what: "SAP Business ByDesign",
    detail: "Business ByDesign as one cloud ERP across every function of a technical publishing business.",
  },
  {
    client: "STL Networks",
    sector: "technology-digital-natives",
    pillar: "enterprise-systems",
    regions: ["india"],
    what: "SAP SuccessFactors migration and support",
    detail:
      "Five SuccessFactors modules moved to an instance of STL Networks' own in early 2025, a new Onboarding module, and support from October 2025.",
  },
  {
    client: "ARAI",
    sector: "government-public-sector",
    pillar: "enterprise-systems",
    regions: ["india"],
    what: "SAP S/4HANA support",
    detail:
      "Offsite S/4HANA support for the Automotive Research Association of India, with a 60-minute response for critical issues.",
  },
  {
    client: "BHEL Solar Business Division",
    sector: "power-utilities",
    pillar: "enterprise-systems",
    regions: ["india"],
    what: "SAP functional, ABAP and Basis capacity",
    detail:
      "A two-year contract of 400 man-days drawn down on demand, won on open tender and reverse auction, with every work package certified by BHEL.",
  },
  {
    client: "Sentiss Pharma",
    sector: "pharma-healthcare-life-sciences",
    pillar: "enterprise-systems",
    regions: ["india"],
    what: "SAP SuccessFactors",
    detail:
      "Employee Central, Recruiting, Onboarding, Performance & Goals, Learning and Succession for an ophthalmic pharma company of more than 900 people.",
  },
  {
    client: "Narayan Seva Sansthan",
    sector: "pharma-healthcare-life-sciences",
    pillar: "enterprise-systems",
    regions: ["india"],
    what: "SAP S/4HANA and SAP HCM Payroll",
    detail:
      "S/4HANA for finance, materials, sales, projects and maintenance, with payroll linked to HR, time and finance, for a non-profit running more than 12 hospitals.",
  },
  {
    client: "NCDEX",
    sector: "banking-financial-services",
    pillar: "enterprise-systems",
    regions: ["india"],
    what: "SAP SuccessFactors and support",
    detail:
      "Performance & Goals with cascading goals and real-time feedback, and Compensation, for the National Commodity & Derivatives Exchange.",
  },
  {
    client: "Pavai Infra Geotech",
    sector: "real-estate-infrastructure",
    pillar: "enterprise-systems",
    regions: ["india"],
    what: "SAP Business ByDesign",
    detail: "Business ByDesign as one cloud ERP for an infrastructure projects business working in India and Bhutan.",
  },
  {
    client: "Trilegal",
    sector: null,
    pillar: "enterprise-systems",
    regions: ["india"],
    what: "SAP SuccessFactors",
    detail: "Employee Central with self-service, Recruiting, Onboarding and Performance & Goals for a law firm.",
  },
];

/**
 * The first rows of the list, before "Show all": one story from each industry where there is one,
 * all three services, and four regions.
 */
export const storyOrder = [
  "nmdc-steel",
  "varun-beverages",
  "proximus-nxt",
  "manipal-hospitals",
  "wipro-infrastructure-engineering",
  "avaya",
  "kenya-railways",
  "jubilee",
  "welspun-group",
  "ecc-prism-mining-psu",
];

/**
 * The stories that move past beside the headline (owner, 26 Dec 2026: "showcasing the latest client
 * stories"): one from each of the nine industries, most recent work first where the record gives a
 * date. Their figures and lines are the site's one set, in content/story-cards.ts.
 */
export const latestStories = [
  "airports-authority-of-india", // awarded April 2026
  "vahdam-india", // support renewed every January
  "aptransco", // since 2022, extended beyond its first 36 months
  "swiggy", // agreement March 2024
  "triveni-turbines", // live September 2023
  "manipal-hospitals", // support from 2023
  "global-engineering-consultancy", // live 2023
  "nmdc-steel",
  "jubilee",
];

/** Words on the index (v2 copy rules, 16 Dec 2026: plain, no kickers, no full stop on noun headings). */
export const ourWorkCopy = {
  metaTitle: "Our work",
  metaDescription:
    "How In2IT EBS has implemented and supported SAP, SuccessFactors and data platforms for clients in India, Africa, the Middle East, Europe and South-East Asia.",
  h1: "Client work across nine industries",
  accent: "nine industries",
  sub: "We implement and support enterprise platforms, business applications and data solutions for clients across India, Africa, the Middle East, Europe and South-East Asia.",
  showcase: "Latest client stories",
  all: {
    heading: "All client stories",
    search: "Search by client",
    allIndustries: "All industries",
    allRegions: "All regions",
    empty: "No clients match these filters.",
    clear: "Clear filters",
    more: (n: number) => `Show all ${n} clients`,
  },
  story: {
    background: "Background",
    did: "What we did",
    scope: "In scope",
    engagements: "Engagements",
    figures: "Figures",
    result: "Result",
    how: "How we worked",
    more: "More client stories",
    all: "All client stories",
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
  /** Where the work was, as the story or note words it. */
  place: string;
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
        place: study.region,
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
    place: e.regions.map((r) => regions.find((o) => o.id === r)?.name ?? r).join(", "),
  }));
  const rank = (c: WorkCard) => {
    const k = storyOrder.indexOf(c.key);
    return k >= 0 ? k : storyOrder.length;
  };
  // stories first, the chosen few at the top in their order (Array.sort is stable), short notes last
  return [...full.sort((a, b) => rank(a) - rank(b)), ...short];
}

/** Industry, service and place for a story row's side column. */
export const rowMeta = (sector: SectorSlug | null, pillar: Pillar, where?: string) => [
  sectorName(sector),
  pillarName(pillar),
  ...(where ? [where] : []),
];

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
