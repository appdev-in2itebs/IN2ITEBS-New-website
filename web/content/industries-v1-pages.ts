/**
 * The nine v1 sector pages (December 2026), one shared template: components/industries-v1/sector-page.tsx.
 *
 * Plain copy, per the owner's review of the Industries hub (14 Dec 2026): headings name things, no
 * aphorisms, no module lists, one hard fact on the first screen. Search titles, descriptions and the
 * line under the headline describe the work in general words, not product names (owner, 26 Dec 2026). Every fact comes from the pages
 * this replaces (content/legacy-industries.ts) or from a published case study
 * (content/our-work.ts). A sector with no published story shows "Client stories coming soon".
 * Stories are listed by slug only: their names, figures and links come from content/story-cards.ts,
 * so a client switched to anonymous shows its anonymous name here too.
 *
 * These pages are not overlaid by the /admin CMS (the legacy sector pages were): edit here.
 */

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
  /** Published slugs, in order; drawn as cards from content/story-cards.ts. */
  stories: string[];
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
    metaTitle: "Technology for mining, metals and steel",
    metaDescription:
      "Enterprise and AI systems for mines, steel plants and more, with grade-based pricing, weighbridge control, fleet maintenance and statutory levies.",
    h1: "Technology for mining, metals and steel operations.",
    accent: "steel operations",
    sub: "We implement and support enterprise systems for mining and metals businesses, including NMDC, India's largest iron-ore miner.",
    work: {
      heading: "What we build for mines and plants",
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
    stories: ["nmdc", "nmdc-steel", "nalco", "odisha-mining-corporation", "arjas-steel", "ecc-prism-mining-psu"],
    related: [svc.erp, svc.managed, svc.appliedAi],
    closingArea: "metals, mining and steel",
  },
  {
    slug: "power-utilities",
    name: "Power and utilities",
    metaTitle: "Technology for power and water utilities",
    metaDescription:
      "Enterprise, data and AI systems for electricity and water utilities, covering distribution, transmission, generation and metering.",
    h1: "Enterprise technology for power and water utilities.",
    accent: "water utilities",
    sub: "We support distribution, transmission and generation organisations, including POWERGRID, APTRANSCO and Delhi Transco.",
    work: {
      heading: "What we cover in power and water",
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
      text: "We support the applications at Andhra Pradesh's load despatch centre around the clock.",
      accent: "around the clock",
    },
    stories: ["state-power-distribution-south-india", "powergrid", "aptransco", "delhi-transco"],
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
    metaTitle: "Technology for government and the public sector",
    metaDescription:
      "Digital and enterprise systems for public institutions and state-owned enterprises in India, Kenya and South Africa, won on open tender.",
    h1: "Technology delivery for public institutions and state-owned enterprises.",
    accent: "state-owned enterprises",
    sub: "We have secured public-sector engagements through open tender in India, Kenya and South Africa, including work with Kenya Railways and Odisha Mining Corporation.",
    work: {
      heading: "How we work with public bodies",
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
      "kenya-railways",
      "public-sector-logistics-operator-southern-africa",
      "development-finance-agency-southern-africa",
      "airports-authority-of-india",
      "cochin-shipyard",
    ],
    related: [svc.strategy, svc.privacy, svc.managed],
    closingArea: "government and public sector",
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    metaTitle: "Technology for manufacturing",
    metaDescription:
      "Enterprise and AI systems for factories, engineering companies and industrial groups, including ERP, engineering projects, HR and support.",
    h1: "Enterprise systems for complex manufacturing operations.",
    accent: "manufacturing operations",
    sub: "We implement and support enterprise systems for manufacturers and engineering companies. Wipro Infrastructure Engineering moved to a new ERP in five months, and Triveni Turbine in 16 weeks.",
    work: {
      heading: "What we deliver for manufacturers",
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
    stories: ["hero-motocorp", "wipro-infrastructure-engineering", "triveni-turbines", "welspun-group", "lumax"],
    related: [svc.erp, svc.hr, svc.managed],
    closingArea: "manufacturing",
  },
  {
    slug: "consumer-goods-distribution",
    name: "Consumer goods and distribution",
    metaTitle: "Technology for consumer goods and retail",
    metaDescription:
      "Enterprise and digital systems for food, beverage and retail brands and their distributors, including HR, e-invoicing and cloud ERP.",
    h1: "Systems for consumer brands and distribution networks.",
    accent: "distribution networks",
    sub: "We implement and support HR, ERP and tax systems for consumer businesses in seven countries, including Varun Beverages, VAHDAM India and WayCool Foods.",
    work: {
      heading: "What we deliver for consumer businesses",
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
      "varun-beverages",
      "waycool-foods",
      "vahdam-india",
      "devyani-food-industries-kenya",
      "national-retail-chain-india",
      "redington",
    ],
    related: [svc.hr, svc.erp, svc.dataEng],
    closingArea: "consumer goods and distribution",
  },
  {
    slug: "pharma-healthcare-life-sciences",
    name: "Pharma, healthcare and life sciences",
    metaTitle: "Technology for pharma and healthcare",
    metaDescription:
      "Enterprise and data systems for drug makers, hospitals and diagnostics companies, with training records kept ready for inspection.",
    h1: "Enterprise platforms for healthcare and life sciences.",
    accent: "life sciences",
    sub: "We implement and support enterprise and HR systems for drug makers, hospital groups, biotechnology and diagnostics companies, including Manipal Hospitals and ACG Worldwide.",
    work: {
      heading: "What we deliver in life sciences",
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
    stories: ["manipal-hospitals", "acg-worldwide"],
    related: [svc.hr, svc.managed, svc.privacy],
    closingArea: "pharma, healthcare and life sciences",
  },
  {
    slug: "technology-digital-natives",
    name: "Technology and digital natives",
    metaTitle: "Enterprise platforms for technology companies",
    metaDescription:
      "Cloud, data and AI platforms for software, internet and IT services companies, covering finance, billing, HR and integration.",
    h1: "Cloud ERP and HR platforms for technology companies.",
    accent: "technology companies",
    sub: "We implement cloud ERP and HR platforms for software, internet and IT services companies. One IT services client went live across 46 legal entities in nine months.",
    work: {
      heading: "What we deliver for technology companies",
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
      "global-it-infrastructure-provider",
      "proximus-nxt",
      "livspace",
      "tredence",
      "education-technology-company-india",
      "avaya",
    ],
    related: [svc.erp, svc.hr, svc.appEng],
    closingArea: "technology and digital businesses",
  },
  {
    slug: "banking-financial-services",
    name: "Banking and financial services",
    metaTitle: "Technology for banking and financial services",
    metaDescription:
      "Enterprise and data systems for lenders, insurers and development finance institutions, covering finance, HR, payroll and audit.",
    h1: "Enterprise systems for lenders and financial institutions.",
    accent: "financial institutions",
    sub: "We implement and support enterprise systems for lenders, insurers and development finance institutions, including Jubilee, an insurance group in Kenya, Uganda and Tanzania.",
    work: {
      heading: "What we delivered",
      items: [
        {
          title: "Readiness and conversion",
          body: "For a development finance agency in Southern Africa, a readiness assessment and then a brownfield conversion of its full SAP ECC 6.0 estate to S/4HANA.",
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
    stories: ["jubilee"],
    related: [svc.erp, svc.strategy, svc.managed],
    closingArea: "banking and financial services",
  },
  {
    slug: "real-estate-infrastructure",
    name: "Real estate and infrastructure",
    metaTitle: "Technology for real estate and infrastructure",
    metaDescription:
      "Enterprise and digital systems for property developers, workspace operators and infrastructure firms, with implementation and support.",
    h1: "Enterprise platforms for property and infrastructure operators.",
    accent: "infrastructure operators",
    sub: "We implement and support enterprise systems for property developers, workspace operators and infrastructure firms in India, including Kolte Patil Developers.",
    work: {
      heading: "What we delivered",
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
    stories: ["global-engineering-consultancy", "kolte-patil"],
    related: [svc.erp, svc.managed, svc.dataEng],
    closingArea: "real estate and infrastructure",
  },
];

export const getSectorPageV1 = (slug: string) => sectorPagesV1.find((p) => p.slug === slug);
