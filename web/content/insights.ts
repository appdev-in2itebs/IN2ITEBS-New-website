import type { Insight } from "./types";
import { insightBodies } from "./insight-bodies";

/**
 * Insights (v1, December 2026): a curated point-of-view page, owner's choice of 15 Dec 2026.
 *
 * Four articles, each placed in one of the three service pillars, which are the site's only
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
    slug: "revolutionizing-hr-with-sap-successfactors-a-strategic-approach-to-modern-hcm-solutions",
    title: "The SuccessFactors sequencing decision most HR teams get backwards",
    date: "2026-11-18",
    dateLabel: "18 Nov 2026",
    category: "SuccessFactors",
    pillar: "enterprise-platforms",
    format: "Point of view",
    standfirst: "Programmes are usually sequenced around what hurts most. That is the wrong input.",
    excerpt:
      "Programmes are usually sequenced around what hurts most. That is the wrong input, and it is why rollouts stall at module three.",
    topics: ["SuccessFactors"],
  },
  {
    // Pillar: the piece is about what the AI capabilities in the suite do and how to pilot them,
    // so it sits with Digital, Data & AI (Applied AI, AI feasibility) rather than with the platform.
    slug: "igniting-organizational-potential-sap-successfactors-ai-innovations-revealed-at-sap-successconnect-las-vegas",
    title: "SuccessFactors AI: what is generally available, and what is still a roadmap",
    date: "2026-11-18",
    dateLabel: "18 Nov 2026",
    category: "AI",
    pillar: "digital-data-ai",
    format: "Article",
    standfirst: "Three capabilities worth understanding, and the one metric that predicts whether a pilot survives.",
    excerpt:
      "Three capabilities worth understanding, our own position stated narrowly, and the one metric that predicts whether a pilot survives.",
    topics: ["AI", "vision", "Analytics", "Data"],
  },
  {
    slug: "grow-with-sap",
    title: "What GROW with SAP commits to, and three questions to settle first",
    date: "2026-11-18",
    dateLabel: "18 Nov 2026",
    category: "SAP",
    pillar: "enterprise-platforms",
    format: "Article",
    standfirst: "The constraint is the point of it, and it is the thing most buyers do not price properly.",
    excerpt:
      "The constraint is the point of it, and it is the thing most buyers do not price properly. What the model trades, and how to test the fit.",
    topics: ["GROW", "Public Edition", "Cloud ERP", "ByDesign"],
  },
  {
    slug: "how-rise-with-sap-s-4hana-cloud-can-transform-your-business",
    title: "What RISE actually changes, and what it does not",
    date: "2026-11-18",
    dateLabel: "18 Nov 2026",
    category: "SAP",
    pillar: "enterprise-platforms",
    format: "Point of view",
    standfirst: "RISE is sold as a destination. It is closer to a contracting model.",
    excerpt:
      "RISE is sold as a destination. It is closer to a contracting model, and the difference decides how much of your migration it covers.",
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
