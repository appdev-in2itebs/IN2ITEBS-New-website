import type { AreaLink, AreaPage } from "@/content/services-v1/types";

/**
 * ERP TRANSFORMATION BY BUSINESS AREA (owner, 17 Dec 2026): "lets put all the business areas
 * under ERP Transformation, and create sub pages for them", so the pillar no longer reads as
 * "we do ERP and HR". URLs: /services/erp-transformation/<area>/. HR and payroll stays its own
 * capability (/services/hr-and-payroll/) and is linked from the area tiles, not given a sub-page.
 *
 * Every claim and figure comes from a client story published on /our-work/ (content/case-studies.ts
 * and content/case-studies-2026.ts, from the Case Study Library v10). The Varun Beverages Ariba
 * story was removed by the owner and is not used. Ariba is work we take on, never a reference
 * programme (content/capability-status.ts).
 *
 * 18 Dec 2026 (owner: "deslop the new pages, refine the design"): area pages are shorter than a
 * service page. The programme steps and deliverables were the same on all seven and now live only
 * on ERP transformation. Story results show real figures only.
 */

const S = "/services/";
const E = `${S}erp-transformation/`;
const PILLAR = { name: "Enterprise Systems", href: `${S}enterprise-systems/` };
const PARENT = { name: "ERP transformation", href: E };

/** The business areas, HR and payroll included, as the pillar, ERP transformation and area pages show them. */
export const erpAreaLinks: AreaLink[] = [
  {
    name: "Finance",
    scope: "Ledger, controlling, receivables, payables and group reporting",
    client: "A development finance agency, Southern Africa",
    href: `${E}finance/`,
  },
  {
    name: "Procurement",
    scope: "Requisitions, approval workflows, sourcing and contracts",
    client: "Kenya Railways",
    href: `${E}procurement/`,
  },
  {
    name: "Supply chain",
    scope: "Demand and supply planning, inventory, delivery and traceability",
    client: "Triveni Turbine",
    href: `${E}supply-chain/`,
  },
  {
    name: "Manufacturing and quality",
    scope: "Production planning, quality control and shop-floor links",
    client: "Arjas Steel",
    href: `${E}manufacturing/`,
  },
  {
    name: "Sales and distribution",
    scope: "Pricing, orders, billing, e-invoicing and sales channels",
    client: "An education technology company, India",
    href: `${E}sales/`,
  },
  {
    name: "Asset maintenance",
    scope: "Maintenance plans, work orders and permits to work",
    client: "NALCO",
    href: `${E}asset-maintenance/`,
  },
  {
    name: "Projects",
    scope: "Project structures, budgets, subcontracts and milestone billing",
    client: "Cochin Shipyard",
    href: `${E}projects/`,
  },
  {
    name: "HR and payroll",
    scope: "SuccessFactors and Workday, with payroll for each country",
    client: "Hero MotoCorp",
    href: `${S}hr-and-payroll/`,
  },
];

/** ERP transformation itself, as the last tile on an area page. */
export const erpParentLink: AreaLink = {
  name: "ERP transformation",
  scope: "New implementations, moves from ECC and how a programme runs",
  client: "An engineering consultancy, India",
  href: E,
};

export const erpAreaPages: AreaPage[] = [
  // ─────────────────────────────────────────── Finance
  {
    slug: "finance",
    pillar: PILLAR,
    parent: PARENT,
    name: "Finance",
    metaTitle: "SAP finance: S/4HANA Finance implementation | In2IT EBS",
    metaDescription:
      "S/4HANA Finance and controlling, receivables, payables and group reporting across legal entities, implemented and converted by an SAP Gold Partner.",
    h1: "Manage finance and group reporting in S/4HANA.",
    accent: "group reporting",
    sub: "We configure and convert SAP finance for single companies and groups, covering the general ledger, controlling, receivables, payables, cash management and group reporting.",
    platforms: ["SAP S/4HANA", "SAP S/4HANA Cloud", "SAP ECC", "SAP BTP"],
    scope: {
      heading: "What we set up",
      intro: "Finance teams bring us in for a new ledger or for reporting across several legal entities.",
      items: [
        {
          title: "Ledger and controlling",
          body: "General ledger, cost and profit centres, and asset accounting. In a conversion, the New General Ledger and Customer-Vendor Integration pre-projects come first.",
        },
        {
          title: "Receivables and payables",
          body: "Customer and supplier accounting, cash management and bank integration, with receivables built for the number of invoices you raise.",
        },
        {
          title: "Group reporting",
          body: "Group ledgers for IFRS and US GAAP across legal entities. For one IT services client we brought 46 legal entities onto S/4HANA Cloud in nine months.",
        },
        {
          title: "Tax and compliance",
          body: "GST, TDS, e-invoicing and e-way bills in India, and the local equivalents in each market, set up in the posting rules.",
        },
      ],
    },
    story: {
      client: "A development finance agency, Southern Africa",
      facts: ["Development finance", "Southern Africa", "Government agency"],
      results: [
        {
          figure: "1 weekend",
          detail: "to cut production over from SAP ECC 6.0 to S/4HANA, after a ten-month conversion",
        },
        { figure: "2 months", detail: "of hypercare after go-live, covering the first two month-end closes" },
      ],
      situation:
        "A government agency that finances small and medium businesses had to move its SAP ECC 6.0 system to S/4HANA without disrupting lending. The work had to meet its IT security policy and national data-protection law.",
      whatWeDid: [
        {
          title: "Pre-projects",
          body: "New General Ledger, Customer-Vendor Integration and Asset Accounting, completed before the conversion.",
        },
        {
          title: "Conversion",
          body: "Finance and controlling, cash management, materials, HR and local payroll, converted over several rehearsal cycles.",
        },
        {
          title: "Cutover and hypercare",
          body: "A single-weekend cutover, then two months of hypercare and training for super users.",
        },
      ],
      href: "/our-work/development-finance-agency-southern-africa/",
    },
    faqs: [
      {
        q: "Can you report across several legal entities and standards?",
        a: "Yes. We set up group ledgers for IFRS and US GAAP. One programme brought 46 legal entities in several countries onto one S/4HANA Cloud system in nine months.",
      },
      {
        q: "What has to happen before a finance conversion to S/4HANA?",
        a: "Usually the New General Ledger, Customer-Vendor Integration and Asset Accounting pre-projects. We finish them before the conversion starts, which keeps the cutover short. For one development finance agency it took a single weekend.",
      },
    ],
    closing: {
      heading: "Improve your financial close.",
      accent: "financial close",
      body: "Tell us how many entities you report on, your close timetable and where reconciliation or consolidation takes the most effort.",
    },
  },

  // ─────────────────────────────────────────── Procurement
  {
    slug: "procurement",
    pillar: PILLAR,
    parent: PARENT,
    name: "Procurement",
    metaTitle: "SAP procurement and sourcing implementation | In2IT EBS",
    metaDescription:
      "Purchase requisitions, approvals, sourcing, contracts and supplier invoices on SAP S/4HANA, ECC and Ariba, with every approval recorded in the system.",
    h1: "Bring purchasing controls and supplier processes into SAP.",
    accent: "purchasing controls",
    sub: "We configure requisitions, purchase orders, sourcing and supplier invoices in SAP, with approval workflows aligned to your delegation of authority.",
    platforms: ["SAP S/4HANA", "SAP ECC", "SAP Ariba", "SAP SRM", "SAP BTP"],
    scope: {
      heading: "What we set up",
      intro:
        "Public bodies and audited companies need a record of who approved each purchase. We build that record into SAP.",
      items: [
        {
          title: "Purchasing",
          body: "Requisitions, purchase orders, goods receipts and invoice matching, for domestic and export purchases.",
        },
        {
          title: "Approvals",
          body: "Workflows for requisitions, purchase orders, contracts and subcontracts. Each approval is recorded in SAP and can be checked at audit.",
        },
        {
          title: "Sourcing and contracts",
          body: "Sourcing, public-sector e-tendering and contract management on SAP Ariba or SRM. We also move SRM users to Ariba.",
        },
        {
          title: "Public procurement",
          body: "Integration with the Government e-Marketplace (GeM) for public sector undertakings in India.",
        },
      ],
    },
    story: {
      client: "Kenya Railways",
      facts: ["Rail transport", "Kenya and East Africa", "3,000+ employees"],
      results: [
        { figure: "10 months", detail: "from legacy systems to SAP ECC 6.0" },
        { figure: "5 SAP modules", detail: "finance, materials, sales, production and HR, built to government rules" },
      ],
      situation:
        "Kenya Railways is a state corporation under the Ministry of Transport. It runs the 930 km Mombasa to Kisumu mainline within a 2,778 km network. Its legacy systems could not support the network, and it needed finance, procurement, sales and HR processes that meet government rules.",
      whatWeDid: [
        {
          title: "Procurement for a government body",
          body: "Purchasing processes built to government rules, with SAP workflows recording each approval.",
        },
        {
          title: "Inventory and distribution",
          body: "Inventory, procurement and distribution moved into SAP from the legacy systems.",
        },
        {
          title: "Reporting",
          body: "Reports for the Ministry and the Treasury, produced in SAP.",
        },
      ],
      href: "/our-work/kenya-railways/",
    },
    faqs: [
      {
        q: "Do you implement SAP Ariba?",
        a: "Yes. We implement Ariba for sourcing, contracts and supplier collaboration, and move SRM users to Ariba.",
      },
      {
        q: "Can approvals follow our delegation of authority?",
        a: "Yes. Approval workflows are built to your limits and roles, and every step is recorded in SAP.",
      },
    ],
    closing: {
      heading: "Review your purchasing process.",
      accent: "purchasing process",
      body: "Share your approval rules and the main purchase categories your teams manage.",
    },
  },

  // ─────────────────────────────────────────── Supply chain
  {
    slug: "supply-chain",
    pillar: PILLAR,
    parent: PARENT,
    name: "Supply chain",
    metaTitle: "SAP supply chain: planning, inventory, delivery | In2IT EBS",
    metaDescription:
      "Demand and supply planning, inventory, stores and delivery on SAP S/4HANA, with parts traceability for recall management.",
    h1: "Coordinate planning, inventory and delivery in SAP.",
    accent: "inventory and delivery",
    sub: "We configure demand and supply planning, inventory, delivery and parts traceability for manufacturers managing operations across plants and warehouses.",
    platforms: ["SAP S/4HANA", "SAP ECC", "RISE with SAP", "GROW with SAP"],
    scope: {
      heading: "What we set up",
      intro: "We work with planners and logistics leads who manage stock across more than one plant or store.",
      items: [
        {
          title: "Planning",
          body: "Demand forecasting and supply planning in S/4HANA, with capacity planning for people and machines.",
        },
        {
          title: "Inventory and stores",
          body: "Stock across plants and stores, linked to purchasing and sales. Delivery can follow first-in, first-out rules, as it does at Devyani Food Industries in Kenya.",
        },
        {
          title: "Delivery",
          body: "Available-to-promise checks across customers, then delivery, dispatch and distribution across your network.",
        },
        {
          title: "Traceability",
          body: "Parts and batch traceability for recalls, including alternate bills of materials for interchangeable parts.",
        },
      ],
    },
    story: {
      client: "Triveni Turbine",
      facts: ["Industrial steam turbines", "India, with customers in 80+ countries", "1,000+ employees"],
      results: [
        { figure: "16 weeks", detail: "from SAP ECC to S/4HANA 2022 on RISE with SAP (Azure)" },
        { figure: "4 weeks", detail: "of hypercare after go-live in September 2023" },
      ],
      situation:
        "Triveni Turbine makes steam turbines of up to 100 MW for more than 20 industries. New products and alternate bills of materials needed tighter control with recall traceability, and planning, quality and maintenance had to carry over intact to S/4HANA.",
      whatWeDid: [
        {
          title: "Planning",
          body: "Demand and supply planning carried over to S/4HANA, with equipment performance data available to production planning.",
        },
        { title: "Traceability", body: "Parts traceability for recall management." },
        {
          title: "Conversion and cloud",
          body: "The functional scope, the technical conversion and the move to Azure, handled by the same team.",
        },
      ],
      href: "/our-work/triveni-turbines/",
    },
    faqs: [
      {
        q: "Can traceability cover alternate parts?",
        a: "Yes. Alternate bills of materials for interchangeable parts can be controlled with traceability. A recall can then trace every unit that used an affected part.",
      },
      {
        q: "Does the planning carry over in a move to S/4HANA?",
        a: "Yes. In a system conversion, demand and supply planning carry over and are tested before cutover.",
      },
    ],
    closing: {
      heading: "Review your supply chain processes.",
      accent: "supply chain",
      body: "Tell us how planning works today and how many plants, warehouses and stores are involved.",
    },
  },

  // ─────────────────────────────────────────── Manufacturing and quality
  {
    slug: "manufacturing",
    pillar: PILLAR,
    parent: PARENT,
    name: "Manufacturing and quality",
    metaTitle: "SAP manufacturing and quality management | In2IT EBS",
    metaDescription:
      "Production planning, shop-floor integration and quality management on SAP S/4HANA and ECC, for steel, engineering, food and other plants.",
    h1: "Connect production planning and quality with SAP.",
    accent: "production planning and quality",
    sub: "We configure production planning, quality management and shop-floor integrations for steel plants, engineering businesses and food producers.",
    platforms: ["SAP S/4HANA", "SAP ECC", "SAP MII", "GROW with SAP"],
    scope: {
      heading: "What we set up",
      intro: "We work with plant heads and IT leads who want production, quality and maintenance planned in SAP.",
      items: [
        {
          title: "Production planning",
          body: "Production planning for discrete and process plants, with variant configuration, bills of materials and capacity planning.",
        },
        {
          title: "Quality",
          body: "Inspection plans, quality control and material traceability, linked to a third-party quality system if you run one.",
        },
        {
          title: "Shop floor",
          body: "SAP MII links to shop-floor and building management systems, and to dispatch and yard systems.",
        },
        {
          title: "Plant roll-outs",
          body: "Roll-outs across plants, mines and new company codes, in waves planned around production.",
        },
      ],
    },
    story: {
      client: "Arjas Steel",
      facts: ["Special alloy and engineering steel", "India", "About 2,000 employees"],
      results: [
        { figure: "8 modules", detail: "of SAP ERP designed for a steel plant, rolled out in two waves" },
        { figure: "500+ users", detail: "at the plant and the corporate office, live in 2022" },
      ],
      situation:
        "Arjas Steel makes special alloy and engineering steels, billets, bars and wire rods for automotive, defence and railway customers. It needed SAP across the whole plant, from raw material to finished goods, covering production, quality, maintenance and logistics.",
      whatWeDid: [
        {
          title: "Steel processes in SAP",
          body: "Finance, sales, materials, production, projects, maintenance, quality and payroll, designed for a steel plant.",
        },
        {
          title: "Build",
          body: "ABAP developments, BW reports, Fiori apps and integrations, delivered in two waves.",
        },
        {
          title: "Adoption",
          body: "Training, user acceptance testing and cutover planning, in line with statutory and audit rules.",
        },
      ],
      href: "/our-work/arjas-steel/",
    },
    faqs: [
      {
        q: "Which manufacturing types do you work with?",
        a: "Discrete and process manufacturing, including steel, heavy engineering, industrial equipment, and food and beverages.",
      },
      {
        q: "Can SAP connect to our shop-floor systems?",
        a: "Yes. We use SAP MII and interfaces to link shop-floor, building management, dispatch and quality systems to SAP.",
      },
    ],
    closing: {
      heading: "Discuss your manufacturing systems.",
      accent: "manufacturing systems",
      body: "Describe your production environment and the shop-floor and quality systems that need to connect with SAP.",
    },
  },

  // ─────────────────────────────────────────── Sales and distribution
  {
    slug: "sales",
    pillar: PILLAR,
    parent: PARENT,
    name: "Sales and distribution",
    metaTitle: "SAP sales, billing and e-invoicing | In2IT EBS",
    metaDescription:
      "Pricing, orders, delivery, billing and e-invoicing on SAP S/4HANA, connected to online and offline sales channels, marketplaces and banks.",
    h1: "Manage orders, pricing and billing across sales channels.",
    accent: "sales channels",
    sub: "We configure pricing, orders, billing and e-invoicing in SAP, with integrations to marketplaces, partner platforms, banks and tax portals.",
    platforms: ["SAP S/4HANA", "SAP S/4HANA Cloud", "SAP ECC", "SAP Sales Cloud", "SAP Integration Suite"],
    scope: {
      heading: "What we set up",
      intro: "We set this up for businesses that take orders through several channels and bill them from SAP.",
      items: [
        {
          title: "Pricing and orders",
          body: "Pricing procedures, including auction and steel-sales pricing, sales orders, and available-to-promise checks across customers.",
        },
        {
          title: "Billing",
          body: "Billing and milestone billing, with receivables set up for how you sell. One platform we built was designed for 300,000+ invoices a month per sales channel.",
        },
        {
          title: "Channels",
          body: "Online, offline and partner sales platforms, Amazon and Shopify, and SAP Sales Cloud for leads and opportunities.",
        },
        {
          title: "E-invoicing",
          body: "E-invoicing and e-way bills in India, statutory e-invoicing in other markets, and customer payment automation.",
        },
      ],
    },
    story: {
      client: "An education technology company, India",
      facts: ["Education technology", "India", "Online and in person"],
      results: [
        {
          figure: "300,000+",
          detail: "invoices a month per sales channel, the volume the finance platform was designed for",
        },
        { figure: "100,000+", detail: "student transactions a day, the volume the platform was designed for" },
      ],
      situation:
        "An education technology company sells courses online and in person. Its old system could not keep up with growth and transaction volumes, and it needed live integrations with sales channels, banks and TDS portals.",
      whatWeDid: [
        {
          title: "Receivables for EdTech",
          body: "S/4HANA Cloud Public Edition, with receivables shaped to EdTech sales and revenue recognised against learning milestones.",
        },
        {
          title: "Channels",
          body: "Online, offline and partner sales platforms integrated through SAP BTP Integration Suite, with bulk uploads for high volumes.",
        },
        {
          title: "Compliance",
          body: "Consolidated financial close and dashboards for e-invoice and e-way bill compliance.",
        },
      ],
      href: "/our-work/education-technology-company-india/",
    },
    faqs: [
      {
        q: "Can SAP handle very high invoice volumes?",
        a: "Yes. One platform we built was designed for more than 300,000 invoices a month per sales channel.",
      },
      {
        q: "Can orders from marketplaces flow into SAP?",
        a: "Yes. We have integrated Amazon, Shopify and other sales platforms, and the orders are reconciled in SAP.",
      },
    ],
    closing: {
      heading: "Review your order-to-cash process.",
      accent: "order-to-cash process",
      body: "Tell us which channels you sell through and your approximate monthly invoice volume.",
    },
  },

  // ─────────────────────────────────────────── Asset maintenance
  {
    slug: "asset-maintenance",
    pillar: PILLAR,
    parent: PARENT,
    name: "Asset maintenance",
    metaTitle: "SAP Plant Maintenance and asset management | In2IT EBS",
    metaDescription:
      "SAP Plant Maintenance with Work Clearance Management for mines, smelters, steel plants and power networks, implemented and supported.",
    h1: "Manage maintenance planning and work permits in SAP.",
    accent: "work permits",
    sub: "We implement SAP Plant Maintenance and Work Clearance Management for mines, smelters, steel plants and power networks.",
    platforms: ["SAP S/4HANA", "SAP ECC", "SAP EHS", "SAP Fiori"],
    scope: {
      heading: "What we set up",
      intro:
        "Our maintenance clients include an aluminium producer, a steel plant and a state power transmission utility.",
      items: [
        {
          title: "Maintenance planning",
          body: "Equipment and functional locations, preventive maintenance plans and work orders across the maintenance estate.",
        },
        {
          title: "Permits to work",
          body: "Work Clearance Management controls who may work on a piece of equipment, when, and under what isolation.",
        },
        {
          title: "Networks and assets",
          body: "Maintenance for power transmission networks, with ArcGIS asset mapping where the network needs it.",
        },
        {
          title: "Safety and health",
          body: "SAP EHS alongside maintenance, and custom Fiori apps for maintenance crews.",
        },
      ],
    },
    story: {
      client: "NALCO",
      facts: ["Bauxite, alumina, aluminium and power", "Odisha, India", "Navratna public sector undertaking"],
      results: [
        { figure: "7 months", detail: "of defect liability after go-live, written into the original award" },
        { figure: "6 months", detail: "of post-stabilisation support, then application management to March 2023" },
      ],
      situation:
        "National Aluminium Company mines bauxite and produces alumina, aluminium and power. Maintenance across its mines and smelter was manual, with no structured tracking.",
      whatWeDid: [
        { title: "Plant Maintenance", body: "SAP Plant Maintenance implemented across the maintenance estate." },
        {
          title: "Work Clearance Management",
          body: "The permit-to-work layer. An isolation cannot be lifted while someone is still working on the equipment.",
        },
        {
          title: "Support",
          body: "Defect liability and post-stabilisation support, then application management to March 2023.",
        },
      ],
      href: "/our-work/nalco/",
    },
    faqs: [
      {
        q: "What does Work Clearance Management add to Plant Maintenance?",
        a: "It controls who may work on equipment, when, and under what isolation, and keeps a record that is checked at audit.",
      },
      {
        q: "Do you support maintenance systems for power utilities?",
        a: "Yes. We support SAP maintenance, projects and materials for state power transmission utilities, with on-site teams.",
      },
    ],
    closing: {
      heading: "Review maintenance and permit workflows.",
      accent: "permit workflows",
      body: "Start with the assets you maintain and how work permits, isolations and approvals are handled today.",
    },
  },

  // ─────────────────────────────────────────── Projects
  {
    slug: "projects",
    pillar: PILLAR,
    parent: PARENT,
    name: "Projects",
    metaTitle: "SAP Project System: project cost and billing | In2IT EBS",
    metaDescription:
      "SAP Project System for shipyards, engineering firms and infrastructure: WBS structures, budgets, progress, subcontracts and milestone billing.",
    h1: "Manage project costs, commitments and billing in SAP.",
    accent: "commitments and billing",
    sub: "We configure project structures, budgets, subcontracting and milestone billing for shipyards, engineering firms and infrastructure businesses.",
    platforms: ["SAP S/4HANA", "SAP S/4HANA Cloud", "SAP ECC"],
    scope: {
      heading: "What we set up",
      intro:
        "Project directors and finance heads bring us in when cost, progress and billing need to come from the ERP.",
      items: [
        {
          title: "Project structures",
          body: "Work breakdown structures and templates, generated in bulk where project volumes are high.",
        },
        {
          title: "Budgets and cost",
          body: "Budgets checked as costs are booked, with capex tracking and project dashboards.",
        },
        {
          title: "Subcontracts",
          body: "Subcontract approval workflows that produce work completion certificates online.",
        },
        {
          title: "Billing",
          body: "Draft invoices at WBS level and progress-based milestone billing, with GST and TDS applied.",
        },
      ],
    },
    story: {
      client: "Cochin Shipyard",
      facts: ["Shipbuilding and ship repair", "Kochi, India", "Government of India enterprise"],
      results: [{ figure: "4 days", detail: "to the project charter, with the blueprint approved within a month" }],
      situation:
        "Cochin Shipyard has run SAP since 2014. Its ship repair project structure was struggling with volume, draft invoicing was slow and manual, subcontract invoices had no workflow, and leadership had no project reporting by business vertical.",
      whatWeDid: [
        { title: "Ship repair structure", body: "A leaner WBS structure for ship repair, generated from templates." },
        {
          title: "Subcontracts",
          body: "A subcontract approval workflow that produces online work completion certificates.",
        },
        { title: "Reporting", body: "Reports and dashboards by business vertical, and draft invoices at WBS level." },
      ],
      href: "/our-work/cochin-shipyard/",
    },
    faqs: [
      {
        q: "Can invoices follow project milestones?",
        a: "Yes. Invoices can be generated from project progress and milestones, with tax applied, as we set up for an infrastructure consultancy on S/4HANA Cloud.",
      },
      {
        q: "Can you improve an SAP project set-up we already run?",
        a: "Yes. At Cochin Shipyard we redesigned a structure in use since 2014, and the shipyard's own IT team now runs the new build.",
      },
    ],
    closing: {
      heading: "Review project cost and billing controls.",
      accent: "billing controls",
      body: "Choose a representative project and share how its budget, subcontract costs and customer invoices are managed.",
    },
  },
];

export function getErpAreaPage(slug: string) {
  return erpAreaPages.find((page) => page.slug === slug);
}
