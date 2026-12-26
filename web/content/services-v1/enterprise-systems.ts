import type { PillarPage, ServicePageV1 } from "@/content/services-v1/types";
import { erpAreaLinks } from "@/content/services-v1/erp-areas";

/**
 * ENTERPRISE SYSTEMS on the v1 services templates (renamed from Enterprise Platforms, 17 Dec 2026).
 *
 * Owner, 17 Dec 2026: the pillar is named for what clients buy, so its services are capabilities
 * and the vendor products (SAP, RISE, SuccessFactors, Salesforce, Workday) appear only as
 * "Platforms we work on" tags and in client stories. Six capabilities, HR and payroll included
 * (owner's pick on the same day). Salesforce has no page of its own: its implementation and SAP
 * integration work sit under Integration and automation.
 *
 * Same rules as Advisory (content/services-v1/advisory.ts) and memory copy-rules-v2: plain,
 * professional copy; no comparison with other firms; only confirmed figures. Facts come from the
 * previous six pages, the case studies (content/case-studies.ts), the company facts
 * (content/site.ts) and SAP's qualified packages (content/qpps.ts).
 *
 * The capability register (content/capability-status.ts) still applies: Ariba and Joule are work
 * we take on, never reference programmes, and Salesforce and Workday carry no client story until
 * there is a referenceable client.
 *
 * URLs stay flat (/services/<slug>/). The old product URLs (sap, rise-s4hana, successfactors,
 * salesforce, workday) redirect to the capability that now covers them (content/redirects.mjs).
 *
 * 18 Dec 2026 (owner: "deslop the new pages"): copy rewritten against memory copy-rules-v2. Story
 * results hold real figures only, and the pillar shows the ERP business areas in place of the
 * programme bars.
 */

const S = "/services/";
const PILLAR = { name: "Enterprise Systems", href: `${S}enterprise-systems/` };
const ES = "Enterprise Systems";

export const enterpriseSystemsPillar: PillarPage = {
  slug: "enterprise-systems",
  name: "Enterprise Systems",
  metaTitle: "Enterprise Systems: ERP, HR, cloud and integration | In2IT EBS",
  metaDescription:
    "We implement and support S/4HANA, SuccessFactors and Workday for finance, supply chain, manufacturing, sales and HR, and move SAP systems to the cloud.",
  // A live drawing of the platform core replaces the photograph (14 Dec 2026).
  heroVisual: "core",
  h1: "Enterprise systems built around your business.",
  accent: "your business",
  sub: "We implement, integrate and support the platforms behind finance, supply chain, manufacturing, sales, HR and other core operations.",
  services: {
    heading: "Enterprise Systems services",
    items: [
      {
        name: "ERP transformation",
        body: "We implement S/4HANA and convert ECC systems to it, across finance, supply chain, manufacturing, sales, maintenance and projects.",
        href: `${S}erp-transformation/`,
      },
      {
        name: "HR and payroll",
        body: "We set up SuccessFactors and Workday for each country you employ people in, with three parallel payroll runs before go-live.",
        href: `${S}hr-and-payroll/`,
      },
      {
        name: "Cloud migration and modernisation",
        body: "We move ERP and other business applications to private or public cloud, and modernise the code and interfaces around them.",
        href: `${S}cloud-migration/`,
      },
      {
        name: "Integration and automation",
        body: "We build the interfaces between your ERP and Salesforce, Amazon, Shopify, plant systems and tax portals on SAP Integration Suite.",
        href: `${S}integration-and-automation/`,
      },
      {
        name: "Managed services and support",
        body: "We support your systems against four severity bands, with a 30-minute response to critical incidents and a monthly service report.",
        href: `${S}managed-services/`,
      },
      {
        name: "Industry solutions",
        body: "We offer SAP-qualified packages for mill products and professional services firms, and Smart Meter to Cash for electricity and water utilities.",
        href: `${S}industry-solutions/`,
      },
    ],
    platforms: {
      heading: "Platforms we work on",
      groups: [
        { name: "ERP and finance", items: ["s4hana", "rise", "grow", "ecc"] },
        { name: "HR and payroll", items: ["successfactors", "workday"] },
        { name: "Procurement and supply chain", items: ["ariba", "concur", "scm"] },
        { name: "CRM", items: ["salesCloud", "serviceCloud", "salesforce"] },
        { name: "Data, AI and process", items: ["businessAi", "businessData", "signavio"] },
        { name: "Cloud", items: ["azure", "aws", "googleCloud"] },
      ],
    },
  },
  areas: {
    heading: "ERP work by business area",
    intro:
      "Programmes often span several areas. At Arjas Steel we designed eight SAP modules for the plant and rolled them out in two waves.",
    items: erpAreaLinks,
  },
  work: {
    heading: "Selected work",
    items: [
      {
        figure: "5 months",
        detail: "from ECC to S/4HANA 2022 on RISE with SAP, across 20+ facilities on four continents",
        client: "Wipro Infrastructure Engineering",
        service: "ERP transformation",
        href: "/our-work/wipro-infrastructure-engineering/",
      },
      {
        figure: "14,000",
        detail: "employees on SAP SuccessFactors Employee Central, supported by the same team since 2019–20",
        client: "Hero MotoCorp",
        service: "HR and payroll",
        href: "/our-work/hero-motocorp/",
      },
      {
        figure: "8 weeks",
        detail: "to move an SAP ECC production system from the client's own servers to Microsoft Azure",
        client: "Devyani Food Industries, Kenya",
        service: "Cloud migration and modernisation",
        href: "/our-work/devyani-food-industries-kenya/",
      },
      {
        figure: "24x7",
        detail: "onsite S/4HANA application management for a newly commissioned integrated steel plant",
        client: "NMDC Steel Limited",
        service: "Managed services and support",
        href: "/our-work/nmdc-steel/",
      },
    ],
  },
  standards: {
    heading: "Partnerships and standards",
    note: "SAP has qualified five In2IT packaged solutions. All five are listed on our SAP partner profile.",
    items: [
      { code: "SAP", name: "Gold Partner" },
      {
        code: "Salesforce",
        name: "Partner. Our consultants hold Sales Cloud, Service Cloud and Platform certifications.",
      },
      { code: "Workday", name: "Partner. Our consultants hold HCM and Financials certifications." },
      { code: "ISO/IEC 27001", name: "Information security management" },
      { code: "ISO 9001", name: "Quality management" },
      { code: "CMMI Level 3", name: "Process maturity" },
    ],
  },
  closing: {
    heading: "Review your enterprise systems roadmap.",
    accent: "systems roadmap",
    body: "Whether you are replacing a platform, extending an existing system or improving support, we can help assess the work involved.",
  },
};

export const enterpriseSystemsServices: ServicePageV1[] = [
  // ─────────────────────────────────────────── ERP transformation (was SAP + RISE and S/4HANA)
  {
    slug: "erp-transformation",
    pillar: PILLAR,
    name: "ERP transformation",
    metaTitle: "ERP transformation: S/4HANA, RISE and GROW with SAP | In2IT EBS",
    metaDescription:
      "S/4HANA implementations for single companies and groups, and moves from SAP ECC, on RISE with SAP, GROW with SAP or your own servers.",
    // 18 Dec 2026 (owner: "Why is the ERP transformation page just about ECC to S/4HANA"): widened
    // to every kind of ERP programme. The ECC dates moved into the ECC card and an FAQ; the full
    // timetable stays on the ECC Prism fast track.
    h1: "Run finance and operations on SAP S/4HANA.",
    accent: "SAP S/4HANA",
    sub: "Our 380+ SAP consultants implement S/4HANA for individual businesses and multi-entity groups, and support organisations moving from SAP ECC.",
    platforms: ["s4hana", "rise", "grow", "ecc", "ariba", "businessAi"],
    overview: {
      for: "Businesses putting in their first ERP, groups adding companies and countries, and SAP ECC customers moving to S/4HANA.",
      receive: "A process design for each business area, a rehearsed cutover and hypercare after go-live.",
    },
    areas: {
      heading: "Business areas",
      items: erpAreaLinks,
    },
    whatWeDo: {
      heading: "Programmes we run",
      items: [
        {
          title: "New implementations",
          body: "We design each business area on SAP's standard processes, load master data and opening balances, and train your teams. Kenya Railways moved from legacy systems to SAP in ten months.",
        },
        {
          title: "S/4HANA Cloud through GROW with SAP",
          body: "Growing businesses can start on S/4HANA Cloud, public edition, on SAP's standard processes. One education company's system is built for more than 300,000 invoices a month per sales channel.",
        },
        {
          title: "Groups and several countries",
          body: "One system can hold several legal entities, with group reporting under more than one accounting standard. VAHDAM India closes its books for India and the USA under IFRS and US GAAP.",
        },
        {
          title: "Moving from SAP ECC",
          body: "By system conversion, selective data transition or a fresh start, with custom code and data checked first. Mainstream maintenance for ECC 6.0 ends on 31 December 2027. One development finance agency cut over in a single weekend.",
        },
      ],
    },
    steps: [
      {
        title: "Scope",
        body: "We compare your processes with SAP's standard, area by area, and agree the scope and the order of work. For an ECC system we also analyse custom code and data.",
      },
      {
        title: "Design and build",
        body: "Each business area is configured, with the interfaces, reports and data loads it needs.",
      },
      {
        title: "Test",
        body: "Your teams test their own processes, and each test cycle is signed off before the next begins.",
      },
      {
        title: "Go live",
        body: "The cutover is rehearsed, then run in a window clear of year-end and payroll, followed by hypercare.",
      },
    ],
    receive: {
      heading: "What you receive",
      items: [
        {
          title: "Process design",
          detail: "The design for each business area, and the route from ECC where there is one",
        },
        { title: "Migration plan", detail: "Landscape design, sizing, data migration and the cutover runbook" },
        { title: "Test sign-offs", detail: "Test results and sign-off at each quality gate" },
        { title: "Support handover", detail: "Hypercare report and handover to support under agreed service levels" },
      ],
    },
    story: {
      client: "An engineering consultancy, India",
      facts: ["Infrastructure consulting", "India", "Part of an international group"],
      results: [
        { figure: "4 areas", detail: "finance, sales, materials and projects, on S/4HANA Cloud" },
        { figure: "3 products", detail: "S/4HANA Cloud, SuccessFactors and Sales Cloud, live in 2023" },
      ],
      situation:
        "An engineering consultancy plans, designs and supervises infrastructure projects in India. Its legacy SAP ECC system could not keep up with a growing project portfolio. Finance and project progress were hard to see, and HR work was manual.",
      whatWeDid: [
        {
          title: "S/4HANA Cloud",
          body: "Finance, sales, materials and projects, with WBS structures, budgets checked as costs are booked, and invoices that follow project milestones.",
        },
        {
          title: "Sales and HR",
          body: "SAP Sales Cloud links leads and opportunities to invoices. SuccessFactors covers employee records, recruiting, onboarding, performance, learning and succession.",
        },
        {
          title: "Support",
          body: "The consultants who implemented all three products now run their support, with weekly, monthly and quarterly reviews.",
        },
      ],
      href: "/our-work/global-engineering-consultancy/",
    },
    faqs: [
      {
        q: "Which route from ECC is right for us?",
        a: "A system conversion keeps your configuration, history and custom code. A selective data transition builds a new system and carries across only the company codes and history you choose. A fresh start puts you on SAP's standard processes, with master data and opening balances loaded. We recommend one after analysing custom code, data quality and process fit in your own system.",
      },
      {
        q: "When does SAP stop maintaining ECC?",
        a: "Mainstream maintenance for SAP ECC 6.0 and the rest of Business Suite 7 ends on 31 December 2027. Extended maintenance, at an extra fee, runs to 31 December 2030, and the SAP ERP private edition transition option runs to 31 December 2035 for customers who qualify. Our ECC Prism fast track works out which date you can reach.",
      },
      {
        q: "Can we start on S/4HANA Cloud?",
        a: "Yes. Through GROW with SAP, growing businesses start on S/4HANA Cloud, public edition. VAHDAM India and an education technology company run on it, and we support both systems.",
      },
      {
        q: "Do you have SAP-qualified packages?",
        a: "Yes. SAP has qualified five of our packaged solutions, including In2IT Converged Pulse for SAP GROW Fast and SimplifyTalent for SuccessFactors. All five are listed on our SAP partner profile.",
      },
    ],
    related: [
      {
        name: "Cloud migration and modernisation",
        pillar: ES,
        body: "We move ERP and other business applications to the cloud, with or without an upgrade at the same time.",
        href: `${S}cloud-migration/`,
      },
      {
        name: "Managed services and support",
        pillar: ES,
        body: "We support your systems against four severity bands, with monthly reporting and a named service manager.",
        href: `${S}managed-services/`,
      },
      {
        name: "Enterprise architecture",
        pillar: "Advisory",
        body: "Our architects plan where your systems need to go and sequence the migration so operations keep running.",
        href: "/services/advisory/enterprise-architecture/",
      },
    ],
    closing: {
      heading: "Plan your ERP programme.",
      accent: "ERP programme",
      body: "Share the entities, business functions and systems in scope. We will help establish the likely programme shape and key dependencies.",
    },
  },

  // ─────────────────────────────────────────── HR and payroll (was SuccessFactors + Workday)
  {
    slug: "hr-and-payroll",
    pillar: PILLAR,
    parent: { name: "ERP transformation", href: "/services/erp-transformation/" },
    familyHref: "/services/erp-transformation/",
    name: "HR and payroll",
    metaTitle: "HR and payroll systems: SuccessFactors and Workday | In2IT EBS",
    metaDescription:
      "SAP SuccessFactors and Workday implemented, integrated and supported, with payroll reconciled before go-live and Health Check 360 for existing systems.",
    h1: "Manage HR and payroll across your workforce.",
    accent: "HR and payroll",
    sub: "We implement and support SAP SuccessFactors and Workday across single- and multi-country organisations. Payroll is validated through parallel runs before go-live.",
    platforms: ["successfactors", "hcm", "workday"],
    overview: {
      for: "HR, payroll and IT leaders implementing SuccessFactors or Workday, or running an existing system that needs a review or support.",
      receive:
        "A configured and integrated HR system, payroll reconciled before go-live, and support from the same team.",
    },
    keyDates: {
      heading: "Key dates for HR systems in India",
      intro: "Two Indian rules change how pay is calculated and how employee data is kept.",
      dates: [
        {
          when: "21 Nov 2025",
          what: "India's four Labour Codes apply. The new definition of wages changes what provident fund and gratuity are calculated on.",
        },
        {
          when: "May 2027",
          what: "Employer obligations under the DPDP Rules apply: what employee data you may keep, for how long, and who you may share it with.",
        },
      ],
    },
    whatWeDo: {
      heading: "What the work covers",
      items: [
        {
          title: "SuccessFactors",
          body: "Employee Central and Payroll, Time, Recruiting and Onboarding, Performance and Goals, Compensation, Succession and Learning, integrated with S/4HANA and the general ledger.",
        },
        {
          title: "Workday",
          body: "Workday HCM and Financials, with payroll and benefits interfaces and integration with an SAP core where one exists. Each twice-yearly release is regression tested before it reaches your users.",
        },
        {
          title: "Payroll and statutory reporting",
          body: "Three parallel payroll runs reconciled before go-live, and statutory reporting for provident fund, TDS, professional tax, Form 16 and gratuity, with the equivalents in each market.",
        },
        {
          title: "Health Check 360",
          body: "A fixed three-week review of an existing SuccessFactors system across six areas: solution, process, data, integration, adoption and governance.",
        },
      ],
    },
    steps: [
      {
        title: "Discover",
        body: "Requirements and current processes are mapped market by market, including statutory rules.",
      },
      {
        title: "Configure",
        body: "Modules are set up to the agreed designs, with permissions and workflows built in.",
      },
      {
        title: "Parallel run",
        body: "Payroll runs alongside the current system for three cycles and is reconciled before go-live.",
      },
      { title: "Go live and support", body: "Go-live and hypercare, then support under published severity bands." },
    ],
    receive: {
      heading: "What you receive",
      items: [
        { title: "Design", detail: "Module designs, the permission model and the integration architecture" },
        {
          title: "Configured system",
          detail: "Configured modules, integrations and migrated employee data, with test evidence",
        },
        { title: "Payroll assurance", detail: "Parallel run reconciliations and statutory report sign-off" },
        { title: "Support", detail: "Runbooks, a support handbook and service levels after go-live" },
      ],
    },
    story: {
      client: "Hero MotoCorp",
      facts: ["Automotive", "Two-wheeler manufacturer", "India"],
      results: [
        {
          figure: "14,000 employees",
          detail: "with their records in SAP SuccessFactors Employee Central",
        },
        {
          figure: "Since 2019–20",
          detail: "the same team has owned SuccessFactors support end to end, under an annual contract",
        },
      ],
      situation:
        "Hero MotoCorp, the world's largest two-wheeler manufacturer, wanted to modernise HR operations across its workforce. Employee data sat across several systems, which made HR processes slow and hard to keep accurate.",
      whatWeDid: [
        {
          title: "Employee Central",
          body: "Employee records moved onto SAP SuccessFactors Employee Central from several systems.",
        },
        { title: "Integrations", body: "Interfaces between Employee Central and the systems that use employee data." },
        {
          title: "Support and advisory",
          body: "End-to-end HR consulting, and full ownership of SuccessFactors support under an annual contract since 2019–20.",
        },
      ],
      href: "/our-work/hero-motocorp/",
    },
    faqs: [
      {
        q: "Can you review a SuccessFactors system someone else implemented?",
        a: "Yes. Health Check 360 is a fixed three-week review across solution, process, data, integration, adoption and governance. It ends with a prioritised gap register and a 30, 60 and 90-day plan.",
      },
      {
        q: "How do you make sure payroll is right at go-live?",
        a: "We run three payroll cycles in parallel with your current system and reconcile each one before go-live.",
      },
      {
        q: "Can you implement SuccessFactors across several countries?",
        a: "Yes. Recent programmes have covered India, the USA and Canada for one client, and India, Singapore, Malaysia and Saudi Arabia for another, each with its own country requirements.",
      },
      {
        q: "Can Workday run alongside SAP?",
        a: "Yes. We integrate Workday with an SAP core where one exists, for employee, cost centre and payroll data.",
      },
    ],
    related: [
      {
        name: "Managed services and support",
        pillar: ES,
        body: "We support your systems against four severity bands, with monthly reporting and a named service manager.",
        href: `${S}managed-services/`,
      },
      {
        name: "Data protection and privacy",
        pillar: "Advisory",
        body: "DPDP requirements built into the systems that hold employee data.",
        href: "/services/advisory/data-protection-and-privacy/",
      },
      {
        name: "ERP transformation",
        pillar: ES,
        body: "We implement S/4HANA across finance, supply chain, manufacturing and sales, and move ECC systems onto it.",
        href: `${S}erp-transformation/`,
      },
    ],
    closing: {
      heading: "Review your HR and payroll systems.",
      accent: "HR and payroll systems",
      body: "Tell us the countries you operate in, your workforce structure and the HR platform you use today.",
    },
  },

  // ─────────────────────────────────────────── Cloud migration and modernisation (new, 17 Dec)
  {
    slug: "cloud-migration",
    pillar: PILLAR,
    name: "Cloud migration and modernisation",
    metaTitle: "Cloud migration and modernisation for business systems | In2IT EBS",
    metaDescription:
      "We move ERP and other business applications to private or public cloud, including RISE with SAP and Microsoft Azure, and modernise their code and interfaces.",
    // 18 Dec 2026 revamp (owner: "make sure its generalistic"): written for any business system,
    // with SAP as the proof. New sections: who runs what after the move (split) and recent moves
    // (moves, in place of the single Devyani story).
    h1: "Move enterprise applications to cloud with a clear migration plan.",
    accent: "clear migration plan",
    sub: "We migrate ERP and other business applications to private and public cloud, modernising the code, data and integrations where the business case supports it.",
    platforms: ["rise", "azure", "aws", "googleCloud", "businessAi"],
    overview: {
      for: "Organisations running business applications on their own servers or in a hosted data centre, for example when a hardware refresh or a hosting contract is due.",
      receive: "A target landscape sized for your volumes, a rehearsed move and support from the team that ran it.",
    },
    whatWeDo: {
      heading: "What the work covers",
      items: [
        {
          title: "Deciding what to move",
          body: "Before a move, our Application Estate Review rates each application for cost and risk and decides whether to keep, re-platform, rebuild, replace or retire it.",
        },
        {
          title: "Design and sizing",
          body: "The target landscape is designed and sized for your data volumes, with disaster recovery and the hosting location agreed before anything moves.",
        },
        {
          title: "The move",
          body: "Systems move as they are, or with an upgrade in the same programme, such as SAP ECC to S/4HANA. Every move has test cycles and a rehearsed cutover.",
        },
        {
          title: "Custom code",
          body: "Code the standard software now covers is retired. Code you still need is rebuilt as extensions outside the core, on SAP BTP for SAP systems.",
        },
        {
          title: "Interfaces and data",
          body: "Interfaces move onto an integration layer. Data is reconciled on every load, and rejected records go on a list with an owner to clear them.",
        },
      ],
    },
    split: {
      heading: "Who runs what after the move",
      intro: "It depends on the hosting model. Our managed service can take on anything marked You.",
      columns: [
        { name: "Managed private cloud", example: "such as RISE with SAP" },
        { name: "Public cloud", example: "such as Microsoft Azure" },
      ],
      rows: [
        { item: "Data centre, hardware and network", cells: ["provider", "provider"] },
        { item: "Operating system and database", cells: ["provider", "you"] },
        { item: "Technical operations, patches and upgrades", cells: ["provider", "you"] },
        { item: "Configuration, custom code and interfaces", cells: ["you", "you"] },
        { item: "Master data, user access and month-end", cells: ["you", "you"] },
      ],
    },
    steps: [
      {
        title: "Assess",
        body: "We review the applications, data volumes, interfaces and custom code, and agree the target with you.",
      },
      {
        title: "Design",
        body: "The target landscape is designed and sized, and the move is planned around your business calendar.",
      },
      {
        title: "Move",
        body: "Test cycles run first. Data is reconciled on every load, and the cutover is rehearsed before the real one.",
      },
      {
        title: "Run",
        body: "Performance is tuned after the move, then support begins under agreed service levels.",
      },
    ],
    receive: {
      heading: "What you receive",
      items: [
        {
          title: "Landscape design",
          detail: "Target architecture, sizing, disaster recovery and the hosting location",
        },
        { title: "Migration plan", detail: "The move sequence, the cutover runbook and the rollback plan" },
        { title: "Test sign-offs", detail: "Test and reconciliation results, signed off before and after the cutover" },
        {
          title: "Support handover",
          detail: "Performance tuning and handover into support under agreed service levels",
        },
      ],
    },
    moves: {
      heading: "Recent moves",
      rows: [
        {
          client: "Devyani Food Industries, Kenya",
          moved: "SAP ECC 6.0 production system, from its own servers",
          to: "Microsoft Azure",
          result: "Moved in 8 weeks",
          href: "/our-work/devyani-food-industries-kenya/",
        },
        {
          client: "Triveni Turbine",
          moved: "SAP ECC, upgraded to S/4HANA 2022 in the same programme",
          to: "RISE with SAP on Azure",
          result: "Live in 16 weeks",
          href: "/our-work/triveni-turbines/",
        },
        {
          client: "Wipro Infrastructure Engineering",
          moved: "SAP ECC, upgraded to S/4HANA 2022 in the same programme",
          to: "RISE with SAP on Azure",
          result: "5 months, across 20+ plants",
          href: "/our-work/wipro-infrastructure-engineering/",
        },
        {
          client: "WayCool Foods",
          moved: "SAP S/4HANA, with landscape design and sizing",
          to: "RISE with SAP on Azure",
          result: "Tuned and supported",
          href: "/our-work/waycool-foods/",
        },
      ],
    },
    faqs: [
      {
        q: "Do we have to upgrade at the same time?",
        a: "No. A system can move as it is and be upgraded later, as Devyani Food Industries did. Triveni Turbine and Wipro Infrastructure Engineering moved and upgraded to S/4HANA in one programme.",
      },
      {
        q: "Which cloud should we choose?",
        a: "It depends on the software you run, the licences you hold, where your data must stay and who you want running the infrastructure. We compare the options in the assessment. You contract the hosting with the provider directly.",
      },
      {
        q: "How long does a move take?",
        a: "It depends on the number of systems and whether an upgrade comes with the move. Devyani Food Industries moved one SAP production system in eight weeks. Triveni Turbine moved and upgraded in 16 weeks.",
      },
      {
        q: "Can the system be hosted in India?",
        a: "Yes. For public-sector and regulated clients we deliver on MeitY-compliant hosting, with the data centre and disaster recovery inside India, aligned to the DPDP Act and the IT Act. In other markets we deliver to the equivalent local requirement.",
      },
    ],
    related: [
      {
        name: "ERP transformation",
        pillar: ES,
        body: "We implement S/4HANA across finance, supply chain, manufacturing and sales, and move ECC systems onto it.",
        href: `${S}erp-transformation/`,
      },
      {
        name: "Managed services and support",
        pillar: ES,
        body: "We support your systems against four severity bands, with monthly reporting and a named service manager.",
        href: `${S}managed-services/`,
      },
      {
        name: "Application Engineering",
        pillar: "Digital, Data & AI",
        body: "Web, mobile and enterprise applications, integrated with your core systems and supported after go-live.",
        href: `${S}application-engineering/`,
      },
    ],
    closing: {
      heading: "Assess your cloud migration.",
      accent: "cloud migration",
      body: "Share your application inventory, current hosting arrangements, data volumes and residency requirements.",
    },
  },

  // ─────────────────────────────────────────── Integration and automation (new, 17 Dec; takes Salesforce)
  {
    slug: "integration-and-automation",
    pillar: PILLAR,
    name: "Integration and automation",
    metaTitle: "SAP integration, Salesforce and automation | In2IT EBS",
    metaDescription:
      "ERP integration with Salesforce, e-commerce, plant systems and government portals on SAP Integration Suite, with e-invoicing and routine steps automated.",
    h1: "Connect enterprise systems and business applications.",
    accent: "business applications",
    sub: "We build and monitor integrations between ERP platforms and systems such as Salesforce, commerce platforms, plant applications, banks and tax portals.",
    platforms: ["integrationSuite", "pipo", "mii", "businessAi", "salesforce"],
    overview: {
      for: "IT and finance leaders whose ERP has to exchange data with CRM, marketplaces, plant systems, banks or tax portals.",
      receive:
        "Tested interfaces with monitoring and error handling, and routine steps automated where the rules allow.",
    },
    whatWeDo: {
      heading: "What the work covers",
      items: [
        {
          title: "Salesforce and the ERP",
          body: "Customers, orders, pricing and invoices passed between Salesforce and SAP as they change. We also implement and run Sales Cloud, Service Cloud and the Salesforce Platform.",
        },
        {
          title: "Commerce, banks and tax",
          body: "Orders from Amazon and Shopify reconciled in the ERP. E-invoicing, e-way bills and bank payments run automatically through connected services.",
        },
        {
          title: "Plant and group systems",
          body: "SAP MII links to shop-floor and building management systems, inter-company links between group companies, and public procurement through GeM.",
        },
        {
          title: "The integration layer",
          body: "SAP Integration Suite and SAP PI/PO, with monitoring that flags any interface that fails.",
        },
      ],
    },
    steps: [
      {
        title: "Map",
        body: "Every interface, the data it carries and its owner are listed, and the target design is agreed.",
      },
      { title: "Build", body: "Interfaces are built on the agreed integration layer, with error handling in place." },
      { title: "Test", body: "End-to-end tests run with the systems on both sides of each interface." },
      { title: "Run", body: "Interfaces are monitored and supported under agreed service levels." },
    ],
    receive: {
      heading: "What you receive",
      items: [
        {
          title: "Integration design",
          detail: "The interface catalogue, data mappings and the integration architecture",
        },
        { title: "Interfaces", detail: "Built and documented interfaces, with error handling" },
        { title: "Evidence", detail: "End-to-end test results signed off by both system owners" },
        { title: "Monitoring", detail: "Alerts for failed interfaces and a runbook for each one" },
      ],
    },
    story: {
      client: "VAHDAM India",
      facts: ["Tea and wellness, direct to consumer", "India and the USA", "100+ employees"],
      results: [
        { figure: "18%", detail: "reduction in manpower cost" },
        {
          figure: "Since 2023",
          detail: "the team that implemented the system has supported it, renewed every January since 2024",
        },
      ],
      situation:
        "VAHDAM is an online-first tea brand that sources from more than 150 plantations and sells to consumers in 130 countries. It needed procurement, manufacturing, finance and sales in SAP for its entities in India and the USA, connected to the channels it sells through.",
      whatWeDid: [
        {
          title: "S/4HANA Cloud",
          body: "SAP S/4HANA Cloud Public Edition for procurement, manufacturing, finance and B2B and B2C sales, with financial close under IFRS and US GAAP.",
        },
        {
          title: "Integrations",
          body: "Integration with a GST service provider, Amazon and Shopify, with orders reconciled in SAP.",
        },
        { title: "Automation", body: "E-invoicing, e-way billing and banking processes automated." },
      ],
      href: "/our-work/vahdam-india/",
    },
    faqs: [
      {
        q: "Can Salesforce and SAP share customer and order data?",
        a: "Yes. We integrate the two for customers, orders, pricing and invoices, with monitoring that flags any interface that fails.",
      },
      {
        q: "Do you implement Salesforce itself?",
        a: "Yes. Sales Cloud, Service Cloud and the Salesforce Platform, with configuration, data migration and support after go-live. Our consultants hold Sales Cloud, Service Cloud and Platform certifications.",
      },
      {
        q: "Which integration tools do you use?",
        a: "SAP Integration Suite and SAP PI/PO for most interfaces, and SAP MII for plant-floor systems.",
      },
    ],
    related: [
      {
        name: "Managed services and support",
        pillar: ES,
        body: "We support your systems against four severity bands, with monthly reporting and a named service manager.",
        href: `${S}managed-services/`,
      },
      {
        name: "ERP transformation",
        pillar: ES,
        body: "We implement S/4HANA across finance, supply chain, manufacturing and sales, and move ECC systems onto it.",
        href: `${S}erp-transformation/`,
      },
      {
        name: "Application Engineering",
        pillar: "Digital, Data & AI",
        body: "Web, mobile and enterprise applications, integrated with your core systems and supported after go-live.",
        href: `${S}application-engineering/`,
      },
    ],
    closing: {
      heading: "Review your integration landscape.",
      accent: "integration landscape",
      body: "A list of the systems involved, their owners and the data they exchange will give us a useful starting point.",
    },
  },

  // ─────────────────────────────────────────── Managed services and support
  {
    slug: "managed-services",
    pillar: PILLAR,
    name: "Managed services and support",
    metaTitle: "SAP managed services and application support | In2IT EBS",
    metaDescription:
      "Application management for SAP, SuccessFactors, Salesforce and Workday, with published severity bands, response targets, monthly reporting and service credits.",
    h1: "Keep business-critical systems supported and available.",
    accent: "supported and available",
    sub: "We support SAP, SuccessFactors, Salesforce and Workday against agreed service levels, with severity-based response, monthly reporting and a named service manager.",
    platforms: ["s4hana", "ecc", "successfactors", "workday", "salesforce"],
    overview: {
      for: "IT and business leaders who need support for their enterprise systems, including systems another partner implemented.",
      receive:
        "Support under published response and resolution targets, a monthly service report and a quarterly review.",
    },
    whatWeDo: {
      heading: "Four severity bands",
      items: [
        {
          title: "S1 Critical",
          body: "Production down, a payroll run blocked or a statutory deadline at risk. Response in 30 minutes, resolution the same business day.",
        },
        {
          title: "S2 High",
          body: "A major function unavailable, or the financial close at risk. Response in 2 hours, resolution in 1 working day.",
        },
        {
          title: "S3 Medium",
          body: "A limited function or a few users affected. Response in 8 hours, resolution in 3 working days.",
        },
        {
          title: "S4 Low",
          body: "How-to questions, minor data edits and enhancement requests. Response in 1 working day, reviewed monthly.",
        },
      ],
    },
    steps: [
      {
        title: "Transition",
        body: "Documentation, open tickets and known issues are handed over, with a shadow period before we take full responsibility.",
      },
      { title: "Classify", body: "Every incident is classified within 15 minutes of logging, by business impact." },
      {
        title: "Resolve and report",
        body: "A monthly report covers volume by severity, compliance in each band, recurring incidents and corrective actions.",
      },
      { title: "Review", body: "A quarterly review covers trends, root causes and any service credits." },
    ],
    receive: {
      heading: "What you receive",
      items: [
        {
          title: "Service levels",
          detail: "Severity definitions, response and resolution targets, and the service credit scale",
        },
        { title: "Reporting", detail: "A monthly service report and a quarterly review" },
        { title: "People", detail: "A named Service Delivery Manager, with at least two people covering every skill" },
        { title: "Exit plan", detail: "A three-month structured exit, written into the contract from the start" },
      ],
    },
    story: {
      client: "NMDC Steel Limited",
      facts: ["Integrated steel", "Nagarnar, Chhattisgarh", "Public sector undertaking"],
      results: [
        {
          figure: "24x7",
          detail:
            "onsite application management across finance, materials, production, maintenance, projects, sales and quality",
        },
      ],
      situation:
        "NMDC Steel operates a newly commissioned integrated steel plant at Nagarnar. It needed stable SAP operations at all hours, integration between the ERP and its plant-floor and third-party systems, and knowledge transfer to build its own SAP team.",
      whatWeDid: [
        {
          title: "Onsite support",
          body: "24x7 application management across S/4HANA, HCM and EHS, with fixes and changes passed on to the plant's own team as knowledge transfer.",
        },
        {
          title: "Integrations",
          body: "Inter-company integration with NMDC and SAIL, GeM integration, and SAP MII links to shop-floor and building management systems.",
        },
        {
          title: "Upgrade and roadmap",
          body: "A system and version upgrade, with a roadmap covering SAP BTP automation and SAP Analytics Cloud.",
        },
      ],
      href: "/our-work/nmdc-steel/",
    },
    faqs: [
      {
        q: "Can you take over support from another partner?",
        a: "Yes. A structured transition covers documentation, open tickets, known issues and a shadow period. The system is then supported under the same service levels as the ones we implemented.",
      },
      {
        q: "What happens if service levels are missed?",
        a: "If compliance on the critical and high bands falls below the agreed threshold for two consecutive months, service credits apply against that month's fee on a published scale.",
      },
      {
        q: "Do you provide onsite support?",
        a: "Yes, where the contract requires it, including at plants and remote sites.",
      },
    ],
    related: [
      {
        name: "ERP transformation",
        pillar: ES,
        body: "We implement S/4HANA across finance, supply chain, manufacturing and sales, and move ECC systems onto it.",
        href: `${S}erp-transformation/`,
      },
      {
        name: "Cloud migration and modernisation",
        pillar: ES,
        body: "We move ERP and other business applications to the cloud, with or without an upgrade at the same time.",
        href: `${S}cloud-migration/`,
      },
      {
        name: "HR and payroll",
        pillar: ES,
        body: "We implement and support SuccessFactors and Workday, with three parallel payroll runs before go-live.",
        href: `${S}hr-and-payroll/`,
      },
    ],
    closing: {
      heading: "Discuss your support requirements.",
      accent: "support requirements",
      body: "Tell us which systems need support, the user base, required coverage hours and the service levels you need.",
    },
  },

  // ─────────────────────────────────────────── Industry solutions (new, 17 Dec)
  {
    slug: "industry-solutions",
    pillar: PILLAR,
    name: "Industry solutions",
    metaTitle: "Industry solutions on SAP: mills, projects, utilities | In2IT EBS",
    metaDescription:
      "SAP-qualified packages for mill products and professional services firms, and Smart Meter to Cash for electricity and water utilities.",
    h1: "Start with an ERP package designed for your industry.",
    accent: "your industry",
    sub: "Our SAP-qualified packages support mills and project-based businesses. Smart Meter to Cash supports utilities with meter integration, billing and collections.",
    platforms: ["grow", "s4hana"],
    overview: {
      for: "Mill products manufacturers, professional services firms, and electricity and water utilities.",
      receive:
        "A pre-configured starting point for your industry, with a set scope and, for the SAP packages, SAP's published time to go live.",
    },
    whatWeDo: {
      heading: "What the work covers",
      items: [
        {
          title: "Mill products",
          body: "In2IT Converged Flow for SAP GROW Fast, for sugar, rice, wheat, textile and metal producers, with batch traceability. Live in 16 weeks.",
        },
        {
          title: "Professional services",
          body: "In2IT Converged Momentum for SAP GROW Fast, for firms that bill against projects. Live in 16 weeks.",
        },
        {
          title: "Electricity and water utilities",
          body: "Smart Meter to Cash covers meter integration, billing and collections, on our pre-configured Utility Billing package.",
        },
        {
          title: "A first ERP",
          body: "In2IT Converged Pulse for SAP GROW Fast covers finance, sales and procurement for a growing business putting in its first ERP. Live in 12 weeks.",
        },
      ],
    },
    steps: [
      {
        title: "Fit check",
        body: "Your processes are compared with the package scope, and what is in and out is agreed.",
      },
      {
        title: "Configure",
        body: "The package is set up with your data, organisation structure and approvals.",
      },
      { title: "Test", body: "Business users test the processes they will run." },
      { title: "Go live and support", body: "Go-live and hypercare, then support from the same team." },
    ],
    receive: {
      heading: "What you receive",
      items: [
        { title: "Scope", detail: "The agreed package scope, with anything outside it listed" },
        { title: "Configured system", detail: "The package set up with your data, with test evidence" },
        { title: "Training", detail: "Training for the people who will run each process" },
        { title: "Support", detail: "Hypercare, then support under agreed service levels" },
      ],
    },
    faqs: [
      {
        q: "What does SAP qualification mean?",
        a: "SAP reviews a partner's package before qualifying it, and lists qualified packages on the partner's profile. All five of ours are listed there.",
      },
      {
        q: "How long do the packages take?",
        a: "SAP lists Converged Flow and Converged Momentum as live in 16 weeks, and Converged Pulse as live in 12 weeks. Smart Meter to Cash starts with a pilot on one circle, zone or division.",
      },
      {
        q: "Do utilities need to replace their meter data or billing systems?",
        a: "No. We integrate with head-end and meter data systems, and billing applications still in service can stay until you retire them.",
      },
    ],
    related: [
      {
        name: "Converged Flow",
        pillar: "Fast tracks",
        body: "SAP Cloud ERP for mills, with batch traceability from field to invoice.",
        href: `${S}converged-flow/`,
      },
      {
        name: "Converged Momentum",
        pillar: "Fast tracks",
        body: "SAP Cloud ERP for firms that bill against projects.",
        href: `${S}converged-momentum/`,
      },
      {
        name: "Smart Meter to Cash",
        pillar: "Fast tracks",
        body: "Meter reads through to billed and collected revenue, for electricity and water utilities.",
        href: `${S}smart-meter-to-cash/`,
      },
    ],
    closing: {
      heading: "Find the right industry package.",
      accent: "industry package",
      body: "Tell us what your business produces or delivers, the number of users and your target go-live date.",
    },
  },
];

export function getEnterpriseSystemsService(slug: string) {
  return enterpriseSystemsServices.find((page) => page.slug === slug);
}

/**
 * The product pages the capabilities replaced (17 Dec 2026). Their legacy copy stays in
 * content/legacy-services.ts as an archive, but the URLs redirect (content/redirects.mjs), so the
 * sitemap and static params leave them out.
 */
export const retiredServiceSlugs = ["sap", "rise-s4hana", "successfactors", "salesforce", "workday"];
