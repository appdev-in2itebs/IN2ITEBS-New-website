import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { PartnershipsPage } from "@/components/about-v1/sub/partnerships-page";

export const metadata = pageMetadata("/about/partnerships/", {
  title: "Partnerships",
  description:
    "SAP Gold Partner, Salesforce and Workday partners in India, RISE delivered on Azure, AWS and Google Cloud, with named data and content platform partners.",
});

/**
 * Partnerships (v1, December 2026): components/about-v1/sub/partnerships-page.tsx.
 *
 * One page, replacing ten partner pages the old site could not fill. For each partnership it
 * states the tier, what we deliver under it, and where we have delivered it. Every tier requires
 * written confirmation from Alliances before publish.
 */
export default function PartnershipsRoute() {
  return (
    <>
      <BreadcrumbJsonLd path="/about/partnerships/" name="Partnerships" />
      <PartnershipsPage />
    </>
  );
}
