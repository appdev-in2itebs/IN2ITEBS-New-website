import type { PillarPage, ServicePageV1 } from "@/content/services-v1/types";

/**
 * ENTERPRISE PLATFORMS on the v1 services templates (December 2026).
 *
 * Same rules as Advisory (content/services-v1/advisory.ts): professional, future-looking copy; no
 * failure-led openings or promises about our own honesty; no comparison with other firms; only
 * confirmed figures. Facts come from the previous pages (content/legacy-services.ts), the case
 * studies (content/case-studies.ts), the company facts (content/site.ts) and SAP's qualified
 * packages (content/qpps.ts).
 *
 * The capability register (content/capability-status.ts) still applies: Ariba and Joule are
 * listed as work we take on, never as reference programmes, and Salesforce and Workday carry no
 * client story until there is a referenceable client.
 *
 * URLs stay flat (/services/<slug>/), as the rest of the site links them. The Fast tracks offers
 * (ECC Prism, Converged Pulse, Flow and Momentum, Smart Meter to Cash) keep their own pages.
 */

const S = "/services/";
const PILLAR = { name: "Enterprise Platforms", href: `${S}enterprise-platforms/` };

export const enterprisePlatformsPillar: PillarPage = {
  slug: "enterprise-platforms",
  name: "Enterprise Platforms",
  metaTitle: "Enterprise Platforms: SAP, Salesforce, Workday | In2IT EBS",
  metaDescription:
    "Implementation, migration and managed services for SAP, Salesforce and Workday, the platforms that run finance, operations, people and customers.",
  photo: "/hero/photos/industries-manufacturing.webp",
  h1: "Build the core your business runs on.",
  accent: "core",
  sub: "Implementation, migration and managed services for SAP, Salesforce and Workday, from first design to daily operation.",
  services: {
    heading: "Enterprise Platforms services",
    items: [
      {
        name: "SAP",
        body: "S/4HANA, SuccessFactors, BTP and analytics, delivered by 380+ SAP consultants across eleven practices.",
        href: `${S}sap/`,
      },
      {
        name: "RISE and S/4HANA",
        body: "The move from ECC to S/4HANA by conversion, selective transition or greenfield, then operation on RISE.",
        href: `${S}rise-s4hana/`,
      },
      {
        name: "SuccessFactors",
        body: "Employee Central, Payroll, Recruiting, Performance and Learning, with the statutory work each market needs.",
        href: `${S}successfactors/`,
      },
      {
        name: "Salesforce",
        body: "Sales Cloud, Service Cloud and Platform, connected to the ERP that holds your orders and invoices.",
        href: `${S}salesforce/`,
      },
      {
        name: "Workday",
        body: "HCM and Financials, with payroll and benefits integrations and support through every release.",
        href: `${S}workday/`,
      },
      {
        name: "Managed Services",
        body: "Application support for every platform we run, with published severity bands and monthly reporting.",
        href: `${S}managed-services/`,
      },
    ],
  },
  fit: {
    heading: "Where each platform fits",
    intro:
      "Each platform covers a different part of the business. Managed Services supports all of them once they are live.",
    phases: ["Customers", "Operations", "Finance", "People"],
    rows: [
      { label: "SAP", from: 1, to: 4, strong: true, href: `${S}sap/` },
      { label: "RISE and S/4HANA", from: 1, to: 3, href: `${S}rise-s4hana/` },
      { label: "SuccessFactors", from: 3, to: 4, href: `${S}successfactors/` },
      { label: "Salesforce", from: 0, to: 1, href: `${S}salesforce/` },
      { label: "Workday", from: 2, to: 4, href: `${S}workday/` },
      { label: "Managed Services", from: 0, to: 4, strong: true, href: `${S}managed-services/` },
    ],
  },
  work: {
    heading: "Selected work",
    items: [
      {
        figure: "5 months",
        detail: "from ECC to S/4HANA 2022 on RISE with SAP, across 20+ facilities on four continents",
        client: "Wipro Infrastructure Engineering",
        service: "RISE and S/4HANA",
        href: "/case-studies/wipro-infrastructure-engineering/",
      },
      {
        figure: "14,000 employees",
        detail: "on SAP SuccessFactors Employee Central, supported by the same team since 2019–20",
        client: "Hero MotoCorp",
        service: "SuccessFactors",
        href: "/case-studies/hero-motocorp/",
      },
      {
        figure: "24x7",
        detail: "onsite S/4HANA application management for a newly commissioned integrated steel plant",
        client: "NMDC Steel Limited",
        service: "Managed Services",
        href: "/case-studies/nmdc-steel/",
      },
      {
        figure: "13 companies",
        detail: "across one group, served through 89 purchase orders over seven years",
        client: "Welspun Group",
        service: "SAP",
        href: "/case-studies/welspun-group/",
      },
    ],
  },
  standards: {
    heading: "Partnerships and standards",
    note: "SAP has qualified five In2IT packaged solutions. All five are listed on our SAP partner profile.",
    items: [
      { code: "SAP", name: "Gold Partner, a level granted by SAP SE" },
      { code: "Salesforce", name: "Partner, with a certified team for Sales Cloud, Service Cloud and Platform" },
      { code: "Workday", name: "Partner, with a certified team for HCM and Financials" },
      { code: "ISO/IEC 27001", name: "Information security management" },
      { code: "ISO 9001", name: "Quality management" },
      { code: "CMMI Level 3", name: "Process maturity" },
    ],
  },
  closing: {
    heading: "Talk to us about your next go-live.",
    accent: "go-live",
    body: "Or about the platforms you already run. We will suggest a first step.",
  },
};

export const enterprisePlatformsServices: ServicePageV1[] = [
  // ─────────────────────────────────────────── SAP
  {
    slug: "sap",
    pillar: PILLAR,
    name: "SAP",
    metaTitle: "SAP services from an SAP Gold Partner | In2IT EBS",
    metaDescription:
      "SAP implementation, migration and support from an SAP Gold Partner with 380+ SAP consultants: S/4HANA, SuccessFactors, BTP and Analytics Cloud.",
    photo: "/hero/photos/industries-metals-mining-steel.webp",
    h1: "One partner for your whole SAP estate.",
    accent: "whole",
    sub: "An SAP Gold Partner with 380+ SAP consultants across eleven practices, covering the core, people, procurement, platform and data.",
    overview: {
      for: "CIOs, CFOs and SAP leads running ECC, S/4HANA or SuccessFactors, or planning a first SAP programme.",
      receive: "Implementation, migration, extension and support across the SAP estate, from one team.",
    },
    whatWeDo: {
      heading: "What the work covers",
      items: [
        {
          title: "The core",
          body: "S/4HANA and ECC across finance and controlling, materials, sales and distribution, production planning, quality, plant maintenance and project systems, with ABAP development where the standard needs extending.",
        },
        {
          title: "People",
          body: "SuccessFactors and SAP HCM: Employee Central and Payroll, recruiting and onboarding, performance and goals, compensation, learning and time.",
        },
        {
          title: "Spend and supply",
          body: "Ariba and SRM for sourcing, public-sector e-tendering, contract management and supplier collaboration, including the move from SRM to Ariba.",
        },
        {
          title: "Platform and data",
          body: "BTP extensions, Integration Suite, Analytics Cloud and Business Data Cloud, with Basis, security and the Fiori user experience.",
        },
      ],
    },
    steps: [
      { title: "Assess", body: "We review the current estate, custom code and data, and agree the scope and route." },
      {
        title: "Design",
        body: "Processes are designed to SAP standard first, with extensions kept on BTP where they are needed.",
      },
      {
        title: "Build and test",
        body: "Configuration, integration and data migration, tested in cycles with your business users.",
      },
      {
        title: "Go live and run",
        body: "Cutover and hypercare, then support from the same team under published service levels.",
      },
    ],
    receive: {
      heading: "What you receive",
      items: [
        {
          title: "Blueprint",
          detail: "Business process design, fit-to-standard decisions and the solution architecture",
        },
        { title: "Build", detail: "Configured system, integrations, extensions and migrated data, with test evidence" },
        { title: "Cutover", detail: "Cutover plan, rehearsal results and the go-live checklist" },
        { title: "Run", detail: "Support handbook, runbooks and service levels for life after go-live" },
      ],
    },
    story: {
      client: "Welspun Group",
      facts: ["Diversified manufacturing", "India and the United Kingdom", "25,000+ employees"],
      results: [
        { figure: "13 companies", detail: "within the group served, each through its own purchase orders" },
        {
          figure: "7 years",
          detail: "of continuous work since May 2018, with support contracts renewed every year since January 2019",
        },
      ],
      situation:
        "The work began in May 2018 with two ABAP consultants on a data-entry automation project for Welspun's textiles business. Over seven years it grew to 89 purchase orders across thirteen group companies, covering HR, SAP support and specialist engineering.",
      whatWeDid: [
        {
          title: "SuccessFactors across the group",
          body: "Employee Central, Recruiting, Onboarding, Performance and Goals, Compensation, Succession and Learning, with Workforce Analytics delivered across six companies in one programme.",
        },
        {
          title: "Specialists in client teams",
          body: "ABAP and integration specialists working inside Welspun's own teams, including SAP PI integration for the UK company and SAP Cloud for Customer for the pipes business.",
        },
        {
          title: "Annual support",
          body: "Support contracts with a committed quarterly allocation for each entity, and post-go-live SAP support for the Advanced Textiles unit at Anjar.",
        },
      ],
      href: "/case-studies/welspun-group/",
    },
    faqs: [
      {
        q: "Which SAP products do you work with?",
        a: "S/4HANA and ECC, SuccessFactors and SAP HCM, Ariba and SRM, BTP and Integration Suite, Analytics Cloud and Business Data Cloud, with Basis, security and Fiori.",
      },
      {
        q: "Can you support an SAP system another partner implemented?",
        a: "Yes. We start with a structured handover of documentation, open tickets and known issues, then support it under the same service levels as the systems we built.",
      },
      {
        q: "Do you have SAP-qualified packages?",
        a: "Yes. SAP has qualified five of our packaged solutions, including In2IT Converged Pulse for SAP GROW Fast and SimplifyTalent for SuccessFactors. All five are listed on our SAP partner profile.",
      },
    ],
    related: [
      {
        name: "RISE and S/4HANA",
        pillar: "Enterprise Platforms",
        body: "The move from ECC to S/4HANA, on the route that fits your estate.",
        href: `${S}rise-s4hana/`,
      },
      {
        name: "SuccessFactors",
        pillar: "Enterprise Platforms",
        body: "HR and payroll on SuccessFactors, implemented and supported.",
        href: `${S}successfactors/`,
      },
      {
        name: "Managed Services",
        pillar: "Enterprise Platforms",
        body: "Application support with published severity bands and monthly reporting.",
        href: `${S}managed-services/`,
      },
    ],
    closing: {
      heading: "Talk to us about your SAP estate.",
      accent: "SAP estate",
      body: "Tell us what you run today and where you want it to go next.",
    },
  },

  // ─────────────────────────────────────────── RISE and S/4HANA
  {
    slug: "rise-s4hana",
    pillar: PILLAR,
    name: "RISE and S/4HANA",
    metaTitle: "RISE with SAP and S/4HANA migration | In2IT EBS",
    metaDescription:
      "ECC to S/4HANA migration by system conversion, selective data transition or greenfield, and support on RISE with SAP after go-live.",
    photo: "/hero/photos/industries-technology-digital-natives.webp",
    h1: "Move to S/4HANA on the route that fits.",
    accent: "route",
    sub: "We migrate ECC estates by system conversion, selective data transition or greenfield, then support them on RISE with SAP after go-live.",
    overview: {
      for: "Organisations running SAP ECC that need to plan and complete the move to S/4HANA, on RISE with SAP or on their own infrastructure.",
      receive:
        "A route chosen on evidence, a migration plan with a rehearsed cutover, and a live S/4HANA system with support in place.",
    },
    keyDates: {
      heading: "Key dates for SAP ECC",
      intro: "SAP has set the end of maintenance for ECC 6.0 and the rest of SAP Business Suite 7.",
      dates: [
        { when: "31 Dec 2027", what: "Mainstream maintenance ends." },
        { when: "31 Dec 2030", what: "Optional extended maintenance ends, available for an additional fee." },
        {
          when: "31 Dec 2035",
          what: "The SAP ERP, private edition, transition option ends, for customers who qualify for it.",
        },
      ],
    },
    whatWeDo: {
      heading: "Three routes, and how we run them",
      items: [
        {
          title: "System conversion",
          body: "Your ECC system becomes an S/4HANA system, keeping configuration, history and custom code. The fastest route, with custom code reviewed and remediated on the way.",
        },
        {
          title: "Selective data transition",
          body: "A new S/4HANA system that takes only the configuration and data you choose, so you keep what works and retire the rest.",
        },
        {
          title: "Greenfield",
          body: "A new implementation on standard processes, with opening balances and master data migrated. The cleanest result, with the most process change.",
        },
        {
          title: "Operation on RISE",
          body: "RISE with SAP moves infrastructure, patching and upgrades to SAP. Configuration, custom code, interfaces and month-end stay with you, and our managed service covers them.",
        },
      ],
    },
    steps: [
      {
        title: "Assess",
        body: "Custom code, data quality and process fit are analysed first, and the route follows from the evidence.",
      },
      {
        title: "Prepare",
        body: "Pre-projects such as the new general ledger and customer-vendor integration are completed before conversion.",
      },
      { title: "Migrate", body: "Mock loads and test cycles, with a quality gate between each." },
      {
        title: "Cut over",
        body: "A rehearsed cutover in a window placed away from year-end and payroll, followed by hypercare.",
      },
    ],
    receive: {
      heading: "What you receive",
      items: [
        {
          title: "Assessment",
          detail: "Custom code analysis, readiness check results and the recommended route with its reasoning",
        },
        { title: "Plan", detail: "Migration plan, landscape design and sizing, and the cutover runbook" },
        { title: "Evidence", detail: "Mock load results, test evidence and sign-off at each quality gate" },
        { title: "Run", detail: "Hypercare report and handover into support under agreed service levels" },
      ],
    },
    story: {
      client: "Wipro Infrastructure Engineering",
      facts: ["Industrial engineering", "20+ facilities on four continents", "5,000+ employees"],
      results: [
        { figure: "5 months", detail: "end to end, from ECC to S/4HANA 2022 on RISE with SAP (Azure)" },
        {
          figure: "Four continents",
          detail: "of manufacturing operations, with the cutover run to plan and production kept running",
        },
      ],
      situation:
        "Wipro Infrastructure Engineering spans hydraulics, industrial automation, aerospace, water treatment and additive manufacturing. It needed to move its SAP ECC system to S/4HANA without interrupting production at sites on four continents.",
      whatWeDid: [
        {
          title: "Landscape and sizing",
          body: "Landscape design, sizing and technical migration planned around a manufacturer working across time zones, on RISE with SAP private cloud on Azure.",
        },
        {
          title: "Brownfield conversion",
          body: "A system conversion to S/4HANA 2022 covering quality, production, materials management, and sales and distribution.",
        },
        { title: "Cutover", body: "A cutover that ran to plan, with production continuing at every site." },
      ],
      href: "/case-studies/wipro-infrastructure-engineering/",
    },
    faqs: [
      {
        q: "Which route is right for us?",
        a: "It depends on your custom code, data quality, appetite for process change and timing. We establish the route in the assess stage, from evidence gathered in your own system.",
      },
      {
        q: "What stays with us under RISE with SAP?",
        a: "SAP takes on infrastructure, patching, and database and operating system upgrades. Configuration, custom code, master data, interfaces, authorisations and business cycles such as month-end stay with you. Our managed service can cover those.",
      },
      {
        q: "Can the system be hosted in India?",
        a: "Yes. For public-sector and regulated clients we deliver on MeitY-compliant hosting, with the data centre and disaster recovery inside India, aligned to the DPDP Act and the IT Act. In other markets we deliver to the equivalent local requirement.",
      },
    ],
    related: [
      {
        name: "SAP",
        pillar: "Enterprise Platforms",
        body: "Implementation, migration and support across the whole SAP estate.",
        href: `${S}sap/`,
      },
      {
        name: "Managed Services",
        pillar: "Enterprise Platforms",
        body: "Support for the system after go-live, under published service levels.",
        href: `${S}managed-services/`,
      },
      {
        name: "Enterprise architecture",
        pillar: "Advisory",
        body: "The target architecture for your estate, and the route to it.",
        href: "/services/advisory/enterprise-architecture/",
      },
    ],
    closing: {
      heading: "Plan your move to S/4HANA.",
      accent: "S/4HANA",
      body: "Tell us about your ECC system and we will suggest what to assess first.",
    },
  },

  // ─────────────────────────────────────────── SuccessFactors
  {
    slug: "successfactors",
    pillar: PILLAR,
    name: "SuccessFactors",
    metaTitle: "SAP SuccessFactors implementation and support | In2IT EBS",
    metaDescription:
      "Employee Central, Payroll, Recruiting, Performance and Learning, implemented and supported by our largest SAP practice, with Health Check 360 for existing systems.",
    photo: "/hero/photos/industries-banking-financial-services.webp",
    h1: "HR and payroll ready for every change ahead.",
    accent: "every change",
    sub: "SuccessFactors implementation, payroll, statutory compliance and support, from our largest SAP practice.",
    overview: {
      for: "HR, payroll and IT leaders implementing SuccessFactors, or running an existing system that needs a review or support.",
      receive:
        "A configured and integrated SuccessFactors system, payroll reconciled before go-live, and support from the same team.",
    },
    keyDates: {
      heading: "Key dates for HR systems in India",
      intro: "Two changes land inside the HR system. Both affect how pay is calculated and how employee data is kept.",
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
          title: "Implementation",
          body: "Employee Central and Payroll, Time, Recruiting and Onboarding, Performance and Goals, Compensation, Succession and Learning, with self-service for employees and managers.",
        },
        {
          title: "Payroll and statutory reporting",
          body: "Three parallel payroll runs reconciled before go-live, and statutory reporting for provident fund, TDS, professional tax, Form 16 and gratuity, with the equivalents in each market.",
        },
        {
          title: "Integration",
          body: "Integration with S/4HANA and the general ledger, with third-party payroll and benefits providers, and with identity and provisioning.",
        },
        {
          title: "Health Check 360",
          body: "A fixed three-week review of an existing system across six areas: solution, process, data, integration, adoption and governance.",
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
      facts: ["Automotive", "India", "14,000 employees"],
      results: [
        {
          figure: "14,000 employees",
          detail: "with their records on one platform, SAP SuccessFactors Employee Central",
        },
        {
          figure: "Since 2019–20",
          detail: "the same team has owned SuccessFactors support end to end, under an annual contract",
        },
      ],
      situation:
        "Hero MotoCorp, the world's largest two-wheeler manufacturer, wanted to modernise HR operations for its 14,000-strong workforce. Employee data sat across several systems, which made HR processes slow and hard to keep accurate.",
      whatWeDid: [
        {
          title: "Employee Central",
          body: "Employee data brought onto SAP SuccessFactors Employee Central as the single record.",
        },
        { title: "Integrations", body: "The integrations that connect Employee Central with the systems around it." },
        {
          title: "Support and advisory",
          body: "End-to-end HR consulting, and full ownership of SuccessFactors support under an annual contract since 2019–20.",
        },
      ],
      href: "/case-studies/hero-motocorp/",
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
    ],
    related: [
      {
        name: "Managed Services",
        pillar: "Enterprise Platforms",
        body: "Support for SuccessFactors after go-live, under published service levels.",
        href: `${S}managed-services/`,
      },
      {
        name: "Data protection and privacy",
        pillar: "Advisory",
        body: "DPDP requirements built into the systems that hold employee data.",
        href: "/services/advisory/data-protection-and-privacy/",
      },
      {
        name: "SAP",
        pillar: "Enterprise Platforms",
        body: "Implementation, migration and support across the whole SAP estate.",
        href: `${S}sap/`,
      },
    ],
    closing: {
      heading: "Get your HR platform ready for 2027.",
      accent: "2027",
      body: "Tell us where your SuccessFactors system stands and we will suggest a first step.",
    },
  },

  // ─────────────────────────────────────────── Salesforce
  {
    slug: "salesforce",
    pillar: PILLAR,
    name: "Salesforce",
    metaTitle: "Salesforce implementation and support | In2IT EBS",
    metaDescription:
      "Salesforce Sales Cloud, Service Cloud and Platform, implemented by a certified team and integrated with your ERP, with support after go-live.",
    photo: "/hero/photos/industries-consumer-goods-distribution.webp",
    h1: "Sales and service on one view of the customer.",
    accent: "one view",
    sub: "Sales Cloud, Service Cloud and Platform, implemented by a certified team and connected to the ERP that holds your orders and invoices.",
    overview: {
      for: "Sales, service and IT leaders implementing Salesforce, especially where it needs to work alongside SAP.",
      receive: "A configured Salesforce org, integration with your system of record, and support after go-live.",
    },
    whatWeDo: {
      heading: "What the work covers",
      items: [
        {
          title: "Implementation",
          body: "Sales Cloud, Service Cloud and Platform: configuration, data migration, user enablement and go-live.",
        },
        {
          title: "Integration with SAP",
          body: "Customers, orders, pricing and invoices kept in step between Salesforce and the ERP, so sales and finance work from the same numbers.",
        },
        {
          title: "Support and administration",
          body: "Administration and support after go-live, under the same severity bands as the rest of our managed services.",
        },
      ],
    },
    steps: [
      {
        title: "Discover",
        body: "Sales and service processes are mapped, along with the data Salesforce needs from the ERP.",
      },
      { title: "Configure", body: "The org is configured to the agreed designs, with data migrated and validated." },
      { title: "Integrate", body: "Interfaces to SAP and other systems are built and tested end to end." },
      {
        title: "Go live and support",
        body: "Users are trained, the org goes live, and support begins under agreed service levels.",
      },
    ],
    receive: {
      heading: "What you receive",
      items: [
        { title: "Design", detail: "Process designs, the data model and the integration architecture" },
        { title: "Configured org", detail: "Configured clouds, migrated data and test evidence" },
        { title: "Integration", detail: "Tested interfaces to the ERP, with monitoring and error handling" },
        { title: "Enablement", detail: "Training material and an administrator handbook" },
      ],
    },
    faqs: [
      {
        q: "Can Salesforce and SAP share customer and order data?",
        a: "Yes. We integrate the two so customers, orders, pricing and invoices stay in step, with monitoring that flags any interface that fails.",
      },
      {
        q: "Which Salesforce clouds do you work with?",
        a: "Sales Cloud, Service Cloud and the Salesforce Platform, including configuration, data migration and integration.",
      },
      {
        q: "Who supports the org after go-live?",
        a: "Our managed services team, under the same severity bands and response targets as the other platforms we support.",
      },
    ],
    related: [
      {
        name: "SAP",
        pillar: "Enterprise Platforms",
        body: "The ERP core that Salesforce connects to.",
        href: `${S}sap/`,
      },
      {
        name: "Managed Services",
        pillar: "Enterprise Platforms",
        body: "Support after go-live, under published service levels.",
        href: `${S}managed-services/`,
      },
      {
        name: "Workday",
        pillar: "Enterprise Platforms",
        body: "HCM and Financials, implemented and supported through every release.",
        href: `${S}workday/`,
      },
    ],
    closing: {
      heading: "Connect sales and service to the core.",
      accent: "core",
      body: "Tell us how your teams work today and we will suggest where to start.",
    },
  },

  // ─────────────────────────────────────────── Workday
  {
    slug: "workday",
    pillar: PILLAR,
    name: "Workday",
    metaTitle: "Workday implementation and support | In2IT EBS",
    metaDescription:
      "Workday HCM and Financials, implemented by a certified team, integrated with payroll, benefits and SAP, and supported through every release.",
    photo: "/hero/photos/industries-government-public-sector.webp",
    h1: "People and finance, current with every release.",
    accent: "every release",
    sub: "Implementation, integration and support for Workday HCM and Financials, by a certified team.",
    overview: {
      for: "HR, finance and IT leaders implementing Workday, or running it alongside an SAP core.",
      receive: "A configured Workday tenant, payroll and benefits integrations, and support through each release.",
    },
    whatWeDo: {
      heading: "What the work covers",
      items: [
        {
          title: "Implementation",
          body: "Workday HCM and Financials: configuration, data conversion, testing and deployment.",
        },
        {
          title: "Integration",
          body: "Payroll and benefits interfaces, and integration with an SAP core where one exists.",
        },
        {
          title: "Release support",
          body: "Administration under published severity bands, and support through the twice-yearly Workday release cycle.",
        },
      ],
    },
    steps: [
      { title: "Plan", body: "Scope, design decisions and the data conversion approach are agreed." },
      { title: "Configure", body: "The tenant is configured in iterations, with data converted and validated." },
      { title: "Test", body: "End-to-end and parallel testing, including payroll and benefits interfaces." },
      { title: "Deploy and support", body: "Go-live and hypercare, then support through each release." },
    ],
    receive: {
      heading: "What you receive",
      items: [
        { title: "Design", detail: "Configuration workbooks and integration designs" },
        { title: "Tenant", detail: "A configured tenant with converted data and test evidence" },
        { title: "Integrations", detail: "Tested payroll, benefits and SAP interfaces" },
        { title: "Release plan", detail: "A regression test pack for each Workday release" },
      ],
    },
    faqs: [
      {
        q: "Can Workday run alongside SAP?",
        a: "Yes. We integrate Workday with an SAP core where one exists, so people and finance data stay consistent across both.",
      },
      {
        q: "How do you handle the twice-yearly Workday releases?",
        a: "Each release is reviewed against your configuration and integrations, and regression tests run before the changes reach your users.",
      },
      {
        q: "Which Workday products do you implement?",
        a: "Workday HCM and Workday Financials, with the payroll, benefits and ERP integrations around them.",
      },
    ],
    related: [
      {
        name: "SuccessFactors",
        pillar: "Enterprise Platforms",
        body: "HR and payroll on SuccessFactors, implemented and supported.",
        href: `${S}successfactors/`,
      },
      {
        name: "Managed Services",
        pillar: "Enterprise Platforms",
        body: "Support after go-live, under published service levels.",
        href: `${S}managed-services/`,
      },
      {
        name: "Salesforce",
        pillar: "Enterprise Platforms",
        body: "Sales and service on Salesforce, connected to your ERP.",
        href: `${S}salesforce/`,
      },
    ],
    closing: {
      heading: "Plan your Workday programme.",
      accent: "Workday",
      body: "Tell us what you need from it and we will suggest a first step.",
    },
  },

  // ─────────────────────────────────────────── Managed Services
  {
    slug: "managed-services",
    pillar: PILLAR,
    name: "Managed Services",
    metaTitle: "SAP managed services and application support | In2IT EBS",
    metaDescription:
      "Application management for SAP, SuccessFactors, Salesforce and Workday, with published severity bands, response targets, monthly reporting and service credits.",
    photo: "/hero/photos/industries-power-utilities.webp",
    h1: "Support you can measure, month after month.",
    accent: "measure",
    sub: "Application management for SAP, SuccessFactors, Salesforce and Workday, with published severity bands, monthly reporting and a named service manager.",
    overview: {
      for: "IT and business leaders who need dependable support for SAP and other enterprise platforms, including systems another partner implemented.",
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
        {
          figure: "Plant to ERP",
          detail:
            "shop-floor, quality and dispatch systems integrated with SAP, with inter-company links to NMDC and SAIL",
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
      href: "/case-studies/nmdc-steel/",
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
        name: "SAP",
        pillar: "Enterprise Platforms",
        body: "Implementation, migration and support across the whole SAP estate.",
        href: `${S}sap/`,
      },
      {
        name: "RISE and S/4HANA",
        pillar: "Enterprise Platforms",
        body: "The move from ECC to S/4HANA, and operation on RISE afterwards.",
        href: `${S}rise-s4hana/`,
      },
      {
        name: "SuccessFactors",
        pillar: "Enterprise Platforms",
        body: "HR and payroll on SuccessFactors, implemented and supported.",
        href: `${S}successfactors/`,
      },
    ],
    closing: {
      heading: "Talk to us about support.",
      accent: "support",
      body: "Tell us what you run and how it is supported today. We will suggest a model that fits.",
    },
  },
];

export function getEnterprisePlatformsService(slug: string) {
  return enterprisePlatformsServices.find((page) => page.slug === slug);
}
