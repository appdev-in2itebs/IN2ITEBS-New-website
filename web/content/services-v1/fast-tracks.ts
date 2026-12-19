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
 * COPY: v2 house rules (project memory copy-rules-v2): no em-dashes, contrast frames, rhetorical
 * questions, candour lines, digs at other firms, or full stops on noun headings.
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
  { title: "Prepare", body: "Access, the project team and data templates set up in the first weeks." },
  {
    title: "Explore",
    body: "Fit-to-standard workshops against SAP Best Practices. Each gap is settled as a decision with your process owner.",
  },
  { title: "Realize", body: "Configuration, data load, two test cycles and user training." },
  { title: "Deploy", body: `A cutover rehearsal, then go-live inside the ${weeks}-week plan.` },
  { title: "Run", body: "Hypercare, then handover to our managed service or to your own team." },
];

const convergedReceive = {
  heading: "What you receive",
  items: [
    { title: "SAP Cloud ERP, configured", detail: "Set up to the package scope on SAP Best Practices" },
    {
      title: "Your data, loaded",
      detail: "Opening balances and master data moved from the templates issued at the start",
    },
    { title: "Two test cycles", detail: "Run with your users before cutover is planned" },
    { title: "Trained users", detail: "Role-based training for the people who will run the system" },
    { title: "Hypercare and handover", detail: "Support after go-live, then a documented handover" },
  ],
};

const convergedBoundary = {
  heading: "Outside the fixed scope",
  intro: "The price and date hold because the scope is published before you sign. Three things sit outside it.",
  items: [
    "Processes outside the published package scope",
    "Custom development beyond the stated extension allowance",
    "Integration with systems that are not on the package list",
  ],
  note: "Any of these can be added as a change request with its own price and date, agreed in writing before the work starts.",
};

const convergedFaq = (weeks: number) => [
  {
    q: "What does the fixed price cover?",
    a: `The published package scope, the ${weeks}-week plan and the stated extension allowance. Anything outside that is priced as a change request and agreed in writing before work starts.`,
  },
  {
    q: "Why does the package use standard SAP processes?",
    a: "Standard processes are what allow the scope, date and price to be fixed. Gaps found in the fit-to-standard workshops are settled as decisions with your process owners.",
  },
  {
    q: "Who supports the system after go-live?",
    a: "We provide hypercare after go-live. After that, our managed service can take over, or we hand over to your own team with documentation.",
  },
  {
    q: "Where can we check the SAP qualification?",
    a: "SAP lists the package and its description on our partner profile at sap.com.",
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
      "ECC Prism finds which SAP ECC support date you can reach, where running costs can come down, and what to fix to run safely to that date.",
    h1: "Understand the cost and risk of keeping SAP ECC.",
    accent: "keeping SAP ECC",
    sub: "ECC Prism begins with a six-week, read-only review of your SAP ECC landscape. The assessment identifies support options, operating costs and opportunities to reduce risk.",
    terms: [
      { label: "Starts with", value: "A six-week audit" },
      { label: "Price", value: "Fixed, agreed before work starts" },
      { label: "Access", value: "Read-only, production untouched" },
      { label: "After the audit", value: "Remediation and run support, each bought separately" },
    ],
    termsLink: { label: "Read the one-page brief", href: "/services/ecc-prism/brief/" },
    overview: {
      for: "Organisations on SAP ECC 6.0 with no near-term move to S/4HANA, including public sector bodies with audit obligations.",
      receive:
        "The support date you can reach, savings backed by evidence, a risk register and a roadmap for the next two to three years.",
    },
    keyDates: {
      heading: "SAP ECC support dates",
      intro: "Your database, system size and contract decide which of these dates you can reach.",
      dates: [
        { when: "31 Dec 2027", what: "Mainstream maintenance ends for SAP ECC 6.0 and Business Suite 7." },
        {
          when: "31 Dec 2030",
          what: "Extended maintenance ends, at an extra fee. SAP support for third-party databases ends on the same date.",
        },
        {
          when: "31 Dec 2035",
          what: "The SAP ERP, private edition, transition option ends. It needs SAP HANA, at least 2 TB and a move before the end of 2030.",
        },
      ],
    },
    whatWeDo: {
      heading: "What the audit covers",
      items: [
        {
          title: "Landscape and system health",
          body: "ECC version and enhancement pack, the DEV, QAS, PRD and DR setup, sizing, and high availability.",
        },
        {
          title: "Custom code and configuration",
          body: "Every Z and Y object inventoried. Code nobody has run in a year is separated from code the business depends on, and slow programs are listed with their batch load.",
        },
        {
          title: "Licences",
          body: "Named users checked against actual use, licence types matched to what each person does, and indirect access exposure.",
        },
        {
          title: "Business process fit",
          body: "Module by module across FI, CO, MM, SD, PS, PP, PM and HCM, including whether ECC can meet new requirements without a migration.",
        },
        {
          title: "Data and archiving",
          body: "Database growth and the tables behind it, archivable objects, retention rules, and how auditors will still reach archived records.",
        },
        {
          title: "Security and compliance",
          body: "Role hygiene, firefighter access, segregation of duties and IT general controls. For public sector clients, the points a CAG audit tends to raise.",
        },
        {
          title: "Integrations and reporting",
          body: "Interface stability and ownership, the load reporting puts on ECC, and whether a Power BI layer can take it without new SAP licences.",
        },
      ],
    },
    steps: [
      {
        title: "Assess",
        body: "Six weeks, read-only, at a fixed price. The findings are yours to act on with us or with any partner.",
      },
      {
        title: "Remediate",
        body: "We close the gaps the audit found so the estate can run safely to your chosen date. Priced from the audit.",
      },
      {
        title: "Run",
        body: "Application and Basis support to the agreed date, with the migration decision reviewed each year. Renewed annually.",
      },
    ],
    receive: {
      heading: "What you receive",
      items: [
        { title: "ECC health scorecard", detail: "The state of the landscape, module by module" },
        { title: "Risk register", detail: "Each risk with its severity, owner and year of exposure" },
        {
          title: "Licence optimisation report",
          detail: "Inactive and misclassified users, with the saving for each change",
        },
        { title: "Custom code report", detail: "Unused and slow objects, and what to retire or tune" },
        { title: "Data archiving strategy", detail: "What to archive, in what order, and how records stay reachable" },
        { title: "Two-to-three-year roadmap", detail: "The work needed to keep ECC running safely to your date" },
      ],
    },
    story: {
      client: "A large public sector mining company, India",
      facts: ["SAP ECC 6.0, on premise", "2,000+ users", "Seven modules"],
      results: [
        {
          figure: "US$260K+",
          detail: "in two-year savings identified and signed off by the client, more than the cost of the audit",
        },
        { figure: "6 weeks", detail: "from start to final report, with no change to the production system" },
        { figure: "1,420", detail: "custom objects reviewed, of which 18% had not run in 24 months" },
      ],
      situation:
        "The company runs finance, supply chain, projects, maintenance, production and HR on SAP ECC 6.0. Budget ruled out an immediate move to S/4HANA, and there were gaps in performance, running cost, audit readiness and reporting. Every finding had to stand up to PSU, CAG and statutory audit.",
      whatWeDid: [
        {
          title: "Licence review",
          body: "18% of named users had been inactive for a year or more, and about 1,100 users could move to lower-cost licence types.",
        },
        {
          title: "Custom code review",
          body: "Of 1,420 custom objects, 18% had not run in 24 months, and 14 reports were taking 30% or more of the batch window.",
        },
        {
          title: "Requirement fit",
          body: "65% of new business needs could be met by standard ECC, and a further 25% with minor enhancements.",
        },
        {
          title: "Reporting offload",
          body: "A plan to move reporting to Power BI, taking ECC's reporting load from 80% to 30%.",
        },
      ],
      href: "/our-work/ecc-prism-mining-psu/",
    },
    faqs: [
      {
        q: "When does mainstream maintenance for SAP ECC end?",
        a: "On 31 December 2027, for SAP ECC 6.0 and the rest of SAP Business Suite 7.",
      },
      {
        q: "Can we stay on SAP ECC after 2027?",
        a: "Yes. Extended maintenance runs from 2028 to 31 December 2030 for an additional fee, with no other change needed.",
      },
      {
        q: "What is the SAP ERP, private edition, transition option?",
        a: "A subscription that runs to 31 December 2035. It requires SAP HANA, a move to SAP ERP, private edition, before 31 December 2030, a system of at least 2 TB and a Max Success Plan. Java-dependent capabilities are excluded.",
      },
      {
        q: "Our ECC system runs on Oracle, SQL Server or DB2. What changes?",
        a: "SAP support for third-party databases ends on 31 December 2030, and conversion tooling is only available before then. The transition option requires SAP HANA, so after 2030 the choice is customer-specific maintenance or a move.",
      },
      {
        q: "What happens after 2030 if we do nothing?",
        a: "The system moves to customer-specific maintenance. The contract continues, with no new support packages, no legal-change updates and no SAP commitment to fix newly found high-severity vulnerabilities.",
      },
      {
        q: "Can we buy the audit on its own?",
        a: "Yes. The audit is priced and delivered as a complete piece of work. Remediation and run support are separate decisions.",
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
      "A fixed-scope review of your application estate: what each application costs, who owns it, where the risk sits and what to change first.",
    h1: "Understand the cost, ownership and risk of your applications.",
    accent: "your applications",
    sub: "The review covers the applications in your estate at a fixed scope and price. Each application is assessed for ownership, cost and risk, with a recommended next action.",
    terms: [
      { label: "Scope", value: "Agreed with you before work starts" },
      { label: "Price", value: "Fixed" },
      { label: "Timeline", value: "Fixed at the start" },
      { label: "Result", value: "A sequenced plan your finance team can fund" },
    ],
    overview: {
      for: "Organisations that can name their ERP and main applications but lack a full picture of the rest of the estate.",
      receive:
        "A complete application inventory, a decision for each application and a costed plan in the order to act on it.",
    },
    whatWeDo: {
      heading: "What the review covers",
      items: [
        {
          title: "A complete inventory",
          body: "Every application in service, with its owner, users, support position and the systems it connects to.",
        },
        {
          title: "Cost of each application",
          body: "Licence, hosting, support and the internal effort to keep it running, so the total cost is visible per application.",
        },
        {
          title: "Risk and dependency",
          body: "Applications on unsupported versions, those only one person understands, and the interfaces that would break if they changed.",
        },
        {
          title: "A decision for each one",
          body: "Retain, re-platform, rebuild, replace or retire, judged against criteria agreed with you at the start.",
        },
        {
          title: "Reconciliation gaps",
          body: "Where applications and the system of record disagree, and by how much.",
        },
      ],
    },
    steps: [
      { title: "Agree", body: "The scope, criteria and the people we need time with, set out before work starts." },
      {
        title: "Inventory",
        body: "Applications, owners, costs and interfaces gathered with your IT and business teams.",
      },
      { title: "Assess", body: "Cost, risk and fit reviewed for each application against the agreed criteria." },
      { title: "Plan", body: "Decisions grouped into a sequence, with the cost and release of each step." },
    ],
    receive: {
      heading: "What you receive",
      items: [
        {
          title: "Application inventory",
          detail: "Every application with owner, users, cost, support position and interfaces",
        },
        {
          title: "Decision register",
          detail: "Retain, re-platform, rebuild, replace or retire, with the reason for each",
        },
        { title: "Reconciliation findings", detail: "Where applications and the system of record disagree" },
        { title: "Sequenced plan", detail: "What to do first, what each step costs and what it frees up" },
      ],
    },
    faqs: [
      {
        q: "Which applications are in scope?",
        a: "Every application in service, ERP included. We agree boundaries such as subsidiaries or regions before the review starts.",
      },
      {
        q: "What if the review finds nothing needs to change yet?",
        a: "Then the plan says so, with the reasons, and the price stays the same.",
      },
      {
        q: "Can you carry out the plan afterwards?",
        a: "Yes, through Application Engineering or Enterprise Systems. The review is priced and completed on its own, so the plan can also go to another partner.",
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
    metaTitle: "Converged Pulse: SAP Cloud ERP in 12 weeks | In2IT EBS",
    metaDescription:
      "In2IT Converged Pulse for SAP GROW Fast: finance, sales, procurement and core HR on SAP Cloud ERP, live in 12 weeks at a price fixed before you sign.",
    h1: "SAP Cloud ERP for growing businesses, live in 12 weeks.",
    accent: "live in 12 weeks",
    sub: "Converged Pulse is our SAP-qualified package for growing businesses. It brings finance, sales and procurement onto SAP Cloud ERP, with SuccessFactors Employee Central for HR.",
    terms: [
      { label: "Live in", value: "12 weeks" },
      { label: "Scope", value: "Finance, sales, procurement and core HR" },
      { label: "Price", value: "Fixed before you sign" },
      { label: "Listed by SAP as", value: "In2IT Converged Pulse for SAP GROW Fast" },
    ],
    overview: {
      for: "Growing companies putting in a full ERP for the first time, or moving off a local accounting package.",
      receive:
        "SAP Cloud ERP running on standard processes, trained users, and a handover to our managed service or your own team.",
    },
    whatWeDo: {
      heading: "What the package covers",
      items: [
        {
          title: "Finance",
          body: "Accounting and month-end close on SAP Cloud ERP, working from the same records as sales and procurement.",
        },
        { title: "Sales", body: "Orders, deliveries and invoicing on the same system as finance." },
        { title: "Procurement", body: "Purchasing and supplier invoices, posted straight to the ledger." },
        {
          title: "Core HR with SuccessFactors",
          body: "Employee Central set up alongside the ERP, so HR records are part of the system from the first day.",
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
      "In2IT Converged Flow for SAP GROW Fast: production planning, batch traceability and quality for sugar, rice, wheat, textile and metal mills, in 16 weeks.",
    h1: "Cloud ERP for mills, with a 16-week implementation.",
    accent: "16-week implementation",
    sub: "Converged Flow is our SAP-qualified package for sugar, rice, wheat, textile and metal mills. It supports planning, batch traceability and quality processes on one cloud ERP.",
    terms: [
      { label: "Live in", value: "16 weeks" },
      { label: "Built for", value: "Sugar, rice, wheat, textile and metal mills" },
      { label: "Price", value: "Fixed before you sign" },
      { label: "Listed by SAP as", value: "In2IT Converged Flow for SAP GROW Fast" },
    ],
    overview: {
      for: "Mills and batch processors moving off spreadsheets and a local accounting package.",
      receive:
        "SAP Cloud ERP with batch traceability designed in, trained users, and a handover to our managed service or your own team.",
    },
    whatWeDo: {
      heading: "What the package covers",
      items: [
        {
          title: "Planning for variable yield",
          body: "Production plans that allow for season, moisture, grade and recovery, so the output of a run can differ from its input.",
        },
        {
          title: "Batch traceability in both directions",
          body: "Forward from an input lot to everything made from it, and back from a despatched bag, bale or coil to its inputs, run and quality results. It is set up during implementation, when it is far simpler to build.",
        },
        {
          title: "Quality checks during the run",
          body: "Inspection points inside the process, so a lot that fails can be diverted before it ships.",
        },
        {
          title: "Finance linked to the weighbridge",
          body: "Procurement, inventory and costing on the same cloud core, so the weight received, the quantity produced and the amount invoiced reconcile.",
        },
      ],
    },
    steps: convergedSteps(16),
    receive: convergedReceive,
    boundary: convergedBoundary,
    faqs: [
      {
        q: "Which mills is the package built for?",
        a: "Sugar, rice, wheat, textile and metal mills, and other batch-based producers with variable yield.",
      },
      {
        q: "Can batch traceability be added after go-live?",
        a: "It is much harder. Batch structures are set during implementation, so the package designs traceability in from the start.",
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
      "In2IT Converged Momentum for SAP GROW Fast: project profitability, resourcing and billing for professional services firms on SAP Cloud ERP, in 16 weeks.",
    h1: "Manage project delivery, cost and billing in one system.",
    accent: "one system",
    sub: "Converged Momentum is our SAP-qualified package for project-based businesses. It connects time, cost, resourcing and billing on SAP Cloud ERP, with a 16-week implementation timeline.",
    terms: [
      { label: "Live in", value: "16 weeks" },
      { label: "Built for", value: "Firms that bill against projects" },
      { label: "Price", value: "Fixed before you sign" },
      { label: "Listed by SAP as", value: "In2IT Converged Momentum for SAP GROW Fast" },
    ],
    overview: {
      for: "Consultancies, engineering and IT services firms, agencies and other businesses that bill against projects.",
      receive:
        "Project finance, resourcing and billing on SAP Cloud ERP, trained users, and a handover to our managed service or your own team.",
    },
    whatWeDo: {
      heading: "What the package covers",
      items: [
        {
          title: "Project profitability each week",
          body: "Cost and revenue recorded against the project as time and expenses are entered. Project managers and finance see the same margin.",
        },
        {
          title: "Resourcing against demand",
          body: "AI-assisted assignment against the pipeline and committed work, with bench time and over-commitment visible to the people who can act on them.",
        },
        {
          title: "Billing by contract type",
          body: "Time and materials, fixed price with milestones, retainers and capped contracts, each billed as agreed.",
        },
        {
          title: "Finance, projects, procurement and sales together",
          body: "One cloud ERP, so timesheet to invoice and invoice to revenue are system transactions.",
        },
      ],
    },
    steps: convergedSteps(16),
    receive: convergedReceive,
    boundary: convergedBoundary,
    faqs: [
      {
        q: "Which contract types can it bill?",
        a: "Time and materials, fixed price with milestones, retainers and capped arrangements.",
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
      "For electricity and water utilities: meter integration, billing and collections run by one accountable partner, starting with a pilot on one division.",
    h1: "Connect meter data, billing and collections for utilities.",
    accent: "billing and collections",
    sub: "For electricity and water utilities, Smart Meter to Cash brings meter integration, billing and collections into a managed service with a single accountable team.",
    terms: [
      { label: "Scope", value: "End to end" },
      { label: "Starts with", value: "A pilot on one circle, zone or division" },
      { label: "Billing", value: "Utility Billing QPPS, our pre-configured package" },
      { label: "Tariffs", value: "Prepaid and postpaid on one platform" },
    ],
    overview: {
      for: "Electricity and water utilities rolling out smart or automated meters.",
      receive:
        "Meter reads flowing into billing, bills checked before release, and collections tracked against what was billed.",
    },
    whatWeDo: {
      heading: "What the work covers",
      items: [
        {
          title: "Connect the meters",
          body: "Head-end, automated meter reading and smart meter integration, with read validation, estimation rules and exception workflows. Meter-health dashboards show which meters are not reporting before the billing cycle.",
        },
        {
          title: "Bill",
          body: "Utility Billing QPPS for energy, water, sewerage and lifeline tariffs, prepaid and postpaid. Bill-quality checks run before bills are released.",
        },
        {
          title: "Collect",
          body: "Contract accounting, bank and mobile money channels, dunning and disconnection rules, prepaid token and top-up integration, and collection scoring to direct follow-up.",
        },
        {
          title: "Integrate with what you run",
          body: "Head-end and meter data systems, bulk-meter telemetry, GIS and network asset data, billing systems still in service, banks, payment gateways and field apps. The integration design is part of the offer.",
        },
      ],
    },
    steps: [
      {
        title: "Baseline",
        body: "Read rates, estimated bills and collections measured on one circle, zone or division.",
      },
      { title: "Pilot", body: "The full flow from meter read to collected payment run on that division." },
      { title: "Review", body: "Pilot results compared with the baseline, to decide on the rollout." },
      { title: "Roll out", body: "The flow extended across the utility in planned waves." },
    ],
    receive: {
      heading: "What you receive",
      items: [
        {
          title: "Meter-health dashboards",
          detail: "Which meters are reporting, and which are not, before each billing cycle",
        },
        {
          title: "Validation and estimation rules",
          detail: "Agreed rules for checking reads and estimating missing ones",
        },
        { title: "Exception workflows", detail: "Each failed read routed to a person to resolve" },
        { title: "Bill-quality checks", detail: "Checks that run on every bill before it is released" },
        { title: "Collections rules", detail: "Dunning, disconnection and prepaid top-up set up for your tariffs" },
        { title: "Pilot results", detail: "Baseline and pilot figures, side by side, for the rollout decision" },
      ],
    },
    faqs: [
      {
        q: "Do we need to replace our meter data or billing systems?",
        a: "No. We integrate with head-end and meter data systems, and billing applications still in service can stay until you retire them.",
      },
      {
        q: "Does it support prepaid meters?",
        a: "Yes. Prepaid and postpaid run on one platform, with prepaid token and top-up integration.",
      },
      {
        q: "Where does the work start?",
        a: "With a pilot on one circle, zone or division. The pilot sets the baseline and produces the figures for the rollout decision.",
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
