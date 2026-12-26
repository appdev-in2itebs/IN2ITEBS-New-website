/**
 * QUESTIONS THIS SITE ALREADY ANSWERS, WRITTEN AS QUESTIONS.
 *
 * ── WHY ──────────────────────────────────────────────────────────────────────────────────────
 * The headings on this site are statements. "What we have done, what we are building, and what
 * we cannot do" is the best headline on the site and it matches nothing anybody types into
 * anything. A search engine ranks pages; an assistant retrieves *passages*, and it retrieves
 * them best when the passage is shaped like the question it answers.
 *
 * Increasingly the first reader of this site is not a person. For a firm selling eighteen-month
 * SAP programmes to committees, the assistant drafting the buyer's long-list sits upstream of
 * the first conversation, and the questions below are the ones it is actually being asked:
 * *is In2IT EBS a RISE validated partner, how many delivery centres do they really have, what
 * does their "delivered" status mean, which ECC deadline applies to me.*
 *
 * ── THE RULE THAT MAKES THIS SAFE ────────────────────────────────────────────────────────────
 * **No answer here may say anything the page does not already say.**
 *
 * An FAQ block is the easiest place on a website to quietly soften a claim — nobody reviews it,
 * it reads like housekeeping, and six months later it is the only version a machine has read. So
 * every `answer` below is lifted verbatim from shipped copy, every entry names the `source` file
 * it came from, and `tests/metadata.test.ts` fails the build if the text is no longer found
 * there. Edit the page and this file breaks, which is the correct direction for the dependency
 * to run.
 *
 * That gate is the whole reason this file is allowed to exist. An FAQ that has drifted from its
 * page is two different answers to one question, published by a site whose argument is that its
 * claims hold still.
 *
 * ── WHAT DOES NOT BELONG HERE ────────────────────────────────────────────────────────────────
 * Questions we would like to be asked. This is not a place to stage marketing copy as a
 * question; it is a machine-readable index of answers that already exist. If the answer is not
 * on the page, the work is to write the page.
 */

export interface Faq {
  /** The route whose JSON-LD carries this question. */
  route: string;
  /** Phrased the way a buyer asks it, not the way we would title it. */
  question: string;
  /** Verbatim from `source`. See the rule above. */
  answer: string;
  /** Repo-relative path of the file the answer is published from. */
  source: string;
  /**
   * The exact substring of `answer` that must appear in `source`, when the answer joins two
   * sentences or trims a clause. Defaults to the whole answer.
   */
  anchor?: string;
}

export const faqs: Faq[] = [
  // ── The footprint ────────────────────────────────────────────────────────────────────────
  {
    route: "/about/markets/",
    question: "How many delivery centres does In2IT EBS have, and where are they?",
    answer:
      "In2IT EBS operates through five entities and four delivery centres. The locations listed here distinguish staffed offices and delivery centres from registered entities.",
    source: "app/about/markets/page.tsx",
  },

  // ── Commercials ──────────────────────────────────────────────────────────────────────────
  {
    route: "/services/how-we-price/",
    question: "What counts as a change request on an In2IT EBS project?",
    answer:
      "A change request covers work outside the scope agreed at signature. If we have underestimated the effort, we absorb the cost. If your requirements change, we confirm this in writing, with the contract clause that applies, before the additional work starts.",
    source: "app/services/how-we-price/page.tsx",
  },
  {
    route: "/services/how-we-price/",
    question: "Does an In2IT EBS assessment commit you to the project that follows?",
    answer:
      "When we propose an assessment first, it has a fixed price and carries no commitment to further work. You own the output, including any finding that nothing should change yet.",
    source: "app/services/how-we-price/page.tsx",
  },

  // The ECC Prism questions moved with the page onto the v1 Fast track template (16 Dec 2026):
  // content/services-v1/fast-tracks.ts writes its own FAQPage markup, like every v1 service page.
];

/** The entries for one route, in the order they are declared. */
export function faqsFor(route: string): Faq[] {
  return faqs.filter((faq) => faq.route === route);
}

/** Every route that carries FAQ markup — used by the test that checks each one still exists. */
export function faqRoutes(): string[] {
  return [...new Set(faqs.map((faq) => faq.route))];
}
