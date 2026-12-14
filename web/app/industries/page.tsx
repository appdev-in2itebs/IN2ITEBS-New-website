import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { IndustriesPageV1 } from "@/components/industries-v1/industries-page";

export const metadata = pageMetadata("/industries/", {
  title: "Industries",
  description:
    "Client work across mining, power, the public sector, manufacturing, consumer goods and technology, from offices in five countries.",
});

/**
 * The v1 Industries page (December 2026). The previous page (operating-context tiles, a 13-card
 * sector index, "How each page works" and the NDA case-study band) is in git history before this
 * commit; see components/industries-v1/industries-page.tsx for what replaced it and why.
 */
export default function IndustriesPage() {
  return (
    <>
      <BreadcrumbJsonLd path="/industries/" />
      <IndustriesPageV1 />
    </>
  );
}
