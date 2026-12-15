import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { AwardsPage } from "@/components/about-v1/sub/awards-page";

export const metadata = pageMetadata("/about/credentials/awards/", {
  title: "Awards and memberships",
  description:
    "Five SAP partner awards, each named as it appears on the award, and In2IT EBS's registrations with STPI and NASSCOM.",
});

/**
 * Awards and memberships (v1, December 2026): components/about-v1/sub/awards-page.tsx.
 *
 * A page of its own, one link from Credentials: a buyer checking a designation wants the list on
 * Credentials, a bid team assembling a submission wants the awards themselves. The photographs of
 * the awards open only on request ("See the award"), since the redesigned pages carry no
 * real-world photographs.
 */
export default function AwardsRoute() {
  return (
    <>
      <BreadcrumbJsonLd path="/about/credentials/awards/" name="Awards and memberships" />
      <AwardsPage />
    </>
  );
}
