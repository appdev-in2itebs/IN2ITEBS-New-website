import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { WhoPage } from "@/components/about-v1/sub/who-page";

export const metadata = pageMetadata("/about/who-we-are/", {
  title: "Who we are",
  description:
    "In2IT EBS plans operational and business technology as one estate. Read our point of view, converged intelligence, and how our three practices apply it.",
});

/**
 * Who we are (v2, 16 December 2026): the firm's point of view, Converged intelligence, then the
 * company behind it. See components/about-v1/sub/who-page.tsx.
 *
 * The legacy vision and values text stays removed (November 2026 remediation): the "Vision" was
 * another company's published statement. The point of view here is the owner's own, refined for
 * the page, and is draft wording until the owner signs it off.
 */
export default function WhoWeArePage() {
  return (
    <>
      <BreadcrumbJsonLd path="/about/who-we-are/" name="Who we are" />
      <WhoPage />
    </>
  );
}
