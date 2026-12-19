import type { PillarPage, ServicePageV1 } from "@/content/services-v1/types";

/**
 * ADVISORY on the v1 services templates (December 2026).
 *
 * Owner's direction, 13 Dec 2026: one common flow for every services page; copy professional and
 * future-looking; no failure-led openings, no promises about our own honesty or independence, no
 * comparison with other firms; a figure is published only once it is confirmed. Hub headline
 * picked by the owner: "Set the course for what comes next."
 *
 * The case studies, services and deliverables are the owner's production brief of 27 Nov 2026
 * (content/advisory.ts), reworded. Outcomes the brief marks "Confirm" are left out here entirely.
 * People sections are left out of v1 (owner, 13 Dec 2026).
 *
 * V2 COPY (16 Dec 2026): lines were rewritten to remove AI-sounding phrasing (contrast frames,
 * stacked triplets, two-beat headlines, colon reveals, unmeasured outcomes), for the owner's
 * review in the "Website copy v2" doc, Advisory tab. The pillar H1 is the owner's and is unchanged.
 */

const A = "/services/advisory/";

export const advisoryPillar: PillarPage = {
  slug: "advisory",
  name: "Advisory",
  metaTitle: "Advisory | In2IT EBS",
  metaDescription:
    "In2IT EBS advises on transformation roadmaps, enterprise architecture, data protection and AI governance, and can help run the programme through delivery.",
  // Owner-approved 13 Dec 2026: a navigation dial ("Set the course") floats on the hero instead
  // of the photograph. Firefly render, cut out; master in project files, mockups/advisory-dial/.
  heroObject: { src: "/hero/objects/advisory-dial.webp", width: 1400, height: 777 },
  // 14 Dec 2026: a live drawing of a course being plotted takes the dial's place (a live visual
  // wins over the object). Remove this line to bring the dial back.
  heroVisual: "course",
  h1: "Set the course for what comes next.",
  accent: "next",
  sub: "We help leadership teams shape transformation programmes, make enterprise architecture decisions and establish how data and AI fit into the business.",
  services: {
    heading: "Advisory services",
    items: [
      {
        name: "Transformation strategy and governance",
        body: "We plan multi-year programmes in phases and help run them through each stage gate to go-live.",
        href: `${A}transformation-strategy-and-governance/`,
      },
      {
        name: "Enterprise architecture",
        body: "Our architects plan where your systems need to go and sequence the migration so operations keep running.",
        href: `${A}enterprise-architecture/`,
      },
      {
        name: "Data protection and privacy",
        body: "We build DPDP, GDPR and ISO/IEC 27701 requirements into the systems that hold personal data.",
        href: `${A}data-protection-and-privacy/`,
      },
      {
        name: "AI governance",
        body: "We record the AI in use across the business and set controls that match the risk of each use case.",
        href: `${A}ai-governance/`,
      },
    ],
  },
  fit: {
    heading: "Across the programme",
    intro:
      "Architecture work is mostly done before the build begins. Programme governance runs through to go-live, and data protection and AI governance carry on after it.",
    phases: ["Planning", "Design", "Build", "Run"],
    rows: [
      {
        label: "Transformation strategy and governance",
        from: 0,
        to: 3,
        strong: true,
        href: `${A}transformation-strategy-and-governance/`,
      },
      { label: "Enterprise architecture", from: 0, to: 2, href: `${A}enterprise-architecture/` },
      { label: "Data protection and privacy", from: 0, to: 4, strong: true, href: `${A}data-protection-and-privacy/` },
      { label: "AI governance", from: 1, to: 4, href: `${A}ai-governance/` },
    ],
  },
  work: {
    heading: "Selected work",
    items: [
      {
        figure: "40+ sites",
        detail: "brought onto one work breakdown and billing structure before the ERP build began",
        client: "Infrastructure project management consultancy, India",
        service: "Transformation strategy and governance",
        href: `${A}transformation-strategy-and-governance/#story`,
      },
      {
        figure: "One data model",
        detail: "for materials, vendors and project structures across every plant and project site",
        client: "Central public sector heavy engineering enterprise, India",
        service: "Enterprise architecture",
        href: `${A}enterprise-architecture/#story`,
      },
      {
        figure: "16 weeks",
        detail: "to a privacy framework aligned with the DPDP Act and ISO/IEC 27701",
        client: "Corporate law firm, India",
        service: "Data protection and privacy",
        href: `${A}data-protection-and-privacy/#story`,
      },
      {
        figure: "25+ use cases",
        detail: "recorded in one register, each with an owner and a risk tier",
        client: "Integrated mining enterprise, India",
        service: "AI governance",
        href: `${A}ai-governance/#story`,
      },
    ],
  },
  standards: {
    heading: "Standards we work to",
    note: "In2IT EBS is certified to ISO 9001 and ISO/IEC 27001 and appraised at CMMI Level 3.",
    items: [
      { code: "ISO/IEC 27001", name: "Information security management" },
      { code: "ISO/IEC 27701", name: "Privacy information management" },
      { code: "ISO/IEC 42001", name: "AI management systems" },
      { code: "DPDP Act 2023", name: "India's Digital Personal Data Protection Act" },
      { code: "NIST AI RMF", name: "AI Risk Management Framework" },
    ],
  },
  closing: {
    heading: "Discuss your transformation priorities.",
    accent: "transformation priorities",
    body: "Bring the decisions you need to make and the constraints you are working within. An Advisory lead will help define where to begin.",
  },
};

export const advisoryServices: ServicePageV1[] = [
  // ─────────────────────────────────────────── Transformation strategy and governance
  {
    slug: "transformation-strategy-and-governance",
    pillar: { name: "Advisory", href: A },
    name: "Transformation strategy and governance",
    metaTitle: "Transformation strategy and governance | In2IT EBS",
    metaDescription:
      "In2IT EBS plans multi-year ERP and digital programmes in phases, and sets up the governance and stage gates that carry them to go-live.",
    h1: "Plan a transformation your teams can deliver.",
    accent: "transformation",
    sub: "We work with sponsors to set priorities, sequence delivery and define decision rights. We can establish and run the programme office, or work alongside your existing team through go-live.",
    overview: {
      for: "CFOs, CIOs and programme sponsors planning a multi-year ERP or digital programme, including multi-entity groups and joint ventures.",
      receive: "A sequenced roadmap, a governance charter with stage gates, one operating model and a change plan.",
    },
    whatWeDo: {
      heading: "What the work covers",
      items: [
        {
          title: "Roadmap",
          body: "We review applications, processes and data against the business plan and build a phased roadmap. Early phases deliver visible results while foundational work, such as an S/4HANA move or a cloud migration, gets under way.",
        },
        {
          title: "Governance",
          body: "A steering structure, a RACI with named people, stage gates with entry and exit criteria, escalation rules and a KPI scorecard. Internal teams and every delivery partner work to the same gates and report on the same scorecard.",
        },
        {
          title: "Target operating model",
          body: "One process template for every site, entity and joint venture, agreed before the build. It covers lead to cash, source to pay, project accounting and master data ownership.",
        },
        {
          title: "Change readiness",
          body: "We assess how each role changes and build a network of champions in the business. Adoption is then tracked after go-live against measures agreed at the start.",
        },
      ],
    },
    steps: [
      { title: "Diagnose", body: "We review sites, processes and systems with the people who run them." },
      { title: "Design", body: "The roadmap, operating model and governance charter are agreed with the sponsor." },
      {
        title: "Govern",
        body: "We run or support the programme office through each stage gate, with every partner working to the same criteria.",
      },
      { title: "Review", body: "Results are measured against the business case and the roadmap is updated." },
    ],
    receive: {
      heading: "What you receive",
      items: [
        { title: "Assessment", detail: "Current-state review, capability maturity matrix and three-year roadmap" },
        {
          title: "Governance",
          detail: "Programme charter, named RACI, stage-gate criteria, and a risk and escalation playbook",
        },
        { title: "Process and data", detail: "Standard end-to-end process maps and a master data governance policy" },
        { title: "Change", detail: "Stakeholder impact map, champion network and adoption measures" },
      ],
    },
    story: {
      client: "An infrastructure project management consultancy, India",
      facts: ["Infrastructure, transport and real estate", "1,200+ staff", "40+ active sites"],
      results: [
        {
          figure: "40+ sites",
          detail:
            "on one work breakdown and billing structure, across every active site and joint venture, before the build began",
        },
        {
          figure: "Full audit trail",
          detail: "for retention money, statutory deductions and client milestone certification",
        },
      ],
      situation:
        "A growing order book on central and state infrastructure tenders had outpaced the firm's project controls. Site budgets, subcontractor bills and milestones sat in separate spreadsheets, and leadership wanted a live view of margin, retention money and working capital on every site.",
      whatWeDid: [
        {
          title: "One template",
          body: "We reviewed 12 flagship sites and the head office, then brought work breakdown structures, measurement books and milestone billing rules into a single enterprise template.",
        },
        {
          title: "Governance charter",
          body: "A two-tier charter with executive stage gates, a RACI across finance, procurement and site operations, and master data rules for vendor, material and project codes.",
        },
        {
          title: "Roadmap and business case",
          body: "An 18-month phased plan onto an integrated ERP and project portfolio platform, with GST e-invoicing, TDS, joint-venture accounting and mobile site reporting designed in.",
        },
      ],
    },
    faqs: [
      {
        q: "Do we need to have chosen a platform before we start?",
        a: "No. The roadmap and operating model come first, and platform decisions follow from them. Where a platform is already chosen, we plan around it.",
      },
      {
        q: "Can you support the programme after the roadmap is agreed?",
        a: "Yes. We can run the programme office or support your own, taking the programme through each stage gate to go-live and the value review that follows.",
      },
      {
        q: "How does this work alongside our implementation partner?",
        a: "The governance charter covers every party on the programme. Your implementation partner works to the same stage-gate criteria and reporting as your internal teams.",
      },
    ],
    related: [
      {
        name: "Enterprise architecture",
        pillar: "Advisory",
        body: "Our architects plan where your systems need to go and sequence the migration so operations keep running.",
        href: `${A}enterprise-architecture/`,
      },
      {
        name: "Data protection and privacy",
        pillar: "Advisory",
        body: "We build DPDP, GDPR and ISO/IEC 27701 requirements into the systems that hold personal data.",
        href: `${A}data-protection-and-privacy/`,
      },
      {
        name: "SAP",
        pillar: "Enterprise Systems",
        body: "Implementation, migration and managed services for the roadmap's SAP work.",
        href: "/services/erp-transformation/",
      },
    ],
    closing: {
      heading: "Set up your transformation programme.",
      accent: "transformation programme",
      body: "Share the programme's current stage, business priorities and delivery constraints. We will help identify the decisions and governance needed next.",
    },
  },

  // ─────────────────────────────────────────── Enterprise architecture
  {
    slug: "enterprise-architecture",
    pillar: { name: "Advisory", href: A },
    name: "Enterprise architecture",
    metaTitle: "Enterprise architecture | In2IT EBS",
    metaDescription:
      "Target architecture, platform selection, integration and master data design, with a wave plan your build teams can work from.",
    h1: "Design the architecture around your business priorities.",
    accent: "business priorities",
    sub: "We assess your current applications and infrastructure, then develop a target architecture. Platform choices are evaluated against cost, integration effort, delivery risk and the needs of the business.",
    overview: {
      for: "Enterprises running many plants, entities or legacy systems, and public bodies with audit obligations.",
      receive:
        "Current and target architecture, a platform decision with total cost, integration and master data design, and a wave plan.",
    },
    whatWeDo: {
      heading: "What the work covers",
      items: [
        {
          title: "Target architecture and roadmap",
          body: "A capability and value-stream map, then current and target architecture across ERP, supply chain, customer and data systems, and the steps between the two.",
        },
        {
          title: "Platform selection and business case",
          body: "Total cost of ownership, licence exposure and an evaluation framework ready for tender. Improving the current platform is assessed alongside every alternative.",
        },
        {
          title: "Core modernisation",
          body: "A clean core for S/4HANA or any other system of record. We keep the core standard where possible and build extensions outside it, so upgrades stay routine.",
        },
        {
          title: "Integration and master data",
          body: "An API-led integration layer and one master data model for materials, vendors, customers and project structures, with an owner for every interface.",
        },
        {
          title: "Application portfolio rationalisation",
          body: "Which applications to retire, consolidate or renegotiate across the estate, drawing on the Application Estate Review where a full inventory is needed.",
        },
        {
          title: "Architecture governance",
          body: "An architecture review board, security-by-design guardrails, audit logging and data-residency rules for regulated and public-sector environments.",
        },
      ],
    },
    steps: [
      { title: "Map", body: "Capabilities, systems and interfaces mapped with the teams who own them." },
      {
        title: "Design",
        body: "The target architecture and integration model agreed with business and IT leadership.",
      },
      { title: "Decide", body: "Platform options compared on total cost, risk and fit, with the decision recorded." },
      { title: "Sequence", body: "A wave plan and review board to guide the migration and every change after it." },
    ],
    receive: {
      heading: "What you receive",
      items: [
        {
          title: "Capability map",
          detail: "Business capabilities and value streams, each mapped to the systems that serve it today",
        },
        {
          title: "Current and target architecture",
          detail: "Applications, integrations, data flows and hosting, now and at the end of the roadmap",
        },
        {
          title: "Platform decision record",
          detail: "Options considered, five-year total cost, licence exposure and the reasoning behind the choice",
        },
        {
          title: "Integration catalogue",
          detail: "Every interface with its source, target, frequency, owner and failure handling",
        },
        {
          title: "Master data model",
          detail: "Ownership, golden source and quality rules for each master data object",
        },
        {
          title: "Wave plan and review board charter",
          detail: "The order of migration, and who approves changes to the architecture afterwards",
        },
      ],
    },
    story: {
      client: "A central public sector heavy engineering enterprise, India",
      facts: [
        "Engineered products manufacturing",
        "Central public sector enterprise",
        "Multiple plants and project sites",
      ],
      results: [
        {
          figure: "One data model",
          detail: "for materials, vendors and project structures across every plant and site",
        },
        {
          figure: "API-led integration",
          detail: "reusable interfaces in place of custom point-to-point links in the target design",
        },
        {
          figure: "End-to-end audit trail",
          detail: "designed across systems, so month-end close and audit preparation run from system records",
        },
      ],
      situation:
        "Growth across plants and project offices had left engineering, project execution, materials, finance and HR on separate databases and local ERP instances. The enterprise wanted faster consolidation of project cost and inventory, and an audit trail that met Central Vigilance Commission and CAG norms across every system.",
      whatWeDid: [
        {
          title: "One operating model",
          body: "We mapped engineer-to-order and procure-to-pay end to end across every division and project site, and agreed one standard model.",
        },
        {
          title: "Clean-core target",
          body: "A central ERP core integrated with engineering design (PLM), project management and e-procurement platforms.",
        },
        {
          title: "Integration and master data",
          body: "An API-first integration layer and one master data framework for materials, vendors and project work breakdown structures.",
        },
        {
          title: "Governance and wave plan",
          body: "An architecture review board charter, role-based access, automated audit logging, and a migration sequenced so national infrastructure deliveries continued without interruption.",
        },
      ],
    },
    faqs: [
      {
        q: "Do you recommend a particular platform?",
        a: "We assess the options against your requirements, total cost and risk, including improving what you already run. The decision record sets out the reasoning so it can be reviewed at tender.",
      },
      {
        q: "Can the target architecture be delivered in phases?",
        a: "Yes. The wave plan sequences the migration by business impact, so day-to-day operations continue while the estate changes.",
      },
      {
        q: "Does the design cover public-sector security requirements?",
        a: "Yes. Role-based access, audit logging and data residency are designed in for public-sector and regulated environments.",
      },
    ],
    related: [
      {
        name: "Transformation strategy and governance",
        pillar: "Advisory",
        body: "We plan multi-year programmes in phases and help run them through each stage gate to go-live.",
        href: `${A}transformation-strategy-and-governance/`,
      },
      {
        name: "Application Engineering",
        pillar: "Digital, Data & AI",
        body: "The integration layer and the applications around the core, built and maintained.",
        href: "/services/application-engineering/",
      },
      {
        name: "Data protection and privacy",
        pillar: "Advisory",
        body: "We build DPDP, GDPR and ISO/IEC 27701 requirements into the systems that hold personal data.",
        href: `${A}data-protection-and-privacy/`,
      },
    ],
    closing: {
      heading: "Review your enterprise architecture.",
      accent: "enterprise architecture",
      body: "Bring your current system landscape and planned changes. We will identify the architectural decisions with the greatest impact on cost and delivery.",
    },
  },

  // ─────────────────────────────────────────── Data protection and privacy
  {
    slug: "data-protection-and-privacy",
    pillar: { name: "Advisory", href: A },
    name: "Data protection and privacy",
    metaTitle: "Data protection and DPDP readiness | In2IT EBS",
    metaDescription:
      "DPDP Act, GDPR and ISO/IEC 27701 requirements built into the systems that hold personal data, ahead of the May 2027 obligations.",
    h1: "Make privacy part of how your systems operate.",
    accent: "privacy",
    sub: "We translate DPDP, GDPR and ISO/IEC 27701 requirements into operational controls for consent, retention, rights requests and breach response, with evidence for audit and review.",
    overview: {
      for: "Organisations processing personal data in India or across our markets, and firms responding to client security reviews.",
      receive:
        "A data inventory and record of processing, a gap assessment, a privacy charter, technical controls, vendor clauses and a breach playbook.",
    },
    keyDates: {
      heading: "The DPDP timetable",
      intro:
        "The DPDP Rules were notified on 13 November 2025 with an 18-month runway. Most obligations apply from May 2027.",
      dates: [
        { when: "Nov 2025", what: "DPDP Rules notified" },
        { when: "Nov 2026", what: "Consent manager provisions apply" },
        {
          when: "May 2027",
          what: "Notices, consent, data principal rights, security safeguards and breach intimation apply",
        },
      ],
      markets: {
        lead: "We map one inventory and one control set to each law that applies.",
        items: [
          { market: "India", law: "DPDP Act 2023" },
          { market: "South Africa", law: "POPIA" },
          { market: "Kenya", law: "Data Protection Act 2019" },
          { market: "Singapore", law: "PDPA" },
          { market: "UAE", law: "PDPL" },
        ],
      },
    },
    whatWeDo: {
      heading: "What the work covers",
      items: [
        {
          title: "Regulatory readiness",
          body: "A gap assessment and roadmap against the DPDP Act, GDPR, ISO/IEC 27701 and ISO/IEC 27001, followed by consent management, rights workflows and cross-border transfer controls.",
        },
        {
          title: "Data discovery and record of processing",
          body: "Where personal data sits across ERP systems including SAP, cloud storage and collaboration tools, with a classification scheme, data lineage and a record of processing your auditor can test.",
        },
        {
          title: "Privacy by design",
          body: "Minimisation, encryption, masking and role-based access built into applications, APIs and every new programme from the start.",
        },
        {
          title: "Third-party governance",
          body: "Data processing agreements, vendor security assessments and ongoing monitoring across suppliers and outsourcing partners.",
        },
        {
          title: "Breach preparedness",
          body: "Detection, a notification workflow aligned with CERT-In and DPDP timelines, and a response playbook rehearsed in advance.",
        },
      ],
    },
    steps: [
      {
        title: "Discover",
        body: "Find where personal data sits across ERP, cloud storage, email and collaboration tools.",
      },
      { title: "Assess", body: "Measure current practice against the DPDP Act, GDPR and ISO/IEC 27701." },
      { title: "Build", body: "Put consent, retention, access and rights workflows into the systems." },
      { title: "Operate", body: "Vendor oversight, breach drills and audit evidence kept current." },
    ],
    receive: {
      heading: "What you receive",
      items: [
        {
          title: "Record of processing",
          detail: "Every processing activity with its data, purpose, legal basis, retention, recipients and owner",
        },
        {
          title: "Gap assessment and roadmap",
          detail: "Current practice measured against each applicable law and standard, with the order of work",
        },
        { title: "Privacy charter", detail: "Notices, consent, data principal rights, retention and archival rules" },
        {
          title: "Technical controls",
          detail: "Access control, encryption, masking and data loss prevention rules in your systems",
        },
        {
          title: "Vendor clauses",
          detail: "Data protection terms and security assessments for processors and partners",
        },
        {
          title: "Breach playbook",
          detail: "Escalation, notification and response steps aligned with CERT-In and DPDP timelines",
        },
      ],
    },
    story: {
      client: "A corporate law firm, India",
      facts: ["Professional services", "M&A, litigation and cross-border filings", "16-week programme"],
      results: [
        {
          figure: "16 weeks",
          detail: "to a privacy framework aligned with the DPDP Act and ISO/IEC 27701, well ahead of May 2027",
        },
        {
          figure: "Privileged documents protected",
          detail:
            "external sharing now goes through an approval step, and sharing between practice groups works as before",
        },
        {
          figure: "Rights requests on a workflow",
          detail: "access and erasure requests handled through a defined, tracked process",
        },
      ],
      situation:
        "International clients had begun asking for evidence of ISO/IEC 27701, GDPR and DPDP alignment before onboarding or renewal. Client records and personal data sat across the document management system, email archives and local drives, with retention and rights requests tracked by hand.",
      whatWeDid: [
        {
          title: "Inventory",
          body: "We mapped client and employee data flows across the practice groups, built a central record of processing and introduced sensitivity tagging.",
        },
        {
          title: "Governance",
          body: "A privacy charter covering notices, consent, data principal rights workflows, and retention rules set at matter level.",
        },
        {
          title: "Technical controls",
          body: "Matter-based access control, encryption at rest and in transit, and data loss prevention rules on external sharing of privileged documents.",
        },
        {
          title: "Vendors and breach response",
          body: "Standard data protection clauses for e-discovery and IT partners, and a breach escalation playbook aligned with CERT-In and DPDP timelines.",
        },
      ],
    },
    faqs: [
      {
        q: "When do the DPDP obligations apply?",
        a: "The DPDP Rules were notified in November 2025. Consent manager provisions apply from November 2026, and the core obligations, including notices, consent, data principal rights, security safeguards and breach intimation, apply from May 2027.",
      },
      {
        q: "We operate in several countries. Do we need a separate programme for each?",
        a: "No. We build one data inventory and one control set, then map it to each law that applies, such as POPIA in South Africa, Kenya's Data Protection Act, Singapore's PDPA and the UAE's PDPL.",
      },
      {
        q: "Does the work cover personal data held in SAP?",
        a: "Yes. Discovery covers ERP systems including SAP, alongside cloud storage, email and collaboration tools.",
      },
    ],
    related: [
      {
        name: "AI governance",
        pillar: "Advisory",
        body: "We record the AI in use across the business and set controls that match the risk of each use case.",
        href: `${A}ai-governance/`,
      },
      {
        name: "Enterprise architecture",
        pillar: "Advisory",
        body: "Our architects plan where your systems need to go and sequence the migration so operations keep running.",
        href: `${A}enterprise-architecture/`,
      },
      {
        name: "Data Engineering and Analytics",
        pillar: "Digital, Data & AI",
        body: "Classification and lineage built into the data platform.",
        href: "/services/data-engineering-analytics/",
      },
    ],
    closing: {
      heading: "Assess your privacy controls.",
      accent: "privacy controls",
      body: "Tell us which regulations apply and where personal data is held. We can begin with a review of your current controls and gaps.",
    },
  },

  // ─────────────────────────────────────────── AI governance
  {
    slug: "ai-governance",
    pillar: { name: "Advisory", href: A },
    name: "AI governance",
    metaTitle: "AI governance | In2IT EBS",
    metaDescription:
      "In2IT EBS sets up AI governance aligned with ISO/IEC 42001 and the DPDP Act, with an AI register, risk tiers, model validation and human sign-off.",
    h1: "Put clear controls around enterprise AI.",
    accent: "enterprise AI",
    sub: "We identify AI use across the organisation and assess each use case by its risk. We then define ownership, approval routes and controls so teams can adopt AI with appropriate oversight.",
    overview: {
      for: "Enterprises scaling AI beyond pilots, including regulated and industrial operators.",
      receive:
        "An AI inventory with risk tiers, a governance committee with decision rights, policies, a validation protocol and monitoring measures.",
    },
    whatWeDo: {
      heading: "What the work covers",
      items: [
        {
          title: "Readiness and use-case triage",
          body: "Data, infrastructure, skills and risk posture assessed, and use cases ranked by value and risk, each with a named owner.",
        },
        {
          title: "Governance framework",
          body: "An AI charter, principles, acceptable-use policy and a cross-functional committee with written decision rights.",
        },
        {
          title: "Standards alignment",
          body: "Controls mapped to ISO/IEC 42001, the NIST AI Risk Management Framework, the DPDP Act, sector guidance, and the EU AI Act where you operate in Europe.",
        },
        {
          title: "Model risk management",
          body: "Validation before release for bias, explainability, robustness and hallucination, with human-in-the-loop rules for predictive and generative models.",
        },
        {
          title: "Data and LLM security",
          body: "Access control, defences against prompt injection, personal data redaction, and secure connection to ERP and operational systems.",
        },
        {
          title: "Monitoring and audit trail",
          body: "Drift, performance and incident measures, with logs an internal or statutory auditor can follow.",
        },
      ],
    },
    steps: [
      { title: "Inventory", body: "Every AI use case found and recorded, with a named owner." },
      {
        title: "Tier",
        body: "Each use case rated low, moderate or high risk by its safety, financial and privacy impact.",
      },
      { title: "Control", body: "Policies, validation and human sign-off matched to each tier." },
      { title: "Monitor", body: "Drift, performance and incidents tracked, with logs auditors can follow." },
    ],
    receive: {
      heading: "What you receive",
      items: [
        { title: "AI register", detail: "Every use case with its owner, data sources and risk tier" },
        {
          title: "Charter and decision rights",
          detail: "A governance committee and who approves what, from proof of concept to production",
        },
        {
          title: "Policies",
          detail: "Responsible AI policy, generative AI acceptable-use guidelines and a vendor checklist",
        },
        { title: "Validation protocol", detail: "Tests for bias, drift, explainability and robustness before release" },
        { title: "Monitoring and audit logs", detail: "Performance and incident measures, with an escalation route" },
      ],
    },
    story: {
      client: "An integrated mining enterprise, India",
      facts: ["Metals, mining and steel", "Mines, plants and logistics across several states", "25+ AI use cases"],
      results: [
        {
          figure: "One register",
          detail: "for every AI initiative, with sensitive operational data kept within approved tools",
        },
        {
          figure: "Explainable models",
          detail: "engineers and planners can see why each maintenance recommendation was made, and override it",
        },
        {
          figure: "Audit-ready",
          detail: "aligned with ISO/IEC 42001 and the DPDP Act ahead of board and statutory review",
        },
      ],
      situation:
        "The company was running several AI initiatives at once, from predictive maintenance on heavy machinery to ore-grade estimation, fleet dispatch and assistants for technical documents. It needed common rules for data use, model validation and approval ahead of board and statutory audits.",
      whatWeDid: [
        {
          title: "Inventory and tiers",
          body: "We catalogued more than 25 use cases across mining, supply chain and corporate functions, and placed each in a low, moderate or high-risk tier.",
        },
        {
          title: "Operating model",
          body: "An AI steering committee across IT, operations, safety, legal and business heads, with stage gates from proof of concept to production.",
        },
        {
          title: "Policies and boundaries",
          body: "A responsible AI policy, generative AI guidelines and a vendor checklist, with clear boundaries on geological and operational data.",
        },
        {
          title: "Validation and sign-off",
          body: "Tests for drift, sensor noise and explainability before release, and a named person signing off every safety-critical maintenance recommendation.",
        },
      ],
    },
    faqs: [
      {
        q: "Which standards do you align to?",
        a: "ISO/IEC 42001, the NIST AI Risk Management Framework, the DPDP Act and relevant sector guidance, plus the EU AI Act where you operate in Europe.",
      },
      {
        q: "How do low-risk and high-risk use cases differ?",
        a: "Controls are matched to risk. Low-risk tools follow a short approval route, while models that affect safety, money or compliance go through full validation and named sign-off.",
      },
      {
        q: "Does the framework cover generative AI tools used by staff?",
        a: "Yes. Acceptable-use guidelines, data boundaries and a list of approved tools are part of the framework.",
      },
    ],
    related: [
      {
        name: "Applied AI",
        pillar: "Digital, Data & AI",
        body: "AI built into everyday work, with a person on every important decision.",
        href: "/services/applied-ai/",
      },
      {
        name: "Data protection and privacy",
        pillar: "Advisory",
        body: "We build DPDP, GDPR and ISO/IEC 27701 requirements into the systems that hold personal data.",
        href: `${A}data-protection-and-privacy/`,
      },
      {
        name: "Transformation strategy and governance",
        pillar: "Advisory",
        body: "We plan multi-year programmes in phases and help run them through each stage gate to go-live.",
        href: `${A}transformation-strategy-and-governance/`,
      },
    ],
    closing: {
      heading: "Review your AI governance.",
      accent: "AI governance",
      body: "Start with the AI tools and use cases already in your business. We will help establish the inventory, risk categories and approval process.",
    },
  },
];

export function getAdvisoryService(slug: string) {
  return advisoryServices.find((page) => page.slug === slug);
}
