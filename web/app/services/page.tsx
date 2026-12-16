import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { ServicesHub } from "@/components/services-v1/services-hub";
import { servicesHub } from "@/content/services-v1/hub";

export const metadata = pageMetadata("/services/", {
  title: "Services",
  description: servicesHub.metaDescription,
});

/*
 * The Services hub (v1, 16 December 2026): the three practices, every service under its practice,
 * the Fast tracks and the closing, on the same templates as the pillar pages. The previous page
 * (service group panels, tools band) is in git history.
 */
export default function ServicesIndexPage() {
  return (
    <>
      <BreadcrumbJsonLd path="/services/" />
      <ServicesHub />
    </>
  );
}
