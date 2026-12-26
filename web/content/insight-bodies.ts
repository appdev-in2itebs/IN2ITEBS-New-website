/**
 * Article bodies.
 *
 * ── REWRITTEN 18 NOVEMBER 2026 ───────────────────────────────────────────────────────────────
 * Four of these were transcribed from the live site and were, on inspection, SAP's marketing
 * written in SAP's voice about SAP's products — "a holistic program", "empowers organizations",
 * "in today's fast-paced, technology-driven landscape" — with one carrying SAP's own campaign
 * line as its strapline and another running under a named executive's byline. Three problems in
 * one: a copyright exposure, no argument only we could make, and a voice that contradicts the
 * rest of this site, where /about/where-we-stand/ publishes what we cannot do.
 *
 * They were rewritten rather than deleted, so the slugs, the URLs and the inbound links survive.
 * Every claim in the new text is one this repository already evidences: the module set in
 * content/capability-status.ts, the RISE Validated Partner gap, the hyperscaler boundary, and the
 * narrow AI position. If a claim here stops being true, the capability table is the source of
 * truth and this file follows it, not the other way round.
 *
 * ── DECEMBER 2026 (v1 Insights) ───────────────────────────────────────────────────────────────
 * Four articles remain. SimplifyTalent and SimplifyHiring are SAP qualified partner packages, not
 * articles: their bodies went, their scope stays in content/qpps.ts, and their old /insights/ URLs
 * redirect to the SuccessFactors service page (content/redirects.mjs). The six WordPress theme-demo
 * bodies that were never published here (content/compliance.ts, blockedInsightSlugs) were deleted.
 * ─────────────────────────────────────────────────────────────────────────────────────────────
 *
 * Originally transcribed from in2itebs.com (re-captured 2026-09-21 against the live pages).
 * The text is the live site's, block for block and word for word: its section headings, its bold
 * sub-headings, its inline images (under /public/insights/body) and its author photos, in the live
 * order. Only the site chrome around the article (header, footer, comment form, share bar), the
 * title, which the page header prints, and six author photos whose files the live server no longer
 * has (they 404 there too) are left out. `author`, `authorRole` and `authorDate` carry
 * the byline the article itself prints, where it has one.
 *
 * "grow-with-sap" is an event landing page on the live site rather than a written article — it
 * carries a forum title, a strapline and a "Register Now" button and nothing else, so that is all
 * there is to show. The button keeps the live site's own destination path, which
 * content/redirects.mjs resolves on this site.
 */
import { harnessBlocks } from "./insight-harness";

export type InsightBlock =
  | {
      type: "heading" | "paragraph" | "listItem";
      /** Inline **double asterisks** set a phrase in bold, as the source document does. */
      text: string;
      /** The whole first sentence in bold (older bodies). Prefer `lead`. */
      strong?: boolean;
      /** A bold lead-in printed before `text`, such as "Duplicated spend." */
      lead?: string;
      /** A numbered list item's number. */
      n?: number;
      /** 3 for a sub-heading inside a section. */
      level?: 3;
    }
  /** A figure from the piece itself: a diagram, with its own label and caption under it. */
  | { type: "figure"; src: string; width: number; height: number; alt: string; label?: string; caption: string }
  /** A table: a header row, then rows whose first cell names the row. */
  | { type: "table"; head: string[]; rows: string[][] }
  /** A boxed passage: one statement (`lead` + `text`) or a titled numbered list (`title` + `items`). */
  | {
      type: "callout";
      title?: string;
      lead?: string;
      text?: string;
      items?: { n?: number; lead: string; text: string }[];
    }
  /** Short parallel passages set side by side on wide screens. */
  | { type: "columns"; items: { title: string; text: string }[] }
  /** Small print: a key to a table, a list of standards, sources. */
  | { type: "note"; text: string }
  | { type: "image"; src: string; alt?: string }
  | { type: "link"; text: string; href: string }
  /**
   * The itemised scope of an SAP-qualified package, expanded at render time from
   * `content/qpps.ts` by its `short` name.
   *
   * It is a reference rather than a copy on purpose. This content used to live in a JPEG on this
   * page and nowhere else; transcribing it into the article as flat text would have fixed the
   * accessibility problem and created a worse one, because the same scope also appears on the
   * practice page, and two hand-maintained copies of a fixed-price package's contents will
   * disagree within a year. The scope is a commercial commitment, so it gets one source.
   */
  | { type: "scope"; package: string };

export const insightBodies: Record<
  string,
  { author?: string; authorRole?: string; authorDate?: string; blocks: InsightBlock[] }
> = {
  "integrated-enterprise-harness": {
    author: "Rudra Shankar Shatapathy",
    authorRole: "Managing Director, In2IT EBS",
    blocks: harnessBlocks,
  },
  "revolutionizing-hr-with-sap-successfactors-a-strategic-approach-to-modern-hcm-solutions": {
    blocks: [
      {
        type: "paragraph",
        text: "Most SuccessFactors programmes in India are sequenced around what the HR team wants to fix first. That is the wrong input, and it is the most common reason a rollout stalls at module three.",
      },
      { type: "heading", text: "Why sequencing beats module selection" },
      {
        type: "paragraph",
        text: "The suite is modular, which makes it tempting to treat the order as a matter of priority: recruitment hurts most, so start with Recruiting. The problem is that every module downstream of Employee Central reads its organisational structure, its position management and its employee master from Employee Central. Start elsewhere and you build the second module against a structure you have not yet agreed.",
      },
      {
        type: "paragraph",
        text: "We run Employee Central, Recruiting, Onboarding, Performance and Goals, Compensation, Succession and Learning in production across several sectors. The programmes that went smoothly settled the organisational model first. The ones that did not, re-did it later at three times the cost.",
      },
      { type: "heading", text: "The four decisions to take before configuration starts" },
      {
        type: "paragraph",
        text: "Position management or job-based. This is the one that is genuinely hard to reverse, and in organisations with sanctioned strength — public sector undertakings especially — position management is usually the only model that reconciles with how establishment is actually controlled.",
        strong: true,
      },
      {
        type: "paragraph",
        text: "Where payroll sits. SuccessFactors Employee Central Payroll, a third-party Indian payroll, or the existing SAP payroll kept in place. Each is defensible. What is not defensible is deciding after Employee Central is configured, because the integration pattern differs in each case.",
        strong: true,
      },
      {
        type: "paragraph",
        text: "How many legal entities, and whether they share a process. Groups with multiple registered entities often assume a single template and discover statutory divergence during user acceptance testing.",
        strong: true,
      },
      {
        type: "paragraph",
        text: "Who owns data quality in the legacy system. Migration surfaces every gap in the records you have been living with. Somebody needs to own the cleanup before the cutover, not during it.",
        strong: true,
      },
      { type: "heading", text: "On the AI capability" },
      {
        type: "paragraph",
        text: "SAP has extended AI across the suite and the demonstrations are genuinely impressive. Our position on it is narrower than the marketing: we have delivered advisory work on feasibility, and agents built with Joule Studio on SAP Business AI Platform are an investment for us rather than something we can point at a reference for.",
      },
      {
        type: "paragraph",
        text: "If an implementation partner tells you their AI capability is proven, ask which client, which module and which month it went live. We would expect to be asked the same.",
      },
      { type: "heading", text: "What a realistic first phase looks like" },
      {
        type: "paragraph",
        text: "Employee Central with the organisational model agreed and signed, one payroll integration, and one downstream module chosen because it shares the most data with Employee Central rather than because it is the loudest complaint. Everything else follows more cheaply once that is stable.",
      },
      { type: "link", text: "Our SuccessFactors practice", href: "/services/hr-and-payroll/" },
    ],
  },

  "igniting-organizational-potential-sap-successfactors-ai-innovations-revealed-at-sap-successconnect-las-vegas": {
    blocks: [
      {
        type: "paragraph",
        text: "SAP has extended AI across the SuccessFactors suite, and the gap between what is demonstrated at a conference and what you can put in front of an HR team next quarter is wider than the announcements suggest. Here is how we separate the two.",
      },
      { type: "heading", text: "Three capabilities worth understanding" },
      {
        type: "paragraph",
        text: "Generative assistance in authoring. Job descriptions, learning recommendations and summaries generated from data already in the suite. This is the most mature of the three and the easiest to pilot, because a bad output is visible immediately and costs nothing to discard.",
        strong: true,
      },
      {
        type: "paragraph",
        text: "Joule, the natural-language assistant embedded in the solutions. Useful where a user knows what they want but not where the system keeps it. Its value depends almost entirely on how clean your configuration is — an assistant over a badly modelled org structure answers confidently and wrongly.",
        strong: true,
      },
      {
        type: "paragraph",
        text: "The talent intelligence hub, which puts a single skills model behind recruiting, learning, development, performance and succession. This is the one with the largest potential and the longest runway, because it only pays back once the skills data underneath it is real.",
        strong: true,
      },
      { type: "heading", text: "Our position, stated narrowly" },
      {
        type: "paragraph",
        text: "We have delivered advisory work on AI feasibility. Agents built with Joule Studio on SAP Business AI Platform are an investment for us, not a reference we can point you at. We have delivered applied AI in narrow production scopes elsewhere — document and computer vision work at a state undertaking — and the broader agentic claim is not one we make yet.",
      },
      {
        type: "paragraph",
        text: "We publish that distinction because the alternative is letting a demonstration stand in for delivery evidence, and in this market that happens often enough to be worth guarding against.",
      },
      { type: "heading", text: "How we would suggest approaching it" },
      {
        type: "paragraph",
        text: "Pick one process where a wrong answer is cheap and visible, run it for a quarter, and measure whether anybody chose to keep using it once the novelty wore off. Adoption after ninety days is the only metric here that predicts anything.",
      },
      {
        type: "paragraph",
        text: "And before any of it, check the configuration underneath. Every AI capability in the suite reads the same organisational data as every other module, and none of them improve it.",
      },
    ],
  },

  "grow-with-sap": {
    blocks: [
      {
        type: "paragraph",
        text: "GROW is SAP's route to S/4HANA Cloud Public Edition for organisations that do not want a two-year programme. The constraint it imposes is the point of it, and it is also the thing most buyers do not price properly.",
      },
      { type: "heading", text: "What the model actually trades" },
      {
        type: "paragraph",
        text: "Public Edition is a standardised cloud ERP on a fixed release cycle. You adopt SAP's process model rather than configuring your own, extensions sit outside the core, and SAP upgrades the system on its schedule rather than yours.",
      },
      {
        type: "paragraph",
        text: "In exchange you get a go-live measured in weeks, a predictable subscription, and no upgrade project ever again. For a business that has outgrown spreadsheets or a local accounting package, that trade is usually correct. For one with twenty years of process variation it usually is not, and a partner who does not tell you which you are is not worth engaging.",
      },
      { type: "heading", text: "Three questions to settle before you sign" },
      {
        type: "paragraph",
        text: "Which of your processes genuinely cannot change? Not which ones you would prefer to keep — which ones are fixed by a regulator, a customer contract or a statutory filing. That list is the real test of whether Public Edition fits, and it is almost always shorter than the first draft.",
        strong: true,
      },
      {
        type: "paragraph",
        text: "What happens to your extensions at the next release? Anything built outside the core has to be regression-tested on SAP's cycle, not yours. Ask who does that work and whether it is inside the price you have been quoted.",
        strong: true,
      },
      {
        type: "paragraph",
        text: "Is the quoted price the whole price? Licence, implementation, integration to the systems you are keeping, data migration and the first year of support are five separate numbers. A fixed price that covers one of them is not a fixed price.",
        strong: true,
      },
      { type: "heading", text: "Our own packaged version of this" },
      {
        type: "paragraph",
        text: "In2IT Converged Pulse for SAP GROW Fast is our own packaged version of this, and one of three packages SAP has reviewed and published. Finance, Sales and Procurement on SAP Cloud ERP with Employee Central alongside, live in about twelve weeks, with scope, planned duration and price all three stated before signature. It is not for everyone, and the conversation that decides whether it fits is deliberately the first one rather than the last.",
      },
      { type: "link", text: "Converged Pulse", href: "/services/converged-pulse/" },
    ],
  },

  "how-rise-with-sap-s-4hana-cloud-can-transform-your-business": {
    author: "Sridhar Ayalam",
    authorRole: "Chief Solutions Officer, In2IT EBS",
    authorDate: "18 November 2026",
    blocks: [
      {
        type: "paragraph",
        text: "RISE with SAP is sold as a destination. It is closer to a contracting model, and the difference decides how much of your migration it actually covers.",
      },
      { type: "heading", text: "What RISE is, stated plainly" },
      {
        type: "paragraph",
        text: "RISE bundles S/4HANA Cloud Private Edition, the infrastructure it runs on, and a defined set of SAP-delivered services into one subscription with one SAP contract. That is the whole of it. It is a commercial wrapper around things that previously sat in three or four agreements, and the value of the wrapper is real: one renewal date, one escalation path, one party accountable for the platform layer.",
      },
      {
        type: "paragraph",
        text: "What it does not do is perform your conversion. The migration, the custom code, the interfaces, the data and the decisions about what your processes should look like afterwards are all still yours, and they are where the programme succeeds or fails.",
      },
      { type: "heading", text: "The question that actually decides your timeline" },
      {
        type: "paragraph",
        text: "Brownfield or greenfield is the decision, and most organisations settle it on the wrong grounds — usually a preference for a clean start that does not survive contact with twenty years of process variation.",
      },
      {
        type: "paragraph",
        text: "A brownfield conversion carries your history across, including the parts you do not like. It is faster, it is cheaper, and it protects the configuration decisions somebody made for a reason nobody now remembers. A greenfield build gives you a standard core and makes you re-earn every deviation from it. That is healthy, and it is also a two-year conversation with your business about why things are the way they are.",
      },
      {
        type: "paragraph",
        text: "Our own position is a matter of record: brownfield conversions and RISE migrations are in production here, including at state utilities and public sector undertakings. That is where our evidence is, and it is where we will argue from.",
      },
      { type: "heading", text: "Who runs the infrastructure, and why it matters to your contract" },
      {
        type: "paragraph",
        text: "Under RISE, SAP contracts with a hyperscaler for the region and the infrastructure. We design and run the estate on top of it. We do not resell hosting or hardware, and we will name the hyperscaler before you sign rather than after.",
      },
      {
        type: "paragraph",
        text: "This matters more than it sounds. Where in-country data residency is a regulatory requirement rather than a preference — which it is for most of the public-sector and utility work we do — the region selection is a contractual term, not an implementation detail. Settle it in the commercial conversation.",
      },
      { type: "heading", text: "One thing to check before a public-sector tender" },
      {
        type: "paragraph",
        text: "Some Indian public-sector tenders now use the RISE with SAP Validated Partner designation as a pre-qualification criterion. We do not hold it. Where a tender requires it, we are not eligible to bid alone and would need to bid with a partner who holds it.",
      },
      {
        type: "paragraph",
        text: "We would rather state that at the start of a pursuit than discover it at submission. If you are building a tender and the designation matters to you, ask every bidder for it in writing and check the answer against SAP's own partner directory.",
      },
      { type: "heading", text: "What we would ask you before quoting" },
      {
        type: "paragraph",
        text: "How much custom code is in scope, and how much of it is still executed. What your database position is today. Whether you have a date you are working to, and where that date came from. Whether in-country hosting is a requirement or a preference. And which of your interfaces have an owner who still works here.",
      },
      {
        type: "paragraph",
        text: "Those five answers move a RISE estimate more than any other input. If a partner quotes you without asking them, the number is a placeholder.",
      },
      { type: "link", text: "Our RISE and S/4HANA practice", href: "/services/erp-transformation/" },
    ],
  },
};
