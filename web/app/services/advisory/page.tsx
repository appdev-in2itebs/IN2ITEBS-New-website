import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { PillarPageV1 } from "@/components/services-v1/pillar-page";
import { advisoryPillar } from "@/content/services-v1/advisory";

/**
 * The Advisory pillar page on the v1 services template (December 2026). A static route, so it
 * takes precedence over app/services/[slug]/ for this one address.
 */
export const metadata = pageMetadata("/services/advisory/", {
  title: { absolute: advisoryPillar.metaTitle },
  description: advisoryPillar.metaDescription,
});

export default function AdvisoryHub() {
  return (
    <>
      <BreadcrumbJsonLd path="/services/advisory/" name="Advisory" />
      <PillarPageV1 page={advisoryPillar} />
    </>
  );
}
