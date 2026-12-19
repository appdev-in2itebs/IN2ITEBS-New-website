import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd, FaqJsonLd } from "@/components/seo/json-ld";
import { MarketsPage } from "@/components/about-v1/sub/markets-page";

export const metadata = pageMetadata("/about/markets/", {
  title: "Where we operate",
  description:
    "Headquartered in Bengaluru, with four delivery centres and five legal entities — and the data residency position for every market we deliver in.",
});

/**
 * Where we operate (v1, December 2026): components/about-v1/sub/markets-page.tsx.
 *
 * This page exists because a buyer checking whether we are real in their market previously found
 * an address. Public-sector and regulated buyers check this before anything else, and data
 * residency is a procurement question in every market we are in.
 *
 * A new market is one entry in content/regions.ts, added when the entity exists or there is a
 * delivered engagement, not when there is a pursuit.
 *
 * The headline and lead stay in this file: tests/house-style.test.ts checks the counted headline
 * against content/site.ts, and content/faqs.ts quotes the lead as an answer.
 */
const hero = {
  h1: "Our offices and delivery locations.",
  accent: "delivery locations",
  sub: "In2IT EBS operates through five entities and four delivery centres. The locations listed here distinguish staffed offices and delivery centres from registered entities.",
};

export default function MarketsRoute() {
  return (
    <>
      <BreadcrumbJsonLd path="/about/markets/" name="Where we operate" />
      <FaqJsonLd route="/about/markets/" />
      <MarketsPage hero={hero} />
    </>
  );
}
