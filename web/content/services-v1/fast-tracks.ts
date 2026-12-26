import type { ServicePageV1 } from "./types";
import { servicesHub } from "./hub";

/**
 * FAST TRACKS on the v1 templates (16 Dec 2026).
 *
 * The six packaged offers listed under "Fast tracks" on /services/. They used the pre-v1 template
 * (content/legacy-services.ts) until now. Each page here is the v1 service page plus two blocks a
 * packaged offer needs: the terms strip (what is fixed before work starts) and the scope boundary
 * (what sits outside the package and how it is added).
 *
 * FACTS: only what the old pages, content/qpps.ts, content/ecc-prism-brief.ts and the case study
 * library already state. No price or price band is shown for any offer (MD, 4 Dec 2026). The three
 * Converged packages have no signed-off itemised scope, so their "covers" lists stay at the level
 * of SAP's own published summary (see content/qpps.ts). SAP's names are kept: "In2IT Converged
 * Pulse for SAP GROW Fast" in full, "Converged Pulse" as shorthand, never "GROW Fast" alone.
 *
 * COPY: rewritten 26 Dec 2026 (owner: "All the fast tracks page need desloped text"). The register
 * is the owner's own copy document of 19 Dec 2026, whose hero and closing lines are kept word for
 * word: complete sentences with a real subject and verb, "we" for our work and "you" for the
 * client, and ordinary business words. Clipped fragments, asides and personified nouns stay out, on
 * top of the v2 house rules (project memory copy-rules-v2). ECC Prism's first stage is called an
 * assessment; "audit" is kept for the statutory and CAG audits a client has to pass.
 *
 * TIMELINES: the 12 and 16 weeks are planned, not promised (owner, 26 Dec 2026), so each line says
 * "about" or "planned". The same terms are written in ./hub.ts, ./enterprise-systems.ts (Industry
 * solutions), lib/brief.ts (Contact) and the GROW with SAP article (content/insight-bodies.ts).
 *
 * UTILITY BILLING is our own pre-configured package (owner, 26 Dec 2026). SAP has not qualified it,
 * so it carries no SAP designation; the earlier name, Utility Billing QPPS, read as one.
 */

export type FastTrackPage = ServicePageV1 & {
  /** Short tile label for the hero field. */
  tile: string;
  /** What is set before work starts. Four cells. */
  terms: { label: string; value: string }[];
  /** An optional link under the terms, e.g. a one-page brief. */
  termsLink?: { label: string; href: string };
  /** What sits outside the package, and how it is added. */
  boundary?: { heading: string; intro: string; items: string[]; note: string };
};

const EP = { name: "Enterprise Systems", href: "/services/enterprise-systems/" };
const DDAI = { name: "Digital, Data & AI", href: "/services/digital-data-ai/" };

/** The three Converged packages share their delivery plan and their scope boundary. */
const convergedSteps = (weeks: number) => [
  { title: "Prepare", body: "System access, the project team and the data templates are set up in the first weeks." },
  {
    title: "Explore",
    body: "Fit-to-standard workshops compare your processes with SAP Best Practices. We agree how to handle each gap with your process owners.",
  },
  { title: "Realize", body: "We configure the system, load your data, run two test cycles and train your users." },
  { title: "Deploy", body: `The cutover is rehearsed before go-live, which is planned for about week ${weeks}.` },
  {
    title: "Run",
    body: "We provide hypercare after go-live, then hand over to our managed service or to your own team.",
  },
];

const convergedReceive = {
  heading: "What you receive",
  items: [
    { title: "Configured SAP Cloud ERP", detail: "Set up to the package scope using SAP Best Practices" },
    {
      title: "Migrated data",
      detail: "Opening balances and master data, loaded from the templates we issue",
    },
    { title: "Two test cycles", detail: "Completed with your users before cutover planning" },
    { title: "User training", detail: "Role-based training for the people who will use the system" },
    { title: "Hypercare and handover", detail: "Support after go-live, followed by a documented handover" },
  ],
};

const convergedBoundary = {
  heading: "Outside the fixed scope",
  intro: "The fixed price and planned timeline apply to the published package scope. The following are not included.",
  items: [
    "Processes outside the published package scope",
    "Custom development beyond the stated extension allowance",
    "Integration with systems that are not on the package list",
  ],
  note: "Any of these can be added through a change request, with its price and date agreed in writing before the work starts.",
};

const convergedFaq = (weeks: number) => [
  {
    q: "What does the fixed price cover?",
    a: `It covers the published package scope, the planned ${weeks}-week implementation and the stated extension allowance. Additional work is priced as a change request and agreed in writing before it starts.`,
  },
  {
    q: "Why does the package use standard SAP processes?",
    a: "Using standard processes allows us to fix the scope and price, and to plan the timeline before work starts. We resolve any gaps found in the fit-to-standard workshops with your process owners.",
  },
  {
    q: "Who supports the system after go-live?",
    a: "We provide hypercare after go-live. Support then moves to our managed service or to your own team, with a documented handover.",
  },
  {
    q: "Where can we check the SAP qualification?",
    a: "SAP lists the package, with a description, on our partner profile at sap.com.",
  },
];

const fastTrackPages: FastTrackPage[] = [
  /* ------------------------------------------------------------------ ECC Prism */
  {
    slug: "ecc-prism",
    tile: "ECC Prism",
    pillar: EP,
    name: "ECC Prism",
    metaTitle: "SAP ECC end of support: 2027, 2030 or 2035 | ECC Prism",
    metaDescription:
      "A six-week, read-only assessment of your SAP ECC landscape, covering support options, licences, custom code, running costs and compliance.",
    h1: "Understand the cost and risk of keeping SAP ECC.",
    accent: "keeping SAP ECC",
    sub: "ECC Prism begins with a six-week, read-only review of your SAP ECC landscape. The assessment identifies support options, operating costs and opportunities to reduce risk.",
    terms: [
      { label: "First stage", value: "Six-week assessment" },
      { label: "Price", value: "Fixed and agreed before work starts" },
      { label: "Access", value: "Read-only, with no changes to production" },
      { label: "Further stages", value: "Remediation and run support, each contracted separately" },
    ],
    termsLink: { label: "Read the one-page brief", href: "/services/ecc-prism/brief/" },
    overview: {
      for: "Organisations on SAP ECC 6.0 that do not plan to move to S/4HANA in the near term, including public sector bodies with audit obligations.",
      receive:
        "Your SAP support options, evidence-based savings, a risk register and a roadmap for the next two to three years.",
    },
    keyDates: {
      heading: "SAP ECC support dates",
      intro: "The support date available to you depends on your database, system size and SAP contract.",
      dates: [
        { when: "31 Dec 2027", what: "Mainstream maintenance ends for SAP ECC 6.0 and Business Suite 7." },
        {
          when: "31 Dec 2030",
          what: "Extended maintenance and SAP support for third-party databases both end. Extended maintenance requires an additional fee.",
        },
        {
          when: "31 Dec 2035",
          what: "The SAP ERP, private edition, transition option ends. It requires SAP HANA, a system of at least 2 TB and a move before the end of 2030.",
        },
      ],
    },
    whatWeDo: {
      heading: "What the assessment covers",
      items: [
        {
          title: "Landscape and system health",
          body: "We assess the ECC version and enhancement package, sizing, high availability, and the development, quality, production and disaster recovery systems.",
        },
        {
          title: "Custom code and configuration",
          body: "We inventory all Z and Y objects and identify those that have not run in the past year. Slow-running programs are listed with their batch load.",
        },
        {
          title: "Licences",
          body: "Named users are compared with recorded usage, and licence types with the work each person does. We also assess indirect access exposure.",
        },
        {
          title: "Business process fit",
          body: "The modules reviewed are FI, CO, MM, SD, PS, PP, PM and HCM. We assess whether ECC can support new requirements without a migration.",
        },
        {
          title: "Data and archiving",
          body: "We analyse database growth by table and identify what can be archived, taking account of retention rules and auditor access to archived records.",
        },
        {
          title: "Security and compliance",
          body: "We review user roles, firefighter access, segregation of duties and IT general controls. Public sector reviews also cover the points that CAG audits often raise.",
        },
        {
          title: "Integrations and reporting",
          body: "Interfaces are checked for stability and ownership. We also measure the reporting load on ECC and assess whether it can move to Power BI without new SAP licences.",
        },
      ],
    },
    steps: [
      {
        title: "Assess",
        body: "We complete the read-only assessment in six weeks, at a fixed price. You can act on the findings with us or with another partner.",
      },
      {
        title: "Remediate",
        body: "We resolve the identified gaps so that your systems can run safely to the chosen support date. The price is based on the assessment.",
      },
      {
        title: "Run",
        body: "We provide application and Basis support to the agreed date, under an annual contract. The migration decision is reviewed each year.",
      },
    ],
    receive: {
      heading: "What you receive",
      items: [
        { title: "ECC health scorecard", detail: "An overall health rating, with a score for each area reviewed" },
        { title: "Risk register", detail: "The risks identified, each with its severity, owner and year of exposure" },
        {
          title: "Licence optimisation report",
          detail: "Inactive and misclassified users, with the saving from each recommended change",
        },
        {
          title: "Custom code report",
          detail: "Unused and slow-running objects, with recommendations to retire or tune them",
        },
        {
          title: "Data archiving strategy",
          detail: "The recommended order for archiving, and how archived records will be accessed",
        },
        {
          title: "Two-to-three-year roadmap",
          detail: "The work required to run ECC safely to your chosen support date",
        },
      ],
    },
    story: {
      client: "A large public sector mining company in India",
      facts: ["SAP ECC 6.0, on premise", "2,000+ users", "Seven modules"],
      results: [
        {
          figure: "US$260K+",
          detail:
            "in two-year savings identified and signed off by the client, which is more than the cost of the assessment",
        },
        { figure: "6 weeks", detail: "from start to final report, with no changes to the production system" },
        { figure: "1,420", detail: "custom objects reviewed, with 18% of custom developments unused in 24 months" },
      ],
      situation:
        "The company runs finance, supply chain, projects, maintenance, production and HR on SAP ECC 6.0. Budget constraints prevented an immediate move to S/4HANA, and the company faced issues with performance, running costs, audit readiness and reporting. All findings had to meet the requirements of PSU, CAG and statutory audits.",
      whatWeDid: [
        {
          title: "Licence review",
          body: "Among named users, 18% had been inactive for a year or more. About 1,100 users could move to lower-cost licence types.",
        },
        {
          title: "Custom code review",
          body: "Of the custom developments, 18% had not been used in 24 months, and 14 reports used 30% or more of the batch window.",
        },
        {
          title: "New business requirements",
          body: "Standard ECC could meet 65% of new requirements, and a further 25% could be met with minor enhancements.",
        },
        {
          title: "Reporting",
          body: "We prepared a plan to move reporting to Power BI, which would reduce the reporting load on ECC from 80% to 30%.",
        },
      ],
      href: "/our-work/ecc-prism-mining-psu/",
    },
    faqs: [
      {
        q: "When does mainstream maintenance for SAP ECC end?",
        a: "Mainstream maintenance for SAP ECC 6.0 and the rest of SAP Business Suite 7 ends on 31 December 2027.",
      },
      {
        q: "Can we stay on SAP ECC after 2027?",
        a: "Yes. Extended maintenance is available from 2028 to 31 December 2030 for an additional fee, and no other change is required.",
      },
      {
        q: "What is the SAP ERP, private edition, transition option?",
        a: "It is an SAP subscription that runs to 31 December 2035. It requires SAP HANA, a system of at least 2 TB, a Max Success Plan and a move to SAP ERP, private edition, before 31 December 2030. Java-dependent capabilities are excluded.",
      },
      {
        q: "What changes if our ECC system runs on Oracle, SQL Server or DB2?",
        a: "SAP support for third-party databases ends on 31 December 2030, and the conversion tools are available only until then. The transition option requires SAP HANA. A system that stays on another database after 2030 will need customer-specific maintenance or a migration.",
      },
      {
        q: "What happens after 2030 if we take no action?",
        a: "The system moves to customer-specific maintenance. Your contract continues, but SAP will not provide new support packages or legal-change updates, or commit to fixing newly discovered high-severity vulnerabilities.",
      },
      {
        q: "Can we buy the assessment on its own?",
        a: "Yes. The assessment is priced and delivered on its own. You can decide on remediation and run support separately.",
      },
    ],
    related: [],
    closing: {
      heading: "Assess your SAP ECC landscape.",
      accent: "SAP ECC landscape",
      body: "Bring your ECC version, database details and user count. We will explain the assessment scope and information required.",
    },
  },

  /* ------------------------------------------------------------------ Application Estate Review */
  {
    slug: "application-estate-review",
    tile: "Estate Review",
    pillar: DDAI,
    name: "The Application Estate Review",
    metaTitle: "The Application Estate Review | In2IT EBS",
    metaDescription:
      "A fixed-scope, fixed-price review of your application estate. Each application is assessed for ownership, cost and risk, with a recommended next action.",
    h1: "Understand the cost, ownership and risk of your applications.",
    accent: "your applications",
    sub: "The review covers the applications in your estate at a fixed scope and price. Each application is assessed for ownership, cost and risk, with a recommended next action.",
    terms: [
      { label: "Scope", value: "Agreed with you before work starts" },
      { label: "Price", value: "Fixed" },
      { label: "Timeline", value: "Fixed at the start" },
      { label: "Result", value: "A costed action plan in order of priority" },
    ],
    overview: {
      for: "Organisations that know their ERP and main applications well and need a complete view of the others they run.",
      receive:
        "A complete application inventory, a recommended action for each application and a costed plan in order of priority.",
    },
    whatWeDo: {
      heading: "What the review covers",
      items: [
        {
          title: "Application inventory",
          body: "We record every application in service, along with its owner, users, support status and the systems it connects to.",
        },
        {
          title: "Cost of each application",
          body: "The total for each application includes licences, hosting, support and the internal effort required to keep it running.",
        },
        {
          title: "Risks and dependencies",
          body: "We identify applications on unsupported versions, applications that rely on one person's knowledge, and interfaces that would be affected by a change.",
        },
        {
          title: "Recommended action",
          body: "For each application, we recommend whether to retain, re-platform, rebuild, replace or retire it, using criteria agreed with you at the start.",
        },
        {
          title: "Data reconciliation",
          body: "We quantify the differences between application data and the system of record.",
        },
      ],
    },
    steps: [
      { title: "Agree", body: "We agree the scope, the criteria and the people to involve before work starts." },
      {
        title: "Inventory",
        body: "We work with your IT and business teams to record applications, owners, costs and interfaces.",
      },
      { title: "Assess", body: "Each application is reviewed for cost, risk and fit against the agreed criteria." },
      {
        title: "Plan",
        body: "The recommended changes are set out in sequence, with the cost and savings of each step.",
      },
    ],
    receive: {
      heading: "What you receive",
      items: [
        {
          title: "Application inventory",
          detail: "Every application, with its owner, users, cost, support status and interfaces",
        },
        {
          title: "Decision register",
          detail: "The recommended action for each application, and the reason for it",
        },
        { title: "Reconciliation findings", detail: "Differences between application data and the system of record" },
        { title: "Action plan", detail: "The order of work, with the cost and savings of each step" },
      ],
    },
    faqs: [
      {
        q: "Which applications are in scope?",
        a: "The review covers every application in service, including your ERP. Boundaries such as subsidiaries or regions are agreed before it starts.",
      },
      {
        q: "What if the review finds that nothing needs to change yet?",
        a: "The plan will recommend no change and explain the reasons. The price stays the same.",
      },
      {
        q: "Can you carry out the plan afterwards?",
        a: "Yes. Our Application Engineering and Enterprise Systems teams can deliver the work. The review is priced and completed on its own, so you can also take the plan to another partner.",
      },
    ],
    related: [],
    closing: {
      heading: "Review your application estate.",
      accent: "application estate",
      body: "Tell us approximately how many applications you run and which business functions they support.",
    },
  },

  /* ------------------------------------------------------------------ Converged Pulse */
  {
    slug: "converged-pulse",
    tile: "Converged Pulse",
    pillar: EP,
    name: "Converged Pulse",
    metaTitle: "Converged Pulse: SAP Cloud ERP in about 12 weeks | In2IT EBS",
    metaDescription:
      "In2IT Converged Pulse for SAP GROW Fast brings finance, sales, procurement and core HR onto SAP Cloud ERP in about 12 weeks, at a price fixed before you sign.",
    h1: "SAP Cloud ERP for growing businesses, live in about 12 weeks.",
    accent: "live in about 12 weeks",
    sub: "Converged Pulse is our SAP-qualified package for growing businesses. It brings finance, sales and procurement onto SAP Cloud ERP, with SuccessFactors Employee Central for HR.",
    terms: [
      { label: "Timeline", value: "Live in about 12 weeks" },
      { label: "Scope", value: "Finance, sales, procurement and core HR" },
      { label: "Price", value: "Fixed before you sign" },
      { label: "Listed by SAP as", value: "In2IT Converged Pulse for SAP GROW Fast" },
    ],
    overview: {
      for: "Growing companies that are implementing their first full ERP or replacing a local accounting package.",
      receive:
        "SAP Cloud ERP configured on standard processes, user training, and a handover to our managed service or your own team.",
    },
    whatWeDo: {
      heading: "What the package covers",
      items: [
        {
          title: "Finance",
          body: "Accounting and month-end close run on SAP Cloud ERP, using the same records as sales and procurement.",
        },
        { title: "Sales", body: "Orders, deliveries and invoices are managed in the same system as finance." },
        {
          title: "Procurement",
          body: "Purchasing is managed in the ERP, and supplier invoices post to the ledger.",
        },
        {
          title: "Core HR with SuccessFactors",
          body: "SuccessFactors Employee Central is set up alongside the ERP, so HR records are part of the system from go-live.",
        },
      ],
    },
    steps: convergedSteps(12),
    receive: convergedReceive,
    boundary: convergedBoundary,
    faqs: convergedFaq(12),
    related: [],
    closing: {
      heading: "Check whether Converged Pulse fits.",
      accent: "Converged Pulse",
      body: "Share your entities, user numbers and current systems. We will review the fit, scope and assumptions behind the 12-week timeline.",
    },
  },

  /* ------------------------------------------------------------------ Converged Flow */
  {
    slug: "converged-flow",
    tile: "Converged Flow",
    pillar: EP,
    name: "Converged Flow",
    metaTitle: "Converged Flow: SAP Cloud ERP for mills | In2IT EBS",
    metaDescription:
      "In2IT Converged Flow for SAP GROW Fast supports planning, batch traceability and quality in sugar, rice, wheat, textile and metal mills. Live in about 16 weeks.",
    h1: "Cloud ERP for mills, live in about 16 weeks.",
    accent: "live in about 16 weeks",
    sub: "Converged Flow is our SAP-qualified package for sugar, rice, wheat, textile and metal mills. It supports planning, batch traceability and quality processes on one cloud ERP.",
    terms: [
      { label: "Timeline", value: "Live in about 16 weeks" },
      { label: "Designed for", value: "Sugar, rice, wheat, textile and metal mills" },
      { label: "Price", value: "Fixed before you sign" },
      { label: "Listed by SAP as", value: "In2IT Converged Flow for SAP GROW Fast" },
    ],
    overview: {
      for: "Mills and batch processors that are replacing spreadsheets and a local accounting package.",
      receive:
        "SAP Cloud ERP configured with batch traceability, user training, and a handover to our managed service or your own team.",
    },
    whatWeDo: {
      heading: "What the package covers",
      items: [
        {
          title: "Planning for variable yield",
          body: "Production plans take account of season, moisture, grade and recovery, which all affect how much output a run produces from its input.",
        },
        {
          title: "Batch traceability in both directions",
          body: "Input lots can be traced forward to the products made from them, and a dispatched bag, bale or coil can be traced back to its inputs, production run and quality results. Traceability is set up during the implementation.",
        },
        {
          title: "In-process quality checks",
          body: "Inspection points are set within the production process, so a lot that fails can be diverted before dispatch.",
        },
        {
          title: "Weighbridge and finance",
          body: "Procurement, inventory and costing run on the same cloud ERP, so the weight received can be reconciled with the quantity produced and the amount invoiced.",
        },
      ],
    },
    steps: convergedSteps(16),
    receive: convergedReceive,
    boundary: convergedBoundary,
    faqs: [
      {
        q: "Which mills is the package designed for?",
        a: "The package is designed for sugar, rice, wheat, textile and metal mills. It also suits other batch-based producers with variable yield.",
      },
      {
        q: "Can batch traceability be added after go-live?",
        a: "It is much more difficult at that stage, because batch structures are set during implementation. The package includes traceability from the start.",
      },
      ...convergedFaq(16),
    ],
    related: [],
    closing: {
      heading: "Review the fit for your mill.",
      accent: "your mill",
      body: "Tell us what you produce, how production batches are tracked and which processes need to be covered.",
    },
  },

  /* ------------------------------------------------------------------ Converged Momentum */
  {
    slug: "converged-momentum",
    tile: "Converged Momentum",
    pillar: EP,
    name: "Converged Momentum",
    metaTitle: "Converged Momentum: SAP ERP for services firms | In2IT EBS",
    metaDescription:
      "In2IT Converged Momentum for SAP GROW Fast brings project profitability, resourcing and billing onto SAP Cloud ERP for services firms in about 16 weeks.",
    h1: "Manage project delivery, cost and billing in one system.",
    accent: "one system",
    sub: "Converged Momentum is our SAP-qualified package for project-based businesses. It connects time, cost, resourcing and billing on SAP Cloud ERP, with an implementation timeline of about 16 weeks.",
    terms: [
      { label: "Timeline", value: "Live in about 16 weeks" },
      { label: "Designed for", value: "Project-based businesses" },
      { label: "Price", value: "Fixed before you sign" },
      { label: "Listed by SAP as", value: "In2IT Converged Momentum for SAP GROW Fast" },
    ],
    overview: {
      for: "Consultancies, engineering and IT services firms, agencies and other businesses that bill by project.",
      receive:
        "Project accounting, resourcing and billing on SAP Cloud ERP, user training, and a handover to our managed service or your own team.",
    },
    whatWeDo: {
      heading: "What the package covers",
      items: [
        {
          title: "Weekly project profitability",
          body: "Costs and revenue are recorded against each project as time and expenses are entered. Project managers and finance teams see the same margin.",
        },
        {
          title: "Resource planning",
          body: "AI-assisted resourcing matches people to the sales pipeline and committed work. Managers can see who is available and who is over-committed.",
        },
        {
          title: "Billing by contract type",
          body: "The package supports time and materials, fixed price with milestones, retainers and capped contracts. Each project is billed on its agreed terms.",
        },
        {
          title: "Finance, projects, procurement and sales",
          body: "All four run on one cloud ERP, so timesheets, invoices and revenue are processed as transactions in the same system.",
        },
      ],
    },
    steps: convergedSteps(16),
    receive: convergedReceive,
    boundary: convergedBoundary,
    faqs: [
      {
        q: "Which contract types does the package support?",
        a: "It supports time and materials, fixed price with milestones, retainers and capped arrangements.",
      },
      ...convergedFaq(16),
    ],
    related: [],
    closing: {
      heading: "Review your project operations.",
      accent: "project operations",
      body: "Tell us how teams record time, track project costs and raise customer invoices.",
    },
  },

  /* ------------------------------------------------------------------ Smart Meter to Cash */
  {
    slug: "smart-meter-to-cash",
    tile: "Smart Meter to Cash",
    pillar: EP,
    name: "Smart Meter to Cash",
    metaTitle: "Smart Meter to Cash: metering to collected revenue | In2IT EBS",
    metaDescription:
      "Smart Meter to Cash combines meter integration, billing and collections for electricity and water utilities, starting with a pilot in one division.",
    h1: "Connect meter data, billing and collections for utilities.",
    accent: "billing and collections",
    sub: "For electricity and water utilities, Smart Meter to Cash brings meter integration, billing and collections into a managed service with a single accountable team.",
    terms: [
      { label: "Scope", value: "Meter integration, billing and collections" },
      { label: "First stage", value: "A pilot in one circle, zone or division" },
      { label: "Billing", value: "Our own pre-configured utility billing package" },
      { label: "Tariffs", value: "Prepaid and postpaid on one platform" },
    ],
    overview: {
      for: "Electricity and water utilities rolling out smart or automated meters.",
      receive:
        "Meter readings integrated with billing, bills checked before release, and collections tracked against billed amounts.",
    },
    whatWeDo: {
      heading: "What the service covers",
      items: [
        {
          title: "Meter integration",
          body: "We integrate head-end systems, automated meter reading and smart meters, with reading validation, estimation rules and exception workflows. Meter-health dashboards show which meters are not reporting before the billing cycle.",
        },
        {
          title: "Billing",
          body: "Our own pre-configured utility billing package covers prepaid and postpaid energy, water, sewerage and lifeline tariffs. Bills are checked for quality before release.",
        },
        {
          title: "Collections",
          body: "We set up contract accounting, bank and mobile money channels, dunning and disconnection rules, and prepaid token and top-up integration. Collection scoring is used to prioritise follow-up.",
        },
        {
          title: "Integration with existing systems",
          body: "The service integrates with head-end and meter data systems, bulk-meter telemetry, GIS and network asset data, existing billing systems, banks, payment gateways and field apps. Integration design is included.",
        },
      ],
    },
    steps: [
      {
        title: "Baseline",
        body: "We measure read rates, estimated bills and collections in one circle, zone or division.",
      },
      { title: "Pilot", body: "Meter reading, billing and collections run as one process in that division." },
      { title: "Review", body: "Pilot results are compared with the baseline before the rollout decision." },
      { title: "Roll out", body: "The process is extended across the utility in planned phases." },
    ],
    receive: {
      heading: "What you receive",
      items: [
        {
          title: "Meter-health dashboards",
          detail: "The reporting status of your meters before each billing cycle",
        },
        {
          title: "Validation and estimation rules",
          detail: "Agreed rules for checking readings and estimating missing ones",
        },
        { title: "Exception workflows", detail: "Routing of each failed reading to a person who can resolve it" },
        { title: "Bill-quality checks", detail: "Checks on every bill before it is released" },
        {
          title: "Collections rules",
          detail: "Dunning, disconnection and prepaid top-up rules set up for your tariffs",
        },
        { title: "Pilot results", detail: "A comparison of the baseline and pilot figures for the rollout decision" },
      ],
    },
    faqs: [
      {
        q: "Do we need to replace our meter data or billing systems?",
        a: "No. We integrate with your head-end and meter data systems. Existing billing applications can stay in service until you retire them.",
      },
      {
        q: "Does it support prepaid meters?",
        a: "Yes. Prepaid and postpaid customers are managed on one platform, with prepaid token and top-up integration.",
      },
      {
        q: "Where does the work start?",
        a: "It starts with a pilot in one circle, zone or division. The pilot sets the baseline and provides the figures you need to decide on the rollout.",
      },
    ],
    related: [],
    closing: {
      heading: "Review your meter-to-cash operation.",
      accent: "meter-to-cash operation",
      body: "Tell us how many meters are installed, how readings reach billing and where exceptions are handled.",
    },
  },
];

export const fastTrackSlugs = fastTrackPages.map((p) => p.slug);

export function getFastTrack(slug: string): FastTrackPage | undefined {
  return fastTrackPages.find((p) => p.slug === slug);
}

/** The six offers as tiles for the hero field, in the order the Services hub lists them. */
export function fastTrackFamily() {
  const order = servicesHub.tracks.items.map((t) => t.href.split("/").filter(Boolean).pop() ?? t.href);
  const pages = order.map((slug) => getFastTrack(slug)).filter((p): p is FastTrackPage => Boolean(p));
  return {
    tiles: pages.map((p) => ({ slug: p.slug, label: p.tile })),
    links: Object.fromEntries(pages.map((p) => [p.slug, `/services/${p.slug}/`])),
  };
}

/** The other five offers, with the one-line description and term the Services hub shows. */
export function otherFastTracks(slug: string) {
  return servicesHub.tracks.items.filter((t) => !t.href.endsWith(`/${slug}/`));
}
