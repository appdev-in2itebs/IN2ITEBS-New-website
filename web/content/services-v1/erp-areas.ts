import type { ServicePageV1 } from "@/content/services-v1/types";

/**
 * ERP TRANSFORMATION BY BUSINESS AREA (owner, 17 Dec 2026): "lets put all the business areas
 * under ERP Transformation, and create sub pages for them", so the pillar no longer reads as
 * "we do ERP and HR". URLs: /services/erp-transformation/<area>/. HR and payroll stays its own
 * capability (/services/hr-and-payroll/) and is linked from the area list, not given a sub-page.
 *
 * Every claim and figure comes from a client story published on /our-work/ (content/case-studies.ts,
 * from the Case Study Library v10). The Varun Beverages Ariba story was removed by the owner and is
 * not used. Ariba is work we take on, never a reference programme (content/capability-status.ts).
 */

const S = "/services/";
const E = `${S}erp-transformation/`;
const PILLAR = { name: "Enterprise Systems", href: `${S}enterprise-systems/` };
const PARENT = { name: "ERP transformation", href: E };
const ES = "Enterprise Systems";

/** The areas as the ERP transformation page lists them, HR and payroll included. */
export const erpAreaLinks = [
  {
    name: "Finance",
    body: "General ledger, controlling, receivables and payables, and group reporting across legal entities.",
    href: `${E}finance/`,
  },
  {
    name: "Procurement",
    body: "Purchase requisitions, approvals, sourcing and supplier invoices, with every approval on record.",
    href: `${E}procurement/`,
  },
  {
    name: "Supply chain",
    body: "Demand and supply planning, inventory, stores and delivery, with traceability where recalls matter.",
    href: `${E}supply-chain/`,
  },
  {
    name: "Manufacturing and quality",
    body: "Production planning, shop-floor links and quality control for discrete and process plants.",
    href: `${E}manufacturing/`,
  },
  {
    name: "Sales and distribution",
    body: "Pricing, orders, delivery, billing and e-invoicing, connected to the channels you sell through.",
    href: `${E}sales/`,
  },
  {
    name: "Asset maintenance",
    body: "Maintenance plans, work orders and permits to work for plants, mines and networks.",
    href: `${E}asset-maintenance/`,
  },
  {
    name: "Projects",
    body: "Project structures, budgets, progress and milestone billing for project-based businesses.",
    href: `${E}projects/`,
  },
  {
    name: "HR and payroll",
    body: "SuccessFactors and Workday, with payroll reconciled before go-live.",
    href: `${S}hr-and-payroll/`,
  },
];

const link = (slug: string) => {
  const item = erpAreaLinks.find((a) => a.href === `${E}${slug}/`)!;
  return { ...item, pillar: "ERP transformation" };
};

const managed = {
  name: "Managed services and support",
  pillar: ES,
  body: "Support after go-live from the team that built the system, under published service levels.",
  href: `${S}managed-services/`,
};
const integration = {
  name: "Integration and automation",
  pillar: ES,
  body: "The ERP connected to CRM, e-commerce, plant systems and tax portals.",
  href: `${S}integration-and-automation/`,
};

export const erpAreaPages: ServicePageV1[] = [
  // ─────────────────────────────────────────── Finance
  {
    slug: "finance",
    pillar: PILLAR,
    parent: PARENT,
    familyHref: E,
    name: "Finance",
    metaTitle: "SAP finance: S/4HANA Finance implementation | In2IT EBS",
    metaDescription:
      "S/4HANA Finance and controlling, receivables, payables and group reporting across legal entities, implemented and converted by an SAP Gold Partner.",
    h1: "Close the books on one set of figures.",
    accent: "one set of figures",
    sub: "We implement and convert SAP finance: general ledger, controlling, receivables, payables, cash and group reporting, for one company or many.",
    platforms: ["SAP S/4HANA", "SAP S/4HANA Cloud", "SAP ECC", "SAP BTP"],
    overview: {
      for: "CFOs, financial controllers and finance systems leads planning a new ledger, a move to S/4HANA or reporting across several legal entities.",
      receive:
        "A finance design agreed with your controllers, a converted or new ledger, and support through the first month-end closes.",
    },
    whatWeDo: {
      heading: "What the work covers",
      items: [
        {
          title: "Ledger and controlling",
          body: "General ledger, cost and profit centres, asset accounting and the New General Ledger and Customer-Vendor Integration work that a conversion to S/4HANA needs first.",
        },
        {
          title: "Receivables and payables",
          body: "Customer and supplier accounting, cash management, bank integration, and receivables shaped to how you sell, including high-volume billing.",
        },
        {
          title: "Group reporting",
          body: "Group ledgers for IFRS and US GAAP across legal entities. One recent programme brought 46 legal entities onto one system in nine months.",
        },
        {
          title: "Tax and compliance",
          body: "GST, TDS, e-invoicing and e-way bills in India, and the local equivalents in each market, built into the posting rules.",
        },
      ],
    },
    steps: [
      { title: "Assess", body: "Current ledgers, charts of accounts, reporting and open items are reviewed." },
      { title: "Design", body: "The finance design is agreed with your controllers, standard processes first." },
      { title: "Build and convert", body: "Configuration and data conversion, tested over several mock cycles." },
      { title: "Close", body: "Cutover, then hypercare through the first month-end closes." },
    ],
    receive: {
      heading: "What you receive",
      items: [
        { title: "Finance design", detail: "Chart of accounts, controlling structure and reporting design" },
        { title: "Configured system", detail: "Ledgers, integrations and converted balances, with test evidence" },
        { title: "Reconciliation", detail: "Balances reconciled between the old and new systems at each mock cycle" },
        { title: "Close support", detail: "Hypercare through the first month-end closes" },
      ],
    },
    story: {
      client: "CEDA Botswana",
      facts: ["Development finance", "Botswana", "Government agency"],
      results: [
        { figure: "One weekend", detail: "to cut production over from SAP ECC 6.0 to S/4HANA" },
        { figure: "Two closes", detail: "the first two month-ends after go-live ran with hypercare" },
      ],
      situation:
        "The Citizen Entrepreneurial Development Agency is Botswana's development finance agency. Its SAP ECC 6.0 system had to move to S/4HANA without disrupting lending, and the work had to meet its IT security policy and the Botswana Data Protection Act.",
      whatWeDid: [
        {
          title: "Pre-projects",
          body: "New General Ledger, Customer-Vendor Integration and Asset Accounting completed before the conversion.",
        },
        {
          title: "Conversion",
          body: "Finance and controlling, cash management, materials, HR and local payroll converted over several rehearsal cycles.",
        },
        {
          title: "Cutover and hypercare",
          body: "A single-weekend cutover, then two months of hypercare and training for super users.",
        },
      ],
      href: "/our-work/ceda-botswana/",
    },
    faqs: [
      {
        q: "Can you report across several legal entities and standards?",
        a: "Yes. We set up group ledgers for IFRS and US GAAP. One programme brought 46 legal entities in several countries onto one S/4HANA Cloud system in nine months.",
      },
      {
        q: "What has to happen before a finance conversion to S/4HANA?",
        a: "Usually the New General Ledger, Customer-Vendor Integration and Asset Accounting pre-projects. We complete them before the conversion so the cutover stays short.",
      },
    ],
    related: [link("procurement"), link("sales"), managed],
    closing: {
      heading: "Talk to us about your finance system.",
      accent: "finance system",
      body: "Tell us how many entities you report on and where the close takes longest.",
    },
  },

  // ─────────────────────────────────────────── Procurement
  {
    slug: "procurement",
    pillar: PILLAR,
    parent: PARENT,
    familyHref: E,
    name: "Procurement",
    metaTitle: "SAP procurement and sourcing implementation | In2IT EBS",
    metaDescription:
      "Purchase requisitions, approvals, sourcing, contracts and supplier invoices on SAP S/4HANA, ECC and Ariba, with every approval recorded in the system.",
    h1: "Every purchase approved and on record.",
    accent: "on record",
    sub: "We set up purchasing, sourcing and supplier invoicing in SAP, with approval workflows that suit public bodies and private companies.",
    platforms: ["SAP S/4HANA", "SAP ECC", "SAP Ariba", "SAP SRM", "SAP BTP"],
    overview: {
      for: "Procurement heads, CFOs and public-sector buyers who need controlled purchasing and a full record of who approved what.",
      receive:
        "Purchasing processes configured to your rules, approval workflows, and supplier and contract data migrated and checked.",
    },
    whatWeDo: {
      heading: "What the work covers",
      items: [
        {
          title: "Purchasing",
          body: "Requisitions, purchase orders, goods receipts and invoice matching, with domestic and export purchasing on one process.",
        },
        {
          title: "Approvals",
          body: "Workflows for requisitions, purchase orders, contracts and subcontracts, each step recorded in SAP for audit.",
        },
        {
          title: "Sourcing and contracts",
          body: "Sourcing, public-sector e-tendering and contract management on SAP Ariba or SRM, including the move from SRM to Ariba.",
        },
        {
          title: "Public procurement",
          body: "Integration with the Government e-Marketplace (GeM) for public sector undertakings in India.",
        },
      ],
    },
    steps: [
      { title: "Map", body: "Purchasing processes, approval limits and supplier data are mapped." },
      { title: "Design", body: "Workflows are designed to your delegation of authority." },
      { title: "Build and test", body: "Configuration, workflows and data migration, tested with your buyers." },
      { title: "Go live", body: "Go-live and hypercare, then support under agreed service levels." },
    ],
    receive: {
      heading: "What you receive",
      items: [
        { title: "Process design", detail: "Purchasing processes and the approval matrix" },
        { title: "Workflows", detail: "Approval workflows configured and tested" },
        { title: "Data", detail: "Supplier, material and contract data migrated and validated" },
        { title: "Training", detail: "Training for buyers, approvers and stores" },
      ],
    },
    story: {
      client: "Kenya Railways",
      facts: ["Rail transport", "Kenya and East Africa", "3,000+ employees"],
      results: [
        {
          figure: "10 months",
          detail: "from legacy systems to SAP ECC 6.0, covering finance, procurement, sales, production and HR",
        },
        { figure: "Every approval", detail: "recorded through SAP workflows, as a government body needs" },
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
          body: "Inventory, procurement and distribution brought into one system.",
        },
        {
          title: "Reporting",
          body: "Reporting to the Ministry and the Treasury from the same system.",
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
    related: [link("supply-chain"), link("finance"), integration],
    closing: {
      heading: "Talk to us about procurement.",
      accent: "procurement",
      body: "Tell us how purchases are approved today and where they slow down.",
    },
  },

  // ─────────────────────────────────────────── Supply chain
  {
    slug: "supply-chain",
    pillar: PILLAR,
    parent: PARENT,
    familyHref: E,
    name: "Supply chain",
    metaTitle: "SAP supply chain: planning, inventory, delivery | In2IT EBS",
    metaDescription:
      "Demand and supply planning, inventory, stores and delivery on SAP S/4HANA, with parts traceability for recall management.",
    h1: "Plan supply against real demand.",
    accent: "real demand",
    sub: "We set up demand and supply planning, inventory and delivery in SAP, with traceability for parts.",
    platforms: ["SAP S/4HANA", "SAP ECC", "RISE with SAP", "GROW with SAP"],
    overview: {
      for: "Supply chain, operations and logistics leads who need planning, stock and delivery in one system.",
      receive:
        "Planning, inventory and delivery processes configured in SAP, with traceability and stock rules set up for your products.",
    },
    whatWeDo: {
      heading: "What the work covers",
      items: [
        {
          title: "Planning",
          body: "Demand forecasting and supply planning in S/4HANA, with capacity planning for people and machines.",
        },
        {
          title: "Inventory and stores",
          body: "Stock across plants and stores, first-in, first-out delivery so older stock ships first, and inventory linked to procurement and sales.",
        },
        {
          title: "Delivery",
          body: "Available-to-promise checks across customers, delivery and dispatch, and distribution across a network.",
        },
        {
          title: "Traceability",
          body: "Parts and batch traceability for recall management, and alternate bills of materials for interchangeable parts.",
        },
      ],
    },
    steps: [
      { title: "Map", body: "Planning cycles, stock locations and delivery flows are mapped." },
      { title: "Design", body: "Planning and stock rules are agreed for each product group." },
      { title: "Build and test", body: "Configuration and data migration, tested on real planning cycles." },
      { title: "Go live", body: "Go-live and hypercare, then support under agreed service levels." },
    ],
    receive: {
      heading: "What you receive",
      items: [
        { title: "Process design", detail: "Planning, inventory and delivery processes" },
        { title: "Configured system", detail: "Planning and stock rules set up, with test evidence" },
        { title: "Data", detail: "Materials, bills of materials and stock migrated and validated" },
        { title: "Training", detail: "Training for planners, stores and dispatch teams" },
      ],
    },
    story: {
      client: "Triveni Turbine",
      facts: ["Industrial steam turbines", "India, with customers in 80+ countries", "1,000+ employees"],
      results: [
        {
          figure: "16 weeks",
          detail: "from SAP ECC to S/4HANA 2022 on RISE with SAP (Azure), plus four weeks of hypercare",
        },
        { figure: "80+ countries", detail: "of customers, with domestic and export orders on one sourcing process" },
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
          title: "One team",
          body: "The functional scope, the technical conversion and the move to Azure handled by one team.",
        },
      ],
      href: "/our-work/triveni-turbines/",
    },
    faqs: [
      {
        q: "Can traceability cover alternate parts?",
        a: "Yes. Alternate bills of materials for interchangeable parts can be controlled with traceability, so a recall finds every affected unit.",
      },
      {
        q: "Does the planning carry over in a move to S/4HANA?",
        a: "Yes. In a system conversion, demand and supply planning carry over and are tested before cutover.",
      },
    ],
    related: [link("manufacturing"), link("procurement"), link("sales")],
    closing: {
      heading: "Talk to us about your supply chain.",
      accent: "supply chain",
      body: "Tell us where stock or planning causes the most trouble today.",
    },
  },

  // ─────────────────────────────────────────── Manufacturing and quality
  {
    slug: "manufacturing",
    pillar: PILLAR,
    parent: PARENT,
    familyHref: E,
    name: "Manufacturing and quality",
    metaTitle: "SAP manufacturing and quality management | In2IT EBS",
    metaDescription:
      "Production planning, shop-floor integration and quality management on SAP S/4HANA and ECC, for steel, engineering, food and other plants.",
    h1: "Run the plant on one production plan.",
    accent: "one production plan",
    sub: "We set up production planning, quality management and shop-floor links in SAP, for steel plants, engineering works and food producers.",
    platforms: ["SAP S/4HANA", "SAP ECC", "SAP MII", "GROW with SAP"],
    overview: {
      for: "Plant heads, operations directors and IT leads in manufacturing who want production, quality and maintenance working to one process.",
      receive:
        "Production and quality processes configured in SAP, shop-floor systems connected, and plant users trained.",
    },
    whatWeDo: {
      heading: "What the work covers",
      items: [
        {
          title: "Production planning",
          body: "Production planning for discrete and process plants, including variant configuration, bills of materials and capacity planning.",
        },
        {
          title: "Quality",
          body: "Inspection plans, quality control and material traceability, with links to third-party quality systems where you run one.",
        },
        {
          title: "Shop floor",
          body: "SAP MII links to shop-floor and building management systems, and integration with dispatch and yard systems.",
        },
        {
          title: "Plant roll-outs",
          body: "Phased roll-outs across plants, mines and new company codes, in waves that keep production running.",
        },
      ],
    },
    steps: [
      { title: "Map", body: "Production, quality and maintenance processes are mapped at the plant." },
      { title: "Design", body: "Processes are designed with plant and corporate users together." },
      { title: "Build and test", body: "Configuration, integrations and reports, tested in user acceptance." },
      { title: "Go live", body: "Cutover in planned waves, then hypercare and support." },
    ],
    receive: {
      heading: "What you receive",
      items: [
        { title: "Process design", detail: "Production, quality and plant processes" },
        { title: "Configured system", detail: "Modules, integrations, Fiori apps and reports, with test evidence" },
        { title: "Cutover plan", detail: "Wave plan and cutover checklist for each plant" },
        { title: "Training", detail: "Training for plant and corporate users" },
      ],
    },
    story: {
      client: "Arjas Steel",
      facts: ["Special alloy and engineering steel", "India", "About 2,000 employees"],
      results: [
        { figure: "8 modules", detail: "of SAP ERP designed for steel, rolled out in two waves" },
        { figure: "12 months", detail: "programme, live in 2022, with support from the same partner since" },
      ],
      situation:
        "Arjas Steel makes special alloy and engineering steels, billets, bars and wire rods for automotive, defence and railway customers. It needed SAP across the whole plant, with production, quality, maintenance and logistics working to one process.",
      whatWeDid: [
        {
          title: "Steel processes in SAP",
          body: "Finance, sales, materials, production, projects, maintenance, quality and payroll designed for a steel plant.",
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
    related: [link("supply-chain"), link("asset-maintenance"), integration],
    closing: {
      heading: "Talk to us about your plant.",
      accent: "plant",
      body: "Tell us what you make and which plant systems SAP needs to work with.",
    },
  },

  // ─────────────────────────────────────────── Sales and distribution
  {
    slug: "sales",
    pillar: PILLAR,
    parent: PARENT,
    familyHref: E,
    name: "Sales and distribution",
    metaTitle: "SAP sales, billing and e-invoicing | In2IT EBS",
    metaDescription:
      "Pricing, orders, delivery, billing and e-invoicing on SAP S/4HANA, connected to online and offline sales channels, marketplaces and banks.",
    h1: "Bill every order from one system.",
    accent: "every order",
    sub: "We set up pricing, orders, billing and e-invoicing in SAP, and connect it to the channels you sell through, at high volumes where needed.",
    platforms: ["SAP S/4HANA", "SAP S/4HANA Cloud", "SAP ECC", "SAP Sales Cloud", "SAP Integration Suite"],
    overview: {
      for: "Sales operations, finance and IT leads whose orders arrive through several channels and need to be billed and reconciled in one place.",
      receive:
        "Order and billing processes configured in SAP, sales channels connected, and e-invoicing and e-way bills running.",
    },
    whatWeDo: {
      heading: "What the work covers",
      items: [
        {
          title: "Pricing and orders",
          body: "Pricing procedures, including auction and steel-sales pricing, sales orders, and available-to-promise checks across customers.",
        },
        {
          title: "Billing",
          body: "Billing, milestone billing for projects, and receivables shaped to how you sell, including platforms designed for more than 300,000 invoices a month.",
        },
        {
          title: "Channels",
          body: "Online, offline and partner sales platforms, Amazon and Shopify, and SAP Sales Cloud linking leads and opportunities to invoices.",
        },
        {
          title: "E-invoicing",
          body: "E-invoicing and e-way bills in India, and statutory e-invoicing in other markets, with customer payment automation.",
        },
      ],
    },
    steps: [
      { title: "Map", body: "Sales channels, pricing and billing flows are mapped." },
      { title: "Design", body: "Order and billing processes are designed for your volumes." },
      { title: "Build and test", body: "Configuration and channel integrations, tested at expected volumes." },
      { title: "Go live", body: "Go-live and hypercare, with cover at month-end." },
    ],
    receive: {
      heading: "What you receive",
      items: [
        { title: "Process design", detail: "Pricing, order and billing processes" },
        { title: "Integrations", detail: "Sales channels, banks and tax portals connected" },
        { title: "Compliance", detail: "E-invoicing and e-way bill set-up, with dashboards" },
        { title: "Support", detail: "Support with month-end cover after go-live" },
      ],
    },
    story: {
      client: "Physics Wallah",
      facts: ["Education technology", "India", "Online, offline and hybrid"],
      results: [
        {
          figure: "300,000+",
          detail: "invoices a month per sales channel, the volume the finance platform was designed for",
        },
        { figure: "100,000+", detail: "student transactions a day, the volume the platform was designed for" },
      ],
      situation:
        "Physics Wallah teaches through online, offline and hybrid platforms. Its old system could not keep up with growth and transaction volumes, and it needed live integrations with sales channels, banks and TDS portals.",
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
      href: "/our-work/physics-wallah/",
    },
    faqs: [
      {
        q: "Can SAP handle very high invoice volumes?",
        a: "Yes. One platform we built was designed for more than 300,000 invoices a month per sales channel.",
      },
      {
        q: "Can orders from marketplaces flow into SAP?",
        a: "Yes. We have integrated Amazon, Shopify and other sales platforms so orders are reconciled in one place.",
      },
    ],
    related: [link("finance"), link("supply-chain"), integration],
    closing: {
      heading: "Talk to us about orders and billing.",
      accent: "orders and billing",
      body: "Tell us which channels you sell through and how orders reach billing today.",
    },
  },

  // ─────────────────────────────────────────── Asset maintenance
  {
    slug: "asset-maintenance",
    pillar: PILLAR,
    parent: PARENT,
    familyHref: E,
    name: "Asset maintenance",
    metaTitle: "SAP Plant Maintenance and asset management | In2IT EBS",
    metaDescription:
      "SAP Plant Maintenance with Work Clearance Management for mines, smelters, steel plants and power networks, implemented and supported.",
    h1: "Keep equipment working and people safe.",
    accent: "people safe",
    sub: "We implement SAP Plant Maintenance, with Work Clearance Management for permits to work, for mines, plants and power networks.",
    platforms: ["SAP S/4HANA", "SAP ECC", "SAP EHS", "SAP Fiori"],
    overview: {
      for: "Maintenance heads, plant managers and safety leads in metals, mining, power and heavy industry.",
      receive:
        "Maintenance plans, work orders and permits to work in SAP, with equipment records and support after go-live.",
    },
    whatWeDo: {
      heading: "What the work covers",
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
          body: "SAP EHS alongside maintenance, and custom Fiori apps for maintenance teams.",
        },
      ],
    },
    steps: [
      { title: "Survey", body: "Equipment, maintenance practices and permit rules are surveyed on site." },
      { title: "Design", body: "Maintenance plans and the permit process are designed with your engineers." },
      { title: "Build and test", body: "Configuration and equipment data loaded, tested with maintenance crews." },
      {
        title: "Go live and support",
        body: "Go-live, a defect liability period and support under agreed service levels.",
      },
    ],
    receive: {
      heading: "What you receive",
      items: [
        { title: "Equipment records", detail: "Equipment and functional locations loaded and checked" },
        { title: "Maintenance plans", detail: "Preventive plans and work order processes" },
        { title: "Permits", detail: "Work Clearance Management set up for your isolation rules" },
        { title: "Support", detail: "Defect liability and support after go-live" },
      ],
    },
    story: {
      client: "NALCO",
      facts: ["Aluminium, alumina and power", "Odisha, India", "6,000+ employees"],
      results: [
        { figure: "Mines to smelter", detail: "maintenance moved from manual tracking to SAP Plant Maintenance" },
        { figure: "Permit to work", detail: "isolations controlled through Work Clearance Management" },
      ],
      situation:
        "National Aluminium Company, a Navratna public sector undertaking, mines bauxite and produces alumina, aluminium and power. Maintenance across its mines and smelter was manual, with no structured tracking.",
      whatWeDid: [
        { title: "Plant Maintenance", body: "SAP Plant Maintenance implemented across the maintenance estate." },
        {
          title: "Work Clearance Management",
          body: "The permit-to-work layer, so an isolation cannot be lifted while someone is still working on the equipment.",
        },
        {
          title: "Support",
          body: "A defect liability period and post-stabilisation support written into the award, then application management to March 2023.",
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
    related: [link("manufacturing"), link("projects"), managed],
    closing: {
      heading: "Talk to us about maintenance.",
      accent: "maintenance",
      body: "Tell us what equipment you maintain and how work is planned today.",
    },
  },

  // ─────────────────────────────────────────── Projects
  {
    slug: "projects",
    pillar: PILLAR,
    parent: PARENT,
    familyHref: E,
    name: "Projects",
    metaTitle: "SAP Project System: project cost and billing | In2IT EBS",
    metaDescription:
      "SAP Project System for shipyards, engineering firms and infrastructure: WBS structures, budgets, progress, subcontracts and milestone billing.",
    h1: "See project cost and progress as it happens.",
    accent: "as it happens",
    sub: "We set up project structures, budgets, subcontracts and milestone billing in SAP, for shipyards, engineering firms and infrastructure businesses.",
    platforms: ["SAP S/4HANA", "SAP S/4HANA Cloud", "SAP ECC"],
    overview: {
      for: "Project directors, finance heads and PMO leads who need project cost, progress and billing in the ERP.",
      receive:
        "Project structures and budgets in SAP, invoices generated from project progress, and reports by business line.",
    },
    whatWeDo: {
      heading: "What the work covers",
      items: [
        {
          title: "Project structures",
          body: "Work breakdown structures and templates, generated in bulk where project volumes are high.",
        },
        {
          title: "Budgets and cost",
          body: "Budgets checked as costs are booked, capex tracking and project dashboards.",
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
    steps: [
      { title: "Map", body: "Project types, structures and billing rules are mapped by business line." },
      { title: "Design", body: "Templates and workflows are agreed with project and finance teams." },
      { title: "Build and test", body: "Configuration, workflows and reports, tested on live projects." },
      { title: "Go live", body: "Go-live, user manuals and knowledge transfer to your team." },
    ],
    receive: {
      heading: "What you receive",
      items: [
        { title: "Project templates", detail: "WBS templates for each project type" },
        { title: "Workflows", detail: "Subcontract and approval workflows" },
        { title: "Billing", detail: "Draft and milestone invoicing from the project structure" },
        { title: "Reporting", detail: "Reports and dashboards by business line" },
      ],
    },
    story: {
      client: "Cochin Shipyard",
      facts: ["Shipbuilding and ship repair", "Kochi, India", "Government of India enterprise"],
      results: [
        { figure: "4 days", detail: "to the project charter, with the blueprint approved within a month" },
        { figure: "WBS level", detail: "draft invoices generated straight from the project structure" },
      ],
      situation:
        "Cochin Shipyard has run SAP since 2014. Its ship repair project structure was struggling with volume, draft invoicing was slow and manual, subcontract invoices had no workflow, and leadership had no project reporting by business vertical.",
      whatWeDid: [
        { title: "Leaner structure", body: "A leaner WBS structure for ship repair, generated from templates." },
        {
          title: "Subcontracts",
          body: "A subcontract approval workflow that produces online work completion certificates.",
        },
        { title: "Reporting", body: "Reports and dashboards by business vertical." },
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
    related: [link("finance"), link("asset-maintenance"), managed],
    closing: {
      heading: "Talk to us about your projects.",
      accent: "projects",
      body: "Tell us how projects are costed and billed today.",
    },
  },
];

export function getErpAreaPage(slug: string) {
  return erpAreaPages.find((page) => page.slug === slug);
}
