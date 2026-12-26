/**
 * The nine v1 sector pages (December 2026), one shared template: components/industries-v1/sector-page.tsx.
 *
 * Plain copy, per the owner's review of the Industries hub (14 Dec 2026): headings name things, no
 * aphorisms, no module lists, one hard fact on the first screen. Every fact comes from the pages
 * this replaces (content/legacy-industries.ts) or from a published case study
 * (content/our-work.ts). A sector with no published story shows "Client stories coming soon".
 * Story names and links are resolved through publicStory() (content/our-work.ts) at render, so a
 * client switched to anonymous shows its anonymous name here too.
 *
 * These pages are not overlaid by the /admin CMS (the legacy sector pages were): edit here.
 */

import { publicStory } from "./our-work";

export type SectorStory = { slug: string; client: string; place: string; body: string };
export type SectorService = { name: string; pillar: string; body: string; href: string };

export type SectorPageV1 = {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  /** A run of words in the h1 set in the italic accent; no punctuation inside it. */
  accent?: string;
  sub: string;
  work: { heading: string; items: { title: string; body: string }[] };
  /** One large statement that lights up word by word as it crosses the screen. */
  statement: { text: string; accent?: string };
  stories: SectorStory[];
  related: SectorService[];
  /** The sector as named in the closing heading ("Discuss your technology priorities in ..."). */
  closingArea: string;
};

const S = "/services/";
const svc = {
  // Enterprise Systems capabilities (17 Dec 2026): the SAP and RISE cards became ERP transformation.
  erp: {
    name: "ERP transformation",
    pillar: "Enterprise Systems",
    body: "We implement S/4HANA across finance, supply chain, manufacturing and sales, and move ECC systems onto it.",
    href: `${S}erp-transformation/`,
  },
  hr: {
    name: "HR and payroll",
    pillar: "Enterprise Systems",
    body: "We implement and support SuccessFactors and Workday, with three parallel payroll runs before go-live.",
    href: `${S}hr-and-payroll/`,
  },
  managed: {
    name: "Managed services and support",
    pillar: "Enterprise Systems",
    body: "We support your systems against four severity bands, with monthly reporting and a named service manager.",
    href: `${S}managed-services/`,
  },
  appEng: {
    name: "Application Engineering",
    pillar: "Digital, Data & AI",
    body: "Web, mobile and enterprise applications, integrated with your core systems.",
    href: `${S}application-engineering/`,
  },
  dataEng: {
    name: "Data Engineering and Analytics",
    pillar: "Digital, Data & AI",
    body: "Pipelines and dashboards that reconcile to the system of record.",
    href: `${S}data-engineering-analytics/`,
  },
  appliedAi: {
    name: "Applied AI",
    pillar: "Digital, Data & AI",
    body: "Forecasting, anomaly detection and document understanding, tied to a measure you report.",
    href: `${S}applied-ai/`,
  },
  strategy: {
    name: "Transformation strategy and governance",
    pillar: "Advisory",
    body: "We plan multi-year programmes in phases and help run them through each stage gate to go-live.",
    href: `${S}advisory/transformation-strategy-and-governance/`,
  },
  privacy: {
    name: "Data protection and privacy",
    pillar: "Advisory",
    body: "We build DPDP, GDPR and ISO/IEC 27701 requirements into the systems that hold personal data.",
    href: `${S}advisory/data-protection-and-privacy/`,
  },
} satisfies Record<string, SectorService>;

export const sectorPagesV1: SectorPageV1[] = [
  {
    slug: "metals-mining-steel",
    name: "Metals, mining and steel",
    metaTitle: "SAP for Mining & Metals in India",
    metaDescription:
      "SAP for mines, steel plants and metals producers: grade-based pricing, weighbridge control, fleet maintenance and statutory levies.",
    h1: "Technology for mining, metals and steel operations.",
    accent: "steel operations",
    sub: "We implement and support enterprise systems for mining and metals businesses, including NMDC, India's largest iron-ore miner.",
    work: {
      heading: "What we build for mines and plants.",
      items: [
        {
          title: "Grade-based pricing",
          body: "Ore is invoiced on its tested grade. Lab results are checked against the contract after dispatch, and the credit or debit note follows automatically.",
        },
        {
          title: "Gate and weighbridge control",
          body: "One gate module at mines, plants and pellet plants, linked to truck and rail weighbridges. Every vehicle movement is tied to a delivery document.",
        },
        {
          title: "Production confirmation",
          body: "Drilling, blasting and excavation data comes in from the plant systems, so planning and valuation use the same stockpile figures.",
        },
        {
          title: "Fleet maintenance",
          body: "Excavators, dumpers, drills and crushers on SAP Plant Maintenance. Hour meters trigger servicing, and fuel is costed to each machine.",
        },
        {
          title: "Statutory levies",
          body: "Levies are calculated from quantity and grade inside the transaction, and the invoice printed at the gate carries a digital signature.",
        },
        {
          title: "Permit to work",
          body: "Work Clearance Management stops an isolation being lifted while someone is still inside the equipment, and keeps the record auditors ask for.",
        },
      ],
    },
    statement: {
      text: "Three Navratna public sector companies are among our mining and metals clients.",
      accent: "Three Navratna",
    },
    stories: [
      {
        slug: "nmdc",
        client: "NMDC",
        place: "Hyderabad, India",
        body: "S/4HANA application management on site, with more than 40 change requests delivered.",
      },
      {
        slug: "nmdc-steel",
        client: "NMDC Steel",
        place: "Nagarnar, India",
        body: "24x7 S/4HANA support on site at the integrated steel plant.",
      },
      {
        slug: "nalco",
        client: "NALCO",
        place: "Odisha, India",
        body: "Plant Maintenance with Work Clearance Management, won on open tender.",
      },
      {
        slug: "odisha-mining-corporation",
        client: "Odisha Mining Corporation",
        place: "Odisha, India",
        body: "Three contracts in four years: AI attendance, managed infrastructure and SAP integration.",
      },
      {
        slug: "arjas-steel",
        client: "Arjas Steel",
        place: "India",
        body: "SAP ERP across eight modules and SuccessFactors for an integrated steel plant, live in 2022.",
      },
      {
        slug: "ecc-prism-mining-psu",
        client: "A large public sector mining company",
        place: "India",
        body: "A six-week, fixed-price audit of its SAP ECC estate, with two-year savings signed off.",
      },
    ],
    related: [svc.erp, svc.managed, svc.appliedAi],
    closingArea: "metals, mining and steel",
  },
  {
    slug: "power-utilities",
    name: "Power and utilities",
    metaTitle: "SAP for Power & Water Utilities",
    metaDescription:
      "SAP for power distribution, transmission and generation companies and water utilities, from meter to cash and asset maintenance.",
    h1: "Enterprise technology for power and water utilities.",
    accent: "water utilities",
    sub: "We support distribution, transmission and generation organisations, including POWERGRID, APTRANSCO and Delhi Transco.",
    work: {
      heading: "What we cover in power and water.",
      items: [
        {
          title: "Distribution",
          body: "ECC to RISE with SAP S/4HANA, connected to the GIS, billing, metering and attendance systems, with reporting in real time.",
        },
        {
          title: "Transmission",
          body: "Network asset maintenance and project systems for grid capital spend, with year-round application support.",
        },
        {
          title: "Generation",
          body: "Plant maintenance, capital projects and procurement on shared templates, including one rolled out to 126 plants in 26 countries.",
        },
        {
          title: "Water and wastewater",
          body: "Treatment works, pumps and networks on S/4HANA Utilities, which runs electricity, water and sewerage on one data model.",
        },
        {
          title: "Operational systems",
          body: "Meter data, GIS, outage management and prepaid vending connected to SAP. OT integration follows IEC 62443.",
        },
      ],
    },
    statement: {
      text: "Our distribution work covers 18 districts and a network serving more than 15 million people.",
      accent: "15 million people",
    },
    stories: [
      {
        slug: "tgnpdcl",
        client: "TGNPDCL",
        place: "Telangana, India",
        body: "ECC to RISE with SAP S/4HANA in phases, with analytics dashboards for operations.",
      },
      {
        slug: "powergrid",
        client: "POWERGRID",
        place: "India",
        body: "SuccessFactors succession planning for about 1,200 senior executives.",
      },
      {
        slug: "aptransco",
        client: "APTRANSCO",
        place: "Andhra Pradesh, India",
        body: "Three years of on-site application support for the ERP estate.",
      },
      {
        slug: "delhi-transco",
        client: "Delhi Transco",
        place: "Delhi, India",
        body: "Annual support across the SAP estate, with legacy processes automated.",
      },
    ],
    related: [
      svc.erp,
      {
        name: "Smart Meter to Cash",
        pillar: "Fast track",
        body: "Meter reads turned into billed and collected revenue, with one partner accountable for the whole flow.",
        href: `${S}smart-meter-to-cash/`,
      },
      svc.managed,
    ],
    closingArea: "power and utilities",
  },
  {
    slug: "government-public-sector",
    name: "Government and public sector",
    metaTitle: "SAP for PSUs & State Government",
    metaDescription:
      "SAP for public sector undertakings and state-owned enterprises in India, Kenya and South Africa, won on open tender and built for audit.",
    h1: "Technology delivery for public institutions and state-owned enterprises.",
    accent: "state-owned enterprises",
    sub: "We have secured public-sector engagements through open tender in India, Kenya and South Africa, including work with Kenya Railways and Odisha Mining Corporation.",
    work: {
      heading: "How we work with public bodies.",
      items: [
        {
          title: "Open tender",
          body: "Each engagement was won separately against a published request for proposal, several through central procurement portals.",
        },
        {
          title: "Change control",
          body: "Every configuration change and approval is logged and tied to a named person, ready for statutory audit.",
        },
        {
          title: "Segregation of duties",
          body: "On our mining estate, no single role can take a lot from contract to invoice. It is a control auditors ask about.",
        },
        {
          title: "Data residency",
          body: "Indian public sector workloads run on MeitY-compliant hosting, with the data centre and disaster recovery in India.",
        },
        {
          title: "Infrastructure and integration",
          body: "For Odisha Mining Corporation we also run servers, databases and network security, and link SAP to its MIS.",
        },
      ],
    },
    statement: {
      text: "Kenya Railways moved from legacy systems to SAP in ten months.",
      accent: "ten months",
    },
    stories: [
      {
        slug: "kenya-railways",
        client: "Kenya Railways",
        place: "Kenya",
        body: "A fresh SAP implementation for the national rail operator.",
      },
      {
        slug: "public-sector-logistics-operator-southern-africa",
        client: "A public sector logistics operator, Southern Africa",
        place: "Southern Africa",
        body: "ECC to S/4HANA, completed without disrupting operations.",
      },
      {
        slug: "development-finance-agency-southern-africa",
        client: "A development finance agency, Southern Africa",
        place: "Southern Africa",
        body: "ECC to S/4HANA, cut over in a single weekend.",
      },
      {
        slug: "airports-authority-of-india",
        client: "Airports Authority of India",
        place: "India",
        body: "SAP ECC support taken over from the previous partner, with a 15-person team on site in Delhi.",
      },
      {
        slug: "cochin-shipyard",
        client: "Cochin Shipyard",
        place: "India",
        body: "Ship repair restructured in SAP, with draft invoices at WBS level and online completion certificates.",
      },
    ],
    related: [svc.strategy, svc.privacy, svc.managed],
    closingArea: "government and public sector",
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    metaTitle: "SAP for Manufacturing & Engineering",
    metaDescription:
      "S/4HANA and RISE with SAP for industrial manufacturers: ECC conversions, engineering projects, SuccessFactors and managed support.",
    h1: "Enterprise systems for complex manufacturing operations.",
    accent: "manufacturing operations",
    sub: "We have delivered SAP ECC to S/4HANA programmes for Wipro Infrastructure Engineering and Triveni Turbine, with go-live completed in five months and 16 weeks respectively.",
    work: {
      heading: "What we deliver for manufacturers.",
      items: [
        {
          title: "S/4HANA conversion",
          body: "Brownfield moves from ECC to S/4HANA on RISE, covering procurement, recall traceability, planning, quality and production scheduling.",
        },
        {
          title: "Engineering projects",
          body: "Greenfield S/4HANA for engineering and construction work, from concept through commissioning to after-sales service.",
        },
        {
          title: "Cloud ERP for mid-sized plants",
          body: "S/4HANA Cloud Public Edition on standard industry processes, with quarterly releases instead of a multi-year programme.",
        },
        {
          title: "HR on SuccessFactors",
          body: "Employee Central, recruiting, performance and learning for plant and office staff, as one record across group companies.",
        },
        {
          title: "Support",
          body: "Managed support under published severity levels, including for systems we did not implement, and engineers placed in plant IT teams.",
        },
      ],
    },
    statement: {
      text: "We have worked with Welspun for seven years, across 13 group companies.",
      accent: "seven years",
    },
    stories: [
      {
        slug: "hero-motocorp",
        client: "Hero MotoCorp",
        place: "India",
        body: "SuccessFactors Employee Central for 14,000 employees, supported by us since 2019.",
      },
      {
        slug: "wipro-infrastructure-engineering",
        client: "Wipro Infrastructure Engineering",
        place: "Four continents",
        body: "S/4HANA 2022 on RISE with SAP, across more than 20 facilities.",
      },
      {
        slug: "triveni-turbines",
        client: "Triveni Turbine",
        place: "India",
        body: "RISE with SAP on Azure for a steam turbine maker with customers in 80+ countries.",
      },
      {
        slug: "welspun-group",
        client: "Welspun Group",
        place: "India, the USA and Saudi Arabia",
        body: "SuccessFactors, SAP support and specialist engineers across the group.",
      },
      {
        slug: "lumax",
        client: "Lumax group",
        place: "India and Taiwan",
        body: "SuccessFactors and SAP HCM Payroll, including licences and support.",
      },
    ],
    related: [svc.erp, svc.hr, svc.managed],
    closingArea: "manufacturing",
  },
  {
    slug: "consumer-goods-distribution",
    name: "Consumer goods and distribution",
    metaTitle: "SAP for Consumer Goods & Retail",
    metaDescription:
      "SAP and SuccessFactors for food, beverage and retail businesses: HR across countries, e-invoicing with tax authorities and cloud ERP.",
    h1: "Systems for consumer brands and distribution networks.",
    accent: "distribution networks",
    sub: "We implement and support HR, ERP and tax systems for consumer businesses in seven countries, including Varun Beverages, VAHDAM India and WayCool Foods.",
    work: {
      heading: "What we deliver for consumer businesses.",
      items: [
        {
          title: "One HR platform across countries",
          body: "SuccessFactors and SAP HCM as one platform across legal entities, then extended into recruiting, onboarding and performance.",
        },
        {
          title: "Tax authority integrations",
          body: "E-invoicing and fiscal device links with revenue authorities in southern and eastern Africa, each with a legal deadline.",
        },
        {
          title: "Procurement",
          body: "Sourcing, supplier collaboration, contracts and spend visibility for a beverage business in fourteen countries.",
        },
        {
          title: "Cloud ERP for online brands",
          body: "S/4HANA Cloud Public Edition for digital-first brands, connected to GST reporting and their commerce platforms.",
        },
      ],
    },
    statement: {
      text: "Devyani Food Industries moved SAP from its own servers to Microsoft Azure in eight weeks.",
      accent: "eight weeks",
    },
    stories: [
      {
        slug: "varun-beverages",
        client: "Varun Beverages",
        place: "Seven countries",
        body: "SuccessFactors for HR across seven countries, with statutory e-invoicing in each.",
      },
      {
        slug: "waycool-foods",
        client: "WayCool Foods",
        place: "India",
        body: "RISE with SAP S/4HANA for India's largest agri-commerce company.",
      },
      {
        slug: "vahdam-india",
        client: "VAHDAM India",
        place: "130 countries",
        body: "Live on GROW with SAP in 12 months, for a tea brand sold in 130 countries.",
      },
      {
        slug: "devyani-food-industries-kenya",
        client: "Devyani Food Industries",
        place: "Kenya",
        body: "SAP ECC moved from its own servers to Microsoft Azure in eight weeks.",
      },
      {
        slug: "bata-india",
        client: "Bata India",
        place: "India",
        body: "SuccessFactors Employee Central and Performance and Goals, live in six months.",
      },
      {
        slug: "redington",
        client: "Redington",
        place: "24 countries",
        body: "SuccessFactors Learning linked to LinkedIn Learning, supported since 2021.",
      },
    ],
    related: [svc.hr, svc.erp, svc.dataEng],
    closingArea: "consumer goods and distribution",
  },
  {
    slug: "pharma-healthcare-life-sciences",
    name: "Pharma, healthcare and life sciences",
    metaTitle: "SAP for Pharma & Life Sciences",
    metaDescription:
      "SuccessFactors and SAP for drug makers, hospital groups, biotech and diagnostics companies, with training records kept ready for inspection.",
    h1: "Enterprise platforms for healthcare and life sciences.",
    accent: "life sciences",
    sub: "We implement and support SuccessFactors and SAP for clients across pharmaceutical manufacturing, hospitals, biotechnology and diagnostics.",
    work: {
      heading: "What we deliver in life sciences.",
      items: [
        {
          title: "Training and qualification records",
          body: "Who was certified to do what, and when, is evidence in an inspection. We keep those records current through every change.",
        },
        {
          title: "Hospital groups",
          body: "SuccessFactors in two phases for one of India's largest private hospital networks, built around continuous shifts and credentialing.",
        },
        {
          title: "Pharmaceutical manufacturing",
          body: "SuccessFactors for makers of capsules, sterile antibiotics, formulations and eye-care products, from recruiting to learning.",
        },
        {
          title: "Biotech and ingredients",
          body: "Multi-year SuccessFactors terms for biotech and API producers, and SAP support for herbal and animal health ingredient makers.",
        },
        {
          title: "Diagnostics and medical devices",
          body: "RISE with SAP for diagnostics and medical device operations.",
        },
      ],
    },
    statement: {
      text: "Our longest-running engagement in this sector has been live for six years.",
      accent: "six years",
    },
    stories: [
      {
        slug: "manipal-hospitals",
        client: "Manipal Hospitals",
        place: "India",
        body: "SuccessFactors for about 11,000 people, in two waves, supported since 2023.",
      },
      {
        slug: "acg-worldwide",
        client: "ACG Worldwide",
        place: "More than 100 countries",
        body: "SuccessFactors Recruiting, Onboarding and Performance and Goals, supported since 2020.",
      },
    ],
    related: [svc.hr, svc.managed, svc.privacy],
    closingArea: "pharma, healthcare and life sciences",
  },
  {
    slug: "technology-digital-natives",
    name: "Technology and digital natives",
    metaTitle: "SAP for Technology & Scale-ups",
    metaDescription:
      "S/4HANA Cloud and SuccessFactors for technology companies and scale-ups moving off spreadsheets, live in months rather than years.",
    h1: "Cloud ERP and HR platforms for technology companies.",
    accent: "technology companies",
    sub: "We implement S/4HANA Cloud and SuccessFactors for technology businesses. One IT services client went live across 46 legal entities in nine months.",
    work: {
      heading: "What we deliver for technology companies.",
      items: [
        {
          title: "Cloud ERP on standard processes",
          body: "S/4HANA Cloud Public or Private Edition for finance, procurement, sales and professional services, on SAP's standard processes.",
        },
        {
          title: "Volume",
          body: "Systems sized for real load, including an edtech business handling more than 100,000 student transactions a day.",
        },
        {
          title: "Subscription billing",
          body: "Subscription billing, variant configuration and IFRS 15 revenue recognition for a European telecoms operator.",
        },
        {
          title: "HR for distributed teams",
          body: "SuccessFactors across countries, with one employee record and links to travel and expense.",
        },
        {
          title: "Integration",
          body: "Commerce platforms, payment gateways, e-invoicing and the CRM connected to the ERP, so orders match across systems.",
        },
      ],
    },
    statement: {
      text: "Proximus NXT tested more than 700 requirements against S/4HANA Public Cloud before committing to a build. Most were already met.",
      accent: "700 requirements",
    },
    stories: [
      {
        slug: "global-it-infrastructure-provider",
        client: "A global IT infrastructure and services provider",
        place: "Americas, APAC and EMEA",
        body: "SAP S/4HANA Cloud across 46 legal entities, with IFRS and US GAAP reporting.",
      },
      {
        slug: "proximus-nxt",
        client: "Proximus NXT",
        place: "Belgium",
        body: "A fit-to-standard test of S/4HANA Public Cloud before the build.",
      },
      {
        slug: "livspace",
        client: "Livspace",
        place: "Four countries",
        body: "SuccessFactors and SAP Concur for about 4,000 employees, live in five months.",
      },
      {
        slug: "tredence",
        client: "Tredence",
        place: "India, the USA and Canada",
        body: "SuccessFactors from hire to compensation, supported every year since 2020.",
      },
      {
        slug: "education-technology-company-india",
        client: "An education technology company, India",
        place: "India",
        body: "S/4HANA Cloud Public Edition built for very high invoice volumes.",
      },
      {
        slug: "avaya",
        client: "Avaya",
        place: "Worldwide",
        body: "Talent analytics on SAP Analytics Cloud, built on SuccessFactors data, in eight months.",
      },
    ],
    related: [svc.erp, svc.hr, svc.appEng],
    closingArea: "technology and digital businesses",
  },
  {
    slug: "banking-financial-services",
    name: "Banking and financial services",
    metaTitle: "SAP for Banking & Development Finance",
    metaDescription:
      "S/4HANA for development finance institutions and lenders: a brownfield conversion on RISE with SAP, built for public sector audit.",
    h1: "Enterprise systems for lenders and financial institutions.",
    accent: "financial institutions",
    sub: "We converted a state-established development finance institution with more than 500 employees from ECC 6.0 to S/4HANA on RISE.",
    work: {
      heading: "What we delivered.",
      items: [
        {
          title: "Readiness and conversion",
          body: "A readiness assessment, then a brownfield conversion of the full ECC 6.0 estate to S/4HANA on RISE with SAP.",
        },
        {
          title: "Custom code and data",
          body: "Custom code remediated and data validated, with legacy customisation replaced by standard processes where possible.",
        },
      ],
    },
    statement: {
      text: "A regulated lender needs what a bank's back office needs: clear finances, auditable processes and a core that keeps running while lending continues.",
      accent: "keeps running",
    },
    stories: [
      {
        slug: "jubilee",
        client: "Jubilee",
        place: "Kenya, Uganda and Tanzania",
        body: "Six SuccessFactors modules, including Employee Central Payroll, replacing a legacy HR system.",
      },
    ],
    related: [svc.erp, svc.strategy, svc.managed],
    closingArea: "banking and financial services",
  },
  {
    slug: "real-estate-infrastructure",
    name: "Real estate and infrastructure",
    metaTitle: "SAP for Real Estate & Infrastructure",
    metaDescription:
      "SAP S/4HANA Cloud for property and workspace operators: implementation, managed support and SAP licences from one partner.",
    h1: "Enterprise platforms for property and infrastructure operators.",
    accent: "infrastructure operators",
    sub: "We implement, support and license S/4HANA Cloud for a flexible workspace operator in India, alongside work with one of the country's largest commercial developers.",
    work: {
      heading: "What we delivered.",
      items: [
        {
          title: "Implementation, support and licences",
          body: "RISE with SAP S/4HANA Cloud for the Indian operation of a flexible workspace business, with its support and SAP licences from us.",
        },
      ],
    },
    statement: {
      text: "Property runs on long-lived assets, many entities, recurring revenue and capital projects, the same ground as our utilities and engineering work.",
      accent: "the same ground",
    },
    stories: [
      {
        slug: "global-engineering-consultancy",
        client: "An engineering consultancy, India",
        place: "India",
        body: "S/4HANA Cloud, SuccessFactors and Sales Cloud, live in 2023 and supported since.",
      },
      {
        slug: "kolte-patil",
        client: "Kolte Patil Developers",
        place: "India",
        body: "SuccessFactors and SAP HCM Payroll.",
      },
    ],
    related: [svc.erp, svc.managed, svc.dataEng],
    closingArea: "real estate and infrastructure",
  },
];

// Names and links follow the published stories, so a withheld client shows anonymously here too.
for (const page of sectorPagesV1) {
  page.stories = page.stories.flatMap((story) => {
    const published = publicStory(story.slug);
    return published ? [{ ...story, ...published }] : [];
  });
}

export const getSectorPageV1 = (slug: string) => sectorPagesV1.find((p) => p.slug === slug);
