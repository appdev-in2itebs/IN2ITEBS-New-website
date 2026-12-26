import type { PillarPage, ServicePageV1 } from "@/content/services-v1/types";

/**
 * DIGITAL, DATA & AI on the v1 services templates (December 2026).
 *
 * Same rules as Advisory and Enterprise Systems: professional, future-looking copy; no
 * failure-led openings or promises about our own honesty; no comparison with other firms; only
 * confirmed figures. Facts come from the previous pages (content/legacy-services.ts), the case
 * studies (content/our-work.ts) and the capability register (content/capability-status.ts).
 *
 * The register sets the limits for AI: applied AI is delivered in narrow scopes (computer vision
 * in production at a state undertaking). Forecasting, detection, document understanding and
 * assistants are listed as work we take on, never as reference programmes, and the pages make no
 * claim about agents in production.
 *
 * The hero is a live drawing rather than a photograph (components/services-v1/neural-hero.tsx):
 * data arrives, signals pass through the layers, and the logo mark lights up as the output.
 *
 * URLs stay flat (/services/<slug>/), as the rest of the site links them. The Application Estate
 * Review is a Fast tracks offer and keeps its own page.
 */

const S = "/services/";
const PILLAR = { name: "Digital, Data & AI", href: `${S}digital-data-ai/` };

export const digitalDataAiPillar: PillarPage = {
  slug: "digital-data-ai",
  name: "Digital, Data & AI",
  metaTitle: "Digital, Data & AI | In2IT EBS",
  metaDescription:
    "Applied AI, application engineering, data engineering and analytics, and enterprise data management, built around the systems your business runs on.",
  heroVisual: "neural",
  h1: "Bring intelligence to every process.",
  accent: "intelligence",
  sub: "We build AI solutions, data platforms and business applications that work with your enterprise systems and meet the demands of day-to-day operations.",
  services: {
    heading: "Digital, Data & AI services",
    items: [
      {
        name: "Applied AI",
        body: "Forecasting, anomaly detection, document understanding and computer vision, tied to a measure you already report.",
        href: `${S}applied-ai/`,
      },
      {
        name: "Application Engineering",
        body: "Web, mobile and enterprise applications, integrated with your core systems and supported after go-live.",
        href: `${S}application-engineering/`,
      },
      {
        name: "Data Engineering and Analytics",
        body: "Pipelines, models and dashboards that reconcile to the system of record, on SAP or your own cloud platform.",
        href: `${S}data-engineering-analytics/`,
      },
      {
        name: "Enterprise Data Management",
        body: "Data strategy, governance, quality, migration and archiving, as an assessment, a wave or a managed service.",
        href: `${S}enterprise-data-management/`,
      },
    ],
  },
  fit: {
    heading: "Across the data lifecycle",
    phases: ["Systems", "Data", "Insight", "Decisions"],
    rows: [
      { label: "Applied AI", from: 2, to: 4, strong: true, href: `${S}applied-ai/` },
      { label: "Data Engineering and Analytics", from: 1, to: 3, href: `${S}data-engineering-analytics/` },
      { label: "Enterprise Data Management", from: 0, to: 2, strong: true, href: `${S}enterprise-data-management/` },
      { label: "Application Engineering", from: 0, to: 1, href: `${S}application-engineering/` },
    ],
  },
  work: {
    heading: "Selected work",
    items: [
      {
        figure: "3 contracts",
        detail: "won on open tender in four years, starting with computer vision attendance at the head office",
        client: "Odisha Mining Corporation",
        service: "Applied AI",
        href: "/our-work/odisha-mining-corporation/",
      },
      {
        figure: "3 revenue authorities",
        detail: "connected to SAP through e-invoicing integrations in Zambia, Kenya and DR Congo",
        client: "Varun Beverages",
        service: "Application Engineering",
        href: "/our-work/varun-beverages/",
      },
      {
        figure: "100,000+",
        detail: "student transactions a day, with online and offline sales brought together for reporting",
        client: "An education technology company, India",
        service: "Data Engineering and Analytics",
        href: "/our-work/education-technology-company-india/",
      },
      {
        figure: "1 weekend",
        detail: "to cut over to S/4HANA, after the general ledger, customer-vendor and asset data were made ready",
        client: "A development finance agency, Southern Africa",
        service: "Enterprise Data Management",
        href: "/our-work/development-finance-agency-southern-africa/",
      },
    ],
  },
  standards: {
    heading: "Standards we work to",
    note: "In2IT EBS is certified to ISO 9001 and ISO/IEC 27001 and appraised at CMMI Level 3.",
    items: [
      { code: "ISO/IEC 27001", name: "Information security management" },
      { code: "ISO/IEC 42001", name: "AI management systems" },
      { code: "NIST AI RMF", name: "AI Risk Management Framework" },
      { code: "DPDP Act 2023", name: "India's Digital Personal Data Protection Act" },
    ],
  },
  closing: {
    heading: "Put data and AI to work.",
    accent: "data and AI",
    body: "Tell us which business process or decision you want to improve. We will help assess where data, software and AI can make a practical difference.",
  },
};

export const digitalDataAiServices: ServicePageV1[] = [
  // ─────────────────────────────────────────── Application Engineering
  {
    slug: "application-engineering",
    pillar: PILLAR,
    name: "Application Engineering",
    metaTitle: "Application engineering and modernisation | In2IT EBS",
    metaDescription:
      "Web, mobile and enterprise applications designed, built, integrated with SAP and other core systems, modernised and supported after go-live.",
    h1: "Build applications that fit the way your business works.",
    accent: "the way your business works",
    sub: "We design, develop and support web, mobile and enterprise applications, integrating them with the ERP and other platforms your teams already use.",
    overview: {
      for: "IT and business leaders who need an application built, connected to SAP or another core system, or moved off an ageing platform.",
      receive:
        "A working application, integrated with your system of record and supported after go-live by the team that built it.",
    },
    whatWeDo: {
      heading: "What the work covers",
      items: [
        {
          title: "Build",
          body: "Custom web, mobile and enterprise applications, workflow and approval platforms, and portals for customers, dealers and field teams.",
        },
        {
          title: "Integrate",
          body: "APIs and middleware, SAP BTP and Integration Suite, event and batch interfaces and master data alignment, documented in both directions.",
        },
        {
          title: "Modernise",
          body: "Legacy applications assessed and moved on evidence: rewritten, re-platformed, replaced or retained.",
        },
        {
          title: "Run",
          body: "Support for what we built and for what you already run, under the same service levels as our platform estates.",
        },
      ],
    },
    steps: [
      {
        title: "Discover",
        body: "We map the users, the process and the data the application has to agree with.",
      },
      {
        title: "Design",
        body: "Architecture, integration contracts and prototypes, tested with the people who will use them.",
      },
      {
        title: "Build and test",
        body: "Delivered in short increments, with integration tests against the system of record.",
      },
      {
        title: "Launch and run",
        body: "Go-live and hypercare, then support from the same team under published service levels.",
      },
    ],
    receive: {
      heading: "What you receive",
      items: [
        { title: "Design", detail: "Architecture, integration contracts and tested prototypes" },
        { title: "Application", detail: "A tested release with source code, build pipeline and documentation" },
        { title: "Integration", detail: "Documented interfaces with monitoring and reconciliation reports" },
        { title: "Support", detail: "Runbooks, service levels and a release plan for life after go-live" },
      ],
    },
    story: {
      client: "Varun Beverages",
      facts: ["Beverages", "South Asia and Africa", "20,000+ employees"],
      results: [
        {
          figure: "3 revenue authorities",
          detail: "connected through e-invoicing integrations in Zambia, Kenya and DR Congo",
        },
        // from the published story. Not the purchase-order count: it may include the Ariba and Concur
        // work the owner took off the site (16 Dec 2026)
        { figure: "2 Fiori applications", detail: "built for approval workflows in India" },
      ],
      situation:
        "Varun Beverages runs bottling operations across the Indian subcontinent and Africa on one SAP people platform. On top of it, each country's revenue authority needed its own integration, each with a legal deadline.",
      whatWeDid: [
        {
          title: "Zambia",
          body: "Electronic Signature Device and Virtual Electronic Fiscal Device integration, ZRA e-invoicing with sales and purchase dashboards, and Smart Invoice integration for imports and milk procurement.",
        },
        {
          title: "Kenya and DR Congo",
          body: "SAP cloud migration and Azure hosting in Kenya, with ongoing support, and e-invoicing for the plant in the Maluku Special Economic Zone.",
        },
        {
          title: "India",
          body: "An IT declaration portlet integrated with payroll, purchase-requisition and contract approval workflows, and two Fiori workflow applications.",
        },
      ],
      href: "/our-work/varun-beverages/",
    },
    faqs: [
      {
        q: "Do you only build on SAP?",
        a: "No. We build on modern web and mobile stacks as well as SAP BTP, and choose the platform for the job. What we bring from SAP is the knowledge of how to connect an application to the core.",
      },
      {
        q: "Can you take over an application another team built?",
        a: "Yes. We start with a structured handover of code, documentation and open issues, then support it under the same service levels as the applications we built.",
      },
      {
        q: "How do you decide whether to modernise or replace?",
        a: "On evidence: usage, cost, support position and how well the application agrees with the system of record. Where a full picture is needed, the Application Estate Review provides one at a fixed scope and price.",
      },
    ],
    related: [
      {
        name: "Data Engineering and Analytics",
        pillar: "Digital, Data & AI",
        body: "Pipelines and dashboards that reconcile to the system of record.",
        href: `${S}data-engineering-analytics/`,
      },
      {
        name: "Managed services and support",
        pillar: "Enterprise Systems",
        body: "We support your systems against four severity bands, with monthly reporting and a named service manager.",
        href: `${S}managed-services/`,
      },
      {
        name: "The Application Estate Review",
        pillar: "Fast tracks",
        body: "A fixed-scope review of what you run, what it costs and what to change first.",
        href: `${S}application-estate-review/`,
      },
    ],
    closing: {
      heading: "Discuss your application requirements.",
      accent: "application requirements",
      body: "Tell us what the application needs to do, who will use it and which systems or data it must connect to.",
    },
  },

  // ─────────────────────────────────────────── Data Engineering and Analytics
  {
    slug: "data-engineering-analytics",
    pillar: PILLAR,
    name: "Data Engineering and Analytics",
    metaTitle: "Data engineering and analytics | In2IT EBS",
    metaDescription:
      "Pipelines, semantic models and dashboards that reconcile to the system of record, on SAP Analytics Cloud, Datasphere or your own cloud data platform.",
    h1: "Give teams reliable data for better decisions.",
    accent: "better decisions",
    sub: "We build data pipelines, models and reporting platforms that reconcile with source systems, whether your data environment runs on SAP or another cloud platform.",
    overview: {
      for: "Finance, operations and data leaders who need reporting the whole business trusts, drawn from SAP and non-SAP sources.",
      receive:
        "Reliable pipelines, shared definitions and dashboards that agree with the ledger, with any variance reported.",
    },
    whatWeDo: {
      heading: "What the work covers",
      items: [
        {
          title: "Pipelines",
          body: "Extraction, transformation and loading from SAP and non-SAP sources, monitored, with recovery runbooks for every load.",
        },
        {
          title: "Models",
          body: "Semantic models that define each measure once, so every report means the same thing by the same word.",
        },
        {
          title: "Reporting and planning",
          body: "SAP Analytics Cloud, Datasphere and Business Data Cloud, or your own cloud data platform and open-source stacks.",
        },
        {
          title: "Reconciliation",
          body: "Every model reconciles back to the system of record, with the variance reported on a schedule.",
        },
      ],
    },
    steps: [
      { title: "Map", body: "We trace the sources, the measures and the decisions they inform." },
      {
        title: "Define",
        body: "Shared definitions are agreed with finance and the business before anything is built.",
      },
      { title: "Build", body: "Pipelines, models and dashboards, each tested against the ledger." },
      { title: "Run", body: "Monitoring, recovery runbooks and changes as the business grows." },
    ],
    receive: {
      heading: "What you receive",
      items: [
        { title: "Data map", detail: "Sources, owners, refresh schedules and lineage" },
        { title: "Measure catalogue", detail: "Each measure defined once, with its owner and formula" },
        { title: "Dashboards", detail: "Reports and planning models, tested against the system of record" },
        {
          title: "Reconciliation report",
          detail: "Scheduled variance against the ledger, with an owner for every break",
        },
      ],
    },
    story: {
      client: "An education technology company, India",
      facts: ["Education technology", "India", "1,000+ employees"],
      results: [
        { figure: "100,000+", detail: "student transactions a day, on infrastructure built to scale with growth" },
        {
          figure: "1 close",
          detail: "consolidated across the business, with unified compliance dashboards",
        },
      ],
      situation:
        "A fast-growing education technology company sells courses online and in person. It needed finance, procurement and sales on one SAP cloud platform, with reporting that kept pace with its growth.",
      whatWeDid: [
        {
          title: "Online and offline sales together",
          body: "An integration with AWS S3 brings online and offline sales bookings into one place for finance and reporting.",
        },
        {
          title: "Predictive dashboards",
          body: "Dashboards that show where revenue recognition is heading, not only where it stands.",
        },
        {
          title: "Compliance reporting",
          body: "Unified IRN and e-way bill reporting, with custom upload programmes that remove repetitive manual entry.",
        },
      ],
      href: "/our-work/education-technology-company-india/",
    },
    faqs: [
      {
        q: "Do we have to use SAP Analytics Cloud?",
        a: "No. We build on SAP Analytics Cloud, Datasphere and Business Data Cloud, and on cloud data platforms and open-source stacks. The choice follows your estate and your team.",
      },
      {
        q: "Can you combine SAP and non-SAP data?",
        a: "Yes. Pipelines bring in SAP and non-SAP sources, and the models join them on shared master data.",
      },
      {
        q: "How do the numbers stay in line with the ledger?",
        a: "Every model carries a reconciliation back to the system of record. The variance is reported on a schedule, with an owner for each break.",
      },
    ],
    related: [
      {
        name: "Applied AI",
        pillar: "Digital, Data & AI",
        body: "Forecasting, detection and document understanding on your own data.",
        href: `${S}applied-ai/`,
      },
      {
        name: "Enterprise Data Management",
        pillar: "Digital, Data & AI",
        body: "Governance, quality and migration for the data underneath your reports.",
        href: `${S}enterprise-data-management/`,
      },
      {
        name: "ERP transformation",
        pillar: "Enterprise Systems",
        body: "We implement S/4HANA across finance, supply chain, manufacturing and sales, and move ECC systems onto it.",
        href: `${S}erp-transformation/`,
      },
    ],
    closing: {
      heading: "Review your data and reporting needs.",
      accent: "data and reporting needs",
      body: "Tell us which decisions and performance measures matter most, and where the underlying data sits today.",
    },
  },

  // ─────────────────────────────────────────── Enterprise Data Management
  {
    slug: "enterprise-data-management",
    pillar: PILLAR,
    name: "Enterprise Data Management",
    metaTitle: "Enterprise data management for SAP estates | In2IT EBS",
    metaDescription:
      "Data strategy, governance, quality, migration and archiving for SAP estates, bought as an assessment, a delivery wave or a managed service.",
    h1: "Improve data quality across the enterprise.",
    accent: "data quality",
    sub: "We support data strategy, governance, quality, migration and archiving across SAP environments, through assessments, delivery programmes and managed services.",
    overview: {
      for: "CIOs, CFOs and data owners preparing for S/4HANA, consolidating systems or retiring legacy applications.",
      receive: "Data that is ready to move, governed once it lands, and archived to meet retention rules.",
    },
    whatWeDo: {
      heading: "What the work covers",
      items: [
        {
          title: "Advise",
          body: "Data strategy and target state, the governance operating model, retention policy, and S/4HANA data readiness and sizing. A fixed-scope assessment of three to six weeks.",
        },
        {
          title: "Transform",
          body: "Profiling and cleansing, master data governance, migration on every transition route, archiving and legacy decommissioning. A fixed price per wave or per object.",
        },
        {
          title: "Operate",
          body: "Master data operations, scheduled archiving, replication and pipeline monitoring, and compliance evidence for audit. A managed service with a monthly scorecard.",
        },
      ],
    },
    steps: [
      { title: "Assess", body: "We profile the data, size the volumes and agree the rules for each object." },
      {
        title: "Design and build",
        body: "Mapping, cleansing and validation rules, built once and reused across waves.",
      },
      {
        title: "Validate",
        body: "Mock loads, system and user testing, and a timed dress rehearsal that produces the go-live evidence.",
      },
      {
        title: "Cut over and operate",
        body: "Production cutover with reconciliation reports, hypercare, then ongoing data operations.",
      },
    ],
    receive: {
      heading: "What you receive",
      items: [
        { title: "Readiness assessment", detail: "Data quality profile, volumes, sizing and the target state" },
        { title: "Rule library", detail: "Mapping, cleansing and validation rules, reusable across waves" },
        { title: "Evidence pack", detail: "Mock load results, reconciliations and dress-rehearsal sign-off" },
        { title: "Scorecard", detail: "Monthly data quality and service measures once in operation" },
      ],
    },
    story: {
      client: "A development finance agency, Southern Africa",
      facts: ["Development finance", "Southern Africa", "SAP ECC 6.0 to S/4HANA"],
      results: [
        { figure: "1 weekend", detail: "for the production cutover, with no business disruption" },
        { figure: "2 month-end closes", detail: "run with hypercare support after go-live" },
      ],
      situation:
        "A statutory agency that finances small and medium businesses was moving from SAP ECC 6.0 to S/4HANA. Its finance data had to be ready first, under strict governance and national data-protection requirements.",
      whatWeDid: [
        {
          title: "Pre-projects",
          body: "New General Ledger, Customer-Vendor Integration and Asset Accounting, completed ahead of the conversion.",
        },
        {
          title: "Rehearsed conversion",
          body: "Several cycles across sandbox, build, system integration and user acceptance testing, so production could be cut over in one weekend.",
        },
        {
          title: "Hypercare",
          body: "Two months of support covering two month-end closes, with training and documentation for super users.",
        },
      ],
      href: "/our-work/development-finance-agency-southern-africa/",
    },
    faqs: [
      {
        q: "Which migration tools do you use?",
        a: "SAP Migration Cockpit, Syniti ADMM, SAP Data Services, Master Data Governance, Information Steward, Landscape Transformation, ILM, Content Server and OpenText. We recommend the ones your programme needs.",
      },
      {
        q: "When should data work start on an S/4HANA programme?",
        a: "Before the programme commits to a budget. A readiness assessment of three to six weeks sizes the data effort and sets the rules the migration will use.",
      },
      {
        q: "What happens to the legacy system after go-live?",
        a: "Records kept for statutory retention are archived so they stay searchable, and the old system can then be retired.",
      },
    ],
    related: [
      {
        name: "ERP transformation",
        pillar: "Enterprise Systems",
        body: "We implement S/4HANA across finance, supply chain, manufacturing and sales, and move ECC systems onto it.",
        href: `${S}erp-transformation/`,
      },
      {
        name: "Data Engineering and Analytics",
        pillar: "Digital, Data & AI",
        body: "Pipelines and dashboards that reconcile to the system of record.",
        href: `${S}data-engineering-analytics/`,
      },
      {
        name: "Data protection and privacy",
        pillar: "Advisory",
        body: "DPDP, GDPR and ISO/IEC 27701 requirements built into the systems that hold personal data.",
        href: "/services/advisory/data-protection-and-privacy/",
      },
    ],
    closing: {
      heading: "Prepare your data for its next use.",
      accent: "next use",
      body: "We can assess data quality, ownership and migration readiness across the systems in scope.",
    },
  },

  // ─────────────────────────────────────────── Applied AI
  {
    slug: "applied-ai",
    pillar: PILLAR,
    name: "Applied AI",
    metaTitle: "Applied AI for enterprise operations | In2IT EBS",
    metaDescription:
      "Forecasting, anomaly detection, document understanding and computer vision, built on your own data and tied to a measure you already report.",
    h1: "Apply AI to business problems with measurable value.",
    accent: "measurable value",
    sub: "We develop forecasting, anomaly detection, document intelligence and computer vision solutions using your data and deploying within your security and operating requirements.",
    overview: {
      for: "Operations, finance and digital leaders with a process where better prediction, or faster reading of documents, would change a reported measure.",
      receive:
        "A model in production inside the process it serves, measured against a baseline and governed after launch.",
    },
    whatWeDo: {
      heading: "What the work covers",
      items: [
        {
          title: "Forecasting",
          body: "Demand, consumption and production forecasts from the data you already hold, built for the planning decision they inform.",
        },
        {
          title: "Anomaly and loss detection",
          body: "Patterns that flag leakage, abnormal consumption or a bill that should not go out, before it reaches the customer.",
        },
        {
          title: "Predictive maintenance",
          body: "Failure history and condition data used to rank inspections and replacements, linked to the maintenance order.",
        },
        {
          title: "Document and image understanding",
          body: "Meter images, invoices, tariff orders and compliance documents read straight into transactions.",
        },
        {
          title: "Computer vision",
          body: "Cameras that recognise and check on site. In production at a state undertaking for attendance, with temperature and mask detection.",
        },
        {
          title: "Grounded assistants",
          body: "Service and employee assistants that answer from your own documents and data.",
        },
      ],
    },
    steps: [
      {
        title: "Choose",
        body: "We pick one process and the reported measure it should move, and record the baseline.",
      },
      { title: "Prove", body: "A pilot on your own data, measured against the baseline before anything scales." },
      {
        title: "Deploy",
        body: "The model runs inside the workflow and the system of record, with a person reviewing outputs that inform decisions.",
      },
      {
        title: "Govern and improve",
        body: "Monitoring, retraining and controls aligned with ISO/IEC 42001, reviewed on a set schedule.",
      },
    ],
    receive: {
      heading: "What you receive",
      items: [
        { title: "Use-case brief", detail: "The process, the measure, the baseline and the data sources" },
        { title: "Pilot results", detail: "Measured against the baseline, with a recommendation to scale or stop" },
        { title: "Production model", detail: "Integrated into the workflow, with monitoring and alerts" },
        { title: "Model record", detail: "Documentation, risk tier, owners and review schedule" },
      ],
    },
    story: {
      client: "Odisha Mining Corporation",
      facts: ["State mining undertaking", "Odisha, India", "3,000+ employees"],
      results: [
        { figure: "3 contracts", detail: "in four years, each won separately on open tender" },
        { figure: "79 activity units", detail: "linked to SAP through the API integration that followed" },
      ],
      situation:
        "In November 2020 Odisha Mining Corporation, a Gold Category state public sector undertaking, awarded us a facial-recognition attendance system for its head office. An infrastructure managed service and an SAP integration followed.",
      whatWeDid: [
        {
          title: "Computer vision attendance",
          body: "AI-powered cameras that recognise employees and detect temperature and masks, supplied, installed and implemented at the head office.",
        },
        {
          title: "Infrastructure managed service",
          body: "Twelve months across servers, operating systems and databases, desktops and laptops, applications and network security.",
        },
        {
          title: "SAP to MIS integration",
          body: "SAP customised and integrated with the corporation's management information systems through APIs, across seventy-nine activity units.",
        },
      ],
      href: "/our-work/odisha-mining-corporation/",
    },
    faqs: [
      {
        q: "Where does our data go?",
        a: "It stays inside your data protection and security policy, agreed at the start. Models run in your cloud tenancy, on SAP BTP or on premise, as the policy requires.",
      },
      {
        q: "Do we need a data platform first?",
        a: "Not always. Many first use cases run on data you already hold in SAP and a few other systems. Where the data needs work first, Data Engineering and Enterprise Data Management cover it.",
      },
      {
        q: "How are AI outputs kept in check?",
        a: "A person reviews outputs before they inform a decision. Every model is monitored, documented and reviewed on a schedule, with controls aligned to ISO/IEC 42001.",
      },
    ],
    related: [
      {
        name: "AI governance",
        pillar: "Advisory",
        body: "We record the AI in use across the business and set controls that match the risk of each use case.",
        href: "/services/advisory/ai-governance/",
      },
      {
        name: "Data Engineering and Analytics",
        pillar: "Digital, Data & AI",
        body: "Pipelines and dashboards that reconcile to the system of record.",
        href: `${S}data-engineering-analytics/`,
      },
      {
        name: "Enterprise Data Management",
        pillar: "Digital, Data & AI",
        body: "Governance, quality and migration for the data your models learn from.",
        href: `${S}enterprise-data-management/`,
      },
    ],
    closing: {
      heading: "Assess an AI use case.",
      accent: "AI use case",
      body: "Bring a process, decision or performance measure you want to improve. We will help assess whether AI is appropriate and how to test its value.",
    },
  },
];

export function getDigitalDataAiService(slug: string) {
  return digitalDataAiServices.find((page) => page.slug === slug);
}
