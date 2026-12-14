import type { CaseStudy } from "./case-studies";

/**
 * Client stories added from the Case Study Library, December 2026 v10 (owner upload, 14 Dec 2026).
 *
 * Every fact here is in that library, reworded into plain sentences. Nothing is added to make a
 * story stronger: where the library gives no duration, scale or result, the story gives none.
 * Figures stay in the prose, as the library states them; none is a `metrics` entry, because the
 * library does not say who measured them or over what period (see content/evidence.ts).
 *
 * The owner's rule (14 Dec 2026): name every client the library names, and switch any of them to
 * anonymous later on request. These studies have no `anonymous` block yet, so setting `withhold`
 * on one takes it off the site until an anonymous version is written.
 */
export const caseStudies2026: CaseStudy[] = [
  {
    slug: "ecc-prism-mining-psu",
    client: "A large public sector mining company",
    named: false,
    industry: "Metals, mining and steel",
    sapPath: "ECC",
    featuredSolution: "ECC Prism audit of a live SAP ECC estate",
    region: "India",
    scenario:
      "A large public sector mining company runs finance, supply chain, projects, maintenance, production and HR on SAP ECC 6.0, on premise. Budget ruled out an immediate move to S/4HANA, and there were gaps in performance, running cost, audit readiness and reporting. Any finding had to stand up to PSU, CAG and statutory audit.",
    summary:
      "A six-week, fixed-price ECC Prism audit of a mining PSU's SAP ECC estate, with two-year savings identified and signed off.",
    timeline: "Six weeks, completed",
    scale: "2,000+ users across seven modules",
    benefits: [
      "A read-only audit at a fixed price, with no disruption to production",
      "Licence review: 18% of named users had been inactive for 12 months or more, and about 1,100 users could move to lower-cost licence types",
      "Custom code review of 1,420 objects: 18% of custom developments unused in 24 months, and 14 reports taking 30% or more of the batch window",
      "Requirement fit: 65% of new needs met by standard ECC, and 25% with minor enhancements",
      "A reporting offload to Power BI, to take ECC's reporting load from 80% to 30%",
      "A health scorecard, a risk register and a two-to-three-year roadmap for keeping ECC",
    ],
    solution: [
      "ECC Prism",
      "SAP ECC 6.0 on premise",
      "FI/CO, MM, SD, PS, PM, PP, HCM",
      "Licences, custom code, data, security, reporting",
    ],
    differentiator:
      "The audit reads the system and changes nothing in it, which suits a regulated public sector estate. Savings are stated in money, and every finding is written to stand up to audit.",
    outcome:
      "More than US$260,000 (about ₹2.2 to 2.3 crore) of two-year savings identified and signed off by the client, which is more than the audit cost, and an evidence pack ready for PSU, CAG and statutory audit.",
  },
  {
    slug: "airports-authority-of-india",
    client: "Airports Authority of India",
    named: true,
    industry: "Government and public sector",
    sapPath: "AMS",
    featuredSolution: "SAP ECC support, taken over from the incumbent",
    employees: "30,500+",
    region: "India",
    scenario:
      "Airports Authority of India, under the Ministry of Civil Aviation, provides airport and air navigation services across the country. Its SAP ERP runs from a data centre in Delhi with disaster recovery in Hyderabad, across two company codes, a corporate headquarters and five regional headquarters. Support had to move from the incumbent without disruption, while an ECC 6.0 EHP8 upgrade was in flight.",
    summary:
      "SAP ECC support for Airports Authority of India, taken over from the incumbent with a one-month transition and a 15-person team on site in Delhi.",
    timeline: "Two-year term, awarded April 2026",
    scale: "30,500+ employees, two company codes, six headquarters",
    benefits: [
      "A one-month transition, with shadow support and knowledge transfer",
      "A 15-person core team on site at the corporate headquarters in Delhi: project manager, Basis, ABAP, HCM and FICO consultants, and a helpdesk",
      "Service levels governed through SAP Solution Manager ChaRM",
      "Change requests delivered on a governed time-and-materials basis, by background-verified staff under AAI's security policy",
    ],
    solution: [
      "SAP ECC 6.0 EHP8",
      "FICO, HCM Payroll, MM, PS, SD",
      "BW/BO, BPC, PI/PO, GRC, OpenText, Fiori",
      "Basis for data centre and disaster recovery",
    ],
    differentiator:
      "Won through open competitive bidding on the Government e-Marketplace. One partner covers functional, technical, Basis and helpdesk work, so a change request does not pass between suppliers.",
    outcome:
      "Payroll, finance, procurement and project systems kept running through the handover, with budget, legal and audit changes handled inside the support scope and the landscape kept ready for the EHP8 upgrade.",
  },
  {
    slug: "cochin-shipyard",
    client: "Cochin Shipyard",
    named: true,
    industry: "Government and public sector",
    sapPath: "ECC",
    featuredSolution: "SAP Project System and Materials Management for ship repair",
    region: "Kochi, India",
    scenario:
      "Cochin Shipyard, a Government of India enterprise in shipbuilding, ship repair and offshore work, has run SAP since 2014. The project structure set up then for ship repair was struggling with volume, draft invoicing was slow and manual, subcontract invoices had no workflow, and leadership had no project reporting by business vertical.",
    summary:
      "A redesigned ship repair structure in SAP for Cochin Shipyard, with draft invoices at WBS level and online work completion certificates.",
    benefits: [
      "A leaner WBS structure for ship repair, generated from Excel templates",
      "Draft invoices extracted per scenario, at WBS level",
      "A subcontract approval workflow that produces online Work Completion Certificates",
      "Reports and dashboards by business vertical",
      "Project charter in four days and blueprint approved within a month, then test scripts, user manuals and knowledge transfer",
      "An extended engagement into SRM and FICO",
    ],
    solution: ["SAP PS", "SAP MM", "ABAP", "SRM and FICO (follow-on)"],
    differentiator:
      "A mix of on-site work in Kochi and secure offsite work over VPN, with every consultant screened and interviewed by the shipyard before joining.",
    outcome:
      "Draft invoices are generated straight from the WBS, management can see project progress by vertical, and the shipyard's own IT team runs the new build.",
  },
  {
    slug: "manipal-hospitals",
    client: "Manipal Hospitals",
    named: true,
    industry: "Pharma, healthcare and life sciences",
    sapPath: "SuccessFactors",
    featuredSolution: "SAP SuccessFactors, from implementation to support",
    employees: "About 11,000",
    region: "India",
    scenario:
      "Manipal Hospitals is one of India's largest hospital networks. HR for about 11,000 people needed one digital platform, and hiring, onboarding, time and performance had to work for a workforce on duty around the clock. After go-live, frequent changes such as new appointment-letter formats needed a quick turnaround.",
    summary:
      "SAP SuccessFactors for about 11,000 people at Manipal Hospitals, delivered in two waves and supported since 2023.",
    timeline: "Implementation from December 2021 in two waves; support from 2023",
    benefits: [
      "Wave one: Employee Central, Recruiting, Onboarding and Offboarding, with four weeks of hypercare",
      "Wave two: Performance & Goals and Employee Central Time Tracking, with four weeks of hypercare",
      "Compensation and Learning, delivered fully offshore on SAP Activate",
      "Support on an hours-based model, covering Compensation and Employee Central change requests",
    ],
    solution: [
      "Employee Central",
      "EC Time Tracking",
      "Recruiting",
      "Onboarding and Offboarding",
      "Performance & Goals",
      "Compensation",
      "Learning",
    ],
    differentiator:
      "An offshore delivery model kept cost down for a large workforce, and the team that built the system now supports it.",
    outcome: "One SuccessFactors platform for the hospital network's workforce, with support renewed year on year.",
  },
  {
    slug: "acg-worldwide",
    client: "ACG Worldwide",
    named: true,
    industry: "Pharma, healthcare and life sciences",
    sapPath: "SuccessFactors",
    featuredSolution: "SAP SuccessFactors Recruiting, Onboarding and Performance",
    employees: "3,200+",
    region: "Global, more than 100 countries",
    scenario:
      "ACG supplies the pharmaceutical and nutraceutical industry with empty capsules, packaging films and tablet, capsule-filling and track-and-trace machinery, in more than 100 countries. It needed to hire and onboard people across that footprint and tie performance to company targets.",
    summary:
      "SAP SuccessFactors Recruiting, Onboarding and Performance & Goals for ACG Worldwide, with support since September 2020.",
    timeline: "Support from September 2020",
    benefits: [
      "SuccessFactors Recruiting with a search-optimised career site linked to job boards",
      "Onboarding and Offboarding",
      "Performance & Goals, with goals filled in automatically and measured against company targets",
      "Offshore support for Recruiting, Recruiting Marketing and Onboarding, 9 AM to 10 PM India time",
    ],
    solution: ["Recruiting", "Recruiting Marketing", "Onboarding and Offboarding", "Performance & Goals"],
    differentiator: "One career site and one hiring process for a company that recruits in many countries.",
    outcome:
      "Recruitment and onboarding run end to end on SuccessFactors, with a career site that reaches candidates worldwide.",
  },
  {
    slug: "jubilee",
    client: "Jubilee",
    named: true,
    industry: "Banking and financial services",
    sapPath: "SuccessFactors",
    featuredSolution: "SAP SuccessFactors with Employee Central Payroll, across three countries",
    region: "Kenya, Uganda and Tanzania",
    markets: ["ke"],
    scenario:
      "Jubilee is an insurance group with businesses in Kenya, Uganda and Tanzania. HR ran on a legacy system with no single source of employee data across the three countries. Hiring, onboarding, performance and pay were separate processes, and payroll meant re-keying data from HR.",
    summary:
      "Jubilee moved from a legacy HR system to six SAP SuccessFactors modules, including Employee Central Payroll, in Kenya, Uganda and Tanzania.",
    scale: "Six modules live in three countries",
    benefits: [
      "Legacy HR system replaced by SAP SuccessFactors",
      "Employee Central as the record of employee data and organisation structure",
      "Recruiting and Onboarding, from requisition to offer and first day",
      "Performance & Goals and Compensation for goal setting, reviews and annual pay planning",
      "Employee Central Payroll, run directly from core HR data",
    ],
    solution: [
      "Employee Central",
      "Recruiting",
      "Onboarding",
      "Performance & Goals",
      "Compensation",
      "Employee Central Payroll",
    ],
    differentiator: "Payroll runs from the same employee record as the rest of HR, in all three countries.",
    outcome:
      "The legacy HR system is retired. Employee data has one source in Kenya, Uganda and Tanzania, hiring to onboarding is paperless, and pay is linked to goals and ratings.",
  },
  {
    slug: "bookmyshow",
    client: "BookMyShow",
    named: true,
    industry: "Technology and digital natives",
    sapPath: "GROW",
    featuredSolution: "SAP S/4HANA Cloud Public Edition",
    employees: "1,000+",
    region: "India and five other countries",
    scenario:
      "Bigtree Entertainment owns BookMyShow, India's first online entertainment ticketing portal, covering cinema, plays, concerts and live events. It handles very high volumes across many payment methods and gateways, needed vendor payments to run without errors, and had to consolidate group accounts across 19 legal entities in six countries.",
    summary:
      "SAP S/4HANA Cloud Public Edition for BookMyShow, with payment gateway interfaces and group accounts across 19 legal entities in six countries.",
    scale: "19 legal entities in six countries",
    benefits: [
      "S/4HANA Cloud Public Edition across finance, sales and procurement",
      "A custom application layer that consolidates sales and financial transactions",
      "Interfaces with several payment gateways",
      "Group accounts and statutory reporting for 19 legal entities",
    ],
    solution: ["S/4HANA Cloud Public Edition", "FICO, SD, MM", "Payment gateway interfaces", "Group consolidation"],
    differentiator: "Custom extensions built around a standard public-cloud core, so the core stays upgradeable.",
    outcome:
      "High-volume payments managed on one platform, a vendor payment process built to run without errors, and financial consolidation across 19 entities in six countries.",
  },
  {
    slug: "physics-wallah",
    client: "Physics Wallah",
    named: true,
    industry: "Technology and digital natives",
    sapPath: "GROW",
    featuredSolution: "SAP S/4HANA Cloud Public Edition (GROW with SAP), then support",
    region: "India",
    scenario:
      "Physics Wallah, based in Noida, teaches through online, offline and hybrid platforms, including YouTube channels in several Indian languages and centres across the country. Its old system could not keep up with growth and transaction volumes, it needed live integrations with sales channels, banks and TDS portals, and month-end close needed support beyond normal hours.",
    summary:
      "SAP S/4HANA Cloud Public Edition for Physics Wallah, built for very high invoice volumes, with support since 2025.",
    timeline: "Implemented 2023; support from 2025",
    benefits: [
      "S/4HANA Cloud Public Edition, with receivables shaped to EdTech sales and revenue recognised against learning milestones",
      "Receivables automated through SAP BTP Integration Suite, with bulk uploads for high volumes",
      "Online, offline and partner sales platforms integrated, and AWS S3 linked to bring online and offline bookings together",
      "Consolidated financial close and dashboards for e-invoice (IRN) and e-way bill compliance",
      "Support with extended month-end cover, Saturday on-call and a P1 to P4 service framework",
    ],
    solution: [
      "S/4HANA Cloud Public Edition",
      "Finance, Sales, Materials, Contract and Lease",
      "Manufacturing, QM",
      "BTP and Integration Suite",
    ],
    differentiator: "The integration work done in the build carried straight into support, by the same team.",
    outcome:
      "A finance platform designed for more than 300,000 invoices a month per sales channel and more than 100,000 student transactions a day, with real-time dashboards and root-cause analysis within four days of any major incident.",
  },
  {
    slug: "avaya",
    client: "Avaya",
    named: true,
    industry: "Technology and digital natives",
    sapPath: "Other",
    featuredSolution: "Talent analytics on SAP Analytics Cloud",
    region: "Global",
    scenario:
      "Avaya provides unified communications and contact-centre technology to enterprises worldwide. Its HR data sat across several SuccessFactors modules, internal tools and spreadsheets, with no single place to analyse it. HR leaders needed one view of headcount, movement, hiring and performance, and sensitive employee data needed strict access control.",
    summary:
      "Talent analytics on SAP Analytics Cloud for Avaya, built on SuccessFactors data and delivered at a fixed price in eight months.",
    timeline: "January to August 2021",
    benefits: [
      "KPIs, data models and dashboard wireframes agreed and signed off before any build",
      "Nine production data models: headcount, daily movement, requisitions, cost centres, contractors and performance",
      "A Talent Analytics dashboard built on the headcount and movement models",
      "Role-based access, separate models for sensitive data, and scheduled daily, weekly and monthly loads",
      "Weekly reviews, monthly steering and a signed completion document for each milestone",
    ],
    solution: [
      "SAP Analytics Cloud",
      "SuccessFactors EC, Recruiting, Onboarding, Performance, Learning, Compensation, Succession",
      "Finance cost hierarchy",
    ],
    differentiator:
      "Knowledge of SuccessFactors data and of Analytics Cloud modelling in one team, at a fixed price with every milestone signed off on plan.",
    outcome:
      "One view of the workforce across SuccessFactors modules, refreshed on schedule rather than by manual extracts, and an in-house team able to run it.",
  },
  {
    slug: "arjas-steel",
    client: "Arjas Steel",
    named: true,
    industry: "Metals, mining and steel",
    sapPath: "ECC",
    featuredSolution: "SAP ERP and SuccessFactors for an integrated steel plant",
    employees: "About 2,000",
    region: "India",
    scenario:
      "Arjas Steel makes special alloy and engineering steels, billets, bars and wire rods for automotive, defence and railway customers. It needed SAP across the whole plant, from raw material to finished goods, with production, quality, maintenance and logistics working to one process and users on board in both the plant and the corporate office.",
    summary: "SAP ERP across eight modules and SuccessFactors for Arjas Steel's integrated steel plant, live in 2022.",
    timeline: "12-month programme, live 2022",
    scale: "500+ users, one plant",
    benefits: [
      "SAP processes designed for steel across eight modules",
      "A phased roll-out in two waves, with ABAP developments, BW reports, Fiori apps and integrations",
      "Training, user acceptance testing and cutover planning, in line with statutory and audit rules",
      "SuccessFactors Employee Central and Performance & Goals",
      "Ongoing Basis and MM support",
    ],
    solution: [
      "SAP ECC 6.0 EHP7",
      "FICO, SD, MM, PP, PS, PM, QM, HCM Payroll",
      "BW, Fiori, ABAP, Basis",
      "SuccessFactors EC and Performance & Goals",
    ],
    differentiator: "One partner from blueprint to support, with its own ABAP and technical team.",
    outcome:
      "All core business functions went live, with one source of figures for finance, production, logistics, HR and projects, and better production planning, material traceability and quality control.",
  },
  {
    slug: "waaree-energies",
    client: "Waaree Energies",
    named: true,
    industry: "Manufacturing",
    sapPath: "SuccessFactors",
    featuredSolution: "The full SAP SuccessFactors suite, with Employee Central Payroll",
    region: "Mumbai, India",
    scenario:
      "Waaree Energies is one of India's largest makers of solar PV modules. HR needed one platform from hiring to pay. Pay, bonus and succession decisions needed structured data by business unit and location, and time and attendance had to feed payroll.",
    summary:
      "Eight SAP SuccessFactors modules for Waaree Energies, from Recruiting to Employee Central Payroll, with Joule switched on for each.",
    timeline: "Agreement May 2025; live",
    benefits: [
      "Employee Central set up with locations, grades, departments, business units and legal entities",
      "Recruiting with background-verification integration, and Onboarding",
      "Performance & Goals and Compensation, with salary and bonus budgets by business unit",
      "Succession & Development and Learning",
      "Employee Central Payroll with gross-to-net, payroll audit and general-ledger integration, fed by time capture",
      "Joule, SAP's AI assistant, switched on for each module",
    ],
    solution: [
      "Employee Central",
      "Recruiting",
      "Onboarding",
      "Performance & Goals",
      "Compensation",
      "Succession & Development",
      "Learning",
      "Employee Central Payroll",
      "Joule",
    ],
    differentiator: "Delivered from templates in iterations, with user acceptance sign-off at each stage.",
    outcome:
      "One cloud HR suite from requisition to payroll, with pay and bonus planned against budget for each business unit.",
  },
  {
    slug: "lumax",
    client: "Lumax group",
    named: true,
    industry: "Manufacturing",
    sapPath: "SuccessFactors",
    featuredSolution: "SAP SuccessFactors and payroll, built, rolled out and supported",
    region: "India and Taiwan",
    scenario:
      "Lumax is an Indian automotive lighting and components group operating through several companies. HR, recruiting and payroll ran as separate processes across those companies, an operation in Taiwan needed its own employee and payroll set-up, and the group wanted one partner for licences, implementation and support.",
    summary:
      "SAP SuccessFactors and SAP HCM Payroll for the Lumax group in India and Taiwan, from licences to support.",
    timeline: "Implementation from May 2019; second phase and support from October 2020",
    scale: "About 3,950 Employee Central users",
    benefits: [
      "Employee Central, Recruiting and Onboarding, with SAP HCM Payroll for India",
      "A second phase for Performance & Goals and Compensation",
      "A Taiwan roll-out: country set-up in Employee Central, Taiwan payroll linked to it, and contingent workers for India and Taiwan",
      "SuccessFactors and payroll support for the group companies, and SAP licence supply",
    ],
    solution: [
      "Employee Central",
      "Recruiting",
      "Onboarding",
      "Performance & Goals",
      "Compensation",
      "SAP HCM Payroll (India, Taiwan)",
    ],
    differentiator: "One accountable partner for licences, implementation, roll-out and support.",
    outcome:
      "One HR platform across the group's companies, with payroll linked to SuccessFactors in India and Taiwan and support renewed through March 2023.",
  },
  {
    slug: "swiggy",
    client: "Swiggy",
    named: true,
    industry: "Technology and digital natives",
    sapPath: "Other",
    featuredSolution: "SAP Concur Expense in three months",
    region: "India",
    scenario:
      "Swiggy runs one of India's largest online marketplaces for food ordering, quick commerce and delivery. Employee expenses needed policy controls, approvals and an audit trail, and the expense data had to flow into an HR system and an ERP that are not SAP.",
    summary: "SAP Concur Expense for Swiggy in three months, linked to Darwinbox and Oracle.",
    timeline: "Agreement March 2024; three months plus one month of support",
    benefits: [
      "SAP Concur Expense on SAP Activate, designed and tested on site and built offsite",
      "Expense policy, daily limits, duplicate checks, allocation to projects and cost centres, and up to five custom workflows",
      "Integration with Darwinbox and Oracle, with single sign-on and secure file exchange",
      "Train-the-trainer sessions and one month of post-go-live support",
    ],
    solution: ["SAP Concur Expense", "Darwinbox integration", "Oracle integration", "Single sign-on"],
    differentiator: "Concur delivered into a landscape with no SAP HR or ERP, inside three months.",
    outcome:
      "Expense claims follow policy, with mobile receipt capture and an audit trail, and the data reaches HR and ERP without being typed in again.",
  },
  {
    slug: "redington",
    client: "Redington",
    named: true,
    industry: "Consumer goods and distribution",
    sapPath: "SuccessFactors",
    featuredSolution: "SAP SuccessFactors Learning",
    employees: "3,000+",
    region: "24 countries",
    scenario:
      "Redington, a technology distributor, has grown from five employees in 1994 to more than 3,000 across 24 countries, with over 47,000 channel partners. It wanted a learning system that its people could use themselves and that took the manual work out of training administration.",
    summary:
      "SAP SuccessFactors Learning for Redington's workforce in 24 countries, linked to LinkedIn Learning and supported since 2021.",
    timeline: "Implemented 2020; maintenance from September 2021, extended beyond September 2023",
    benefits: [
      "SuccessFactors Learning, linked to the rest of the SuccessFactors suite and to LinkedIn Learning",
      "Learning administration and compliance training automated",
      "Maintenance agreement from September 2021, extended beyond September 2023",
    ],
    solution: ["SuccessFactors Learning", "LinkedIn Learning integration"],
    differentiator: "Part of a longer relationship that also covers S/4HANA work.",
    outcome:
      "Employees learn through self-service, administrators manage courses in one system, and training effectiveness can be measured.",
  },
  {
    slug: "kolte-patil",
    client: "Kolte Patil Developers",
    named: true,
    industry: "Real estate and infrastructure",
    sapPath: "SuccessFactors",
    featuredSolution: "SAP SuccessFactors with SAP HCM Payroll",
    region: "India",
    scenario:
      "Kolte Patil is a real estate developer. Its core HR work needed streamlining, and HR and payroll needed to run to one set of rules.",
    summary: "SAP SuccessFactors and SAP HCM Payroll for Kolte Patil Developers.",
    benefits: [
      "SuccessFactors Employee Central, Performance & Goals, Recruiting and Onboarding",
      "SAP HCM Payroll for personnel administration, payroll and applicant management",
    ],
    solution: ["Employee Central", "Performance & Goals", "Recruiting", "Onboarding", "SAP HCM Payroll"],
    differentiator: "Cloud HR on SuccessFactors and on-premise payroll on SAP HCM, delivered as one programme.",
    outcome: "One HR system, payroll run under control, and management reports from the same data.",
  },
];
