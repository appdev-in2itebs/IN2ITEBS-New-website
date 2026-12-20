import type { InsightBlock } from "./insight-bodies";

/**
 * "The Integrated Enterprise Harness", the white paper the owner supplied on 20 December 2026
 * (In2IT-EBS-White-Paper-Integrated-Enterprise-Harness.docx), set block for block in the paper's
 * own order and words. Only the cover (title, standfirst and byline, which the article header
 * prints) and the closing contact lines and copyright (the site's closing band and footer carry
 * those) are left out. The section headings drop the paper's italic accent words: the site sets
 * no italics. The two diagrams are the paper's own figures, under /public/insights/harness.
 *
 * Do not edit the wording here to match house style. It is the author's signed text; a change
 * belongs in the paper first.
 */
export const harnessBlocks: InsightBlock[] = [
  {
    type: "heading",
    text: "Executive summary",
  },
  {
    type: "paragraph",
    text: "Every new ERP, MES, PLM or SCADA system an enterprise buys without a common design adds years of integration cost, slows decisions and delays its AI plans. The next purchase is the moment to change course.",
  },
  {
    type: "paragraph",
    text: "Most companies run two estates side by side. Business systems sit with the CIO. Plant and field systems, such as PLM, MES, robotics, PLC and SCADA, sit with operations. Each was bought to solve a local problem, so the business ends up with many versions of the truth about its products, assets, orders and people.",
  },
  {
    type: "paragraph",
    text: "The **Integrated Enterprise Harness** is a different way to build. It is a blueprint and a set of standard connections, not a new software package. It links the systems a company already owns, so that orders, machines, stock and people share one live picture of the business: a digital replica the whole organisation can see and act on.",
  },
  {
    type: "callout",
    lead: "The principle: design the connections first, then buy the applications that plug into them.",
    text: "Existing systems stay in place and remain the official record for their transactions. Production and safety are never put at risk: the Harness observes and informs, and plants keep running if it is unavailable.",
  },
  {
    type: "paragraph",
    text: "Open standards, affordable edge computing and event-driven platforms now make this practical for mid-size enterprises, not only global leaders. The Harness is built in gated phases that start with a single production line, so each step proves its value before the next is funded.",
  },
  {
    type: "paragraph",
    text: "This paper explains what the Harness is and how it differs from existing ideas, sets out a reference architecture with security and data designed in, describes the people and operating model it needs, and offers a practical roadmap and readiness checklist.",
  },
  {
    type: "heading",
    text: "The cost of a fragmented estate",
  },
  {
    type: "paragraph",
    text: "Most enterprises run two technology estates that were never designed to work together, and pay for the gap every day.",
  },
  {
    type: "table",
    head: ["Estate", "Typical owner", "Typical systems", "What it optimises"],
    rows: [
      [
        "Information technology (IT)",
        "CIO",
        "ERP, CRM, HCM, SCM, finance, data warehouse",
        "Transactions, compliance, planning, reporting",
      ],
      [
        "Operational technology (OT)",
        "COO, plant and engineering heads",
        "PLM, MES, quality, maintenance, robotics, PLC, SCADA, DCS, historians",
        "Uptime, safety, throughput, physical control",
      ],
    ],
  },
  {
    type: "paragraph",
    text: "Each estate grows one purchase at a time: an MES for one plant, a CRM for one region, a robotics cell for one line. Each arrives with its own data model, master data and integration method. The costs show up in familiar places:",
  },
  {
    type: "listItem",
    text: "A product, asset or customer is defined differently in ERP, PLM and MES, so engineering changes and bills of material drift apart.",
    lead: "Many versions of the truth.",
  },
  {
    type: "listItem",
    text: "Point-to-point interfaces multiply with every new system and break with every upgrade.",
    lead: "Integration spaghetti.",
  },
  {
    type: "listItem",
    text: "Shift supervisors and planners work from yesterday's reports and spreadsheets, so losses are found after the shift, not during it.",
    lead: "Late information where it matters.",
  },
  {
    type: "listItem",
    text: "Similar tools are bought twice, once by IT and once by operations.",
    lead: "Duplicated spend.",
  },
  {
    type: "listItem",
    text: "OT networks opened ad hoc for reporting are often protected less well than IT networks.",
    lead: "Security blind spots.",
  },
  {
    type: "listItem",
    text: "Analytics and AI teams spend much of their effort finding, cleaning and joining data before they can use it.",
    lead: "Stalled AI.",
  },
  {
    type: "paragraph",
    text: "The cost of doing nothing compounds. Every system bought without a common design becomes another interface to maintain, another data model to reconcile and another obstacle to the next change.",
  },
  {
    type: "heading",
    text: "Why integration was out of reach",
  },
  {
    type: "paragraph",
    text: "Joining IT and OT has been an ambition for more than two decades. Five barriers kept it out of reach.",
  },
  {
    type: "listItem",
    text: "OT equipment spoke vendor-specific languages, so getting data off a PLC or SCADA system needed custom drivers and specialist skills.",
    lead: "Proprietary protocols.",
    n: 1,
  },
  {
    type: "listItem",
    text: "Data climbed the automation hierarchy one level at a time, from sensor to PLC to SCADA to MES to ERP. Every hop added delay and a translation step.",
    lead: "Layer-by-layer data flow.",
    n: 2,
  },
  {
    type: "listItem",
    text: "There was no common way to describe an asset, product or process that both an ERP and a machine controller could understand.",
    lead: "No shared model of the business.",
    n: 3,
  },
  {
    type: "listItem",
    text: "Connecting plants meant expensive on-site servers, and opening OT networks raised safety and security concerns that most companies were right to avoid.",
    lead: "Cost and risk.",
    n: 4,
  },
  {
    type: "listItem",
    text: "IT and OT teams had different budgets, skills, vocabularies and priorities, and no one owned the space between them.",
    lead: "Separate organisations.",
    n: 5,
  },
  {
    type: "paragraph",
    text: "As a result, integration happened late, bottom-up and project by project. It was never designed in from the start.",
  },
  {
    type: "heading",
    text: "What has changed",
  },
  {
    type: "paragraph",
    text: "Each barrier now has a proven, open answer. None is a silver bullet, and adoption varies by industry and region, but together they make an integrated design practical for a mid-size enterprise.",
  },
  {
    type: "table",
    head: ["Former barrier", "What now addresses it", "Maturity today"],
    rows: [
      [
        "Proprietary protocols",
        "OPC UA for machine data; MQTT with the Sparkplug specification for lightweight messaging; protocol gateways for older equipment",
        "Widely used in new equipment; legacy assets still need gateways",
      ],
      [
        "Layer-by-layer data flow",
        "The unified namespace: an architecture pattern in which systems share a real-time hub organised by the ISA-95 hierarchy",
        "A pattern, not a standard; growing quickly in manufacturing",
      ],
      [
        "No shared model",
        "ISA-95 / IEC 62264 object models; ISO 23247 for manufacturing digital twins; the Asset Administration Shell (IEC 63278-1)",
        "ISA-95 is long established; twin standards are early but gaining adoption, mostly in Europe",
      ],
      [
        "Cost and risk",
        "Low-cost edge computing; cloud and hybrid platforms; OT security practice in ISA/IEC 62443 and NIST SP 800-82 Rev. 3",
        "Mature guidance; security remains an ongoing discipline",
      ],
      [
        "Separate organisations",
        "IT/OT convergence roles, product-style operating models and shared digital budgets",
        "Emerging; the hardest barrier to remove",
      ],
    ],
  },
  {
    type: "paragraph",
    text: "Two shifts raise the stakes. ERP vendors increasingly offer cloud platforms with open APIs and event services, although coverage of business objects is still partial. And AI depends on clean, contextualised data: companies that build an integrated foundation now will scale AI faster than those that keep preparing data project by project.",
  },
  {
    type: "heading",
    text: "Defining the Harness",
  },
  {
    type: "paragraph",
    text: "The Integrated Enterprise Harness is a design-first architecture in which business applications, operational systems and physical assets connect through standard interfaces to one shared, live digital replica of the enterprise.",
  },
  {
    type: "paragraph",
    text: "The replica is the enterprise's **system of reference**: the trusted, connected view of how the business is structured and how it is performing. It does not replace systems of record. ERP stays the record for financial and commercial transactions, PLM for engineering definitions, and MES for production execution and genealogy. The Harness makes that ownership explicit and links the records together.",
  },
  {
    type: "heading",
    text: "Why “harness”",
    level: 3,
  },
  {
    type: "paragraph",
    text: "In a vehicle, the wiring harness is designed before the components are fitted. It fixes where every sensor, controller and actuator connects, and its standard connectors let a component be replaced without rewiring the car. The enterprise Harness works the same way: the value lies in the standard connectors, not in any one component.",
  },
  {
    type: "paragraph",
    text: "Most enterprises are not building a new car; they are rewiring one that is already running. The Harness is designed for that brownfield reality, connecting what exists first and replacing systems only at end of life.",
  },
  {
    type: "heading",
    text: "Six principles",
    level: 3,
  },
  {
    type: "listItem",
    text: "Define the enterprise model, namespace, interfaces and rules before selecting applications. New systems must be Harness-ready.",
    lead: "Design the connections first.",
    n: 1,
  },
  {
    type: "listItem",
    text: "Products, assets, materials, people, sites, orders and processes have one governed definition, with managed mappings to each system's own view, such as engineering, manufacturing and service bills of material.",
    lead: "One canonical model, many views.",
    n: 2,
  },
  {
    type: "listItem",
    text: "Every fact has one system of record and one accountable owner. The Harness publishes and connects; it does not take ownership away.",
    lead: "Clear ownership.",
    n: 3,
  },
  {
    type: "listItem",
    text: "Systems publish what happens as it happens. Request-and-response and batch remain where the business needs them.",
    lead: "Events by default, other patterns where they fit.",
    n: 4,
  },
  {
    type: "listItem",
    text: "The Harness sits outside control and safety loops. Plants keep running if it is unavailable.",
    lead: "Observe and inform, never control.",
    n: 5,
  },
  {
    type: "listItem",
    text: "Start with one production line, prove value, then grow site by site without rip-and-replace.",
    lead: "Achievable by design.",
    n: 6,
  },
  {
    type: "heading",
    text: "How the Harness differs",
  },
  {
    type: "paragraph",
    text: "The Harness builds on several established ideas. What it adds is design-first governance across the whole estate, from the boardroom to the PLC, including what gets bought.",
  },
  {
    type: "table",
    head: ["Idea", "What it covers", "What the Harness adds"],
    rows: [
      [
        "Industry 4.0",
        "A broad vision of connected, smart manufacturing",
        "A concrete architecture, operating model and roadmap for one enterprise",
      ],
      [
        "Unified namespace",
        "A real-time data hub, mainly for plant data",
        "Business systems, a canonical model, history, security zones and purchasing governance",
      ],
      [
        "Data fabric or lakehouse",
        "Integrated access to data for analytics",
        "Live operational state and event flows, with analytics as one governed consumer",
      ],
      [
        "Digital thread",
        "Product data linked from design to service",
        "Assets, orders, people and finance alongside the product",
      ],
      [
        "Digital twin of an organisation",
        "A model of the organisation for simulation and decision support",
        "Direct links to real plant and business systems, not a separate model",
      ],
      [
        "Integration platform (iPaaS or ESB)",
        "Moving messages between applications",
        "A shared model of the business, so systems exchange meaning, not just messages",
      ],
    ],
  },
  {
    type: "paragraph",
    text: "In short, the Harness is not another platform to buy. It is the design discipline and connection layer that lets these platforms work as one.",
  },
  {
    type: "heading",
    text: "Reference architecture",
  },
  {
    type: "paragraph",
    text: "The Harness sits between business applications and plant systems. Each system connects once, to a shared core, and the control layer is protected behind an industrial DMZ.",
  },
  {
    type: "figure",
    src: "/insights/harness/reference-architecture.webp",
    width: 1520,
    height: 1400,
    alt: "Reference architecture in layers. Business applications (ERP, CRM, SCM, HCM, finance) and people, analytics and AI connect through events, APIs and batch to the Integrated Enterprise Harness, which holds the enterprise model, unified namespace, data history and digital replica, wrapped in security and governance. Below it, plant data passes read-only by default through an industrial DMZ to operations systems (PLM, MES, quality and LIMS, maintenance, historians), then to control systems (PLC, SCADA, DCS, robotics, with safety systems isolated) that keep running without the Harness, and finally the physical assets.",
    label: "Figure 1",
    caption: "The Harness flattens access to data, not control authority.",
  },
  {
    type: "paragraph",
    text: "The core has four components and two layers that apply to every connection:",
  },
  {
    type: "listItem",
    text: "The canonical definition of products, assets, materials, people, sites, orders and processes, with master data managed by domain.",
    lead: "Enterprise model.",
  },
  {
    type: "listItem",
    text: "Live state and events, organised by the ISA-95 hierarchy alongside a business namespace for orders, customers and suppliers, running on federated brokers per site and zone.",
    lead: "Unified namespace.",
  },
  {
    type: "listItem",
    text: "Historians and time-series stores, a lakehouse for analytics and AI, and a context graph for relationships.",
    lead: "Data history.",
  },
  {
    type: "listItem",
    text: "Structure plus live state, used to monitor, simulate and optimise.",
    lead: "Digital replica.",
  },
  {
    type: "listItem",
    text: "Identity, zones and monitoring; data contracts, a schema registry, API management and the Design Authority.",
    lead: "Security and governance layers.",
  },
  {
    type: "heading",
    text: "Who owns which record",
    level: 3,
  },
  {
    type: "table",
    head: ["Domain", "System of record", "What the Harness does"],
    rows: [
      ["Orders, finance, procurement", "ERP", "Publishes business events; links orders to production and assets"],
      ["Product definition and engineering change", "PLM", "Shares released definitions with MES and ERP"],
      ["Production execution and genealogy", "MES", "Links as-built records to orders, materials and machines"],
      ["Quality results", "QMS or LIMS", "Joins results to process and batch data"],
      ["Asset condition and maintenance", "EAM or CMMS", "Links live condition to work orders, spares and cost"],
      [
        "Live machine and process state",
        "Control systems and historians",
        "Carries state outward, read-only by default",
      ],
    ],
  },
  {
    type: "heading",
    text: "Integration patterns",
    level: 3,
  },
  {
    type: "table",
    head: ["Pattern", "Used for", "Typical technology"],
    rows: [
      ["Telemetry", "Machine and process signals", "MQTT with Sparkplug, OPC UA"],
      [
        "Business events",
        "Order released, goods received, batch completed",
        "Enterprise event broker or the ERP vendor's event service",
      ],
      ["Request and response", "Available-to-promise checks, master data lookups", "API gateway"],
      ["Bulk and batch", "Period-end, reconciliations, initial data loads", "Integration platform (iPaaS) or ETL"],
    ],
  },
  {
    type: "paragraph",
    text: "Existing integration platforms keep running and are absorbed into the Harness over time as interfaces are replaced.",
  },
  {
    type: "heading",
    text: "Security and the control boundary",
  },
  {
    type: "paragraph",
    text: "Connecting more systems to OT increases exposure unless security is designed in from the start. The Harness follows the zone-and-conduit model of ISA/IEC 62443 and the guidance in NIST SP 800-82 Rev. 3.",
  },
  {
    type: "callout",
    title: "Five non-negotiable rules",
    items: [
      {
        n: 1,
        lead: "No direct path to control.",
        text: "No IT, cloud or AI system connects directly to the control layer (ISA-95 levels 0 to 2). All traffic passes through an industrial DMZ.",
      },
      {
        n: 2,
        lead: "Read-only by default.",
        text: "Plant data flows outwards. Setpoints, recipes and schedules go back only through MES or SCADA, over a separate, authenticated and logged path, with a qualified person approving each change.",
      },
      {
        n: 3,
        lead: "Safety systems stay isolated.",
        text: "Safety instrumented systems (IEC 61511) and protection functions sit outside the Harness and share status data only.",
      },
      {
        n: 4,
        lead: "Plants run without the Harness.",
        text: "Each site keeps producing safely if the Harness, the wide-area network or the cloud is unavailable. Edge brokers store data and forward it later.",
      },
      {
        n: 5,
        lead: "AI advises, people decide.",
        text: "AI agents can recommend actions, but cannot change the control layer.",
      },
    ],
  },
  {
    type: "listItem",
    text: "The namespace is logical. Physically it runs on separate brokers per site and zone, linked through defined conduits, so one compromise cannot reach everything.",
    lead: "Federated, not flat.",
  },
  {
    type: "listItem",
    text: "Mutual TLS with device certificates, topic-level access control, OPC UA signing and encryption, and certificate management suited to long-lived equipment.",
    lead: "Identity for people and machines.",
  },
  {
    type: "listItem",
    text: "Continuous OT monitoring, an incident response plan for the Harness itself, and tested recovery.",
    lead: "Monitoring and response.",
  },
  {
    type: "listItem",
    text: "Software bills of materials for brokers and gateways, controlled vendor remote access and verified updates. This applies equally to any partner, including In2IT EBS, that supports the Harness as a managed service.",
    lead: "Supply chain.",
  },
  {
    type: "listItem",
    text: "The design maps to the obligations that apply, such as NIS2 in the EU, NERC CIP for North American power utilities, and data integrity rules such as 21 CFR Part 11 in regulated manufacturing.",
    lead: "Regulation.",
  },
  {
    type: "heading",
    text: "Connecting the installed base",
  },
  {
    type: "paragraph",
    text: "Most plants run equipment that is decades old, and the Harness design assumes a mix of old and new from day one.",
  },
  {
    type: "table",
    head: ["Asset situation", "How it connects", "Watch-outs"],
    rows: [
      [
        "Modern controllers and machines",
        "Native OPC UA or MQTT",
        "Agree data models with machine builders at purchase",
      ],
      [
        "Older PLCs and serial devices",
        "Protocol gateways at the edge, read-only",
        "Gateway lifecycle and support; no change to control logic",
      ],
      [
        "Machines with no network connection",
        "Retrofit sensors such as power, vibration or cycle counters",
        "Simple signals first; prove value before wider rollout",
      ],
      [
        "Manual or paper-based steps",
        "Digital capture by operators on tablets or HMIs",
        "Design with operators; keep entry quick",
      ],
    ],
  },
  {
    type: "paragraph",
    text: 'OEM-supplied cells are connected only with the machine builder\'s agreement, so warranties are not put at risk. Every plant-side change is scheduled within planned maintenance windows, with a tested rollback plan. Each connection still needs mapping to the canonical model: "connect once" means one integration to the Harness instead of many to other systems, not zero effort.',
  },
  {
    type: "heading",
    text: "Data: one model, history and quality",
  },
  {
    type: "paragraph",
    text: "Real-time connection is the easy part. A shared meaning, a reliable history and trusted quality are what make the replica usable.",
  },
  {
    type: "listItem",
    text: "Built from established object models rather than invented from scratch: ISA-95 / IEC 62264 for enterprise-to-plant exchange, ISA-88 for batch, the Asset Administration Shell for equipment, and the Common Information Model (IEC 61968 and 61970) for utilities. A knowledge graph links these to customers, orders and suppliers, which asset-centric standards do not cover.",
    lead: "One canonical model, many views.",
  },
  {
    type: "listItem",
    text: "Each domain has an owner, a golden record, cross-reference identifiers and survivorship rules. One pump may carry an asset tag, a serial number, an Asset Administration Shell ID and an ERP equipment number; the Harness resolves them to one identity.",
    lead: "Master data by domain.",
  },
  {
    type: "listItem",
    text: "History lives in historians and time-series stores, a lakehouse for analytics and AI, and a context graph. The lakehouse is a governed consumer of the same model, so history and real time share one meaning.",
    lead: "The namespace carries state; it does not store it.",
  },
  {
    type: "listItem",
    text: 'Every event and interface has a data contract and a registered schema with versioning rules. This keeps "connect once" working through upgrades.',
    lead: "Contracts and versioning.",
  },
  {
    type: "listItem",
    text: "Quality is checked at the edge, at ingestion and by the domain owner. Lineage traces each KPI to its source signal. Clocks are synchronised, units standardised, and high-frequency signals aggregated at the edge.",
    lead: "Quality, lineage and time.",
  },
  {
    type: "listItem",
    text: "Data is classified, retained and kept in-region by policy, including rules on operator data agreed with employee representatives where required.",
    lead: "Classification and retention.",
  },
  {
    type: "heading",
    text: "The foundation for agentic AI",
  },
  {
    type: "paragraph",
    text: "AI agents need what the Harness provides: live events to react to, a shared model to reason over, and governed interfaces to act through. In the Harness, agents subscribe to the namespace, query the replica and history, and propose actions through the same interfaces people use. Their autonomy is set by risk tier.",
  },
  {
    type: "table",
    head: ["Risk tier", "Examples", "Agent autonomy"],
    rows: [
      [
        "Inform",
        "Summarise shift losses; flag a quality drift; draft a supplier query",
        "Acts freely; output reviewed by people",
      ],
      [
        "Recommend",
        "Propose a schedule change, a maintenance slot or a reorder",
        "A person approves before any system is updated",
      ],
      [
        "Act within limits",
        "Raise a purchase requisition or work order below set thresholds",
        "Business systems only, within limits, fully logged",
      ],
      [
        "Control layer",
        "Change a setpoint, recipe or machine state",
        "Not permitted; changes go through MES or SCADA with human approval and safety review",
      ],
    ],
  },
  {
    type: "paragraph",
    text: "Every agent action is traceable to the data it used and the person or policy that allowed it. That audit trail is what lets an enterprise scale AI without losing control.",
  },
  {
    type: "heading",
    text: "Industry applications",
  },
  {
    type: "table",
    head: ["Industry", "Plant and field systems", "Business systems", "First decisions improved"],
    rows: [
      [
        "Discrete manufacturing",
        "PLM, MES, robotics, PLCs, vision and quality systems",
        "ERP, SCM, CRM, service",
        "OEE losses and downtime reasons by shift; scrap and rework; changeover time; engineering changes reaching the line; order promising against live capacity",
      ],
      [
        "Process manufacturing",
        "DCS, SCADA, batch control, LIMS, historians",
        "ERP, quality, compliance, EHS",
        "First-pass yield; energy per unit; batch genealogy and release; deviation handling",
      ],
      [
        "Energy and utilities",
        "SCADA, protection relays, smart meters, GIS, outage management",
        "ERP, billing, asset management, customer systems",
        "Asset health and maintenance timing; outage impact on customers; capital planning",
      ],
      [
        "Metals, mining and steel",
        "Fleet telematics, PLCs, condition monitoring, process control",
        "ERP, maintenance, procurement",
        "Equipment availability; spares driven by live wear data; energy and yield per tonne",
      ],
    ],
  },
  {
    type: "paragraph",
    lead: "Regulated environments.",
    text: "In pharma, food and medical devices, MES, LIMS and batch records are validated systems. New data feeds are managed under GxP change control, and records must meet data integrity rules such as 21 CFR Part 11 and EU GMP Annex 11. The Harness reads from validated systems without altering them, and quality assurance signs off any interface that touches a regulated record.",
  },
  {
    type: "paragraph",
    text: "Across every industry, the first beneficiaries are usually shift supervisors, planners and maintenance teams, who see losses as they happen rather than in the next day's report.",
  },
  {
    type: "heading",
    text: "Business value",
  },
  {
    type: "paragraph",
    text: "The Harness pays back in two ways: better operating decisions in plants and the field, and a lower cost of every future change to the technology estate.",
  },
  {
    type: "table",
    head: ["Value area", "How the Harness delivers it", "Measure to baseline in phase 1"],
    rows: [
      [
        "Production performance",
        "Live loss and downtime reasons by line and shift",
        "OEE; unplanned downtime; schedule adherence",
      ],
      [
        "Quality and yield",
        "Process, machine and material data joined to quality results",
        "Scrap and rework; first-pass yield",
      ],
      [
        "Asset performance",
        "Live condition linked to maintenance, spares and finance",
        "Maintenance cost per asset; mean time between failures",
      ],
      [
        "Traceability and compliance",
        "Product, batch, machine and operator history linked through the model",
        "Time to complete a recall or audit trace",
      ],
      [
        "Energy and sustainability",
        "Metered energy tied to products, lines and shifts",
        "Energy per unit; Scope 1 and 2 emissions per unit",
      ],
      [
        "Lower cost of change",
        "Each new system connects once, to the Harness",
        "Interfaces retired; cost and time per new integration",
      ],
      [
        "Smarter technology spend",
        "Purchases judged on fit with the Harness",
        "Overlapping applications retired; licence savings",
      ],
      ["AI at scale", "Contextualised, governed data and interfaces for agents", "Time from AI idea to production use"],
    ],
  },
  {
    type: "callout",
    lead: "Illustrative example.",
    text: "A composite for illustration, not measured results. A four-plant discrete manufacturer pilots the Harness on one packaging line. Line PLCs connect through an edge gateway, read-only. MES downtime codes and ERP order data are mapped to the canonical model. Supervisors see downtime reasons by shift in near real time, and the top loss causes are tackled during the shift. The gate to scale-up is passed only if the line beats the baseline set in phase 1, on measures the plant agreed in advance.",
  },
  {
    type: "paragraph",
    lead: "Sustainability and product data.",
    text: "Live meter data gives energy and emissions per unit rather than annual estimates, supporting CSRD and similar disclosure rules. The Asset Administration Shell is also a natural fit for the EU Digital Product Passport, which will require structured product data to be shared across the supply chain.",
  },
  {
    type: "heading",
    text: "Operating the Harness: people, ownership and funding",
  },
  {
    type: "paragraph",
    text: "The Harness is a business transformation, not only a technology project. It is proven when people change how they decide, not when systems connect.",
  },
  {
    type: "paragraph",
    text: "One executive is accountable for the Harness, usually the COO or a Chief Digital Officer, with the CIO accountable for its technology. Neither IT nor operations can own it alone.",
  },
  {
    type: "table",
    head: ["Activity", "Harness owner", "CIO", "Site leadership", "Data owners", "OT security"],
    rows: [
      ["Set priorities and fund value streams", "A", "C", "C", "I", "I"],
      ["Architecture, standards and platforms", "C", "A", "C", "C", "C"],
      ["Canonical model and master data", "I", "C", "C", "A", "I"],
      ["Plant-side changes and production risk", "I", "C", "A", "I", "C"],
      ["OT security zones and access", "I", "C", "C", "I", "A"],
      ["Adoption and benefits tracking", "A", "I", "R", "I", "I"],
    ],
  },
  {
    type: "note",
    text: "A = accountable, R = responsible, C = consulted, I = informed.",
  },
  {
    type: "columns",
    items: [
      {
        title: "New roles",
        text: "A **plant Harness owner** at each site; **IT/OT engineers** grown by cross-training controls and integration staff; and **namespace and data product managers** who run the shared model like a product.",
      },
      {
        title: "Funding",
        text: "The foundation (model, namespace, security, platforms) is funded centrally as an enterprise asset. Each use case is funded by the value stream that benefits, against its own business case.",
      },
      {
        title: "Adoption",
        text: "Every phase includes training, redesigned shift routines and dashboards built with users. Works councils or unions are consulted early on operator data, which is used to improve processes, not to monitor individuals.",
      },
    ],
  },
  {
    type: "paragraph",
    text: "The Harness also needs round-the-clock support with plant-grade service levels for edge gateways, brokers and interfaces. The support model, whether in-house, partner-led or hybrid, is agreed before scale-up.",
  },
  {
    type: "heading",
    text: "Roadmap: making it achievable",
  },
  {
    type: "paragraph",
    text: "The Harness is built in four gated phases, starting with a single production line, so investment follows proven value rather than one large programme.",
  },
  {
    type: "figure",
    src: "/insights/harness/roadmap.webp",
    width: 1520,
    height: 472,
    alt: "Four phases on a timeline. Assess and design: map the IT and OT estate, baseline the measures, choose the pilot line. Pilot one line: read-only connections, losses seen by shift, pass criteria agreed. Scale across sites: roll out site by site, add value streams, retire old interfaces. Run on the replica: plan on live data, simulation and AI agents, adoption measured. Gates between phases: design approved, value proven, ready to run.",
    label: "Figure 2",
    caption: "Start with one line, prove value, then scale.",
  },
  {
    type: "table",
    head: ["Phase", "Indicative duration", "Client effort"],
    rows: [
      ["1. Assess and design", "6 weeks", "Part-time leads from IT, operations and the pilot plant"],
      ["2. Pilot one line", "90 to 120 days", "2 to 3 people, including a plant sponsor and a controls engineer"],
      ["3. Scale across sites", "3 to 6 months per site", "Site Harness owner and domain data owners"],
      ["4. Run on the replica", "Ongoing", "Harness product team"],
    ],
  },
  {
    type: "paragraph",
    lead: "The pilot is deliberately small.",
    text: "It covers one line, uses read-only connections and makes no change to control logic. A typical first use case is loss and downtime visibility by shift, or one quality and genealogy loop. Plant leadership agrees the pass criteria in advance and any cutover happens in a planned maintenance window. Existing systems stay in place and are replaced only at end of life, with replacements chosen to be Harness-ready. Many pilots run on existing ERP, MES and cloud licences, with new spend limited to edge gateways and a broker.",
  },
  {
    type: "heading",
    text: "Risks and governance",
  },
  {
    type: "table",
    head: ["Risk", "What it looks like", "How to manage it"],
    rows: [
      [
        "Disruption to production",
        "A line stops after a plant-side change",
        "Read-only first; changes only in planned windows; rollback plan per site; no control commands from IT",
      ],
      [
        "Split IT and OT ownership",
        "Each side assumes the other owns the Harness",
        "One accountable executive, a clear RACI and a shared budget line",
      ],
      [
        "Weak master data",
        "The replica inherits inconsistent definitions",
        "Domain data owners, golden records and quality measures from phase 1",
      ],
      [
        "OT security exposure",
        "New connections open new attack paths",
        "Zones and conduits, industrial DMZ, read-only by default, identity for every device, continuous monitoring",
      ],
      [
        "Regulatory non-compliance",
        "A new feed affects a validated system or breaches a security rule",
        "QA sign-off for regulated interfaces; mapping to applicable rules",
      ],
      [
        "Vendor lock-in",
        "One platform vendor becomes the Harness",
        "Open standards, an enterprise-owned model and namespace, and an exit plan for each platform",
      ],
      [
        "Scope creep",
        "The programme tries to model everything at once",
        "Start with one line; business case and exit criteria at every gate",
      ],
    ],
  },
  {
    type: "paragraph",
    text: "A joint IT and OT **Harness Design Authority**, drawing on enterprise and data architecture, controls engineering, security, quality and site operations, makes sure every new system is Harness-ready. It owns the principles and approved standards, the canonical model and event catalogue with versioning rules, Harness-readiness criteria in every major purchase, a dispensation process for justified exceptions, and conformance reviews at each roadmap gate.",
  },
  {
    type: "heading",
    text: "Readiness checklist",
  },
  {
    type: "paragraph",
    text: "Gaps on several of these questions, or a major system decision coming soon, suggest that an assessment is the right first step.",
  },
  {
    type: "listItem",
    text: "Is one executive accountable for connecting IT and OT?",
    n: 1,
  },
  {
    type: "listItem",
    text: "Do you have an up-to-date map of your IT and OT systems and the interfaces between them?",
    n: 2,
  },
  {
    type: "listItem",
    text: "Do product, asset and customer master data have named owners?",
    n: 3,
  },
  {
    type: "listItem",
    text: "Can you trace a finished product to its batch, machine and materials within hours?",
    n: 4,
  },
  {
    type: "listItem",
    text: "Do shift supervisors see losses during the shift rather than the next day?",
    n: 5,
  },
  {
    type: "listItem",
    text: "Are your plant networks segmented, with a defined industrial DMZ?",
    n: 6,
  },
  {
    type: "listItem",
    text: "Do new technology purchases have to meet common integration standards?",
    n: 7,
  },
  {
    type: "listItem",
    text: "Is your next major ERP, MES or SCADA decision within the next three years?",
    n: 8,
  },
  {
    type: "listItem",
    text: "Do you have people who understand both control systems and enterprise integration?",
    n: 9,
  },
  {
    type: "listItem",
    text: "Is your AI programme slowed by data access and preparation?",
    n: 10,
  },
  {
    type: "heading",
    text: "Conclusion: the next purchase decides",
  },
  {
    type: "paragraph",
    text: "Enterprises no longer need to accept a fragmented estate as the price of growth. The question for leadership is whether the next ERP, MES or SCADA purchase will fit a Harness, or add another island.",
  },
  {
    type: "paragraph",
    text: "In2IT EBS helps enterprises make that shift. Our depth in enterprise applications anchors the Harness in how orders, finance and supply chains actually run; our data, AI, cloud and security practices supply the rest of the stack. We design around open standards and the platforms a client already owns, work brownfield-first within production calendars and validation rules, and hand over a Harness that the client owns and can run.",
  },
  {
    type: "paragraph",
    text: "Our advisory services start with a fixed-fee, six-week **Harness Readiness Assessment**: a map of the current estate, a readiness score, a target design, the first pilot line chosen with plant leadership, and a business case for the board. We are also inviting a small number of enterprises to join as** Harness pilot partners **and help shape the published reference design.",
  },
  {
    type: "heading",
    text: "Standards referenced",
    level: 3,
  },
  {
    type: "note",
    text: "ISA-95 / IEC 62264 (enterprise-control integration) · ISA-88 (batch control) · ISO 23247 (digital twin framework for manufacturing) · IEC 63278-1 (Asset Administration Shell) · IEC 61968/61970 (Common Information Model) · OPC UA · MQTT and Sparkplug · ISA/IEC 62443 (industrial automation and control systems security) · NIST SP 800-82 Rev. 3 (OT security) · IEC 61511 (functional safety).",
  },
  {
    type: "heading",
    text: "Sources",
    level: 3,
  },
  {
    type: "note",
    text: "International Society of Automation, ISA-95 Standard and ISA/IEC 62443 Series of Standards. NIST, SP 800-82 Rev. 3, Guide to Operational Technology Security, September 2023. BSI, ISO 23247-2 Digital twin framework for manufacturing: reference architecture, 2021. IEC, IEC 63278-1:2023 Asset Administration Shell.",
  },
];
