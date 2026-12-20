import type { Insight } from "./types";
import { insightBodies } from "./insight-bodies";

/**
 * Insights (v1, December 2026): a curated point-of-view page, owner's choice of 15 Dec 2026.
 *
 * Four articles and, from 20 Dec 2026, the owner's white paper, each placed in one of the three service pillars, which are the site's only
 * categorisation. The two SAP qualified partner packages that used to sit here (SimplifyTalent and
 * SimplifyHiring) are services, not articles; their old URLs redirect to the SuccessFactors service
 * page (content/redirects.mjs) and their scope lives in content/qpps.ts.
 *
 * Rules for an entry:
 *   - `date` is a full ISO date with the year. Reading time is computed from the body, never typed.
 *   - `authorName` / `authorRole` only where the article prints a byline. Never invent a person.
 *   - `standfirst` is one line, taken from the article's own argument.
 *   - No images: the v1 listing, the article page and the homepage band are typographic.
 *
 * Slugs are the live site's own URL slugs, several of which do not match their headline. They are
 * kept as-is so the old links and content/redirects.mjs keep lining up.
 */
export const insights: Insight[] = [
  {
    // The owner's paper (20 Dec 2026), the homepage lead; shown as an article (owner, 20 Dec). Pillar: the paper closes on the
    // Harness Readiness Assessment from our advisory services, so it sits with Advisory.
    // Standfirst and excerpt are the paper's own subtitle, the first cut to fit one line.
    slug: "integrated-enterprise-harness",
    title: "The Integrated Enterprise Harness",
    date: "2026-12-20",
    category: "Integration",
    pillar: "advisory",
    format: "Article",
    standfirst:
      "One live digital replica of the business, across ERP, business applications and operational technology.",
    excerpt:
      "Designing the connected enterprise from the start: one live digital replica of the business, across ERP, business applications and operational technology.",
    authorName: "Rudra Shankar Shatapathy",
    authorRole: "Managing Director, In2IT EBS",
    industries: ["manufacturing", "power-utilities", "metals-mining-steel", "pharma-healthcare-life-sciences"],
    topics: ["Integration", "Data", "AI", "Architecture"],
  },
  {
    slug: "revolutionizing-hr-with-sap-successfactors-a-strategic-approach-to-modern-hcm-solutions",
    title: "Why a SuccessFactors rollout should start with Employee Central",
    date: "2026-11-18",
    dateLabel: "18 Nov 2026",
    category: "SuccessFactors",
    pillar: "enterprise-systems",
    format: "Point of view",
    standfirst:
      "Other modules read their structure and employee records from Employee Central, so settling it first saves rework later.",
    excerpt:
      "SuccessFactors modules read their structure and employee records from Employee Central, so agree the organisational model before you configure anything else.",
    topics: ["SuccessFactors"],
  },
  {
    // Pillar: the piece is about what the AI capabilities in the suite do and how to pilot them,
    // so it sits with Digital, Data & AI (Applied AI, AI feasibility) rather than with the platform.
    slug: "igniting-organizational-potential-sap-successfactors-ai-innovations-revealed-at-sap-successconnect-las-vegas",
    title: "Where to start with AI in SuccessFactors",
    date: "2026-11-18",
    dateLabel: "18 Nov 2026",
    category: "AI",
    pillar: "digital-data-ai",
    format: "Article",
    standfirst:
      "Pick a process where a wrong answer is cheap, and judge the pilot by who still uses it after ninety days.",
    excerpt:
      "SuccessFactors AI is at different stages across the suite. Pilot it where a wrong answer is cheap, and judge it by who still uses it after ninety days.",
    topics: ["AI", "vision", "Analytics", "Data"],
  },
  {
    slug: "grow-with-sap",
    title: "What GROW with SAP asks of your business",
    date: "2026-11-18",
    dateLabel: "18 Nov 2026",
    category: "SAP",
    pillar: "enterprise-systems",
    format: "Article",
    standfirst:
      "Go-live comes in weeks if you adopt SAP's standard processes. Test that fit, and the full price, before you sign.",
    excerpt:
      "GROW with SAP puts a business on S/4HANA Cloud Public Edition in weeks if it adopts SAP's standard processes. Check the fit and the full price before you sign.",
    topics: ["GROW", "Public Edition", "Cloud ERP", "ByDesign"],
  },
  {
    slug: "how-rise-with-sap-s-4hana-cloud-can-transform-your-business",
    title: "What a RISE with SAP subscription covers",
    date: "2026-11-18",
    dateLabel: "18 Nov 2026",
    category: "SAP",
    pillar: "enterprise-systems",
    format: "Point of view",
    standfirst:
      "One contract covers the software, its hosting and a set of SAP services. The conversion stays with you and your partner.",
    excerpt:
      "RISE with SAP brings S/4HANA Cloud Private Edition, its hosting and a defined set of SAP services into one contract. Your conversion work sits outside it.",
    authorName: "Sridhar Ayalam",
    authorRole: "Chief Solutions Officer, In2IT EBS",
    industries: ["power-utilities", "government-public-sector"],
    topics: ["RISE", "S/4HANA"],
  },
];

/** Guard: every entry that resolves to an article page here must have a body to render. */
for (const entry of insights)
  if (!entry.href && !insightBodies[entry.slug]) throw new Error(`insight "${entry.slug}" has no body`);

/** The entries that are real articles on this site, i.e. everything with a page of its own. */
export const insightArticles = insights.filter((entry) => !entry.href);
