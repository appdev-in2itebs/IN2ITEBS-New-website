import type { NavItem } from "./types";
import type { HeroImageKey } from "@/components/sections/hero-media";
import type { DiagramSlot } from "@/components/explainers/explainer";
import { EXPLAINERS } from "./explainers";

/**
 * SERVICE PAGES — the approved architecture, November 2026.
 *
 * Seventeen pages: three pillar hubs and fourteen service pages. Down from forty-six.
 *
 * URLs are FLAT — /services/<slug>/. The pillar groups these pages in the menu and on the hub
 * page; it is not a path segment. Renaming or regrouping a pillar later therefore moves no URL.
 *
 * The rule that keeps this list from growing: we publish a page only where there is a named offer
 * of our own, or a capability we can evidence with a client engagement. SAP describes RISE, GROW
 * and S/4HANA better than we will, and a page that restates a vendor's product is a page a buyer
 * has already read. Concur, Analytics Cloud, BTP, Joule, Ariba and the rest are described inside
 * the pages below rather than given pages of their own.
 *
 * Oracle, ServiceNow, Microsoft Dynamics and Adobe do not appear. We hold no designation from any
 * of them and we do not implement them.
 */

export type ServiceIconKey =
  | "boxes"
  | "rocket"
  | "trending-up"
  | "receipt"
  | "prism"
  | "bar-chart"
  | "users"
  | "cloud"
  | "map"
  | "cloud-upload"
  | "server"
  | "layers"
  | "database"
  | "grid"
  | "file-text"
  | "briefcase"
  | "shield"
  | "shield-alert"
  | "lock"
  | "key"
  | "sparkles"
  | "code"
  | "wrench"
  | "git-branch"
  | "brain"
  | "line-chart"
  | "cpu"
  | "hard-drive"
  | "link"
  | "bot"
  | "search"
  | "check-circle"
  | "settings"
  | "eye"
  | "target"
  | "lightbulb"
  | "handshake"
  | "globe"
  | "monitor"
  | "message-square"
  | "mail"
  | "table"
  | "presentation"
  | "folder"
  | "smartphone"
  | "layout"
  | "building"
  | "zap"
  | "refresh"
  | "heart";

export interface ServiceSection {
  title: string;
  body?: string;
  bullets?: string[];
  icon?: ServiceIconKey;
  iconImage?: string;
  href?: string;
}

export interface ServicePage {
  slug: string;
  name: string;
  title?: string;
  group: string;
  intro: string[];
  introHeading?: string;
  sections: ServiceSection[];
  /**
   * How `sections` is laid out.
   *
   * ── "cards" (the default) ──────────────────────────────────────────────────────────────────
   * The bento grid. Right when the sections are a *set*: things that are true at the same time,
   * in no particular order, any one of which a reader might be scanning for.
   *
   * ── "blueprint" ────────────────────────────────────────────────────────────────────────────
   * Outline numerals down a rule. Right when the sections are a *sequence*: stages, layers,
   * severity bands, the steps of a method. Use it whenever the section heading contains an
   * ordinal, or the items only make sense read in order — "Three stages, each one sellable on
   * its own", "Connect, bill, collect".
   *
   * The distinction is not cosmetic. A grid of equal cards asserts that its contents are equal
   * and unordered. When they are neither, the layout has thrown away the one thing it could have
   * told the reader for free, and the reader has to reconstruct the sequence from the prose.
   *
   * Eighteen of the twenty-two pages in this file shipped the identical grid in November 2026.
   * See components/sections/v2-ledger.tsx for why that was a problem beyond looking like
   * everybody else. Pick by what the content IS, not by which renders better on the day.
   */
  layout?: "cards" | "blueprint";
  sectionsHeading?: string;
  closing?: string[];
  image?: { src: string; alt: string };
  /**
   * A full-width explanatory diagram, shown between the overview and the sections. `src` is a file
   * in /public/diagrams/. The alt text must carry the diagram's point, not name the picture — see
   * components/sections/diagram-band.tsx.
   */
  diagram?: DiagramSlot;
  /**
   * A second section group, with its own heading and its own diagram above it.
   *
   * Most service pages say one thing and need one list. A few — ECC Prism is the first — carry a
   * narrative ("three stages") and a specification ("what the assessment actually looks at"),
   * and flattening those into one list loses both: the reader cannot see the shape of the
   * engagement, and cannot check whether their own problem is in scope.
   *
   * Use it sparingly. Two groups is a page with two jobs; three would be a page that should have
   * been split.
   */
  /**
   * The accelerators block (our own IP: the Utility Billing QPPS package and the rest). It sat on
   * the Advisory hub until 27 Nov 2026; the Advisory brief moved it to the SAP and Smart Meter to
   * Cash pages, because it is delivery IP, not advice.
   */
  accelerators?: DiagramSlot;
  extraSections?: {
    heading: string;
    /** Short label for the sticky nav chip. The heading is usually too long to sit in one. */
    anchorLabel?: string;
    eyebrow?: string;
    intro?: string;
    diagram?: DiagramSlot;
    items: ServiceSection[];
    closing?: string[];
    /** A diagram after the closing prose — for showing the output rather than the scope. */
    closingDiagram?: DiagramSlot;
  };
  /**
   * An interactive block rendered after the sections. Kept as a key rather than a component import
   * so that content/ stays data and components/ stays markup. Add a case in ServicePageV2.
   */
  interactive?: "rise-grow-chooser" | "sap-toolchain" | "estate-review-diagnostic" | "ecc-maintenance-checker";
  /** A short line above the hero headline, carrying the words people search for. */
  heroEyebrow?: string;
  /**
   * Questions and answers shown on the page and, word for word, in content/faqs.ts for the FAQ
   * markup. The two must match: an FAQ that differs from its page is two answers to one question.
   */
  faq?: { question: string; answer: string }[];
  /**
   * Show the "two things you can work out yourself" band on this page.
   *
   * Set it on pillar pages, where a reader is still deciding whether we do their thing at all.
   * The band filters out a tool that lives on the page being rendered, so setting this on a page
   * that already carries a diagnostic is harmless rather than duplicative.
   */
  toolsBand?: boolean;
  /**
   * Show the SAP-qualified partner-packaged solutions registered against this practice.
   *
   * These are a designation SAP grants and SAP publishes, so the band links back to SAP's own
   * partner profile — a claim a buyer can check without asking us is worth more than one they
   * have to take on trust.
   */
  qualifiedPackages?: "sap" | "successfactors";
  heroObject?: HeroImageKey;
  heroImage?: string;
  icon: ServiceIconKey;
  metaTitle?: string;
  metaDescription: string;
  sourceUrl: string;
}

export interface ServiceGroup {
  slug: string;
  name: string;
  href: string;
  icon: ServiceIconKey;
  blurb: string;
  items: NavItem[];
}

const svc = (slug: string) => `/services/${slug}/`;

/** Three pillars. Categories, not vendors — each absorbs a new platform without renaming. */
export const serviceGroups: ServiceGroup[] = [
  {
    slug: "advisory",
    name: "Advisory",
    href: svc("advisory"),
    icon: "lightbulb",
    blurb: "Transformation strategy, enterprise architecture, governance, risk and data protection.",
    items: [
      {
        label: "Transformation strategy and governance",
        href: "/services/advisory/transformation-strategy-and-governance/",
      },
      { label: "Enterprise architecture", href: "/services/advisory/enterprise-architecture/" },
      { label: "Data protection and DPDP", href: "/services/advisory/data-protection-and-privacy/" },
      { label: "AI governance", href: "/services/advisory/ai-governance/" },
    ],
  },
  {
    slug: "enterprise-systems",
    name: "Enterprise Systems",
    href: svc("enterprise-systems"),
    icon: "boxes",
    blurb: "The packaged platforms your core business processes run on — implemented, migrated, extended and run.",
    items: [
      { label: "ERP transformation", href: svc("erp-transformation") },
      { label: "HR and payroll", href: svc("hr-and-payroll") },
      { label: "Cloud migration and modernisation", href: svc("cloud-migration") },
      { label: "Integration and automation", href: svc("integration-and-automation") },
      { label: "Managed services and support", href: svc("managed-services") },
      { label: "Industry solutions", href: svc("industry-solutions") },
      { label: "Converged Pulse", href: svc("converged-pulse") },
      { label: "Converged Flow", href: svc("converged-flow") },
      { label: "Converged Momentum", href: svc("converged-momentum") },
      { label: "ECC Prism", href: svc("ecc-prism") },
      { label: "Smart Meter to Cash", href: svc("smart-meter-to-cash") },
    ],
  },
  {
    slug: "digital-data-ai",
    name: "Digital, Data & AI",
    href: svc("digital-data-ai"),
    icon: "cpu",
    blurb: "Engineering around and beyond the packaged core — applications, data, AI and the integration spine.",
    items: [
      { label: "Applied AI", href: svc("applied-ai") },
      { label: "Application Engineering", href: svc("application-engineering") },
      { label: "The Application Estate Review", href: svc("application-estate-review") },
      { label: "Data Engineering and Analytics", href: svc("data-engineering-analytics") },
      { label: "Enterprise Data Management", href: svc("enterprise-data-management") },
    ],
  },
];

/** Menu column layout for the mega-menu. */
export const serviceMenuColumns: string[][] = [["enterprise-systems"], ["advisory", "digital-data-ai"]];

export const servicesMenu: NavItem[] = serviceGroups.map((group) => ({
  label: group.name,
  href: group.href,
  children: group.items,
}));

export const servicePages: ServicePage[] = [
  // ══════════════════════════════════════════════════ PILLAR HUBS
  {
    slug: "enterprise-systems",
    toolsBand: true,
    heroImage: "/hero/service-enterprise-systems-team.webp",
    name: "Enterprise Systems",
    title: "The platforms your business runs on",
    group: "enterprise-systems",
    icon: "boxes",
    sourceUrl: "https://www.in2itebs.com/services/enterprise-systems/",
    metaTitle: "Enterprise Systems — SAP, Salesforce, Workday",
    metaDescription:
      "We implement, migrate, extend and run the packaged platforms that carry your core business processes. SAP is our deepest practice; it is not our only one.",
    intro: [
      "Packaged platforms are bought once and lived with for a decade. The decision that matters is not which product you choose — it is who is still accountable in year three, when the consultants have gone and the system has to close the books.",
    ],
    sectionsHeading: "What we deliver here",
    sections: [
      {
        title: "SAP",
        icon: "boxes",
        body: "Our deepest practice. S/4HANA and ECC, SuccessFactors and Payroll, Ariba and SRM, BTP and Joule. Implementation, migration, extension and support.",
        href: svc("sap"),
      },
      {
        title: "Salesforce",
        icon: "cloud",
        body: "Implementation and support across Sales, Service and Platform, delivered by a certified Indian team — and integrated properly to the system of record.",
        href: svc("salesforce"),
      },
      {
        title: "Workday",
        icon: "users",
        body: "Implementation and support across HCM and Financials, with the payroll and benefits interfaces that carry most of the operational risk.",
        href: svc("workday"),
      },
      {
        title: "Managed Services",
        icon: "shield",
        body: "The practice that keeps all of it running after go-live. Named severity bands, published response targets, service credits when we miss.",
        href: svc("managed-services"),
      },
    ],
    closing: [
      "Oracle, ServiceNow, Microsoft Dynamics and Adobe do not appear on this site. We do not implement them, and a logo on a page is not a capability. If one of those is the right answer for you, we will say so — it is a short conversation and it costs us nothing to have honestly.",
    ],
  },
  {
    slug: "advisory",
    heroImage: "/hero/pages-advisory-flat.webp",
    name: "Advisory",
    title: "Advisory",
    group: "advisory",
    icon: "lightbulb",
    sourceUrl: "https://www.in2itebs.com/services/advisory/",
    metaTitle: "Advisory — In2IT EBS",
    metaDescription:
      "Four advisory services from In2IT EBS — transformation strategy, enterprise architecture, data protection and AI governance — each with a client case.",
    intro: [
      "Advice that is never followed by delivery is a deck. Delivery without advice is order-taking. We do both — so every recommendation we make has to hold up when someone sits down to build it.",
    ],
    sectionsHeading: "Where we advise",
    sections: [
      {
        title: "Transformation strategy and governance",
        icon: "target",
        body: "What to change, in what order, and how the programme is governed so that it can be stopped at a defined moment rather than an undefined one.",
        href: "/services/advisory/transformation-strategy-and-governance/",
      },
      {
        title: "Enterprise architecture",
        icon: "layers",
        body: "The target estate, the route to it, and the application and cloud decisions that follow from it rather than preceding it.",
        href: "/services/advisory/enterprise-architecture/",
      },
      {
        title: "Data protection and privacy",
        icon: "lock",
        body: "India's DPDP Act and its equivalents in the markets we operate in — South Africa's POPIA, Kenya's Data Protection Act, Singapore's PDPA and the UAE PDPL.",
        href: "/services/advisory/data-protection-and-privacy/",
      },
      {
        title: "AI governance",
        icon: "shield-alert",
        body: "Where AI is allowed to act, what it may see, who reviews its output, and the evidence an auditor will ask for.",
        href: "/services/advisory/ai-governance/",
      },
    ],
  },
  {
    slug: "digital-data-ai",
    heroImage: "/hero/service-digital-data-ai-team.webp",
    toolsBand: true,
    diagram: EXPLAINERS["d1-where-it-sits"],
    name: "Digital, Data & AI",
    title: "Digital, Data & AI",
    group: "digital-data-ai",
    icon: "cpu",
    sourceUrl: "https://www.in2itebs.com/services/digital-data-ai/",
    metaTitle: "Digital, Data & AI Services",
    metaDescription:
      "Engineering around and beyond the packaged core: applications, the integration spine, data engineering, enterprise data management and applied AI.",
    intro: [
      "An ERP holds the transaction. It does not hold the process. The applications that carry the work to the ERP, and the data that has to agree with it afterwards, are where most of the operational risk actually sits.",
    ],
    sectionsHeading: "What we deliver here",
    sections: [
      {
        title: "Applied AI",
        icon: "brain",
        body: "AI where it moves a number you already report. Delivered inside your data protection policy, with an accountable consultant reviewing every output.",
        href: svc("applied-ai"),
      },
      {
        title: "Application Engineering",
        icon: "code",
        body: "We design, build, integrate, modernise and support business-critical web, mobile and enterprise applications — and stay accountable for them after go-live.",
        href: svc("application-engineering"),
      },
      {
        title: "The Application Estate Review",
        icon: "search",
        body: "A fixed-scope diagnostic of what you are running, what it costs, what is genuinely at risk, and in what order any of it should change.",
        href: svc("application-estate-review"),
      },
      {
        title: "Data Engineering and Analytics",
        icon: "bar-chart",
        body: "Pipelines, models and reporting that reconcile to the system of record — because a dashboard that disagrees with the ledger is an argument, not an insight.",
        href: svc("data-engineering-analytics"),
      },
      {
        title: "Enterprise Data Management",
        icon: "database",
        body: "Strategy, governance, quality, migration, archiving and managed data operations. Bought as an assessment, a delivery wave, or a managed service.",
        href: svc("enterprise-data-management"),
      },
    ],
  },

  // ══════════════════════════════════════════════════ ENTERPRISE PLATFORMS
  {
    slug: "sap",
    accelerators: EXPLAINERS["p1-accelerators"],
    heroImage: "/hero/service-sap.webp",
    qualifiedPackages: "sap",
    interactive: "sap-toolchain",
    toolsBand: true,
    diagram: EXPLAINERS["m1-sap-estate"],
    name: "SAP",
    title: "Our deepest practice. Measured, not asserted.",
    group: "enterprise-systems",
    icon: "boxes",
    sourceUrl: "https://www.in2itebs.com/services/sap/",
    metaTitle: "SAP Gold Partner — S/4HANA & SuccessFactors",
    metaDescription:
      "An SAP Gold Partner with 380+ consultants across eleven practices: S/4HANA, ECC, SuccessFactors, Payroll, Ariba, BTP and Joule.",
    intro: [
      "Every firm claims SAP depth. Below is ours, as numbers and named modules. If a module is not on this page, we have not configured it in production, and we would rather tell you that than find out together on your project.",
    ],
    sectionsHeading: "The estate we work in",
    sections: [
      {
        title: "The core",
        icon: "server",
        body: "S/4HANA, ECC and Business Suite.",
        bullets: [
          "Finance and Controlling",
          "Materials Management",
          "Sales and Distribution",
          "Production Planning",
          "Quality Management",
          "Plant Maintenance and Asset Management",
          "Project Systems",
          "ABAP and custom development",
        ],
      },
      {
        title: "People",
        icon: "users",
        body: "SuccessFactors, HCM and Payroll.",
        bullets: [
          "Employee Central",
          "Employee Central Payroll",
          "Recruiting and Onboarding",
          "Performance and Goals",
          "Compensation",
          "Learning",
          "Time Management",
          "Employee and Manager Self-Service",
        ],
      },
      {
        title: "Spend and supply",
        icon: "receipt",
        body: "Ariba, SRM and procurement.",
        bullets: [
          "Sourcing",
          "e-Tendering for the public sector",
          "Direct Materials Sourcing",
          "Contract management",
          "Supplier collaboration",
          "SRM to Ariba migration",
        ],
      },
      {
        title: "Platform and data",
        icon: "layers",
        body: "BTP, integration, analytics and AI.",
        bullets: [
          "BTP extensions",
          "Integration Suite",
          "Analytics Cloud",
          "Business Data Cloud",
          "Joule",
          "Basis and security",
          "Fiori user experience",
        ],
      },
    ],
    closing: [
      "Depth is a number and a name. It should not be an adjective anywhere on this site.",
      "Ask us what we cannot do. It is a faster conversation than the other one, and it tells you more.",
    ],
  },
  {
    /**
     * THIS PAGE WAS RENAMED TWICE, AND THE SECOND TIME WAS THE CORRECT ONE.
     *
     * It shipped as "GROW Fast", which was wrong: SAP ships a product called SAP GROW Fast and a
     * partner may not put an SAP product name on its own offer. It was then renamed "Fixed
     * Start", which was also wrong, for a reason that only became visible on reading SAP's own
     * partner profile: In2IT already holds three SAP-qualified package names, and one of them is
     * this offer.
     *
     *   In2IT Converged Pulse for SAP GROW Fast
     *   "Integrated cloud ERP for growing businesses, live in 12 weeks. Brings together Finance,
     *    Sales and Procurement on SAP Cloud ERP, enhanced with SAP SuccessFactors Employee
     *    Central." — sap.com/partners/profile/in2it-enterprise-business-services
     *
     * That is the same offer this page describes, under a name SAP has reviewed and published.
     * The approved construction is <our name> for <SAP product>, which is why "for SAP GROW Fast"
     * is permitted here and "GROW Fast" alone never is. See content/qpps.ts.
     *
     * Both earlier URLs 301 here, so nothing is lost. The lesson worth keeping: before naming an
     * offer, read what SAP has already qualified — the answer may be on the partner profile.
     */
    slug: "converged-pulse",
    heroImage: "/hero/service-converged-pulse.webp",
    diagram: EXPLAINERS["m3-grow-fast"],
    name: "Converged Pulse",
    title: "A real ERP, on a date you can plan around",
    group: "enterprise-systems",
    icon: "rocket",
    sourceUrl: "https://www.in2itebs.com/services/grow-fast/", // pre-rename source
    metaTitle: "Converged Pulse — SAP Cloud ERP in 12 weeks",
    metaDescription:
      "A packaged implementation of SAP S/4HANA Cloud Public Edition with a fixed scope, a fixed duration and a fixed price — all three stated before you sign.",
    intro: [
      "In2IT Converged Pulse for SAP GROW Fast is our packaged implementation of SAP Cloud ERP — Finance, Sales and Procurement, with SuccessFactors Employee Central alongside it — live in twelve weeks. It is one of three packages SAP has qualified and published, and it carries a fixed scope, a fixed duration and a fixed price, all three stated before you sign.",
    ],
    sectionsHeading: "The shape of it",
    layout: "blueprint",
    sections: [
      { title: "Prepare", icon: "check-circle", body: "Access, project team, data templates issued." },
      {
        title: "Explore",
        icon: "search",
        body: "Fit-to-standard against SAP Best Practices. Gaps are decisions, not change requests.",
      },
      { title: "Realize", icon: "settings", body: "Configuration, data load, two test cycles, user training." },
      { title: "Deploy", icon: "rocket", body: "Cutover rehearsal, go-live." },
      {
        title: "Run",
        icon: "shield",
        body: "Hypercare, then handover to managed service or to your own team.",
      },
    ],
    closing: [
      "Who buys this: companies growing faster than their systems. The spreadsheets have stopped being funny, finance is closing the month by hand, and nobody has the appetite for a multi-year programme. The honest answer is that a packaged implementation on standard processes will serve you better, and for considerably less money. The discipline is in accepting the standard process rather than rebuilding your current one inside a new system.",
      "What is not included: processes outside the published scope, custom development beyond the stated extension allowance, and integration to systems not on the list. None of that is a trap — it is the reason the price can be fixed at all, and anything on it can be added as a priced change request with its own date, agreed in writing before any work starts.",
    ],
  },
  {
    /**
     * In2IT Converged Flow for SAP GROW Fast — SAP-qualified, see content/qpps.ts.
     *
     * The sector has no industry page of its own. Mill products sit under Consumer goods and
     * distribution in the master data standard, under the Agribusiness and plantations vertical,
     * and that is where this page points. If the package wins work, the industry page is the
     * next thing to build.
     */
    slug: "converged-flow",
    heroImage: "/hero/service-converged-flow.webp",
    name: "Converged Flow",
    title: "A batch you can trace, from the field to the invoice",
    group: "enterprise-systems",
    icon: "refresh",
    sourceUrl: "https://www.sap.com/partners/profile/in2it-enterprise-business-services",
    metaTitle: "Converged Flow — SAP Cloud ERP for mill products",
    metaDescription:
      "SAP-qualified packaged ERP for sugar, rice, wheat, textile and metal mills — production planning, batch traceability and quality, live in 16 weeks.",
    intro: [
      "In2IT Converged Flow for SAP GROW Fast is a packaged implementation of SAP Cloud ERP built for mill products — sugar, rice, wheat, textile and metal. It is one of three packages SAP has reviewed and published, and it goes live in sixteen weeks.",
      "What makes a mill different from a factory is the batch. Yield varies with the input, quality varies within a run, and the question somebody will eventually ask is which lot a given bag, bale or coil came from. That answer is either designed in at implementation or it does not exist.",
    ],
    sectionsHeading: "What the package carries",
    sections: [
      {
        title: "Production planning for variable yield",
        icon: "settings",
        body: "Planning that works when the output of a run is not a fixed multiple of its input. Season, moisture, grade and recovery all move, and a plan that assumes they do not is a plan the shop floor overrides by hand.",
      },
      {
        title: "Batch traceability, both directions",
        icon: "search",
        body: "Forward from an input lot to everything made from it, and backward from a despatched unit to the inputs, the run and the quality results behind it. This is the part that cannot be retro-fitted, and the part a recall question or a customer audit turns on.",
      },
      {
        title: "Quality management in the run",
        icon: "check-circle",
        body: "Inspection points inside the process rather than at the end of it, so a quality escape is caught while the lot can still be diverted instead of after it has shipped.",
      },
      {
        title: "Finance that reconciles to the weighbridge",
        icon: "line-chart",
        body: "Procurement, inventory and costing on the same cloud core, so what was weighed in, what was produced and what was invoiced are three views of one number rather than three systems to argue between.",
      },
    ],
    closing: [
      "Who it is for: mills and batch processors that have outgrown spreadsheets and a local accounting package, and that need traceability to be a property of the system rather than a folder somebody maintains. If your processes genuinely cannot change, a packaged cloud implementation is the wrong answer and we will say so in the first conversation.",
      "What it shares with the rest of the family: a fixed scope, a fixed duration and a fixed price, all three stated before you sign. SAP's own description of the package is on our partner profile, and this page does not claim anything beyond it.",
    ],
  },
  {
    /** In2IT Converged Momentum for SAP GROW Fast — SAP-qualified, see content/qpps.ts. */
    slug: "converged-momentum",
    heroImage: "/hero/service-converged-momentum.webp",
    name: "Converged Momentum",
    title: "Project profitability you can see during the project",
    group: "enterprise-systems",
    icon: "briefcase",
    sourceUrl: "https://www.sap.com/partners/profile/in2it-enterprise-business-services",
    metaTitle: "Converged Momentum — SAP ERP for services firms",
    metaDescription:
      "SAP-qualified packaged ERP for professional services — real-time project profitability, AI-assisted resourcing and automated billing, in 16 weeks.",
    intro: [
      "In2IT Converged Momentum for SAP GROW Fast is a packaged implementation of SAP Cloud ERP for firms that bill against projects. It is one of three packages SAP has reviewed and published, and it goes live in sixteen weeks.",
      "The problem it addresses is a familiar one: the spreadsheet tells you last month. By the time a project's margin is visible it has already been earned or lost, and the conversation that could have changed it happened three weeks too late.",
    ],
    sectionsHeading: "What the package carries",
    sections: [
      {
        title: "Project profitability, in the week",
        icon: "line-chart",
        body: "Cost and revenue recognised against the project as time and expense are recorded, not reconstructed at month end. The number a project manager sees on Thursday is the number finance will see.",
      },
      {
        title: "Resourcing with the demand visible",
        icon: "users",
        body: "Assignment against the pipeline and the committed book rather than against whoever asked loudest, with the bench and the over-commitment both visible to the people who can act on them.",
      },
      {
        title: "Billing that follows the contract",
        icon: "file-text",
        body: "Time and materials, fixed price with milestones, retainers and capped arrangements, each billed as agreed rather than re-derived by hand every cycle.",
      },
      {
        title: "One core, not four systems",
        icon: "layers",
        body: "Finance, projects, procurement and sales on a single cloud ERP, so the handoffs that usually live in spreadsheets — timesheet to invoice, invoice to revenue, revenue to margin — are transactions instead.",
      },
    ],
    closing: [
      "Who it is for: consultancies, engineering and IT services firms, agencies and other project-billing businesses at the point where the spreadsheets have stopped being funny. It is the package we use ourselves, which is worth saying plainly rather than implying.",
      "What it shares with the rest of the family: a fixed scope, a fixed duration and a fixed price, all three stated before you sign. SAP's own description is on our partner profile, and this page does not claim anything beyond it.",
    ],
  },
  {
    slug: "ecc-prism",
    // The MD Office's ECC Prism artwork (2 December 2026) redrawn in the house hero style: the same
    // server, prism, streams, arrow, cloud and gauge, as matte navy and steel objects.
    heroImage: "/hero/service-ecc-prism-illus.webp",
    interactive: "ecc-maintenance-checker",
    faq: [
      {
        question: "When does mainstream maintenance for SAP ECC end?",
        answer: "On 31 December 2027, for SAP ECC 6.0 and the rest of SAP Business Suite 7.",
      },
      {
        question: "Can we stay on SAP ECC after 2027?",
        answer:
          "Yes. Extended maintenance is available from 2028 to 31 December 2030, for an additional fee. Most ECC customers can therefore reach at least two dates, 2027 and 2030, without changing anything else.",
      },
      {
        question: "What is the SAP ERP, private edition, transition option, and who can use it?",
        answer:
          "A subscription, not a maintenance extension, that runs to 31 December 2035. According to SAPinsider, it requires SAP HANA, a move to SAP ERP, private edition, before 31 December 2030, a system of at least 2 TB and a Max Success Plan charged alongside it. Java-dependent capabilities are not supported, and products the option excludes need a mitigation in place.",
      },
      {
        question: "Our SAP ECC system runs on Oracle, SQL Server or DB2. What changes?",
        answer:
          "SAP's support arrangements for third-party databases end on 31 December 2030, and conversion tooling is only available before then. The transition option requires SAP HANA, so on a third-party database the route beyond 2030 is customer-specific maintenance or a move.",
      },
      {
        question: "What happens after 2030 if we do nothing?",
        answer:
          "The system enters customer-specific maintenance: the contract continues, but there are no new support packages, no legal-change updates and no SAP commitment to fix newly discovered high-severity vulnerabilities.",
      },
    ],
    // Built as live HTML (components/sections/stage-flow.tsx) rather than the drawn
    // /diagrams/m5-ecc-prism-stages.svg: same words, right fonts, reflows on a phone, and the
    // build animation gives the reader the order of the three stages.
    diagram: {
      kind: "stages",
      eyebrow: "ECC PRISM",
      title: "Three stages.",
      titleAccent: "Each one stands on its own.",
      summary:
        "ECC Prism in three stages — assess the estate, remediate it to the date you chose, then run it to that date — each one priced and bought on its own, with a decision point between each.",
      decisionLabel: "Decision point",
      stages: [
        {
          label: "Stage one",
          duration: "Six weeks",
          title: "Assess",
          body: "We establish which maintenance door you are actually eligible for, what your custom code and database position allow, and what the real risk is in each year between now and your chosen date.",
          bullets: [
            "Eligibility finding: 2027, 2030 or 2035",
            "Custom code and Z-object inventory",
            "Security and compliance exposure, year by year",
            "A costed comparison against migrating now",
          ],
          foot: "Fixed price, fixed date",
          link: { label: "Start with the assessment", href: "#tool" },
        },
        {
          label: "Stage two",
          duration: "Scope-dependent",
          title: "Remediate",
          body: "We get the estate into a state where it can run safely to the date you chose, closing the gaps the assessment found, without pretending the date is further away than it is.",
          bullets: [
            "Security and patch remediation",
            "Custom code rationalisation",
            "Interface and integration hardening",
            "Documentation the next partner can actually use",
          ],
          foot: "Priced from the assessment",
          link: { label: "What remediation covers", href: "#covers" },
        },
        {
          label: "Stage three",
          duration: "Annual, renewable",
          title: "Run",
          body: "We operate and support the estate to the agreed date under the same SLA as any other managed service, with the migration decision reviewed every year rather than deferred indefinitely.",
          bullets: [
            "Application and Basis support",
            "Statutory and regulatory updates",
            "Annual migration-readiness review",
            "Exit on three months' notice, documented",
          ],
          foot: "Renewed each year",
          link: { label: "How the run service works", href: "#covers" },
        },
      ],
      note: {
        title: "Each stage ends with a decision, not a lock-in.",
        body: "Buy the assessment alone and take its findings anywhere. Remediate with us or with another partner. Renew the run service a year at a time.",
      },
    },
    name: "ECC Prism",
    title: "You do not have to move yet. You do have to know when.",
    group: "enterprise-systems",
    icon: "prism",
    sourceUrl: "https://www.in2itebs.com/services/ecc-prism/",
    // 2033 became 2035 when SAP extended the transition option (SAPinsider, 6 November 2026; SAP's
    // own transition-option page shows the new date from about 13 October 2026). The address stays
    // /services/ecc-prism/: it never carried a date.
    metaTitle: "SAP ECC End of Support: 2027, 2030 or 2035",
    metaDescription:
      "2027, 2030 or 2035: most SAP ECC customers can reach two of these dates, but few have checked how far. ECC Prism establishes which, and gets you safe to it.",
    heroEyebrow: "SAP ECC end of support · ECC Prism",
    intro: [
      "Most SAP ECC customers believe they are facing a single deadline. They are facing three, most can reach at least two, and almost nobody has checked how far they can actually go.",
      "The second thing almost nobody has checked is what the estate is costing them in the meantime — in licences nobody uses, custom code nobody runs, data nobody has archived and reporting running against the wrong system. Those four are usually enough to pay for the work of finding them.",
    ],
    // Not a second "Three stages" heading: the diagram above already says that (review, 1 Dec 2026).
    sectionsHeading: "What each stage covers",
    layout: "blueprint",
    sections: [
      {
        title: "Assess",
        icon: "search",
        body: "Which maintenance door you are actually eligible for, what your custom code and database position allow, and what the real risk is in each year between now and your chosen date.",
        bullets: [
          "Eligibility finding — 2027, 2030 or 2035",
          "Custom code and Z-object inventory",
          "Security and compliance exposure, year by year",
          "A costed comparison against migrating now",
        ],
      },
      {
        title: "Remediate",
        icon: "wrench",
        body: "We get the estate into a state where it can run safely to the date you chose, without pretending the date is further away than it is.",
        bullets: [
          "Security and patch remediation",
          "Custom code rationalisation",
          "Interface and integration hardening",
          "Documentation the next partner can actually use",
        ],
      },
      {
        title: "Run",
        icon: "shield",
        body: "We operate and support the estate to the agreed date under the same service levels as any other managed service, with the migration decision reviewed every year rather than deferred indefinitely.",
        bullets: [
          "Application and Basis support",
          "Statutory and regulatory updates",
          "Annual migration-readiness review",
          "Exit on three months' notice, documented",
        ],
      },
    ],
    extraSections: {
      eyebrow: "The assessment",
      heading: "Nine domains, one read-only pass",
      anchorLabel: "The assessment",
      intro:
        "The stages above are the shape of the engagement. This is its specification — what we look at, so you can check whether your own problem is in scope before you ask us about it. Every domain produces findings with evidence attached, because a recommendation a buyer cannot show their own audit committee is not worth making.",
      // Not a picture of the nine cards below — that would be decoration. This one carries the
      // commercial argument, which is the part a reader cannot get from the scope list: where the
      // money comes back from, and why findings from a firm that resells nothing are worth more.
      diagram: EXPLAINERS["m7-ecc-prism-economics"],
      items: [
        {
          title: "Landscape and architecture",
          icon: "layers",
          body: "Version, enhancement pack and Unicode status, the DEV, QAS, PRD and DR setup, and whether what you are paying to run matches what the system actually uses.",
        },
        {
          title: "The integration estate",
          icon: "link",
          body: "Every SAP and non-SAP interface, with its stability, its error handling and whether anybody still owns it. Also whether a new integration you are considering can be done inside ECC at all.",
        },
        {
          title: "Functional and process",
          icon: "git-branch",
          body: "Module by module across FI, CO, MM, SD, PS, PP, PM and HCM. Manual workarounds, shadow systems kept in spreadsheets, customisations carrying a high cost to own, and the control gaps an auditor would find.",
        },
        {
          title: "Custom code",
          icon: "code",
          body: "Every Z and Y object inventoried, with the ones nobody has executed in a year separated from the ones holding the business up. Modifications are separated from enhancements, because they carry different risk at conversion.",
        },
        {
          title: "Licence position",
          icon: "shield",
          body: "Named users against actual usage, licences classified above what the person does, dormant accounts, and indirect access exposure — found before SAP's own measurement finds it rather than after.",
        },
        {
          title: "Data volume and quality",
          icon: "database",
          body: "Database growth and the tables driving it, business-critical data separated from history, and master data that is duplicated, incomplete or wrong in ways that are already affecting your reporting.",
        },
        {
          title: "Archiving feasibility",
          icon: "folder",
          body: "Which objects can be archived module by module, what depends on them, and — the question that actually decides it — how an auditor still reaches an archived record three years later.",
        },
        {
          title: "Reporting and analytics",
          icon: "line-chart",
          body: "What reporting is doing to ECC performance, how much of it has escaped into spreadsheets, and whether a low-cost BI layer can take the load without a new SAP licence or a new vendor lock-in.",
        },
        {
          title: "Security and controls",
          icon: "lock",
          body: "User and role hygiene, firefighter and super-user access, segregation of duties, and the IT general controls a statutory audit will test. For public sector undertakings, the specific gaps an audit by India's Comptroller and Auditor General (CAG) tends to raise.",
        },
      ],
      closing: [
        "What you get at the end: an executive health report, the technical and functional audit, the licence optimisation findings, an archiving strategy, an analytics recommendation, a risk register with severity and owners, and a two-to-three year roadmap for the estate. For public sector clients, those are assembled into a pack built to be handed to an audit committee rather than summarised for one.",
        "What is deliberately not in it: the migration itself, new licences, new software, and any process re-engineering beyond identifying where it would pay. The assessment is bought, delivered and finished on its own, and what you do next is a separate decision made with better information.",
      ],
      // A scope list tells a buyer what we will look at. This shows them what lands on their desk
      // at the end, which is the question they are actually asking. Licence position is the page
      // chosen because it is the lever that pays for the engagement.
      closingDiagram: EXPLAINERS["x1-prism-licence"],
    },
    closing: [
      "Why we built this: because the alternative being offered to most ECC customers is a migration they are not ready to fund, on a timetable set by somebody else's product roadmap rather than by their own business.",
      "That is not an argument against moving to S/4HANA. We migrate clients to S/4HANA and we think most ECC estates should get there. It is an argument against moving badly, at the wrong moment, because a date was presented as an emergency. A migration taken on an informed timetable is a better migration.",
      "How we work in your system: read-only, against a copy of your data with display access. No configuration is touched, no transport is moved, production carries on, and every finding arrives with the evidence behind it. It is sold as a fixed-price assessment against milestones, because the four levers above usually recover the cost of finding them inside the first year — and because it defers the capital decision on S/4HANA by two to three years, taken deliberately rather than by drift.",
      "You can buy the assessment on its own, act on it yourself, and never speak to us again. That is a real option and we price it as one.",
    ],
  },
  {
    slug: "rise-s4hana",
    heroImage: "/hero/service-rise-s4hana.webp",
    interactive: "rise-grow-chooser",
    diagram: EXPLAINERS["m2-achieve"],
    name: "RISE and S/4HANA",
    title: "Getting there is the project. Running it is the decade.",
    group: "enterprise-systems",
    icon: "cloud-upload",
    sourceUrl: "https://www.in2itebs.com/services/rise-s4hana/",
    metaTitle: "SAP S/4HANA migration and RISE operation",
    metaDescription:
      "ECC to S/4HANA migration — system conversion, selective data transition or greenfield — and operation on RISE afterwards, under published service levels.",
    intro: [
      "We migrate ECC estates to S/4HANA and we operate them afterwards. The second half of that sentence is the one most migration proposals leave out, and it is where the cost of a bad migration actually appears.",
    ],
    sectionsHeading: "Three routes, and the one that fits you",
    sections: [
      {
        title: "System conversion",
        icon: "refresh",
        body: "Your existing ECC system becomes an S/4HANA system. Configuration, history and custom code come with you. The fastest route, and the one that carries your existing problems forward unless custom code is dealt with properly on the way.",
      },
      {
        title: "Selective data transition",
        icon: "git-branch",
        body: "A new system, into which you move the configuration and data worth moving. More work, and the only route that lets you leave two decades of accumulated workarounds behind without starting from zero.",
      },
      {
        title: "Greenfield",
        icon: "sparkles",
        body: "A new implementation on standard processes, with data migrated as opening balances and master data. The cleanest result and the biggest change-management job.",
      },
      {
        title: "What RISE actually changes",
        icon: "cloud",
        body: "RISE moves infrastructure, patching, operating system and database upgrades and security alerting to SAP. That is a real reduction in what your team carries, and it is not the same as having no operational responsibility. Your configuration, custom code, master data, interfaces, authorisations and statutory cycles stay yours — and whether month-end actually closed stays yours too. That second list is what our managed service covers.",
        href: svc("managed-services"),
      },
    ],
    closing: [
      "The route is not a preference. It falls out of your custom code position, your data quality, your appetite for process change and your window. We establish it in the assess stage and we will argue with you about it if the evidence says something different from what you expected.",
      "Two things matter more than the rest on a conversion. Custom code is assessed in the first stage, not the fifth — finding out in Realize that half the custom estate will not lift is how migrations lose their dates. And cutover is rehearsed and anchored away from your calendar, with mock loads, quality gates, a dated freeze period and windows placed deliberately away from year-end and payroll runs.",
      "For Indian public-sector and regulated clients we deliver on MeitY-compliant hosting with both data centre and disaster recovery inside Indian jurisdiction, aligned to the DPDP Act and the IT Act. For clients in our other markets we deliver against the equivalent local requirement.",
    ],
  },
  {
    slug: "successfactors",
    heroImage: "/hero/service-successfactors.webp",
    qualifiedPackages: "successfactors",
    name: "SuccessFactors",
    title: "HR systems fail quietly. Payroll fails on the 28th.",
    group: "enterprise-systems",
    icon: "users",
    sourceUrl: "https://www.in2itebs.com/services/successfactors/",
    metaTitle: "SAP SuccessFactors implementation and support",
    metaDescription:
      "Employee Central, Payroll, Recruiting and Performance — implemented, integrated and supported by our largest SAP practice.",
    intro: [
      "SuccessFactors is our largest practice by headcount. Most of what we have learned in it is about the parts that do not demo well — payroll parallel runs, statutory reporting, the integration back to finance, and what happens in the second year.",
    ],
    sectionsHeading: "The parts that do not demo well",
    sections: [
      {
        title: "Payroll parallel runs",
        icon: "check-circle",
        body: "Three cycles, reconciled to the rupee, before anyone goes live. Payroll that is nearly right is payroll that is wrong, and the people it is wrong for will find out before you do.",
      },
      {
        title: "Statutory reporting",
        icon: "file-text",
        body: "Provident fund, employee provident fund, tax deducted at source, professional tax, Form 16, gratuity and terminal benefits — and the equivalents in each market we operate in. These are not configuration options; they are legal obligations with dates attached.",
      },
      {
        title: "The integration back to finance",
        icon: "link",
        body: "HR data that does not reconcile to the general ledger produces a month-end argument every month, for years.",
      },
      {
        title: "The statutory calendar, and 2027",
        icon: "shield",
        body: "India's four Labour Codes have applied since 21 November 2025, and the Digital Personal Data Protection Rules put employer obligations on an eighteen-month clock running to May 2027. Both land inside the HR system: the first changes what a wage is and therefore what provident fund and gratuity are calculated on; the second changes what you may keep, for how long, and who you may send it to.",
      },
      {
        title: "Year two",
        icon: "refresh",
        body: "The implementation partner has gone, the configuration has drifted, and the first statutory change arrives. This is the year the decision is actually judged, and it is why this page links to managed support rather than ending at go-live.",
        href: svc("managed-services"),
      },
    ],
    extraSections: {
      eyebrow: "Health Check 360",
      heading: "Six dimensions of health, in three weeks",
      anchorLabel: "Health Check 360",
      intro:
        "Most SuccessFactors estates do not need another implementation. They need somebody to establish what is actually configured, what the business actually does, and where those two have come apart — before any more change is bought. Health Check 360 is a fixed three-week diagnostic that does exactly that, and it is sold on its own.",
      diagram: EXPLAINERS["y1-health-check-decisions"],
      items: [
        {
          title: "Solution health",
          icon: "settings",
          body: "Is it configured correctly? Employee Central and position management, Time, Recruiting, Onboarding, Performance and Goals, Learning, Compensation and Succession — plus role-based permissions, workflows, business rules, MDF objects and templates.",
        },
        {
          title: "Process health",
          icon: "git-branch",
          body: "Does the system support how HR actually operates, end to end — recruit, onboard, employ, time, pay, develop, exit? We look for the breaks, and for the workarounds people built around them.",
        },
        {
          title: "Data health",
          icon: "database",
          body: "Can the business trust what it reads? Employee, position and organisational data, foundation objects, effective dating, duplicates, stale records, and whether any of it reconciles across systems.",
        },
        {
          title: "Integration health",
          icon: "link",
          body: "Does information move reliably? SuccessFactors to payroll, to S/4HANA and the general ledger, to provident fund and statutory bodies, to identity and provisioning, to job portals and third parties — and what happens when one of them fails.",
        },
        {
          title: "Adoption health",
          icon: "eye",
          body: "Is it being used? Employee and manager self-service, module utilisation, activity happening off-system, and the gap between what you have licensed, what has been enabled, and what anybody actually opens.",
        },
        {
          title: "Governance and sustainability",
          icon: "key",
          body: "Can you operate it without us? Documentation, configuration ownership, support dependency, release and change governance, and whether the knowledge is inside the business or inside a supplier.",
        },
      ],
      closing: [
        "How it runs: week one establishes the baseline — the configuration and integration inventory, module-owner interviews, process walkthroughs and an adoption picture. Week two diagnoses root causes, module by module, with the payroll replication and the integration failure patterns examined in detail. Week three converts findings into decisions: scored for business impact, sequenced into quick wins and critical fixes, and sized for effort against a thirty, sixty and ninety-day plan.",
        "What you are left with is a decision pack rather than a report: an executive health score, module-level health cards, a process heatmap, a data-quality scorecard, an integration risk map, an adoption baseline, a prioritised gap register and the roadmap. Every material finding is validated by one of our SuccessFactors specialists before it reaches the register.",
        "Twelve specialist services extend it where the evidence justifies them — Labour Codes payroll assurance, pay-run reconciliation, DPDP readiness for HR data, access and segregation-of-duties review, integration observability, configuration knowledge recovery, ticket forensics, release readiness, licence and entitlement recovery, reporting trust, an adoption pulse, and Joule readiness. Each reuses the discovery already done, so nobody is interviewed twice.",
        "Remediation is deliberately not priced up front. The week-three blueprint sizes each fix by effort and dependency, and what follows is scoped from that — so you commit only to the work the evidence justifies.",
      ],
    },
    closing: [
      "What we implement: Employee Central, Employee Central Payroll, Time Management, self-service for employees and managers; Recruiting and Onboarding, Performance and Goals, Compensation, Succession and Development, Learning; integration to S/4HANA and finance, to third-party payroll and benefits providers, reporting and people analytics, and the authorisation model nobody budgets for and everybody needs.",
      "Our managed services practice supports SuccessFactors estates under the same published severity bands and response targets as every other platform we run — including the ones we did not implement.",
    ],
  },
  {
    slug: "smart-meter-to-cash",
    accelerators: EXPLAINERS["p1-accelerators"],
    heroImage: "/hero/service-smart-meter-to-cash.webp",
    diagram: EXPLAINERS["n2-meter-to-cash"],
    name: "Smart Meter to Cash",
    title: "The meters are installed. The revenue is not arriving.",
    group: "enterprise-systems",
    icon: "zap",
    sourceUrl: "https://www.in2itebs.com/services/smart-meter-to-cash/",
    metaTitle: "Smart Meter to Cash — metering to billed revenue",
    metaDescription:
      "Turning metering investment into billed and collected revenue for electricity and water utilities, with one partner accountable end to end.",
    intro: [
      "Utilities are rolling out metering faster than they can build the teams to run it. The meters go in, the reads do not reach billing, customers stay on estimated bills, and the business case quietly stops being true.",
      "Every one of those gaps sits between two suppliers. The meter vendor, the communications provider, the meter-data system, the billing team and the collections function each hold up their own service level while the revenue sits in the space between them. Nobody's target is breached and the money does not arrive. That is not a technology problem — it is an accountability problem, and it is solved by one party owning the whole flow.",
    ],
    sectionsHeading: "Connect, bill, collect",
    layout: "blueprint",
    sections: [
      {
        title: "Connect",
        icon: "link",
        body: "Head-end, automated meter reading and smart-meter integration. Read validation and estimation rules. Exception workflows a human actually looks at. Meter-health dashboards that show which meters are not talking, before the billing cycle rather than after it.",
      },
      {
        title: "Bill",
        icon: "receipt",
        body: "Utility Billing QPPS — our own pre-configured utility billing package. Prepaid and postpaid on one platform. Energy, water, sewerage and lifeline tariffs. Bill-quality checks run before release, not after complaints.",
      },
      {
        title: "Collect",
        icon: "trending-up",
        body: "Contract accounting, bank and mobile-money channels, dunning and disconnection rules, prepaid token and top-up integration, and collection-propensity scoring so follow-up effort goes where it will be paid.",
      },
    ],
    closing: [
      "A utility never runs on SAP alone. We integrate to head-end systems, meter data management and bulk-meter telemetry; to geographic information systems and network asset data; to legacy energy and water billing applications that are not being retired yet; and to banks, payment gateways, mobile money and field applications. The integration design is part of the offer, not a dependency we discover later.",
      "It starts as a pilot on a single circle, zone or division — not as a utility-wide programme. The pilot establishes the baseline, proves the flow end to end, and produces the numbers that justify the rollout or stop it.",
    ],
  },
  {
    slug: "managed-services",
    heroImage: "/hero/service-managed-services.webp",
    diagram: EXPLAINERS["m4b-severity"],
    name: "Managed Services",
    title: "The year after go-live. And the eight after that.",
    group: "enterprise-systems",
    icon: "shield",
    sourceUrl: "https://www.in2itebs.com/services/managed-services/",
    metaTitle: "SAP managed services and application support",
    metaDescription:
      "SAP application management with published severity bands, response and resolution targets, monthly reporting and service credits when we miss.",
    intro: [
      "Implementation is a project with an end date. Support is a relationship with none. This page states what we commit to, what we measure, and what happens when we miss — because a support proposal that does not say those three things is asking you to find out later.",
    ],
    layout: "blueprint",
    sectionsHeading: "Four severity bands, and what each one means",
    sections: [
      {
        title: "S1 — Critical · 30 minutes to respond, same business day to resolve",
        icon: "shield-alert",
        body: "Production down. Multiple modules unusable. A payroll run blocked, or a statutory deadline at risk.",
      },
      {
        title: "S2 — High · 2 hours to respond, 1 working day to resolve",
        icon: "shield-alert",
        body: "A major function unavailable. A workaround exists but the financial close is at risk.",
      },
      {
        title: "S3 — Medium · 8 hours to respond, 3 working days to resolve",
        icon: "eye",
        body: "A limited function affected. A few users. A non-critical report or screen.",
      },
      {
        title: "S4 — Low · 1 working day to respond, reviewed monthly",
        icon: "message-square",
        body: "Cosmetic issues, how-to questions, minor master-data edits, enhancement requests.",
      },
    ],
    closing: [
      "Every incident is classified within fifteen minutes of being logged, against business impact rather than technical symptom. A screen that looks broken but blocks nothing is not an S1. A screen that looks fine but blocks a payroll run is. The clock stops only for reasons we both agree on — waiting on your approval, your access, or your business input — and every pause is visible in the ticket rather than applied quietly at month-end.",
      "A monthly service report gives ticket volume by severity, compliance per band, the five most frequent recurring incidents and a corrective action plan against them — issued whether or not it makes good reading. A quarterly review covers trend analysis, root-cause themes and any service credit triggered. Where compliance on the critical and high bands falls below the agreed threshold for two consecutive months, credits apply against that month's fee on a published scale. We would rather not invoke it. We would rather it exist.",
      "How we run it: a named Service Delivery Manager accountable for your account and reachable without a ticket; a shared specialist pool against per-client service levels, so you are not paying for a ring-fenced team to sit idle in the quiet weeks; minimum two-deep coverage on every skill, refreshed quarterly, with documented runbooks; and onsite presence where the contract requires it, including at plant and remote sites.",
      "How you leave: three months' structured exit, written into the contract from the start. A documented inventory, module-by-module knowledge transfer, a shadow period, a reverse-shadow period where your team or your next partner runs it with us watching, and a signed handover. Configuration documents, source code, runbooks, the knowledge base and every credential handed over, with our access revoked at sign-off. A support partner who makes leaving difficult is telling you something about how they intend to keep you.",
    ],
  },
  {
    slug: "salesforce",
    heroImage: "/hero/service-salesforce.webp",
    name: "Salesforce",
    title: "A certified team. And a straight answer about where we are.",
    group: "enterprise-systems",
    icon: "cloud",
    sourceUrl: "https://www.in2itebs.com/services/salesforce/",
    metaTitle: "Salesforce implementation and support",
    metaDescription:
      "A Salesforce partner in India delivering implementation, integration and support across Sales, Service and Platform — with an experienced certified team.",
    intro: [
      "We are a Salesforce partner in India with an experienced certified team. We are earlier in this practice than we are in SAP, and we would rather you heard that from us than discovered it in week three.",
    ],
    sectionsHeading: "What we do here",
    sections: [
      {
        title: "Implementation",
        icon: "settings",
        body: "Sales Cloud, Service Cloud and Platform — configuration, data migration, user enablement and go-live.",
      },
      {
        title: "Integration to the system of record",
        icon: "link",
        body: "This is where our SAP depth is actually useful. A Salesforce instance that disagrees with the ERP about what a customer ordered creates an argument every month, and reconciling those two is work we have done for years in other contexts.",
      },
      {
        title: "Support and administration",
        icon: "shield",
        body: "After go-live, under the same severity bands and response targets as the rest of our managed services practice.",
        href: svc("managed-services"),
      },
    ],
    closing: [
      "Being straight about this: we hold the partnership and we hold the people. What we do not yet hold is a Salesforce client we can name on this page, and we are not going to imply otherwise.",
      "If you need a partner with a long referenceable Salesforce book, that is a reasonable requirement and we are not it today. If what you need is a certified team that will integrate Salesforce properly to an SAP core and still be accountable in year two, that is a conversation worth having.",
    ],
  },
  {
    slug: "workday",
    heroImage: "/hero/service-workday.webp",
    name: "Workday",
    title: "A certified team. And the same straight answer.",
    group: "enterprise-systems",
    icon: "users",
    sourceUrl: "https://www.in2itebs.com/services/workday/",
    metaTitle: "Workday implementation and support",
    metaDescription:
      "A Workday partner in India delivering implementation, integration and support across HCM and Financials, with an experienced certified team.",
    intro: [
      "We are a Workday partner in India with an experienced certified team. As with Salesforce, this is a younger practice than our SAP one, and this page says so rather than implying otherwise.",
    ],
    sectionsHeading: "What we do here",
    sections: [
      {
        title: "Implementation",
        icon: "settings",
        body: "Workday HCM and Financials — configuration, data conversion, testing and deployment.",
      },
      {
        title: "Integration",
        icon: "link",
        body: "Including to an SAP core where one exists, and the payroll and benefits interfaces that carry most of the operational risk.",
      },
      {
        title: "Support through the release cycle",
        icon: "refresh",
        body: "Administration under our published severity bands, and support through the twice-yearly Workday release cycle — which is where an unsupported Workday estate quietly accumulates problems.",
        href: svc("managed-services"),
      },
    ],
    closing: [
      "Partnership and people, yes. A named Workday client on this page, not yet. When there is one, it will appear here.",
    ],
  },

  // ══════════════════════════════════════════════════ DIGITAL, DATA & AI
  {
    slug: "application-engineering",
    heroImage: "/hero/service-application-engineering.webp",
    diagram: EXPLAINERS["d2-five-services"],
    name: "Application Engineering",
    title: "The applications your business runs on. Built, modernised, and kept running.",
    group: "digital-data-ai",
    icon: "code",
    sourceUrl: "https://www.in2itebs.com/services/application-engineering/",
    metaTitle: "Application Engineering and Modernisation",
    metaDescription:
      "We build, integrate, modernise and support the applications your business runs on — and keep them reconciled with your system of record.",
    intro: [
      "We design, build, integrate, modernise and support business-critical web, mobile and enterprise applications — and we stay accountable for them after go-live. Most firms will either build you an application or support one. The gap between those two is where projects are lost.",
    ],
    sectionsHeading: "Where the numbers stop agreeing",
    sections: [
      {
        title: "The problem we are set up to solve",
        icon: "target",
        body: "A field application records one figure. The interface passes another. The ledger holds a third. Nobody notices for five weeks, and by then the month is closed. An application that disagrees with the system of record is not a working application, whatever it does on screen — and the first thing we do is find out by how much.",
      },
      {
        title: "Build",
        icon: "code",
        body: "Custom web, mobile and enterprise applications; workflow and approval platforms; line-of-business applications; and the portals that reach customers, dealers and field teams.",
      },
      {
        title: "Integrate",
        icon: "link",
        body: "A governed, two-way, documented integration spine: APIs and middleware, SAP BTP, event and batch interfaces, and master-data alignment.",
      },
      {
        title: "Modernise",
        icon: "refresh",
        body: "Legacy estates assessed and moved deliberately — rewritten, re-platformed, replaced or retained, with the choice made on evidence rather than on appetite.",
      },
      {
        title: "Run",
        icon: "shield",
        body: "Managed support for what we built and for what you already had, under the same published service levels as our platform estates.",
        href: svc("managed-services"),
      },
    ],
    closing: [
      "We are an SAP company that also builds applications. That combination is unusual, and it is the reason the numbers reconcile.",
    ],
  },
  {
    slug: "application-estate-review",
    heroImage: "/hero/service-application-estate-review.webp",
    interactive: "estate-review-diagnostic",
    diagram: EXPLAINERS["e2-portfolio-map"],
    name: "The Application Estate Review",
    title: "A fixed-scope look at what you are actually running",
    group: "digital-data-ai",
    icon: "search",
    sourceUrl: "https://www.in2itebs.com/services/application-estate-review/",
    metaTitle: "The Application Estate Review",
    metaDescription:
      "A fixed-scope diagnostic of your application estate: what runs, what it costs, what is at risk, and in what order any of it should change.",
    intro: [
      "Most organisations can name their ERP and their top ten applications. Very few can name the other sixty, say what each costs, or say which of them one person understands.",
    ],
    layout: "blueprint",
    sectionsHeading: "What the review produces",
    sections: [
      {
        title: "An inventory that is actually complete",
        icon: "table",
        body: "Every application in service, its owner, its users, its cost, its support position and its integration surface.",
      },
      {
        title: "A disposition for each one",
        icon: "git-branch",
        body: "Retain, re-platform, rebuild, replace or retire — decided against defined criteria rather than against who shouts loudest.",
      },
      {
        title: "The reconciliation gaps",
        icon: "shield-alert",
        body: "Where the applications and the system of record disagree, and by how much.",
      },
      {
        title: "A sequenced plan",
        icon: "map",
        body: "What to do first, what it costs, and what each step releases — in an order your finance function can fund.",
      },
    ],
    closing: [
      "Fixed scope, fixed duration, fixed price. A review that concludes you should change nothing yet is a successful review, and it is priced as one.",
    ],
  },
  {
    slug: "data-engineering-analytics",
    heroImage: "/hero/service-data-engineering.webp",
    name: "Data Engineering and Analytics",
    title: "Reporting that agrees with the ledger",
    group: "digital-data-ai",
    icon: "bar-chart",
    sourceUrl: "https://www.in2itebs.com/services/data-engineering-analytics/",
    metaTitle: "Data Engineering and Analytics",
    metaDescription:
      "Pipelines, models and reporting that reconcile to the system of record — on SAP Analytics Cloud, Datasphere, or your own cloud data platform.",
    intro: [
      "A dashboard that disagrees with the ledger is not an insight. It is an argument that recurs every month until somebody stops using the dashboard.",
    ],
    sectionsHeading: "What we build",
    sections: [
      {
        title: "Pipelines",
        icon: "database",
        body: "Extraction, transformation and loading at scale, from SAP and non-SAP sources, with monitoring and defined recovery runbooks rather than a person who notices.",
      },
      {
        title: "Models",
        icon: "layers",
        body: "Semantic models that define a measure once, so that two reports cannot quietly mean different things by the same word.",
      },
      {
        title: "Reporting and planning",
        icon: "line-chart",
        body: "SAP Analytics Cloud, Datasphere and Business Data Cloud, or your own cloud data platform. We are not tied to one, and we will tell you where the SAP-native route is the wrong answer.",
      },
      {
        title: "Reconciliation as a feature",
        icon: "check-circle",
        body: "Every model we build carries a reconciliation back to the system of record, and the variance is reported rather than discovered.",
      },
    ],
  },
  {
    slug: "enterprise-data-management",
    heroImage: "/hero/service-enterprise-data-management.webp",
    diagram: EXPLAINERS["n1-data-layers"],
    name: "Enterprise Data Management",
    title: "Data is a lifecycle. Not a project.",
    group: "digital-data-ai",
    icon: "database",
    sourceUrl: "https://www.in2itebs.com/services/enterprise-data-management/",
    metaTitle: "Enterprise data management for SAP estates",
    metaDescription:
      "Data strategy, governance, quality, migration and archiving for SAP estates — bought as an assessment, a wave, or an ongoing service.",
    intro: [
      "Around two-thirds of the effort in a transformation programme touches data — and none of that effort ends at go-live. Master data decays daily. Retention obligations outlive the systems that created the records.",
      "Data gets treated as a task inside somebody else's programme. It is given to whoever is free, scoped by how long the cutover window is, and declared finished on the day the system goes live. Three things then happen: master data drifts because nobody owns it, reporting becomes distrusted because the masters disagree, and years of statutory retention obligation sit on a legacy system kept alive purely so somebody can look things up. None of those is a migration problem. All three are consequences of treating data as a phase.",
    ],
    sectionsHeading: "Three layers, bought separately or together",
    layout: "blueprint",
    sections: [
      {
        title: "Advise",
        icon: "lightbulb",
        body: "Set direction before anything moves: data strategy and target state, the governance operating model, retention and information-lifecycle policy, and the S/4HANA data-readiness and sizing work that should happen before a programme commits to a number. Bought as a fixed-scope assessment, three to six weeks.",
      },
      {
        title: "Transform",
        icon: "settings",
        body: "Execute it, wave by wave, with evidence at every gate: profiling and cleansing, master data governance, migration across every transition pattern, archiving and legacy decommissioning. Bought at a fixed price per wave, or per object, per cycle, per system retired.",
      },
      {
        title: "Operate",
        icon: "shield",
        body: "Keep it trusted after the programme closes: master data operations, scheduled delta archiving, replication and pipeline monitoring, and the compliance evidence an auditor will ask for. Bought as a managed service against published service levels, with a monthly scorecard.",
      },
    ],
    closing: [
      "Four classes of data, all of them ours. Programmes fail when one is treated as an afterthought: content bloat drives database cost, master-data drift breaks reporting, and replication gaps stall analytics. We cover master, transactional, unstructured and analytical data at every layer.",
      "Migration runs through five stages — assess, design, build, validate, cutover — each with standard work packets and defined entry and exit criteria, so waves can run in parallel and the rule library compounds across them. Execution is evidence-gated in a fixed order that does not get compressed when the date gets tight: mock loads, system and user acceptance testing, a timed dress rehearsal producing the go or no-go evidence pack, production cutover with reconciliation variance reporting, then hypercare. The dress rehearsal is the one that gets dropped on programmes that fail. It is not optional here.",
      "Licence-agnostic across SAP Migration Cockpit, Syniti ADMM, SAP Data Services, Master Data Governance, Information Steward, Landscape Transformation, ILM, Content Server and OpenText. We will tell you which of these you need and which you are being sold without cause.",
    ],
  },
  {
    slug: "applied-ai",
    heroImage: "/hero/service-applied-ai.webp",
    name: "Applied AI",
    title: "AI where it moves a number you already report",
    group: "digital-data-ai",
    icon: "brain",
    sourceUrl: "https://www.in2itebs.com/services/applied-ai/",
    metaTitle: "Applied AI for enterprise operations",
    metaDescription:
      "AI delivered against a measure you already report, inside your data protection policy, with an accountable consultant reviewing every output.",
    intro: [
      "The question is not what AI could do. It is which number on your management report it is supposed to move, and by when.",
    ],
    sectionsHeading: "Where it earns its place",
    sections: [
      {
        title: "Forecasting",
        icon: "line-chart",
        body: "Demand, consumption and production forecasting from the data you already hold, against the planning decision it is meant to improve.",
      },
      {
        title: "Anomaly and loss detection",
        icon: "search",
        body: "Patterns that flag leakage, theft, abnormal consumption or a bill that should not go out — caught before the customer sees it.",
      },
      {
        title: "Predictive maintenance",
        icon: "wrench",
        body: "Failure history and condition data that prioritise inspections and replacements, tied back to the maintenance order rather than to a dashboard.",
      },
      {
        title: "Document and image understanding",
        icon: "file-text",
        body: "Reading what arrives as a photograph or a PDF — meter images, invoices, tariff orders, identity and compliance documents — into a transaction.",
      },
      {
        title: "Computer vision in operations",
        icon: "eye",
        body: "Delivered, not theorised: a facial-recognition attendance system with temperature and mask detection, supplied, installed and implemented for a state public sector undertaking.",
      },
      {
        title: "Assistants, grounded",
        icon: "bot",
        body: "Service and employee assistants grounded in your own documents and your own data, rather than in a general model's recollection.",
      },
    ],
    closing: [
      "Two rules that are not negotiable. Every AI output is reviewed by an accountable consultant before it reaches a decision. And all of it operates inside your data protection and security policy, agreed at mobilisation rather than assumed.",
      "We will also tell you when the answer is a rule, a report or a fixed process rather than a model. That conversation is shorter and it is more often correct.",
    ],
  },
];

/** Flattens a nav tree to a single list, parents first. Used by the mega-menu and the assistant index. */
export function flattenItems(items: NavItem[]): NavItem[] {
  const out: NavItem[] = [];
  for (const item of items) {
    out.push(item);
    if (item.children?.length) out.push(...flattenItems(item.children));
  }
  return out;
}

/** The pillar a service page sits under, or undefined for a page with no group. */
export function getServiceGroup(slug: string): ServiceGroup | undefined {
  const page = servicePages.find((p) => p.slug === slug);
  const groupSlug = page?.group ?? slug;
  return serviceGroups.find((g) => g.slug === groupSlug);
}
