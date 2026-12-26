import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { OurWorkPage } from "@/components/our-work/our-work-page";
import { ourWorkCopy } from "@/content/our-work";

export const metadata = pageMetadata("/our-work/", {
  title: ourWorkCopy.metaTitle,
  description: ourWorkCopy.metaDescription,
});

export default function Page() {
  return (
    <>
      <BreadcrumbJsonLd path="/our-work/" />
      <OurWorkPage />
    </>
  );
}
