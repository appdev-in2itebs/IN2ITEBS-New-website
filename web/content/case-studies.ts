import type { DiagramSlot } from "@/components/explainers/explainer";
import { EXPLAINERS } from "./explainers";
/** Case studies — Content Blueprint §10.2 + Deck 2 slides 51-62.
 *  Named studies are publishable; anonymised stay anonymised (no client name/logo). */

import { namedCaseStudiesApproved } from "./compliance";
import type { Metric } from "./evidence";
import { caseStudies2026 } from "./case-studies-2026";

/**
 * The engagement's SAP path, as the /our-work/ filter offers it. "S/4HANA" is a conversion or
 * implementation outside RISE and GROW; "SuccessFactors" is an HR programme with no ERP move.
 */
export type SapPath = "GROW" | "RISE" | "S/4HANA" | "ECC" | "AMS" | "SuccessFactors" | "Other";

export interface CaseStudy {
  slug: string;
  client: string; // display name (anonymised label if not named)
  named: boolean;
  logo?: string | null; // /logos/clients/* when named + available
  industry: string; // matches an industry name/sector
  sapPath: SapPath;
  featuredSolution: string;
  /** Workforce size where the client told us; left out rather than guessed. */
  employees?: string;
  region: string;
  /** Region pages this study belongs on (content/regions.ts), when `region` does not name the country. */
  markets?: import("./regions").RegionCode[];
  scenario: string;
  summary?: string; // ≤155 characters, used as the page meta description (named studies only)
  /**
   * The <title> tag, where the client label is too long for one.
   *
   * "A multinational beverage bottling group, South Asia and Africa" is a good H1 and a 74-
   * character title tag. The label stays where it works; this carries the searchable form, which
   * is keyword-led because nobody searches for an anonymised label. Keep it under 48 characters:
   * the brand suffix adds 12.
   */
  metaTitle?: string;
  /** Hero image path under /public/hero/ for the case study subpage */
  heroImage?: string;
  /**
   * Quantified outcomes, with their provenance.
   *
   * A number only belongs here when we can say what it is a number OF, over what WINDOW, and WHO
   * measured it. If any of those is missing the number does not become a metric — it stays in the
   * prose as a claim, and `UNPROVENANCED` in content/evidence.ts names it so the gap is a list
   * somebody can close rather than a thing nobody notices.
   *
   * An empty `metrics` is a perfectly good case study. Several of the strongest ones here publish
   * no percentage at all, because the evidence is a purchase-order register and a register proves
   * duration and breadth rather than business outcomes. Do not add outcome claims to strengthen a
   * study — the duration is the claim.
   */
  metrics?: Metric[];
  /** A full-width diagram shown after the challenge. `src` is a file in /public/diagrams/. */
  diagram?: DiagramSlot;
  /**
   * What this study looks like before the client has agreed to be named.
   *
   * Swapping the `client` field alone does NOT anonymise anything: "the 930 km Mombasa–Kisumu
   * mainline" is one railway, and "PepsiCo's second-largest bottling franchisee outside the United
   * States" is one company. Pseudo-anonymisation a reader can reverse in a single search is worse
   * than naming, because it discloses the client anyway while signalling that we believed we were
   * hiding them.
   *
   * So every field carrying an identifying detail is overridden here, not just the name. A test in
   * tests/metadata.test.ts fails the build if a client name or an identifying token leaks into the
   * anonymised output.
   */
  anonymous?: {
    /** The URL this study uses while anonymous. A slug like "tgnpdcl" names the client. */
    slug: string;
    client: string;
    scenario?: string;
    summary?: string;
    region?: string;
    differentiator?: string;
    featuredSolution?: string;
    metaTitle?: string;
    /** Scale and headcount are dropped while anonymous unless given here: exact counts identify. */
    scale?: string;
    employees?: string;
  };
  benefits: string[];
  solution: string[];
  differentiator: string;
  outcome?: string;
  /** When the work ran, as the Case Study Library states it ("Six weeks, completed"). */
  timeline?: string;
  /** Scale beyond headcount ("19 legal entities in six countries"). */
  scale?: string;
  /**
   * Publish this study anonymously (its `anonymous` block), or not at all if it has none.
   * Owner, 14 Dec 2026: every client the library names is named, and he will list any that must
   * not be. Set this on those.
   */
  withhold?: boolean;
  /** For an account story: one chapter per engagement, in order. */
  chapters?: { title: string; when?: string; body: string }[];
}

export const caseStudies: CaseStudy[] = [
  {
    // Named from the Case Study Library, Dec 2026 v10 (INF-03). The library describes S/4HANA Cloud
    // without saying GROW, so the GROW label is dropped until confirmed.
    slug: "nippon-koei-india",
    anonymous: {
      slug: "global-engineering-consultancy",
      client: "An engineering consultancy, India",
      scenario:
        "The Indian arm of an international engineering consultancy for infrastructure, power and urban projects ran siloed processes on a legacy SAP ECC system that could not keep up with a growing project portfolio, with manual HR processes beside it.",
      summary:
        "S/4HANA Cloud, SuccessFactors and Sales Cloud for an engineering consultancy in India, live in 2023 and supported since.",
      region: "India",
    },
    client: "Nippon Koei India",
    named: true,
    // Owner, 26 Dec 2026: do not name this client.
    withhold: true,
    industry: "Real estate and infrastructure",
    sapPath: "S/4HANA",
    featuredSolution: "SAP S/4HANA Cloud, SuccessFactors and Sales Cloud, then support",
    employees: "1,000+ in India",
    region: "India",
    timeline: "Live 2023; support on a 12-month term",
    scenario:
      "Nippon Koei India is part of Japan's Nippon Koei group, which has spent 80 years planning, designing and supervising infrastructure projects for funders such as JICA, the World Bank and ADB. In India it ran on a legacy SAP ECC system that could not keep up with a growing project portfolio. Finance and project progress were hard to see, and HR work was manual.",
    summary:
      "SAP S/4HANA Cloud, SuccessFactors and Sales Cloud for Nippon Koei India, live in 2023 and supported by the same team since.",
    benefits: [
      "S/4HANA Cloud on SAP Activate: finance, sales, materials and projects, with WBS structures, budgets and progress-based billing",
      "SAP Sales Cloud, linking leads and opportunities to invoices",
      "SAP BTP and Integration Suite for approval workflows, Fiori apps and interfaces to legacy applications, banks and TDS portals",
      "SuccessFactors: Employee Central, Recruiting and Onboarding, Performance, Learning and Succession",
      "L1 to L3 support for all three products, fully offshore, with weekly, monthly and quarterly reviews",
    ],
    solution: ["S/4HANA Cloud: FI, SD, MM, PS", "SAP Sales Cloud (C4C)", "BTP and Integration Suite", "SuccessFactors"],
    differentiator:
      "The client's support desk is staffed by the consultants who implemented S/4HANA Cloud, SuccessFactors and Sales Cloud.",
    outcome:
      "The legacy ECC system is retired. Sales, projects, finance and HR run on one cloud system, project budgets are checked as costs are booked, and invoices follow project milestones with GST and TDS applied.",
  },
  {
    /**
     * Our first European reference, and the only study here where the assessment IS the
     * engagement — no migration followed it in scope. That makes it the natural companion to
     * /services/ecc-prism/ and the clearest statement that we sell the thinking on its own.
     *
     * ── ON THE ANONYMISATION ─────────────────────────────────────────────────────────────────
     * The Managing Director asked to keep Belgium and the telecom sector, which narrows this a
     * long way: a B2B ICT arm of a Belgian telecoms operator is close to a single company. Three
     * details are therefore withheld rather than reworded, because together they would make the
     * sector-and-region framing decorative: the parent group, its stock listing, and the revenue
     * figure. What is kept is operational scale — headcount and contract volume — which carries
     * the credibility without being the fingerprint.
     */
    slug: "proximus-nxt",
    heroImage: "/hero/case-study-b2b-ict-operator-belgium.webp",
    anonymous: {
      slug: "b2b-ict-operator-belgium",
      client: "A B2B ICT services operator, Belgium",
      scenario:
        "The IT services arm of a Belgian telecommunications operator had run a heavily customised SAP ECC system for about fifteen years. ECC moves into extended maintenance from 2028, and the business had moved to managed services, subscriptions and pay-as-you-use billing that the system was never built for. Before committing to a build, it wanted to know whether SAP S/4HANA Public Cloud could run the whole business.",
      summary:
        "A Belgian IT services operator tested more than 700 requirements against S/4HANA Public Cloud and found most of them met by the standard.",
      region: "Belgium, scaling to the Benelux",
    },
    client: "Proximus NXT IT",
    named: true,
    industry: "Technology & Telecom",
    sapPath: "GROW",
    featuredSolution: "S/4HANA Public Cloud discovery assessment and proof of concept",
    employees: "800+",
    region: "Belgium, scaling to the Benelux",
    scenario:
      "Proximus NXT IT, the IT services subsidiary of the Proximus Group, had run a heavily customised SAP ECC system for about fifteen years. ECC moves into extended maintenance from 2028, and the business had moved to managed services, subscriptions and pay-as-you-use billing that the system was never built for. Before committing to a build, it wanted to know whether SAP S/4HANA Public Cloud could run the whole business.",
    summary:
      "Proximus NXT IT tested more than 700 requirements against S/4HANA Public Cloud before committing to a build, and found most of them met by the standard.",
    /**
     * The first case study with its figures sourced. Both come from the assessment's own record —
     * the requirement log and the effort plan — which is why they can state what they are numbers
     * of. Neither is an outcome: this engagement produced a decision, not a running system, and
     * saying so is what makes the two figures worth reading. See content/evidence.ts.
     */
    metrics: [
      {
        value: "70–75%",
        of: "More than 700 catalogued requirements across finance, quote-to-bill and fulfilment",
        window: "The fit-to-standard assessment, tested requirement by requirement",
        attribution: "measured-by-us",
        excludes: "Requirements the client withdrew during the workshops, which were logged and not counted either way",
      },
      {
        value: "30–35%",
        of: "The design-and-test effort in the implementation plan, against the same plan without a mapped integration architecture",
        window: "Planned effort for the build, which had not started when the assessment ended",
        attribution: "our-estimate",
      },
    ],
    benefits: [
      "Most requirements were already met by the standard system, which settled whether a public cloud build was viable",
      "A mapped integration architecture took a large share of design and test effort out of the plan",
      "A clean core confirmed, with no changes to the standard, so the system can take SAP's regular upgrades",
      "Quote-to-bill standardised across subscription and pay-as-you-use models, replacing spreadsheet and low-code workarounds",
      "A phased roadmap ready for implementation, with an effort and cost baseline for the business case",
    ],
    solution: [
      "Fit-to-standard, Show and Tell and Golden Flow workshops for every business scenario",
      "Every deviation from the standard challenged and logged",
      "Solution Order modelling tested in the proof of concept",
      "Baselined migration objects, target integration architecture and security controls",
      "Outcome-based fixed-price delivery model with KPIs and governance",
      "About 30,000 active contracts in scope",
    ],
    differentiator:
      "Every requirement was tested against the standard system in workshops, and every deviation was challenged and logged before any design work began. The fit came back as a measured figure the business case could use.",
    outcome:
      "The assessment ended with a decision to adopt the standard in phases, against a known effort and cost baseline.",
  },
  {
    slug: "tgnpdcl",
    heroImage: "/hero/case-study-state-power-distribution-south-india.webp",
    anonymous: {
      slug: "state-power-distribution-south-india",
      metaTitle: "SAP ECC to RISE for a power utility",
      client: "A state power distribution utility, southern India",
      scenario:
        "A state-owned electricity distribution utility needed to move its SAP ECC system, already running on HANA, to RISE with SAP S/4HANA in phases. Operations could not stop, data had to arrive intact, and the new system had to exchange data with non-SAP systems for billing, GIS and attendance.",
      summary:
        "A state electricity distribution utility is moving its SAP ERP from ECC to RISE with S/4HANA in phases, with core ERP already live.",
      region: "Southern India",
    },
    client: "TGNPDCL",
    named: true,
    // Library v10: reference not cleared. Owner, 16 Dec 2026: do not name it.
    withhold: true,
    industry: "Energy & Utilities",
    sapPath: "RISE",
    featuredSolution: "SAP ECC to RISE with SAP S/4HANA, private edition",
    employees: "19,000+",
    region: "Telangana, India",
    scenario:
      "TGNPDCL, the northern power distribution company of Telangana, serves 18 districts. Its SAP ECC 6.0 on HANA had to move to RISE with SAP S/4HANA without disrupting operations, keep its data intact, and exchange data with non-SAP systems such as energy billing, GIS, attendance and SMS.",
    summary:
      "TGNPDCL's SAP ECC estate moved to RISE with SAP S/4HANA in phases: core ERP is live, with integration, workflow and reporting phases under way.",
    benefits: [
      "Phase I: SAP ECC 6.0 EHP8 on HANA converted to RISE with SAP S/4HANA, private edition, with new development, quality and production landscapes; go-live and post-go-live support completed",
      "Phase II: interfaces to non-SAP systems through SAP Integration Suite, with the first live and the rest in user acceptance testing",
      "Phase III, in progress: custom workflows, Fiori apps and BW/4HANA reporting",
      "About 12 consultants, on site and offshore",
    ],
    solution: [
      "RISE with SAP S/4HANA, private edition",
      "PS, MM, PM, HCM",
      "SAP Integration Suite",
      "Fiori and custom workflows",
      "BW/4HANA",
    ],
    differentiator:
      "The migration runs in phases with sign-off at each gate and validation checks on every data load. The cutover was rehearsed, and the utility's IT team has worked alongside ours from the start.",
    timeline: "Agreement December 2024; Phase I live, Phases II and III in progress",
    scale: "RISE subscriptions for 1,001 ERP, 13,500 HCM and 19,500 payroll users",
    outcome:
      "Core ERP has run on RISE with SAP S/4HANA since the Phase I go-live, and the integration, workflow and reporting phases are being built on it.",
  },
  {
    slug: "wipro-infrastructure-engineering",
    heroImage: "/hero/case-study-industrial-engineering-manufacturer-india.webp",
    anonymous: {
      slug: "industrial-engineering-manufacturer-india",
      client: "An industrial engineering manufacturer, India",
      scenario:
        "An industrial engineering business spanning hydraulics, industrial automation, aerospace, water treatment and additive manufacturing. Brownfield migration to S/4HANA 2022 on RISE with SAP (Azure), end to end in five months.",
      summary:
        "An industrial engineering manufacturer moved to S/4HANA 2022 on RISE with SAP (Azure) in a five-month brownfield migration across four continents.",
      region: "Manufacturing sites across four continents",
    },
    client: "Wipro Infrastructure Engineering",
    named: true,
    industry: "Metals, Mining & Heavy Engineering",
    sapPath: "RISE",
    featuredSolution: "SAP ECC to S/4HANA on RISE with SAP (Azure)",
    employees: "5,000+",
    region: "More than 20 plants on four continents",
    scenario:
      "Wipro Infrastructure Engineering, part of Wipro Enterprises, is an industrial engineering business in hydraulics, industrial automation, aerospace, water treatment and additive manufacturing, with more than 20 plants on four continents. It needed to move from SAP ECC to S/4HANA 2022 on RISE with SAP while those plants kept running.",
    summary:
      "Wipro Infrastructure Engineering moved from SAP ECC to S/4HANA 2022 on RISE with SAP on Azure, a brownfield migration completed in five months.",
    benefits: [
      "Domestic and export sourcing and procurement on one process",
      "Traceability for recall management and compliance",
      "Demand forecasting and supply chain planning in S/4HANA",
      "Quality control set up to cut rejections and the cost of quality",
    ],
    solution: [
      "S/4HANA 2022",
      "RISE Private Cloud (Azure)",
      "Brownfield conversion",
      "Quality, Production, MM, SD",
      "Five months",
    ],
    differentiator:
      "Landscape design, sizing and the technical migration were planned around plants on four continents, and the cutover ran to plan.",
  },
  {
    slug: "waycool-foods",
    heroImage: "/hero/case-study-agri-commerce-distribution-india.webp",
    anonymous: {
      slug: "agri-commerce-distribution-india",
      metaTitle: "SAP for an agri-commerce distributor",
      client: "An agri-commerce and food distribution business, India",
      scenario:
        "An Indian agri-commerce business running a soil-to-sale supply chain needed to move its SAP S/4HANA system to RISE with SAP on Azure without disrupting it.",
      summary: "An Indian agri-commerce business moved its SAP S/4HANA system to RISE with SAP on Microsoft Azure.",
      region: "India",
    },
    client: "WayCool Foods",
    named: true,
    industry: "FMCG / Food & Beverages",
    sapPath: "RISE",
    featuredSolution: "SAP S/4HANA moved to RISE with SAP on Microsoft Azure",
    employees: "5,000+",
    region: "India",
    scenario:
      "WayCool runs a soil-to-sale supply chain for fresh produce, staples and dairy, with consumer brands including Madhuram, KitchenJi, L'exotique and Freshey's. It needed to move its SAP S/4HANA system to RISE with SAP on Azure without disrupting that supply chain.",
    summary:
      "WayCool's SAP S/4HANA system moved to RISE with SAP on Microsoft Azure, with landscape design, sizing, migration and support after the move.",
    benefits: [
      "Landscape design and sizing for RISE with SAP on Azure",
      "The technical migration",
      "Technical and functional support after the move",
    ],
    solution: ["RISE with SAP", "SAP S/4HANA", "Microsoft Azure", "Landscape design and sizing"],
    differentiator: "The same team handled landscape design, sizing, the migration and support afterwards.",
    outcome: "WayCool runs on RISE with SAP on Azure, with system performance tuned after the move.",
  },
  {
    slug: "vahdam-india",
    heroImage: "/hero/case-study-direct-to-consumer-wellness-brand-india.webp",
    anonymous: {
      slug: "direct-to-consumer-wellness-brand-india",
      client: "A direct-to-consumer wellness brand, India",
      scenario:
        "A homegrown wellness brand selling Indian teas and superfoods directly to consumers in more than a hundred countries needed one cloud platform for procurement, manufacturing, finance and sales across two legal entities.",
      summary:
        "A digital-first Indian tea and superfoods brand runs on SAP S/4HANA Cloud Public Edition, with the same partner supporting it since 2023.",
      region: "India and the USA",
    },
    client: "VAHDAM India",
    named: true,
    industry: "FMCG / Food & Beverages",
    sapPath: "GROW",
    featuredSolution: "GROW with SAP",
    employees: "100+",
    region: "India and the USA",
    scenario:
      "VAHDAM is an online-first tea brand that sources from more than 150 plantations and sells to consumers in 130 countries. Growth needed one platform for procurement, manufacturing, finance and B2B and B2C sales, with two legal entities, in India and the USA, on one cloud core and financial close under both IFRS and US GAAP.",
    summary:
      "SAP S/4HANA Cloud Public Edition for VAHDAM's entities in India and the USA, with the same partner running it since 2023.",
    benefits: [
      "Procurement, manufacturing, finance and sales on one system",
      "Capacity planning for people and machines",
      "Integrated with GSP, Amazon and Shopify, with orders reconciled in one place",
      "Automated e-invoicing, e-way billing and banking processes",
    ],
    solution: [
      "GROW with SAP S/4HANA",
      "Sourcing & Procurement",
      "Sales",
      "Manufacturing",
      "FICO · SD · MM · ABAP · CPI · BASIS",
    ],
    differentiator:
      "The team that implemented the system in 2022 still supports it, covering finance, BTP extensions and security, with cover at month-end and on Saturdays.",
    timeline: "Ordered April 2022; support since June 2023, renewed each January since 2024",
    outcome:
      "One platform for procurement, manufacturing, finance and sales, financial close under IFRS and US GAAP for both entities, and an 18% reduction in manpower cost. Support has been renewed every year since 2024.",
  },
  {
    slug: "triveni-turbines",
    heroImage: "/hero/case-study-industrial-turbine-manufacturer-india.webp",
    anonymous: {
      slug: "industrial-turbine-manufacturer-india",
      client: "An industrial turbine manufacturer, India",
      scenario:
        "An original equipment manufacturer of industrial steam turbines serving power generation across sugar, steel, distillery, biomass, pulp and paper, palm oil, independent power and chemicals. Brownfield migration to RISE with SAP on Azure in five months.",
      summary:
        "An industrial steam turbine manufacturer moved from SAP ECC to S/4HANA on RISE with SAP (Azure), live in 16 weeks.",
      region: "Exporting worldwide",
    },
    client: "Triveni Turbine",
    named: true,
    industry: "Metals, Mining & Heavy Engineering",
    sapPath: "RISE",
    featuredSolution: "SAP ECC to S/4HANA on RISE with SAP (Azure)",
    employees: "1,000+",
    region: "India, with customers in 80+ countries",
    scenario:
      "Triveni Turbine makes steam turbines of up to 100 MW for power generation in more than 20 industries, with customers in over 80 countries. Domestic and export orders needed one controlled sourcing process, new products and alternate BOMs for interchangeable parts needed tighter control with recall traceability, and planning, quality and maintenance had to carry over intact to S/4HANA.",
    summary: "Triveni Turbine moved from SAP ECC to S/4HANA 2022 on RISE with SAP (Azure), live in 16 weeks.",
    benefits: [
      "Domestic and export procurement on one controlled process",
      "Parts traceability for recall management",
      "Demand and supply planning carried over to S/4HANA",
      "Equipment performance data available to production planning",
    ],
    solution: [
      "S/4HANA 2022",
      "RISE Private Cloud (Azure)",
      "Brownfield conversion",
      "Quality, Production, PP, MM, SD",
    ],
    differentiator: "One team handled the functional scope, the technical conversion and the move to Azure.",
    timeline: "16 weeks plus four weeks of hypercare; live September 2023",
    outcome: "Live on RISE with SAP on Azure within 16 weeks, followed by four weeks of hypercare.",
  },
  {
    slug: "kenya-railways",
    heroImage: "/hero/case-study-state-railway-operator-east-africa.webp",
    anonymous: {
      slug: "state-railway-operator-east-africa",
      metaTitle: "SAP for a national railway operator",
      client: "A state-owned national railway operator, East Africa",
      scenario:
        "A state corporation under a national ministry of transport, operating a mainline of roughly nine hundred kilometres within a network of several thousand. A ten-month fresh implementation moved the business from legacy systems to SAP ECC.",
      summary:
        "A state-owned East African railway operator moved from legacy systems to SAP in a ten-month fresh implementation.",
      region: "East Africa",
    },
    client: "Kenya Railways",
    named: true,
    industry: "Government & Public Enterprises (PSUs)",
    sapPath: "ECC",
    featuredSolution: "SAP ECC 6.0, implemented from legacy systems",
    employees: "3,000+",
    region: "Kenya and East Africa",
    scenario:
      "Kenya Railways is a State Corporation under the Ministry of Transport, set up in 1978. It runs the 930 km Mombasa to Kisumu mainline within a 2,778 km network that links to Tanzania and Uganda. Its legacy systems could not support transport management across that network, and it needed processes for finance, procurement, sales and HR that meet government rules.",
    summary:
      "Kenya Railways moved from legacy systems to SAP ECC 6.0 in a ten-month implementation covering finance, procurement, sales, production and HR.",
    benefits: [
      "Transport management on SAP across Kenya and East Africa",
      "Finance, procurement, sales and HR processes built for a government body",
      "SAP workflows that record every approval",
      "Inventory, procurement and distribution in one system",
    ],
    solution: [
      "SAP ECC 6.0",
      "Greenfield from legacy",
      "FI, MM, SD, PP, HR",
      "Ten months",
      "Reporting to the Ministry and the Treasury",
    ],
    differentiator:
      "Landscape design, sizing and the technical migration were planned for a national rail operator, with reporting to the Ministry and the Treasury.",
  },
  {
    // Case Study Library, Dec 2026 v5, FNB-04 (added 4 December 2026). The library's client quote is
    // left out: it says client quotes need the client's consent for each new use.
    slug: "devyani-food-industries-kenya",
    heroImage: "/hero/case-study-food-and-dairy-business-kenya.webp",
    anonymous: {
      slug: "food-and-dairy-business-kenya",
      metaTitle: "SAP ECC on Azure for a Kenyan food business",
      client: "The Kenyan food and dairy business of a multinational beverage group",
      scenario:
        "A Kenyan food, beverage and dairy business, part of a multinational group, needed its on-premise SAP ECC 6.0 production system moved to the cloud under a tight deadline.",
      summary:
        "A Kenyan food and dairy business moved its SAP ECC 6.0 production system from on-premise to Microsoft Azure in eight weeks.",
      region: "Kenya",
    },
    client: "Devyani Food Industries (K) Ltd",
    named: true,
    industry: "FMCG / Food & Beverages",
    sapPath: "ECC",
    featuredSolution: "SAP ECC 6.0 moved to Microsoft Azure, with support",
    region: "Kenya",
    metaTitle: "SAP ECC on Azure for Devyani Food, Kenya",
    scenario:
      "Devyani Food Industries (K) Ltd is part of RJ Corp, with businesses in beverages, quick-service restaurants, ice cream and dairy, including the Daima dairy brand in Kenya. Its SAP ECC 6.0 production system had to move from its own servers to the cloud on a tight deadline. At the same time, products close to their sell-by date needed to move faster, and stock sat idle against orders that were not moving.",
    summary:
      "Devyani Food Industries, Kenya, moved its SAP ECC 6.0 production system from on-premise to Microsoft Azure in eight weeks, with ongoing support.",
    benefits: [
      "Migration to Azure completed in eight weeks",
      "SAP running on Microsoft Azure, with ongoing support",
      "First-in, first-out stock delivery, so older stock ships first",
      "A simpler sales process that handles larger data volumes",
    ],
    solution: [
      "SAP ECC 6.0 lift-and-shift to Microsoft Azure",
      "FIFO stock delivery to SAP standard",
      "Available-to-promise checks across customers",
      "Asset sale process in SD",
      "Ongoing SD, logistics and planning support",
    ],
    differentiator: "The technical move came with functional work in sales and distribution, logistics and planning.",
  },
  {
    slug: "aptransco",
    heroImage: "/hero/case-study-state-power-transmission-south-india.webp",
    anonymous: {
      slug: "state-power-transmission-south-india",
      metaTitle: "SAP for a power transmission utility",
      client: "A state power transmission utility, southern India",
      scenario:
        "A state electricity transmission corporation needed its SAP estate kept stable under tight service levels, and its other applications and IT infrastructure run around the clock.",
      summary:
        "Three years of on-site SAP support for a state electricity transmission corporation, alongside a team running its other applications and IT infrastructure.",
      region: "Southern India",
    },
    client: "APTRANSCO",
    named: true,
    industry: "Government & Public Enterprises (PSUs)",
    sapPath: "AMS",
    featuredSolution: "SAP support on site, and application and infrastructure services",
    employees: "1,000+",
    region: "Andhra Pradesh, India",
    scenario:
      "APTRANSCO, the state transmission utility of Andhra Pradesh, runs the network that carries electricity across the state. It needed its SAP estate kept stable under tight service levels, and its other applications and IT infrastructure, including those at the State Load Despatch Centre, run around the clock.",
    summary:
      "Three years of on-site SAP support for APTRANSCO, alongside a 15-person team running its other applications and IT infrastructure since 2022.",
    benefits: [
      "An on-site SAP team of four functional and two technical consultants for three years",
      "Incident, problem and change management, and event monitoring to head off outages",
      "Custom Fiori and SAPUI5 apps, and SAP BW/BOBJ reporting",
      "Departmental and MIS applications in Java, .NET and Python, with ArcGIS asset mapping and R and Python models",
      "Server, database, network and security administration, with 24x7 cover for grid-operations applications",
    ],
    solution: [
      "SAP AMS: MM, PM, PS, SD, HCM, FICO",
      "GRC/Basis, BW/BOBJ, PI/PO, ABAP, Fiori",
      "Java, .NET, Python, ArcGIS, R",
      "Database, network and security administration",
    ],
    differentiator:
      "One partner runs SAP, the utility's other applications and its infrastructure, and reports on all three daily and monthly.",
    outcome:
      "Incident resolution time cut by 40% after changes to ticket management, fewer unplanned outages, stable applications at headquarters and the load despatch centre, and the applications contract extended beyond its first 36 months.",
    chapters: [
      {
        title: "SAP support on site",
        when: "Three years",
        body: "Four functional and two technical consultants on site, covering MM, PM, PS, SD, HCM and FICO, with GRC, Basis, BW/BOBJ, PI/PO, ABAP and Fiori. Incident, problem and change management under tight service levels, event monitoring, and custom Fiori and SAPUI5 apps.",
      },
      {
        title: "Applications and IT infrastructure",
        when: "Since 2022, extended beyond 36 months",
        body: "A 15-person team at APTRANSCO's headquarters in Vijayawada builds departmental and MIS applications in Java, .NET and Python, maps assets in ArcGIS, and runs servers, databases, networks and security, with 24x7 cover for the grid applications at the State Load Despatch Centre.",
      },
    ],
  },
  {
    slug: "delhi-transco",
    heroImage: "/hero/case-study-state-power-transmission-north-india.webp",
    anonymous: {
      slug: "state-power-transmission-north-india",
      metaTitle: "SAP for a state transmission utility",
      client: "A state power transmission utility, northern India",
      summary:
        "Annual maintenance support across a state transmission utility's SAP ERP estate — resolving downtime, automating legacy processes and keeping it running.",
      region: "Northern India",
    },
    client: "Delhi Transco Limited",
    named: true,
    industry: "Government & Public Enterprises (PSUs)",
    sapPath: "AMS",
    featuredSolution: "SAP AMS across modules",
    employees: "1,800+",
    region: "Delhi, India",
    scenario:
      "Delhi Transco Ltd, successor to the Delhi Vidyut Board, is the State Transmission Utility for the National Capital Territory. It runs the extra-high-voltage network and the State Load Despatch Centre. Its SAP system suffered frequent downtime and slow transactions, legacy processes needed automating, and processes had to keep up with changing regulations.",
    summary:
      "Annual SAP support for Delhi Transco across logistics, finance, contract accounting, HR and payroll, with workflow automation and Fiori enhancements.",
    benefits: [
      "Operations held to agreed service levels for critical business processes",
      "Workflows 30% faster after integration fixes and Fiori enhancements",
      "Fewer manual errors through workflow automation",
      "User adoption up 40% after a training programme",
    ],
    solution: [
      "SAP AMS across modules",
      "Workflow automation",
      "Fiori enhancements",
      "Regulatory compliance",
      "Training and adoption",
    ],
    differentiator:
      "One support team covers the utility's modules, including contract accounting (FICA), and adds training and change management to the support work.",
  },

  /* ------------------------------------------------------------------ written from purchase orders
   *
   * The four studies below were written from signed purchase orders and purchase-order registers,
   * not from another case study and not from a slide. Three rules were applied to them:
   *
   * 1. Every figure is one a document states. Where the documents prove duration and breadth rather
   *    than business outcome, there is no `outcome` — the duration IS the claim. Do not add
   *    percentages to strengthen these; there is nothing behind them.
   * 2. Varun Beverages is described as its register describes it (SuccessFactors, SAP HCM and
   *    statutory e-invoicing), not as "Ariba across 14 countries", and Welspun as retention across
   *    thirteen entities, not as an Analytics Cloud account. Both deck claims are unevidenced and
   *    are open questions with the client teams.
   * 3. CONSENT GATE — these four clients are named. Written consent covering the name, the figures
   *    and the logo is three separate permissions and is still outstanding for all four. Set
   *    `named: false` and remove `client` for any one not cleared before this goes live.
   *
   * Manipal Hospitals is deliberately NOT here. Its purchase order does not name the SuccessFactors
   * modules on its face, and the only copy available to fill the gap is generic sector writing. It
   * publishes when the scope annexure arrives, and not before.
   *
   * The NALCO entry below is the Plant Maintenance award. The 2017 "Nalco SAP Migration PO" is a
   * data centre hardware refresh awarded to In2IT Technologies Pvt. Ltd. — a different legal entity
   * — and must never be cited as an In2IT EBS SAP credential.
   */
  {
    slug: "welspun-group",
    heroImage: "/hero/case-study-diversified-manufacturing-group-india.webp",
    anonymous: {
      slug: "diversified-manufacturing-group-india",
      metaTitle: "SAP for a diversified manufacturer",
      client: "A diversified manufacturing group, India and overseas",
      scenario:
        "What began in May 2018 as two ABAP consultants on a data-entry automation project for a textiles business became, over seven years, eighty-nine purchase orders across thirteen companies within one diversified manufacturing group — each one a separate procurement process that could have gone elsewhere.",
      summary:
        "Seven years, thirteen companies within one manufacturing group and eighty-nine purchase orders — SuccessFactors, SAP support and specialist engineering.",
      region: "India and overseas",
    },
    client: "Welspun Group",
    named: true,
    diagram: EXPLAINERS["r1-welspun-account"],
    industry: "Metals, Mining & Heavy Engineering",
    sapPath: "AMS",
    featuredSolution: "SuccessFactors · SAP support · specialist engineering",
    employees: "25,000+",
    region: "India, the USA and Saudi Arabia",
    scenario:
      "In May 2018 we placed two ABAP consultants on a data-entry automation project in Welspun's textiles business. Over the next seven years the work grew to eighty-nine purchase orders across thirteen group companies, each placed through its own procurement process.",
    summary:
      "Seven years of SuccessFactors, SAP support and specialist engineers for thirteen Welspun group companies, across eighty-nine purchase orders.",
    benefits: [
      "SuccessFactors across the group: Employee Central, Recruiting, Onboarding and Offboarding, Performance and Goals, Compensation, Career Development and Succession, and Learning",
      "Workforce Analytics delivered across six companies in a single programme",
      "Annual support contracts with a committed quarterly allocation per entity, renewed each year",
      "SAP post-go-live operations support for the Advanced Textiles unit at Anjar on a twelve-month contract",
    ],
    solution: [
      "SuccessFactors implementation and managed support",
      "ABAP and integration specialists embedded in client teams",
      "SAP PI integration for the UK company",
      "SAP Cloud for Customer for the pipes business",
      "Application support for a digital visiting card application",
    ],
    differentiator:
      "Forty-five per cent of the work by value is specialists placed in the client's own teams, and thirty-one per cent is managed support.",
    chapters: [
      {
        title: "SuccessFactors across the group",
        body: "Recruiting, Onboarding, Performance & Goals, Learning, Compensation and Succession, linked to SAP Business Suite on HANA and to third-party systems. The client reports 99.9% completion on goal setting, mid-year reviews, annual assessment and compensation planning, and more than 800 spreadsheets taken out of HR.",
      },
      {
        title: "SAP Analytics Cloud",
        body: "Data from several business units brought into SAP Analytics Cloud, with live dashboards, executive KPIs, predictive forecasting and joined-up financial and operational planning across India, the USA and Saudi Arabia.",
      },
      {
        title: "SuccessFactors support",
        when: "April 2020 to September 2023",
        body: "L1 to L3 support for the modules we implemented, renewed each year through purchase orders from five group companies, moving to a 900-hour half-yearly model in 2023.",
      },
    ],
  },
  {
    slug: "odisha-mining-corporation",
    heroImage: "/hero/case-study-state-mining-undertaking-east-india.webp",
    anonymous: {
      slug: "state-mining-undertaking-east-india",
      client: "A state-owned mining undertaking, eastern India",
      scenario:
        "A state-owned mining undertaking bought a facial recognition attendance system, then a full infrastructure managed service, then an integration layer between SAP and its management information systems. Each was won separately, against open tender.",
      summary:
        "Three contracts in four years with a state mining undertaking — AI attendance, infrastructure managed services and SAP to MIS integration.",
      region: "Eastern India",
    },
    client: "Odisha Mining Corporation",
    named: true,
    industry: "Government & Public Enterprises (PSUs)",
    sapPath: "AMS",
    featuredSolution: "AI attendance · infrastructure managed services · SAP to MIS integration",
    employees: "3,000+",
    region: "Odisha, India",
    scenario:
      "Odisha Mining Corporation, a Gold Category state public sector undertaking, has awarded us three contracts in four years: a facial recognition attendance system, then a full infrastructure managed service, then an integration layer between SAP and its management information systems. Each was won separately, on open tender.",
    summary:
      "Three contracts in four years with Odisha Mining Corporation, for AI attendance, infrastructure services and SAP integration, each won on open tender.",
    benefits: [
      "Facial recognition attendance at the head office, with AI cameras that also check temperature and masks, awarded in November 2020",
      "A twelve-month managed service across servers, operating systems and databases, desktops and laptops, applications and network security",
      "Customisation and integration of SAP with the corporation's management information systems through APIs, across seventy-nine activity units",
    ],
    solution: [
      "AI facial recognition attendance system",
      "Server, OS and database management",
      "Desktop, laptop and application management",
      "Network security management",
      "SAP to MIS API integration",
    ],
    differentiator:
      "Each contract was tendered and won on its own. Together they cover computer vision, infrastructure operations and enterprise integration.",
  },
  {
    slug: "varun-beverages",
    heroImage: "/hero/case-study-beverage-bottling-group-south-asia-africa.webp",
    anonymous: {
      slug: "beverage-bottling-group-south-asia-africa",
      metaTitle: "SuccessFactors for a bottling group",
      client: "A multinational beverage bottling group, South Asia and Africa",
      scenario:
        "A large beverage bottling group runs operations across the Indian subcontinent and Africa. One people system had to run across all of it — and then the pieces each country's revenue authority demanded had to be built on top.",
      summary:
        "One SuccessFactors and SAP HCM platform across six legal entities in six countries, with e-invoicing integrations for three revenue authorities.",
      region: "South Asia and Africa",
    },
    client: "Varun Beverages",
    named: true,
    industry: "Food, Beverages & Consumer Goods",
    sapPath: "SuccessFactors",
    featuredSolution: "SuccessFactors Employee Central · SAP HCM · statutory e-invoicing",
    employees: "10,000+",
    // countries on the HR platform, as Case Study Library v10 lists them (owner, 26 Dec 2026)
    region: "India, Sri Lanka, Kenya, Morocco, Zambia and Zimbabwe",
    scenario:
      "Varun Beverages, one of PepsiCo's largest franchisees outside the United States, operates across the Indian subcontinent and Africa. It needed one people system for all of those countries, and each country's revenue authority had its own e-invoicing rules to build on top.",
    summary:
      "One SuccessFactors and SAP HCM platform across six legal entities in six countries, with e-invoicing integrations for three revenue authorities.",
    benefits: [
      "SuccessFactors Employee Central with SAP HCM payroll, organisation management, personnel administration and time management across six legal entities, on a fixed price and a five-month plan",
      "Zimbabwe and Zambia live January 2021, Sri Lanka March 2021",
      "Employee Central, Performance Management and Recruitment for the Indian business, with Performance and Goals integrated to the group's analytics platform; Recruiting and Onboarding followed in 2022",
    ],
    solution: [
      "Zambia: Electronic Signature Device and Virtual Electronic Fiscal Device integration, ZRA e-invoicing with sales and purchase dashboards, and Smart Invoice integration for imports and milk procurement",
      "Kenya: SAP cloud migration, Azure hosting and ongoing functional and technical support",
      "DR Congo: e-invoicing for the plant in the Maluku Special Economic Zone",
      "India: IT declaration portlet integrated with payroll, purchase-requisition and contract approval workflows, and two Fiori workflow applications",
    ],
    differentiator:
      "One HR platform now runs across six countries. Alongside it, e-invoicing links to the revenue authorities in Zambia, Kenya and the Democratic Republic of Congo meet each country's legal deadlines.",
    chapters: [
      {
        title: "SuccessFactors and SAP HCM",
        body: "Employee Central, Performance & Goals, Recruiting and Onboarding replaced a largely paper-based HR system in India and the international entities, with SAP HCM payroll and integration to the group's SAP landscape. Zimbabwe and Zambia went live in January 2021, Sri Lanka in March 2021.",
      },
      {
        title: "Run support and statutory work",
        when: "From April 2021",
        body: "SuccessFactors and SAP HCM maintenance, then onsite SuccessFactors, ABAP and FICO support, Fiori approval workflows, the India IT-declaration portlet, and e-invoicing integrations for revenue authorities in Zambia, Kenya and the Democratic Republic of Congo.",
      },
    ],
  },
  {
    slug: "nalco",
    heroImage: "/hero/case-study-state-metals-producer-india.webp",
    anonymous: {
      slug: "state-metals-producer-india",
      client: "A state-owned integrated metals producer, India",
      scenario:
        "A state-owned integrated metals producer implemented SAP Plant Maintenance with Work Clearance Management, won on open tender through a national public procurement portal, and kept us on to run it.",
      summary:
        "SAP Plant Maintenance with Work Clearance Management for a state-owned metals producer, won on open tender and run under AMS to March 2023.",
      region: "Eastern India",
    },
    client: "NALCO",
    named: true,
    industry: "Metals, Mining & Heavy Engineering",
    sapPath: "ECC",
    featuredSolution: "SAP Plant Maintenance with Work Clearance Management, and AMS",
    employees: "6,000+",
    region: "Odisha, India",
    scenario:
      "National Aluminium Company (NALCO), a Navratna public sector undertaking under the Ministry of Mines, mines bauxite and produces alumina, aluminium and power. Maintenance across its mines and smelter was manual, with no structured tracking. We implemented SAP Plant Maintenance with Work Clearance Management, won on open tender through the Central Public Procurement Portal, and then supported it.",
    summary:
      "SAP Plant Maintenance with Work Clearance Management for NALCO, won on open tender and supported under AMS to March 2023.",
    benefits: [
      "Plant Maintenance implemented across the maintenance estate",
      "Work Clearance Management, the permit-to-work layer that controls who may touch equipment, when, and under what isolation",
      "A seven-month defect liability period after go-live and six months of post-stabilisation support written into the original award",
      "Contract extended and revalued once during its life, from ₹91.1 lakh to ₹1.15 crore",
    ],
    solution: [
      "SAP Plant Maintenance",
      "Work Clearance Management",
      "Defect liability and post-stabilisation support",
      "Application management services to March 2023",
    ],
    differentiator:
      "Work Clearance Management controls who may work on a piece of equipment, when, and under what isolation, so an isolation cannot be lifted while someone is still inside. In a smelter that record protects people, and in a government enterprise it is also checked at audit.",
  },
  /*
   * ── THE TEN FROM THE CLIENT-WORK BRIEF (3 Dec 2026) ─────────────────────────────────────────
   * Written from "Client Case Studies for 10 Clients" (Chinmaya, website client-work brief), which
   * covers industry and scope, challenge, delivery, results and name/logo consent for each. Seven
   * are approved to be named with logo; three (the retail chain, the port operator and the
   * development-finance agency) are approved only anonymised, under the labels the brief gives.
   * Nothing here goes beyond the brief: where it gives no workforce size, `employees` is left out.
   */
  {
    slug: "powergrid",
    heroImage: "/hero/case-study-central-power-transmission-utility-india.webp",
    anonymous: {
      slug: "central-power-transmission-utility-india",
      client: "A central power transmission utility, India",
      scenario:
        "A Maharatna public sector transmission utility introduced a new succession planning and leadership development policy. Succession planning was manual and spreadsheet-driven, with limited visibility of critical roles and successor readiness across a geographically spread workforce.",
      summary:
        "SAP SuccessFactors succession planning for about 1,200 senior executives at an Indian central power transmission utility.",
      region: "India",
    },
    client: "POWERGRID",
    named: true,
    industry: "Energy & Utilities",
    sapPath: "SuccessFactors",
    featuredSolution: "SAP SuccessFactors Succession & Development",
    region: "India",
    scenario:
      "Power Grid Corporation of India, a Maharatna company under the Ministry of Power and India's central power transmission utility, introduced a new Succession Planning & Leadership Development Policy aligned with the Capacity Building Commission's guidelines. Succession planning was manual and spreadsheet-driven, with limited visibility of critical roles and successor readiness, no standard way to identify high-potential talent across a geographically spread workforce, and a weak link between performance, potential and career progression.",
    summary:
      "SAP SuccessFactors succession planning for about 1,200 senior executives at POWERGRID, alongside its existing SAP ECC estate.",
    benefits: [
      "Requirement study and business blueprint for role-based succession at executive levels E7 to E9, DGM to Executive Director",
      "SAP SuccessFactors Succession & Career Development Planning and Performance & Goals configured",
      "A Nine-Box model placing each executive on performance and potential",
      "Employee data integrated from SAP ECC HCM through SAP Integration Suite",
      "Testing, go-live, user training and post-go-live support, delivered in phases",
    ],
    solution: [
      "SAP SuccessFactors Succession & Development",
      "Performance & Goals",
      "SAP Integration Suite",
      "SAP ECC HCM integration",
      "About 1,200 licences",
      "12-month programme",
    ],
    differentiator:
      "Delivery was phased to fit POWERGRID's structure and regional spread, and the new succession process runs alongside the existing SAP ECC system.",
    outcome:
      "Role-based succession planning is live for about 1,200 senior executives. High-potential talent is identified objectively through the Nine-Box model, and employees can see their career paths.",
  },
  {
    slug: "nmdc",
    heroImage: "/hero/case-study-iron-ore-miner-india.webp",
    anonymous: {
      slug: "iron-ore-miner-india",
      client: "A state-owned iron-ore miner, India",
      scenario:
        "A Navratna mining PSU runs round-the-clock mining and sales operations on SAP S/4HANA across its head office, mines, plants and regional offices, and needed a partner to keep the system stable while delivering a steady flow of business changes.",
      summary:
        "Onsite SAP S/4HANA application management for a state-owned Indian iron-ore miner, with more than 40 change requests delivered.",
      region: "India",
    },
    client: "NMDC Limited",
    named: true,
    industry: "Metals, Mining & Heavy Engineering",
    sapPath: "AMS",
    featuredSolution: "SAP S/4HANA Application Management Services",
    employees: "5,500+",
    region: "India (head office in Hyderabad)",
    scenario:
      "NMDC, a Navratna PSU under the Ministry of Steel and India's largest iron-ore miner, runs round-the-clock mining and sales operations on SAP S/4HANA across its head office, mines, plants and regional offices. It needed a partner to keep the system stable while delivering a steady flow of business changes: e-auction sales models, government e-procurement (GeM) integration, new site and company roll-outs, and statutory HR requirements.",
    summary:
      "Onsite SAP S/4HANA application management for NMDC, India's largest iron-ore miner, with more than 40 change requests delivered across NMDC and NMDC Steel.",
    benefits: [
      "L1 to L3 application support from a dedicated onsite functional and technical team",
      "Government e-Marketplace (GeM) integration, and spot and mega auction sales pricing",
      "Roll-outs to six plants, coal mines, the slurry pipeline project and a new company code",
      "Integration between NMDC and NMDC Steel, and a capex dashboard",
      "MII shop-floor automation, HCM Fiori apps for the annual property return and ESS, and customer payment automation",
      "A system and version upgrade",
    ],
    solution: [
      "SAP S/4HANA",
      "FICO, MM, PP, PM, PS, SD, QM",
      "HCM: ESS, MSS and payroll",
      "EHS",
      "ABAP and Basis",
      "Fiori apps and dashboards",
      "AMS contract from December 2024",
    ],
    differentiator:
      "One onsite team covers every module, finance and payroll included, so support and change requests go to people who know the system. The team works across head office, the mines and regional offices.",
    outcome:
      "Operations kept running with little downtime, issues resolved without escalation, and more than 40 change requests delivered across NMDC and NMDC Steel.",
  },
  {
    slug: "nmdc-steel",
    heroImage: "/hero/case-study-integrated-steel-plant-india.webp",
    anonymous: {
      slug: "integrated-steel-plant-india",
      client: "A state-owned integrated steel plant, India",
      scenario:
        "A newly commissioned integrated steel plant in public ownership needed stable round-the-clock SAP operations, integration between the ERP and its plant-floor and third-party systems, and steady knowledge transfer to build its own SAP capability.",
      summary:
        "24x7 onsite SAP S/4HANA support for a newly commissioned state-owned integrated steel plant in India, with plant-floor integrations.",
      region: "India",
    },
    client: "NMDC Steel Limited",
    named: true,
    industry: "Metals, Mining & Heavy Engineering",
    sapPath: "AMS",
    featuredSolution: "24x7 SAP S/4HANA Application Management Services",
    region: "Nagarnar, Chhattisgarh, India",
    scenario:
      "NMDC Steel Limited, a PSU under the Ministry of Steel, operates a newly commissioned integrated steel plant at Nagarnar, Chhattisgarh. It needed stable, round-the-clock SAP operations, integration between the ERP and plant-floor and third-party systems, inter-company processes with NMDC and SAIL, and steady knowledge transfer to build its own SAP capability.",
    summary:
      "24x7 onsite SAP S/4HANA support for NMDC Steel's integrated plant at Nagarnar, with plant-floor, NMDC, SAIL and GeM integrations.",
    benefits: [
      "Onsite 24x7 application management with ongoing knowledge transfer to the plant's own team",
      "Inter-company integration with NMDC and SAIL, and GeM integration",
      "MII integration with shop-floor and IBMS systems",
      "FMS integration for PP, PM and MM, and CYMS integration for production planning and dispatch",
      "Third-party QMS integration and a steel-sales pricing procedure",
      "A system and version upgrade",
    ],
    solution: [
      "SAP S/4HANA",
      "FICO, MM/SRM, PP (variant configuration), PM, PS, SD, QM",
      "HCM and EHS",
      "SAP MII and FLM",
      "ABAP and Basis",
      "Custom Fiori apps, Python portals and dashboards",
    ],
    differentiator:
      "The plant is still building its own SAP team, so each fix and integration comes with knowledge transfer and the plant's team takes on more over time. The roadmap covers SAP BTP automation and SAP Analytics Cloud.",
    outcome:
      "SAP runs round the clock within its service levels, with reports and dashboards for the plant's managers.",
  },
  {
    slug: "hero-motocorp",
    heroImage: "/hero/case-study-two-wheeler-manufacturer-india.webp",
    anonymous: {
      slug: "two-wheeler-manufacturer-india",
      client: "A two-wheeler manufacturer, India",
      scenario:
        "A large two-wheeler manufacturer wanted to modernise HR operations for its workforce. Employee data was spread across systems, which made HR processes slow and hard to keep accurate.",
      summary:
        "SAP SuccessFactors Employee Central for an Indian two-wheeler manufacturer, with integrations and full support ownership since 2019–20.",
      region: "India",
    },
    client: "Hero MotoCorp",
    named: true,
    industry: "Automotive",
    sapPath: "SuccessFactors",
    featuredSolution: "SAP SuccessFactors Employee Central and support",
    employees: "14,000",
    region: "India",
    scenario:
      "Hero MotoCorp, the world's largest two-wheeler manufacturer, wanted to modernise HR operations for its 14,000-strong workforce. Employee data was spread across systems, which made HR processes slow and hard to keep accurate.",
    summary:
      "SAP SuccessFactors Employee Central for 14,000 people at Hero MotoCorp, with integrations, and support from us since 2019–20.",
    benefits: [
      "SAP SuccessFactors Employee Central bringing employee data onto a single platform",
      "The integrations around it",
      "HR consulting and advisory support",
      "Full ownership of SuccessFactors support under an annual support contract, since 2019–20",
    ],
    solution: ["SAP SuccessFactors HXM", "Employee Central", "Integrations", "Application support"],
    differentiator:
      "We run SuccessFactors support under an annual contract, so the team that set up Employee Central is the team that keeps it running.",
    outcome: "Employee data for 14,000 people on one platform, and a support relationship running since 2019–20.",
  },
  {
    // Named from the Case Study Library, Dec 2026 v10 (FAS-01), on the owner's rule of 14 Dec 2026.
    // Chinmaya asked on 4 Dec 2026 for this one to stay general: the anonymous block keeps that
    // version ready if the owner lists Bata among those not to be named.
    slug: "bata-india",
    anonymous: {
      slug: "national-retail-chain-india",
      client: "A national retail chain",
      scenario:
        "A national retailer with a large store network across India kept HR data in different locations, with manual processes and no clear framework for performance and goals.",
      summary:
        "SAP SuccessFactors Employee Central and Performance & Goals for a national retail chain, live in six months.",
      region: "India",
    },
    client: "Bata India",
    named: true,
    // Chinmaya asked on 4 Dec to keep this one general. Owner, 16 Dec 2026: do not name it.
    withhold: true,
    industry: "Consumer goods and distribution",
    sapPath: "SuccessFactors",
    featuredSolution: "SAP SuccessFactors Employee Central and Performance & Goals",
    employees: "About 10,000",
    region: "India",
    timeline: "Live in six months",
    scenario:
      "Bata India, part of the global Bata footwear group, has a large retail and manufacturing workforce spread across the country. Employee data sat in different locations, and the business wanted a clear, structured framework for performance and goals.",
    summary:
      "SAP SuccessFactors Employee Central and Performance & Goals for Bata India's workforce of about 10,000, live in six months.",
    benefits: [
      "Employee Central, bringing employee data from every location into one place",
      "Performance & Goals, for a structured performance framework",
      "Live in six months",
    ],
    solution: ["Employee Central", "Performance & Goals"],
    differentiator:
      "Employee Central and the performance cycle went live together, in six months, for a large retail workforce.",
    outcome:
      "Employee data is held in one place, routine HR work is automated, and performance and goals follow one framework across the business.",
  },
  {
    // Named from the Case Study Library, Dec 2026 v10 (GOV-14).
    slug: "transnet-port-terminals",
    anonymous: {
      slug: "public-sector-logistics-operator-southern-africa",
      client: "A public sector logistics operator, Southern Africa",
      scenario:
        "A public sector logistics operator had an SAP ECC 6.0 to S/4HANA 2020 conversion already under way. With a global systems-integrator partner, it had to finish the conversion, complex custom code included, while several other integration programmes ran and with no tolerance for downtime.",
      summary:
        "An in-flight SAP ECC 6.0 to S/4HANA 2020 conversion for a public sector logistics operator, completed without disrupting operations.",
      region: "Southern Africa",
    },
    client: "Transnet Port Terminals",
    named: true,
    // Owner, 26 Dec 2026: do not name this client.
    withhold: true,
    industry: "Government and public sector",
    sapPath: "S/4HANA",
    featuredSolution: "SAP ECC 6.0 to SAP S/4HANA 2020 conversion",
    employees: "1,000+",
    region: "South Africa",
    timeline: "March to September 2025, including eight weeks of hypercare",
    scenario:
      "Transnet Port Terminals, a division of the state-owned Transnet SOC Ltd, runs port operations that move cargo for national and regional trade. With a global systems-integrator partner, it had to finish an ECC 6.0 to S/4HANA 2020 conversion that was already under way, with complex custom code including Transnet's own fixed-asset customisation, while several other integration programmes ran and with no tolerance for downtime.",
    summary:
      "An in-flight SAP ECC 6.0 to S/4HANA 2020 conversion for Transnet Port Terminals, completed while the ports kept working.",
    benefits: [
      "The in-flight programme taken through Realize, Deploy, go-live and hypercare",
      "System conversion across sandbox, development, quality and production, with mock conversions to test downtime and risk",
      "A gap analysis of the client's custom fixed-asset solution against S/4HANA",
      "Integration with corporate shared services, travel management and capital management systems",
      "Cutover planning and execution, then eight weeks of hypercare",
    ],
    solution: [
      "SAP S/4HANA 2020",
      "System conversion from SAP ECC 6.0",
      "About 4 TB database",
      "Hybrid onsite and offshore",
    ],
    differentiator:
      "We took over a conversion already in flight and ran it to go-live under the client's programme governance.",
    outcome:
      "Conversion and production cutover completed, user acceptance signed off, and a stable production system, with operations uninterrupted.",
  },
  {
    // Named from the Case Study Library, Dec 2026 v10 (GOV-13).
    slug: "ceda-botswana",
    anonymous: {
      slug: "development-finance-agency-southern-africa",
      client: "A development finance agency, Southern Africa",
      metaTitle: "SAP S/4HANA for a development-finance agency",
      scenario:
        "A government agency that finances small and medium businesses had to move its on-premise SAP ECC 6.0 to S/4HANA without disrupting lending. That needed pre-projects for the New General Ledger, Customer-Vendor Integration and Asset Accounting, and the work had to meet strict governance and national data-protection requirements.",
      summary:
        "A brownfield SAP ECC 6.0 to S/4HANA conversion for a development-finance agency, cut over in a single weekend with no business disruption.",
      region: "Southern Africa",
    },
    heroImage: "/hero/case-study-development-finance-agency-southern-africa.webp",
    client: "CEDA Botswana",
    named: true,
    // Owner, 26 Dec 2026: do not name this client.
    withhold: true,
    industry: "Government and public sector",
    timeline: "Ten months, plus two months of hypercare",
    sapPath: "S/4HANA",
    // On-premise before and after: Case Study Library, Dec 2026 v5 ("brownfield system conversion,
    // on-premise").
    featuredSolution: "SAP ECC 6.0 to SAP S/4HANA brownfield conversion, on-premise",
    region: "Botswana",
    scenario:
      "The Citizen Entrepreneurial Development Agency (CEDA) is Botswana's development finance agency, supporting citizen-owned businesses through enterprise development and lending. Its on-premise SAP ECC 6.0 had to move to S/4HANA without disrupting lending, which needed pre-projects for the New General Ledger, Customer-Vendor Integration and Asset Accounting, and the work had to comply with CEDA's IT security policy and the Botswana Data Protection Act.",
    summary:
      "A brownfield SAP ECC 6.0 to S/4HANA conversion for CEDA Botswana, cut over in a single weekend with no disruption to lending.",
    benefits: [
      "Conversion pre-projects: New General Ledger, Customer-Vendor Integration and Asset Accounting",
      "A multi-cycle conversion: sandbox, refactoring and build, then SIT and UAT",
      "All landscapes converted, with disaster recovery on real-time replication and an upgraded Solution Manager",
      "Finance and Controlling, Cash Management, MM, HR and Payroll with local payroll localisation, Basis, security and ABAP",
      "A single-weekend cutover, then two months of hypercare covering two month-end closes",
      "Training and documentation for super users",
    ],
    solution: [
      "SAP S/4HANA, on-premise",
      "Brownfield conversion from SAP ECC 6.0",
      "Development, quality, production and disaster recovery",
      "10-month conversion plus post-go-live support",
    ],
    differentiator:
      "We worked under a prime partner in a three-party programme. The conversion was rehearsed over several cycles so that production could be cut over in a single weekend.",
    outcome:
      "The agency moved to SAP S/4HANA across all landscapes without disrupting the business. The cutover finished in one weekend, the first two month-end closes ran with hypercare, and trained super users now handle much of the day-to-day support.",
  },
  {
    slug: "tredence",
    heroImage: "/hero/case-study-data-science-consultancy-india-north-america.webp",
    anonymous: {
      slug: "data-science-consultancy-india-north-america",
      client: "A data science and AI consultancy with offices in seven countries",
      scenario:
        "A fast-growing data science and AI consulting firm hiring across three countries needed one HR platform from requisition to compensation, with country-specific application, offer and onboarding requirements.",
      summary:
        "SAP SuccessFactors, recruiting through compensation, for a data science consultancy in three countries, with AMS renewed every year since 2020.",
      region: "India, North America and Europe",
    },
    client: "Tredence",
    named: true,
    industry: "IT & Professional Services",
    sapPath: "SuccessFactors",
    featuredSolution: "SAP SuccessFactors implementation and Platinum AMS",
    region: "Seven countries, including India, the USA, the UK and Canada",
    scenario:
      "Tredence, a data science and AI consulting firm, was growing fast, with offices in seven countries and several HR systems that made reporting and integration hard. It needed one HR platform covering recruiting through compensation, with application, offer and onboarding rules for each country.",
    summary:
      "SAP SuccessFactors, recruiting through compensation, for Tredence's offices in seven countries, with Platinum AMS renewed every year since 2020.",
    benefits: [
      "SAP SuccessFactors Recruiting: a global career site, job-board posting, talent pools, and country-specific application and offer templates",
      "Onboarding and Offboarding templates for each country",
      "Employee Central and Performance & Goals, then Compensation planning in a second phase",
      "Ongoing offshore AMS: incidents, problem management, bug fixes, SuccessFactors-side integration issues and user training",
    ],
    solution: [
      "SAP SuccessFactors Recruiting",
      "Onboarding and Offboarding",
      "Employee Central",
      "Performance & Goals",
      "Compensation",
      "Three legal entities, two phases",
      "Platinum AMS to December 2026",
    ],
    differentiator:
      "The platform covers three legal entities and the hiring rules of three countries. It went live in two phases and has had Platinum AMS support, renewed every year, since 2020.",
    outcome:
      "One HR platform on a single tenant, covering recruiting through compensation, and a support partnership renewed every year since 2020.",
  },
  {
    slug: "livspace",
    heroImage: "/hero/case-study-home-interiors-platform-asia.webp",
    anonymous: {
      slug: "home-interiors-platform-asia",
      client: "A technology-led home interiors platform, Asia and the Middle East",
      scenario:
        "A technology-led home interiors and design platform operating in four countries was pursuing growth through an employee-experience-led transformation, and needed a single source of truth for HR with travel and expense in the same experience.",
      summary:
        "SAP SuccessFactors and SAP Concur for about 4,000 employees of a home interiors platform across four countries, live within five months.",
      region: "Asia and the Middle East",
    },
    client: "Livspace",
    named: true,
    industry: "IT & Professional Services",
    sapPath: "SuccessFactors",
    featuredSolution: "SAP SuccessFactors and SAP Concur Travel & Expense",
    employees: "About 4,000",
    region: "India, Singapore, Malaysia and Saudi Arabia",
    scenario:
      "Livspace, a home interiors and design platform in India, Singapore, Malaysia and Saudi Arabia, was growing fast. It needed one HR system for all four countries, with travel and expense in the same place for employees.",
    summary:
      "SAP SuccessFactors and SAP Concur for about 4,000 Livspace employees across four countries, live within five months.",
    benefits: [
      "SAP SuccessFactors for onboarding, learning, performance, succession and compensation, as one integrated suite",
      "SAP Concur Travel & Expense in the same employee experience",
      "Five months of implementation and one month of hypercare, followed by AMS",
      "A hybrid onsite and offshore delivery model",
    ],
    solution: [
      "Employee Central",
      "Performance & Goals",
      "Onboarding and Offboarding",
      "Learning",
      "Succession & Career Development",
      "Compensation",
      "SAP Concur Travel & Expense",
    ],
    differentiator:
      "HR, travel and expense went live as one programme across four countries in five months, and moved straight into AMS.",
    outcome: "One HR platform for about 4,000 employees across four countries, live within five months.",
  },
  {
    slug: "avaso-technology",
    heroImage: "/hero/case-study-global-it-infrastructure-provider.webp",
    anonymous: {
      slug: "global-it-infrastructure-provider",
      client: "A global IT infrastructure and services provider",
      scenario:
        "A global IT infrastructure and services provider needed to manage revenue, billing and financial reporting for 46 legal entities in many countries, on one system.",
      summary:
        "SAP S/4HANA Cloud for a global IT services provider across 46 legal entities, with IFRS and US GAAP reporting, in nine months.",
      region: "Americas, APAC and EMEA",
    },
    client: "AVASO Technology Solutions",
    named: true,
    industry: "IT & Professional Services",
    sapPath: "S/4HANA",
    // Conflict (14 Dec 2026): Chinmaya confirmed RISE with SAP on 4 Dec; Case Study Library v10
    // says GROW with SAP (Public Edition). Product named neutrally until the owner settles it.
    featuredSolution: "SAP S/4HANA Cloud and SAP SuccessFactors Recruiting",
    region: "Americas, APAC and EMEA (headquartered in India)",
    scenario:
      "AVASO, a global IT infrastructure and services provider headquartered in India with coverage in more than 150 countries across the Americas, APAC and EMEA, needed to manage revenue, billing and financial reporting across 46 legal entities, with real-time insight from a single source of truth instead of fragmented processes.",
    summary:
      "SAP S/4HANA Cloud for AVASO across 46 legal entities, with IFRS and US GAAP group reporting, live within nine months.",
    benefits: [
      "SAP S/4HANA Cloud implemented on SAP Activate",
      "Finance with group ledgers for IFRS and US GAAP",
      "Lean Sales and Procurement for 46 legal entities, with third-party integration",
      "SAP SuccessFactors Recruiting",
      "Nine months including two months of post-go-live support, onsite in India and offshore",
    ],
    solution: [
      "SAP S/4HANA Cloud",
      "Finance: IFRS and US GAAP group ledgers",
      "Lean Sales",
      "Procurement",
      "SAP Activate",
      "SAP SuccessFactors Recruiting",
    ],
    differentiator:
      "A hybrid team, onsite in India and offshore, brought forty-six legal entities onto one finance and operations platform in nine months, with IFRS and US GAAP group ledgers.",
    outcome:
      "One global finance and operations platform across 46 legal entities, with group reporting for IFRS and US GAAP, live within nine months.",
    withhold: true, // Library v10 PRO-08: name withheld, reference status to confirm
  },
  ...caseStudies2026,
];

/** A study as the site currently publishes it — anonymised or named, by its public slug. */
export function getCaseStudy(slug: string) {
  return publicCaseStudies.find((c) => c.slug === slug);
}

/**
 * The slug a request should end up on, or null if it is already right.
 *
 * While a client is anonymous their real slug still has to resolve — it is in the redirect map and
 * on other people's links — but it must not stay in the address bar, because "/our-work/
 * tgnpdcl/" names the client as plainly as the page would. So the named slug 301s to the
 * anonymous one, and when consent arrives the pair swaps over.
 */
export function canonicalCaseStudySlug(slug: string): string | null {
  if (publicCaseStudies.some((c) => c.slug === slug)) return null;
  const study = caseStudies.find((c) => c.slug === slug || c.anonymous?.slug === slug);
  if (!study) return null;
  const target = namedCaseStudiesApproved && !study.withhold ? study.slug : study.anonymous?.slug;
  return target && target !== slug ? target : null;
}

/** Public proof fails closed until written consent is recorded. */
/**
 * What the site actually publishes.
 *
 * Before a client has agreed to be named, their study still publishes — as the sector and region,
 * with every identifying detail replaced from `anonymous`. Hiding the work entirely was the Phase
 * 0 emergency position; it cost us twelve case studies in order to protect twelve names.
 *
 * A named study with no `anonymous` block is withheld rather than published half-scrubbed.
 */
export const publicCaseStudies: CaseStudy[] = caseStudies.flatMap((study) => {
  if (!study.named) return [study];
  if (namedCaseStudiesApproved && !study.withhold) return [study];
  if (!study.anonymous) return [];
  // The diagram is dropped, not rewritten: r1-welspun-account.svg carries the client's name
  // inside the artwork, where no override can reach it.
  return [
    {
      ...study,
      scale: undefined,
      employees: undefined,
      ...study.anonymous,
      named: false,
      logo: null,
      diagram: undefined,
    },
  ];
});
