/**
 * The client story card (owner, 26 Dec 2026): one format everywhere stories are shown as cards, the
 * one used for "Selected work" on the services pages. A figure, one line on what it counts, the
 * client, and the service. Drawn by components/our-work/story-cards.tsx on the Industries hub, the
 * nine sector pages, client story pages and Insights articles.
 *
 * Keyed by the published slug, so a client switched to anonymous (`withhold`) needs an entry under
 * its anonymous slug with nothing in it that leads back to the client. tests/story-cards.test.ts
 * fails when a published story has no card. Client names are never written here: they come from the
 * published story, as do all the facts (content/case-studies*.ts, Case Study Library v10).
 *
 * `detail` carries on from the figure, so it starts in lower case and takes no full stop.
 */
import { publicCaseStudies } from "./case-studies";
import { publicStory, sectorName, storyPlacement } from "./our-work";

type Card = { figure: string; detail: string; service: string };

/** Service names as the services pages write them. */
const ERP = "ERP transformation";
const HR = "HR and payroll";
const CLOUD = "Cloud migration and modernisation";
const MANAGED = "Managed services and support";

const cards: Record<string, Card> = {
  // ---------------------------------------------------------------- metals, mining and steel
  nmdc: {
    figure: "40+",
    detail: "change requests delivered for NMDC and NMDC Steel by one onsite S/4HANA support team",
    service: MANAGED,
  },
  "nmdc-steel": {
    figure: "24x7",
    detail: "onsite S/4HANA application management for a newly commissioned integrated steel plant",
    service: MANAGED,
  },
  nalco: {
    figure: "Permit to work",
    detail: "and plant maintenance on SAP across the mines and smelter, won on open tender",
    service: ERP,
  },
  "odisha-mining-corporation": {
    figure: "3 contracts",
    detail: "won on open tender in four years, starting with computer vision attendance at the head office",
    service: "Applied AI",
  },
  "arjas-steel": {
    figure: "8 modules",
    detail: "of SAP ERP designed for a steel plant, rolled out in two waves and live in 2022",
    service: ERP,
  },
  "ecc-prism-mining-psu": {
    figure: "US$260K+",
    detail: "in two-year savings identified and signed off by the client, more than the cost of the audit",
    service: "ECC Prism",
  },

  // ---------------------------------------------------------------- power and utilities
  "state-power-distribution-south-india": {
    figure: "3 phases",
    detail: "from SAP ECC to RISE with SAP S/4HANA, with core ERP already live",
    service: ERP,
  },
  powergrid: {
    figure: "About 1,200",
    detail: "senior executives in succession planning on SAP SuccessFactors",
    service: HR,
  },
  aptransco: {
    figure: "3 years",
    detail:
      "of SAP support on site, with a 15-person team running the utility's other applications and infrastructure since 2022",
    service: MANAGED,
  },
  "delhi-transco": {
    figure: "5 functions",
    detail: "supported on SAP under one annual contract: logistics, finance, contract accounting, HR and payroll",
    service: MANAGED,
  },

  // ---------------------------------------------------------------- government and public sector
  "kenya-railways": {
    figure: "10 months",
    detail: "from legacy systems to SAP, covering finance, procurement, sales, production and HR",
    service: ERP,
  },
  "public-sector-logistics-operator-southern-africa": {
    figure: "Live in 2025",
    detail: "after we took over an S/4HANA conversion already under way, with operations uninterrupted",
    service: ERP,
  },
  "development-finance-agency-southern-africa": {
    figure: "1 weekend",
    detail: "for the production cutover from SAP ECC to S/4HANA, with no business disruption",
    service: ERP,
  },
  "airports-authority-of-india": {
    figure: "15 people",
    detail: "on site in Delhi running SAP support, after a one-month handover",
    service: MANAGED,
  },
  "cochin-shipyard": {
    figure: "1 month",
    detail: "to an approved blueprint for running ship repair projects and draft invoices in SAP",
    service: ERP,
  },

  // ---------------------------------------------------------------- manufacturing
  "hero-motocorp": {
    figure: "14,000",
    detail: "employees on SAP SuccessFactors Employee Central, supported by the same team since 2019–20",
    service: HR,
  },
  "wipro-infrastructure-engineering": {
    figure: "5 months",
    detail: "from ECC to S/4HANA 2022 on RISE with SAP, across 20+ facilities on four continents",
    service: ERP,
  },
  "triveni-turbines": {
    figure: "16 weeks",
    detail: "from ECC to S/4HANA 2022 on RISE with SAP, for a turbine maker with customers in 80+ countries",
    service: ERP,
  },
  "welspun-group": {
    figure: "7 years",
    detail: "of SuccessFactors, SAP support and specialist engineers for 13 group companies",
    service: MANAGED,
  },
  lumax: {
    figure: "About 3,950",
    detail: "Employee Central users in India and Taiwan, with payroll linked to SuccessFactors",
    service: HR,
  },

  // ---------------------------------------------------------------- consumer goods and distribution
  "varun-beverages": {
    figure: "6 countries",
    detail: "on one HR platform, with e-invoicing linked to three revenue authorities in Africa",
    service: HR,
  },
  "waycool-foods": {
    figure: "One team",
    detail: "to size, migrate and support S/4HANA on RISE with SAP and Microsoft Azure",
    service: CLOUD,
  },
  "vahdam-india": {
    figure: "18%",
    detail: "lower manpower cost, with procurement, manufacturing, finance and sales on one S/4HANA Cloud system",
    service: ERP,
  },
  "devyani-food-industries-kenya": {
    figure: "8 weeks",
    detail: "to move an SAP ECC production system from the client's own servers to Microsoft Azure",
    service: CLOUD,
  },
  "national-retail-chain-india": {
    figure: "6 months",
    detail: "to go live on SuccessFactors Employee Central and Performance & Goals",
    service: HR,
  },
  redington: {
    figure: "24 countries",
    detail: "on one learning system, linked to LinkedIn Learning and supported since 2021",
    service: HR,
  },

  // ---------------------------------------------------------------- pharma, healthcare, life sciences
  "manipal-hospitals": {
    figure: "About 11,000",
    detail: "people on one SuccessFactors platform, delivered in two waves and supported since 2023",
    service: HR,
  },
  "acg-worldwide": {
    figure: "One career site",
    detail: "and one hiring process for every country where ACG recruits, supported since 2020",
    service: HR,
  },

  // ---------------------------------------------------------------- technology and digital natives
  "global-it-infrastructure-provider": {
    figure: "46 legal entities",
    detail: "on S/4HANA Cloud in nine months, with group reporting under IFRS and US GAAP",
    service: ERP,
  },
  "proximus-nxt": {
    figure: "700+",
    detail: "requirements tested against S/4HANA Public Cloud before the build, most of them met by the standard",
    service: "Transformation strategy and governance",
  },
  livspace: {
    figure: "5 months",
    detail: "to bring about 4,000 people in four countries onto SuccessFactors and SAP Concur",
    service: HR,
  },
  tredence: {
    figure: "7 countries",
    detail: "on one SuccessFactors platform, with support renewed every year since 2020",
    service: HR,
  },
  "education-technology-company-india": {
    figure: "100,000+",
    detail: "student transactions a day, the volume its S/4HANA Cloud finance platform was designed for",
    service: ERP,
  },
  avaya: {
    figure: "8 months",
    detail: "to talent analytics on SAP Analytics Cloud, delivered at a fixed price",
    service: "Data Engineering and Analytics",
  },
  swiggy: {
    figure: "3 months",
    detail: "to put employee expenses on SAP Concur, linked to HR and ERP systems that are not SAP",
    service: "Integration and automation",
  },

  // ---------------------------------------------------------------- banking and financial services
  jubilee: {
    figure: "3 countries",
    detail: "with payroll run from one employee record, on six SuccessFactors modules",
    service: HR,
  },

  // ---------------------------------------------------------------- real estate and infrastructure
  "global-engineering-consultancy": {
    figure: "3 products",
    detail: "live in 2023 and supported since: S/4HANA Cloud, SuccessFactors and Sales Cloud",
    service: ERP,
  },
  "kolte-patil": {
    figure: "One programme",
    detail: "for cloud HR on SuccessFactors and payroll on SAP HCM",
    service: HR,
  },
};

export type StoryCard = Card & { slug: string; client: string; sector: string; href: string };

/**
 * The cards for these stories, in this order. Takes any of a story's slugs, named or anonymous,
 * and leaves out a story that is not published.
 */
export function storyCards(slugs: string[]): StoryCard[] {
  return slugs.flatMap((asked) => {
    const story = publicStory(asked);
    const card = story && cards[story.slug];
    if (!card) return [];
    const placement = storyPlacement(story.slug);
    return [
      {
        ...card,
        slug: story.slug,
        client: story.client,
        sector: sectorName(placement?.sector ?? null),
        href: `/our-work/${story.slug}/`,
      },
    ];
  });
}

/** Published stories without a card, and cards without a published story (for the test). */
export function storyCardGaps() {
  const published = new Set(publicCaseStudies.map((c) => c.slug));
  return {
    missing: [...published].filter((slug) => !cards[slug]),
    orphaned: Object.keys(cards).filter((slug) => !published.has(slug)),
  };
}
