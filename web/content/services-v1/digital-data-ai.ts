import type { PillarPage, ServicePageV1 } from "@/content/services-v1/types";

/**
 * DIGITAL, DATA & AI on the v1 services templates (December 2026).
 *
 * Same rules as Advisory and Enterprise Platforms: professional, future-looking copy; no
 * failure-led openings or promises about our own honesty; no comparison with other firms; only
 * confirmed figures. Facts come from the previous pages (content/legacy-services.ts), the case
 * studies (content/case-studies.ts) and the capability register (content/capability-status.ts).
 *
 * The capability register still applies: applied AI is delivered in narrow scopes (document and
 * computer vision work at a state undertaking), so no agentic claim is made; SAP Business AI and
 * Joule are feasibility work, never a reference programme. Data Engineering and Enterprise Data
 * Management carry no client story until one is written up with confirmed figures.
 *
 * The Application Estate Review keeps its own page as a Fast tracks offer, like ECC Prism.
 */

const S = "/services/";
const PILLAR = { name: "Digital, Data & AI", href: `${S}digital-data-ai/` };
const P = "Digital, Data & AI";

export const digitalDataAiPillar: PillarPage = {
  slug: "digital-data-ai",
  name: "Digital, Data & AI",
  metaTitle: "Digital, Data & AI: applications, data and applied AI | In2IT EBS",
  metaDescription:
    "Application engineering, data engineering and analytics, enterprise data management and applied AI, built around the SAP core your business runs on.",
  photo: "/hero/photos/industries-technology-digital-natives.webp",
  // Owner, 14 Dec 2026: "make sure the hero is something that highlights AI really well". A live
  // scene (components/services-v1/ai-hero-scene.tsx) in place of the photograph: business inputs
  // flow into a model, signals cross it, decisions flow out, reviewed before use.
  heroScene: "ai",
  h1: "Put AI to work on the data you trust.",
  accent: "AI",
  sub: "Applications, data platforms and applied AI, engineered around your SAP core and measured against the numbers you already report.",
  services: {
    heading: "Digital, Data & AI services",
    items: [
      {
        name: "Application Engineering",
        body: "Web, mobile and enterprise applications, and the integrations that connect them to SAP, built and supported by one team.",
        href: `${S}application-engineering/`,
      },
      {
        name: "Data Engineering and Analytics",
        body: "Pipelines, semantic models and reporting on SAP Analytics Cloud, Datasphere or your own cloud data platform, reconciled to the ledger.",
        href: `${S}data-engineering-analytics/`,
      },
      {
        name: "Enterprise Data Management",
        body: "Data strategy, governance, quality, migration and archiving, bought as an assessment, a delivery wave or a managed service.",
        href: `${S}enterprise-data-management/`,
      },
      {
        name: "Applied AI",
        body: "Forecasting, anomaly detection, document understanding and grounded assistants, each tied to a measure you already report.",
        href: `${S}applied-ai/`,
      },
    ],
  },
  fit: {
    heading: "Where each service sits",
    intro:
      "From the applications that capture the work to the models that learn from it. Each layer relies on the one beneath it.",
    phases: ["Applications", "Integration", "Data", "Analytics", "AI"],
    rows: [
      { label: "Application Engineering", from: 0, to: 2, strong: true, href: `${S}application-engineering/` },
      { label: "Enterprise Data Management", from: 0, to: 3, href: `${S}enterprise-data-management/` },
      {
        label: "Data Engineering and Analytics",
        from: 2,
        to: 4,
        strong: true,
        href: `${S}data-engineering-analytics/`,
      },
      { label: "Applied AI", from: 3, to: 5, strong: true, href: `${S}applied-ai/` },
      { label: "AI governance", from: 4, to: 5, href: `${S}advisory/ai-governance/` },
    ],
  },
  work: {
    heading: "Selected work",
    items: [
      {
        figure: "3 contracts",
        detail: "won on open tender, from AI facial recognition attendance to SAP integration across 79 activity units",
        client: "Odisha Mining Corporation",
        service: "Applied AI",
        href: "/case-studies/odisha-mining-corporation/",
      },
      {
        figure: "3 revenue authorities",
        detail: "connected to SAP through statutory e-invoicing integrations in Zambia, Kenya and DR Congo",
        client: "Varun Beverages",
        service: "Application Engineering",
        href: "/case-studies/varun-beverages/",
      },
      {
        figure: "6 companies",
        detail: "on Workforce Analytics, delivered in a single programme",
        client: "Welspun Group",
        service: "Data Engineering and Analytics",
        href: "/case-studies/welspun-group/",
      },
      {
        figure: "SAP and non-SAP",
        detail: "systems connected on SAP Integration Suite, with Analytics Cloud dashboards for operational decisions",
        client: "TGNPDCL",
        service: "Data Engineering and Analytics",
        href: "/case-studies/tgnpdcl/",
      },
    ],
  },
  standards: {
    heading: "Standards we work to",
    note: "Every AI output is reviewed by an accountable consultant before it reaches a decision, inside the data protection and security policy agreed at mobilisation.",
    items: [
      { code: "SAP", name: "Gold Partner, a level granted by SAP SE" },
      { code: "ISO/IEC 27001", name: "Information security management" },
      { code: "ISO 9001", name: "Quality management" },
      { code: "CMMI Level 3", name: "Process maturity" },
    ],
  },
  closing: {
    heading: "Bring us the number you want to move.",
    accent: "number",
    body: "Or the application, report or data you need to rely on. We will suggest a first step.",
  },
};

export const digitalDataAiServices: ServicePageV1[] = [
  // ─────────────────────────────────────────── Application Engineering
  {
    slug: "application-engineering",
    pillar: PILLAR,
    name: "Application Engineering",
    metaTitle: "Application engineering and integration | In2IT EBS",
    metaDescription:
      "Web, mobile and enterprise applications, integration with SAP, and modernisation of legacy estates, built and supported by one team.",
    photo: "/hero/photos/industries-banking-financial-services.webp",
    h1: "Applications built, connected and kept running.",
    accent: "connected",
    sub: "Web, mobile and enterprise applications, integrated with SAP and the rest of your estate, and supported by the team that built them.",
    overview: {
      for: "CIOs and business owners who need applications built or modernised around SAP, or a dependable team to run the ones they already have.",
      receive: "Working applications, documented integrations and support after go-live, from one accountable team.",
    },
    whatWeDo: {
      heading: "What the work covers",
      items: [
        {
          title: "Build",
          body: "Custom web, mobile and enterprise applications: workflow and approval platforms, line-of-business systems, and portals for customers, dealers and field teams.",
        },
        {
          title: "Integrate",
          body: "A governed, documented integration layer: APIs and middleware, SAP BTP and Integration Suite, event and batch interfaces, and master data kept in step.",
        },
        {
          title: "Modernise",
          body: "Legacy applications assessed one by one and rewritten, re-platformed, replaced or retained, with each choice made on evidence.",
        },
        {
          title: "Run",
          body: "Managed support for the applications we build and the ones you already have, under the same published service levels as our platform estates.",
        },
      ],
    },
    steps: [
      {
        title: "Discover",
        body: "We map the process, the users and the data the application exchanges with SAP and other systems.",
      },
      { title: "Design", body: "Architecture, user experience and integration contracts are agreed before the build." },
      {
        title: "Build and test",
        body: "Built in short cycles, with integrations tested end to end against the system of record.",
      },
      {
        title: "Go live and run",
        body: "Release and hypercare, then support from the same team under agreed service levels.",
      },
    ],
    receive: {
      heading: "What you receive",
      items: [
        { title: "Architecture", detail: "Solution design, data flows and the integration contracts" },
        { title: "Application", detail: "Working software, source code and test evidence" },
        { title: "Integration", detail: "Documented interfaces with monitoring and error handling" },
        { title: "Run", detail: "Runbooks, a support handbook and service levels for life after go-live" },
      ],
    },
    story: {
      client: "Varun Beverages",
      facts: ["Beverage bottling", "Seven countries in South Asia and Africa", "20,000+ employees"],
      results: [
        {
          figure: "3 revenue authorities",
          detail: "connected through statutory e-invoicing integrations in Zambia, Kenya and DR Congo",
        },
        {
          figure: "28 purchase orders",
          detail: "over seven years, across implementations, specialist engagements, enhancements and support",
        },
      ],
      situation:
        "Varun Beverages runs bottling operations across the Indian subcontinent and Africa. With one people platform running across six legal entities, each country's revenue authority then set its own invoicing requirements, each with a legal deadline.",
      whatWeDid: [
        {
          title: "Revenue authority integrations",
          body: "In Zambia, Electronic Signature Device and Virtual Electronic Fiscal Device integration, ZRA e-invoicing with sales and purchase dashboards, and Smart Invoice for imports and milk procurement. E-invoicing for the plant in DR Congo's Maluku Special Economic Zone.",
        },
        {
          title: "Workflow applications in India",
          body: "An IT declaration portlet integrated with payroll, purchase-requisition and contract approval workflows, and two Fiori workflow applications.",
        },
        {
          title: "A cloud move in Kenya",
          body: "SAP moved to the cloud on Azure, with ongoing functional and technical support.",
        },
      ],
      href: "/case-studies/varun-beverages/",
    },
    faqs: [
      {
        q: "Do you only build applications that connect to SAP?",
        a: "No. We build standalone web, mobile and enterprise applications too. Where an application exchanges data with SAP, we design that integration from the start.",
      },
      {
        q: "Can you support applications another team built?",
        a: "Yes. We start with a structured handover of code, documentation and open issues, then support them under the same service levels as the applications we built.",
      },
      {
        q: "How do you decide whether to modernise or replace an application?",
        a: "We look at each application's use, cost, support position and integrations, then recommend whether to keep, re-platform, rebuild, replace or retire it. The Application Estate Review does this across a whole estate at a fixed price.",
      },
    ],
    related: [
      {
        name: "The Application Estate Review",
        pillar: P,
        body: "A fixed-scope review of every application you run, with a sequenced plan.",
        href: `${S}application-estate-review/`,
      },
      {
        name: "Data Engineering and Analytics",
        pillar: P,
        body: "Pipelines and reporting that reconcile to the system of record.",
        href: `${S}data-engineering-analytics/`,
      },
      {
        name: "Managed Services",
        pillar: "Enterprise Platforms",
        body: "Application support with published severity bands and monthly reporting.",
        href: `${S}managed-services/`,
      },
    ],
    closing: {
      heading: "Talk to us about your applications.",
      accent: "applications",
      body: "Tell us what you need built, connected or supported. We will suggest a first step.",
    },
  },

  // ─────────────────────────────────────────── Data Engineering and Analytics
  {
    slug: "data-engineering-analytics",
    pillar: PILLAR,
    name: "Data Engineering and Analytics",
    metaTitle: "Data engineering and analytics | In2IT EBS",
    metaDescription:
      "Data pipelines, semantic models and reporting on SAP Analytics Cloud, Datasphere or your own cloud data platform, reconciled to the system of record.",
    photo: "/hero/photos/industries-technology-digital-natives.webp",
    h1: "Reporting that agrees with the ledger.",
    accent: "agrees",
    sub: "Pipelines, semantic models and dashboards on SAP Analytics Cloud, Datasphere or your own cloud data platform, each reconciled to the system of record.",
    overview: {
      for: "Finance, operations and IT leaders who need reporting and planning they can rely on, drawn from SAP and non-SAP sources.",
      receive:
        "Monitored pipelines, governed models and reports that reconcile to the source, with any variance shown.",
    },
    whatWeDo: {
      heading: "What we build",
      items: [
        {
          title: "Pipelines",
          body: "Extraction, transformation and loading at scale from SAP and non-SAP sources, with monitoring and defined recovery runbooks.",
        },
        {
          title: "Models",
          body: "Semantic models that define each measure once, so every report means the same thing by the same word.",
        },
        {
          title: "Reporting and planning",
          body: "SAP Analytics Cloud, Datasphere and Business Data Cloud, or your own cloud data platform, chosen to fit your sources and skills.",
        },
        {
          title: "Reconciliation built in",
          body: "Every model carries a reconciliation back to the system of record, and the variance is reported with each refresh.",
        },
      ],
    },
    steps: [
      {
        title: "Assess",
        body: "We list the decisions the reporting supports, the measures behind them and the sources they come from.",
      },
      { title: "Model", body: "Measures and dimensions are defined once, agreed with finance and the business." },
      {
        title: "Build",
        body: "Pipelines, models and dashboards are built and tested against the system of record.",
      },
      {
        title: "Run",
        body: "Loads are monitored, variances reported and the platform supported under agreed service levels.",
      },
    ],
    receive: {
      heading: "What you receive",
      items: [
        { title: "Data architecture", detail: "Sources, platform choice and the target data model" },
        { title: "Pipelines", detail: "Monitored loads with recovery runbooks" },
        { title: "Semantic model", detail: "Agreed definitions for every measure, documented" },
        { title: "Reports", detail: "Dashboards and planning views, reconciled to the ledger" },
      ],
    },
    faqs: [
      {
        q: "Do you work only with SAP analytics tools?",
        a: "No. We work with SAP Analytics Cloud, Datasphere and Business Data Cloud, and with cloud data platforms outside SAP. We recommend the route that fits your sources and skills.",
      },
      {
        q: "How do you make sure reports match the ERP?",
        a: "Every model carries a reconciliation back to the system of record, and the variance is reported with each refresh.",
      },
      {
        q: "Can you bring in data from non-SAP systems?",
        a: "Yes. Pipelines take data from SAP and non-SAP sources alike, with monitoring and a recovery runbook for each.",
      },
    ],
    related: [
      {
        name: "Enterprise Data Management",
        pillar: P,
        body: "Governance, quality and migration for the data your reports depend on.",
        href: `${S}enterprise-data-management/`,
      },
      {
        name: "Applied AI",
        pillar: P,
        body: "Forecasting and anomaly detection built on the same trusted data.",
        href: `${S}applied-ai/`,
      },
      {
        name: "SAP",
        pillar: "Enterprise Platforms",
        body: "The SAP estate your reporting draws from.",
        href: `${S}sap/`,
      },
    ],
    closing: {
      heading: "Talk to us about your reporting.",
      accent: "reporting",
      body: "Tell us which numbers matter most and where they come from. We will suggest where to start.",
    },
  },

  // ─────────────────────────────────────────── Enterprise Data Management
  {
    slug: "enterprise-data-management",
    pillar: PILLAR,
    name: "Enterprise Data Management",
    metaTitle: "Enterprise data management for SAP | In2IT EBS",
    metaDescription:
      "Data strategy, governance, quality, migration and archiving for SAP estates, bought as an assessment, a delivery wave or a managed service.",
    photo: "/hero/photos/industries-government-public-sector.webp",
    h1: "Data that stays trusted after go-live.",
    accent: "trusted",
    sub: "Strategy, governance, quality, migration and archiving for SAP estates, bought as an assessment, a delivery wave or a managed service.",
    overview: {
      for: "CIOs, CFOs and data owners preparing for S/4HANA, retiring legacy systems or setting up data governance.",
      receive:
        "Governed master data, reconciled migrations and a retention plan that lets legacy systems be switched off.",
    },
    whatWeDo: {
      heading: "Three layers, bought separately or together",
      items: [
        {
          title: "Advise",
          body: "Data strategy and target state, the governance operating model, retention policy, and S/4HANA data readiness and sizing. A fixed-scope assessment of three to six weeks.",
        },
        {
          title: "Transform",
          body: "Profiling and cleansing, master data governance, migration on every transition route, archiving and legacy decommissioning. A fixed price per wave, object, cycle or system retired.",
        },
        {
          title: "Operate",
          body: "Master data operations, scheduled archiving, replication and pipeline monitoring, and the compliance evidence auditors ask for. A managed service with a monthly scorecard.",
        },
        {
          title: "Every class of data",
          body: "Master, transactional, unstructured and analytical data, covered at every layer.",
        },
      ],
    },
    steps: [
      {
        title: "Assess and design",
        body: "Data is profiled, rules are agreed with each owner and every object gets entry and exit criteria.",
      },
      {
        title: "Build and load",
        body: "Mock loads run in cycles, each reconciled, with rejected records on a named list with an owner.",
      },
      {
        title: "Rehearse",
        body: "A timed dress rehearsal produces the go or no-go evidence pack before production.",
      },
      {
        title: "Cut over and operate",
        body: "Production cutover with variance reporting and hypercare, then ongoing data operations.",
      },
    ],
    receive: {
      heading: "What you receive",
      items: [
        { title: "Readiness assessment", detail: "Data quality findings, sizing and the target state" },
        { title: "Data rules", detail: "Governance model, ownership and a reusable rule library" },
        { title: "Migration evidence", detail: "Reconciliation reports and the go or no-go pack" },
        { title: "Scorecard", detail: "Monthly data quality and service reporting once live" },
      ],
    },
    faqs: [
      {
        q: "Which data tools do you work with?",
        a: "SAP Migration Cockpit, Syniti ADMM, SAP Data Services, Master Data Governance, Information Steward, Landscape Transformation, ILM, Content Server and OpenText. We recommend the ones your programme needs.",
      },
      {
        q: "Can we buy one layer on its own?",
        a: "Yes. The assessment, each delivery wave and the managed service can be bought separately or together.",
      },
      {
        q: "What happens to records that fail to load?",
        a: "Every load is reconciled. Rejected records go on a named list with an owner and are resolved before the next cycle.",
      },
    ],
    related: [
      {
        name: "RISE and S/4HANA",
        pillar: "Enterprise Platforms",
        body: "The move to S/4HANA that your data readiness work prepares for.",
        href: `${S}rise-s4hana/`,
      },
      {
        name: "Data Engineering and Analytics",
        pillar: P,
        body: "Reporting and planning built on governed data.",
        href: `${S}data-engineering-analytics/`,
      },
      {
        name: "Data protection and privacy",
        pillar: "Advisory",
        body: "DPDP and GDPR requirements built into the systems that hold personal data.",
        href: `${S}advisory/data-protection-and-privacy/`,
      },
    ],
    closing: {
      heading: "Talk to us about your data.",
      accent: "data",
      body: "Tell us what is moving, what must be kept and who owns it today. We will suggest a first step.",
    },
  },

  // ─────────────────────────────────────────── Applied AI
  {
    slug: "applied-ai",
    pillar: PILLAR,
    name: "Applied AI",
    metaTitle: "Applied AI for enterprise operations | In2IT EBS",
    metaDescription:
      "Forecasting, anomaly detection, document understanding and grounded assistants, delivered against a measure you already report, inside your data protection policy.",
    photo: "/hero/photos/industries-manufacturing.webp",
    h1: "AI that moves a number you report.",
    accent: "number",
    sub: "Forecasting, anomaly detection, document understanding and grounded assistants, each tied to a measure on your management report and reviewed before it reaches a decision.",
    overview: {
      for: "Operations, finance and service leaders with a specific decision or process that better prediction or faster reading would improve.",
      receive:
        "A working model in your process, measured against an agreed baseline and run inside your data protection and security policy.",
    },
    whatWeDo: {
      heading: "Where it earns its place",
      items: [
        {
          title: "Forecasting",
          body: "Demand, consumption and production forecasts from the data you already hold, aimed at the planning decision they should improve.",
        },
        {
          title: "Anomaly and loss detection",
          body: "Patterns that flag leakage, abnormal consumption or a bill that should not go out, caught before the customer sees it.",
        },
        {
          title: "Predictive maintenance",
          body: "Failure history and condition data that prioritise inspections and replacements, tied to the maintenance order.",
        },
        {
          title: "Document and image understanding",
          body: "Meter images, invoices, tariff orders and compliance documents read into a transaction.",
        },
        {
          title: "Computer vision",
          body: "In production: a facial recognition attendance system with temperature and mask detection, supplied, installed and run for a state public sector undertaking.",
        },
        {
          title: "Grounded assistants",
          body: "Service and employee assistants that answer from your own documents and data, and show their sources.",
        },
      ],
    },
    steps: [
      {
        title: "Choose the measure",
        body: "We agree the number to move, its baseline and how it will be measured.",
      },
      {
        title: "Prove it on your data",
        body: "A focused pilot on your own data shows whether the model beats the baseline.",
      },
      {
        title: "Put it in the process",
        body: "The model is integrated with the system where the decision is made, with review steps built in.",
      },
      {
        title: "Monitor and improve",
        body: "Accuracy and drift are tracked against the baseline and reported each month.",
      },
    ],
    receive: {
      heading: "What you receive",
      items: [
        { title: "Use case and baseline", detail: "The measure, the baseline and the success threshold" },
        { title: "Working model", detail: "Trained and tested on your data, with evaluation results" },
        { title: "Integration", detail: "The model inside the process, connected to the system of record" },
        { title: "Guardrails", detail: "Review steps, monitoring and the agreed data protection terms" },
      ],
    },
    story: {
      client: "Odisha Mining Corporation",
      facts: ["State public sector undertaking", "Mining", "Odisha, India", "3,000+ employees"],
      results: [
        { figure: "3 contracts", detail: "in four years, each won separately on open tender" },
        {
          figure: "79 activity units",
          detail: "connected from SAP to the corporation's management information systems through APIs",
        },
      ],
      situation:
        "Odisha Mining Corporation, a Gold Category state public sector undertaking, first bought a facial recognition attendance system for its head office. Two further contracts followed, each tendered on its own.",
      whatWeDid: [
        {
          title: "AI attendance",
          body: "Biometric facial attendance using AI-powered cameras, with temperature and mask detection, awarded in November 2020.",
        },
        {
          title: "Infrastructure managed service",
          body: "Twelve months of management across servers, operating systems, databases, desktops, applications and network security.",
        },
        {
          title: "SAP to MIS integration",
          body: "Customisation and integration of SAP with the corporation's management information systems through APIs, across 79 activity units.",
        },
      ],
      href: "/case-studies/odisha-mining-corporation/",
    },
    faqs: [
      {
        q: "How do you choose where to use AI?",
        a: "We start from a measure you already report, such as forecast accuracy, losses or processing time, and agree a baseline. Where a rule or a report would move it as well as a model, we recommend that instead.",
      },
      {
        q: "Who checks what the AI produces?",
        a: "An accountable consultant reviews outputs before they reach a decision, and the review steps are written into the process we hand over.",
      },
      {
        q: "Where does our data go?",
        a: "The work runs inside your data protection and security policy, agreed at mobilisation, including where data is stored and which models may process it.",
      },
      {
        q: "Do you work with SAP Business AI and Joule?",
        a: "We have delivered feasibility work on SAP Business AI and Joule, and can assess where they fit your processes.",
      },
    ],
    related: [
      {
        name: "AI governance",
        pillar: "Advisory",
        body: "An inventory of the AI in use, controls matched to risk, and clear ownership.",
        href: `${S}advisory/ai-governance/`,
      },
      {
        name: "Data Engineering and Analytics",
        pillar: P,
        body: "The pipelines and models that give AI trusted data to learn from.",
        href: `${S}data-engineering-analytics/`,
      },
      {
        name: "Enterprise Data Management",
        pillar: P,
        body: "Governance and quality for the data every model depends on.",
        href: `${S}enterprise-data-management/`,
      },
    ],
    closing: {
      heading: "Talk to us about a first use case.",
      accent: "first use case",
      body: "Bring the number you want to move. We will say whether AI is the right tool for it.",
    },
  },
];

export function getDigitalDataAiService(slug: string) {
  return digitalDataAiServices.find((page) => page.slug === slug);
}
