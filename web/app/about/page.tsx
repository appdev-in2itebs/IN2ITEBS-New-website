import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { AboutPage } from "@/components/about-v1/about-page";
import { getCms } from "@/lib/cms/content";

export const metadata = pageMetadata("/about/", {
  title: "About us",
  description:
    "In2IT EBS: an enterprise technology firm of 500+ people across Advisory, Enterprise Platforms and Digital, Data & AI, delivering in 30+ countries.",
});

/** v1 (December 2026): see components/about-v1/about-page.tsx. The previous page is in git history. */
export default async function Page() {
  const { leadership } = await getCms();
  return (
    <>
      <BreadcrumbJsonLd path="/about/" />
      <AboutPage leaders={leadership} />
    </>
  );
}
