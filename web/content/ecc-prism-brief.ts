/**
 * ECC Prism: the project result, the one-page brief and the sample report.
 *
 * Source: "ECC Prism™ — Website Inputs", supplied by the MD Office on 2 December 2026, drawn from
 * the SAP ECC Landscape Audit & Optimisation Competency deck (January 2026), with project status and
 * duration confirmed by the MD Office. The wording follows that document.
 *
 * MD decisions of 4 December 2026: the savings figure is published as USD 260K+ (the document's
 * ₹2.5 Cr+ two-year potential, in dollars); the engagement took 6 weeks, not 6 months; and no price
 * or price band is shown anywhere for ECC Prism ("We show none"). "Fixed price" stays: it says how
 * it is priced, not how much.
 *
 * Confirmed by the Case Study Library (Dec 2026 v5) and the SAP Competency deck (Nov 2026): the
 * savings are "signed off" and "more than the cost of the audit", and the deck shows the report
 * page as "Sample report page — anonymised", which clears it for publication.
 */

export type ProofFact = { label: string; value: string };

export const eccPrismProof = {
  eyebrow: "Proven on a live estate",
  heading: "A completed engagement for a large mining PSU",
  /** The document's suggested website line. */
  proofLine: "Large mining PSU · 2,000+ users · 7 modules · USD 260K+ savings identified · 6 weeks",
  summary:
    "A completed ECC Prism engagement for a large mining PSU, delivered in 6 weeks, identified USD 260K+ in two-year savings and a 2–3 year plan to keep ECC running without an immediate S/4HANA move.",
  facts: [
    { label: "Sector", value: "Public sector (PSU), mining" },
    { label: "System", value: "SAP ECC 6.0, on-premise" },
    { label: "Users", value: "2,000+" },
    { label: "Modules", value: "7: FI/CO, MM, SD, PS, PM, PP, HCM" },
    { label: "Duration", value: "6 weeks (completed)" },
    { label: "Result", value: "USD 260K+ two-year savings identified and signed off, more than the cost of the audit" },
  ] satisfies ProofFact[],
  challenge: "Budget limits blocked an S/4HANA move; gaps in performance, cost, audit readiness and reporting.",
  scope:
    "Landscape and integration audit, custom code check, licence optimisation, data quality and archiving, security and compliance, Power BI analytics, risk roadmap.",
  outcome:
    "A 2–3 year ECC sustainability roadmap, stronger audit readiness, and modern dashboards without SAP BW/BO investment.",
};

export const eccPrismBrief = {
  title: "ECC Prism: SAP ECC landscape assessment",
  promise:
    "A six-week assessment of your SAP ECC environment, with options to manage cost, support and operational risk.",
  intro:
    "ECC Prism is a read-only, tool-based assessment for organisations that do not plan to move to S/4HANA in the near term. It provides an evidence-based view of potential savings, a risk register and a practical roadmap for review by management, internal audit and relevant external auditors.",
  analyse: [
    { title: "System and landscape health", detail: "ECC version, DEV–QAS–PRD–DR, sizing, HA/DR" },
    { title: "Custom code and configuration", detail: "Unused RICEFW, slow ABAP, never-used configuration" },
    { title: "Licences", detail: "Inactive users, misclassified licences, indirect access exposure" },
    { title: "Business process readiness", detail: "Whether ECC can support new requirements without a migration" },
    { title: "Data, archiving and quality", detail: "Growth, archivable objects, retention rules" },
    { title: "Security and compliance", detail: "Role hygiene, SoD, firefighter access, ITGC" },
    { title: "Integrations and reporting", detail: "Interface stability, reporting load, low-cost Power BI" },
  ],
  receive: [
    "ECC Health Scorecard and Risk Register",
    "Licence Optimisation and Cost Saving Report",
    "Custom Code and Configuration Optimisation Report",
    "Data Archiving Strategy and Roadmap",
    "Low-Cost Analytics (Power BI) Recommendation Pack",
    "2–3 Year ECC Sustainability Roadmap",
    "PSU Audit and Compliance Readiness Pack",
  ],
  howWeWork: [
    "Read-only access",
    "No production disruption",
    "Fixed price",
    "Costs and benefits stated in money terms",
    "No analytics vendor lock-in",
  ],
  proven:
    "A large mining PSU with more than 2,000 users and seven SAP modules identified over USD 260,000 in potential two-year savings through a six-week assessment.",
};

/** The sample report: two pages from the competency deck, showing no client name. */
export const eccPrismSampleReport = {
  pages: [
    {
      src: "/reports/ecc-prism-sample-report-1.webp",
      width: 2400,
      height: 1350,
      alt: "Sample ECC Prism report, page 1: SAP licence findings and recommendations, the ECC health scorecard (overall “Needs attention”, 3 of 5 areas critical), database growth before and after archiving, business-process feasibility, ABAP code classification and the ECC reporting load before and after moving analytics to Power BI.",
    },
    {
      src: "/reports/ecc-prism-sample-report-2.webp",
      width: 2400,
      height: 1350,
      alt: "Sample ECC Prism report, page 2: RICEFW and custom code usage analysis, configuration and design optimisation, security, controls and compliance findings, and the tool-generated 24-month ECC sustainability roadmap with its risk register.",
    },
  ],
  findings: [
    {
      area: "Licences",
      finding: "18% of named users inactive for 12+ months; about 1,100 users can move to lower-cost licence types",
    },
    {
      area: "Custom code",
      finding:
        "1,420 custom objects analysed; 18% of RICEFW not run in 24 months; 14 reports use 30%+ of the batch window",
    },
    {
      area: "New requirements",
      finding: "65% supported by standard ECC, 25% with minor enhancements, 10% limited by architecture",
    },
    { area: "Reporting", finding: "Moving analytics to Power BI cuts ECC reporting load from 80% to 30%" },
    { area: "Roadmap", finding: "USD 260K+ (₹2.5 Cr+) two-year savings potential; 85% risk reduction" },
    { area: "Health scorecard", finding: "Overall “Needs attention”, 3 of 5 areas critical" },
  ],
};
