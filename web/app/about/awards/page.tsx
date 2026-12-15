import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { AwardsPage } from "@/components/about-v1/sub/awards-page";

export const metadata = pageMetadata("/about/awards/", {
  title: "Awards and memberships",
  description:
    "Five SAP partner awards, each named as it appears on the award, and In2IT EBS's registrations with STPI and NASSCOM.",
});

/**
 * Awards and memberships (v1, December 2026): components/about-v1/sub/awards-page.tsx.
 *
 * Moved from /about/credentials/awards/ when Credentials was removed (owner, 15 December 2026).
 * The photographs of the awards open only on request ("See the award"), since the redesigned
 * pages carry no real-world photographs.
 */
export default function AwardsRoute() {
  return (
    <>
      <BreadcrumbJsonLd path="/about/awards/" name="Awards and memberships" />
      <AwardsPage />
    </>
  );
}
