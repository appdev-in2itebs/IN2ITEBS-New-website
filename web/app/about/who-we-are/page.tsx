import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { WhoPage } from "@/components/about-v1/sub/who-page";

export const metadata = pageMetadata("/about/who-we-are/", {
  title: "Who we are",
  description:
    "The In2IT EBS company profile: registered facts, people and clients, credentials, our three practices and the nine industries we work in.",
});

/**
 * Who we are (v1, December 2026): the company profile. See components/about-v1/sub/who-page.tsx.
 *
 * The legacy vision and values text stays removed (November 2026 remediation): the "Vision" was
 * another company's published statement. Nothing replaces it until approved copy exists; this
 * page carries facts the site already publishes instead.
 */
export default function WhoWeArePage() {
  return (
    <>
      <BreadcrumbJsonLd path="/about/who-we-are/" name="Who we are" />
      <WhoPage />
    </>
  );
}
