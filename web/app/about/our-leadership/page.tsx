import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { LeadershipPage } from "@/components/about-v1/sub/leadership-page";
import { getCms } from "@/lib/cms/content";

export const metadata = pageMetadata("/about/our-leadership/", {
  title: "Our Leadership",
  description:
    "Meet the leadership team of In2IT EBS: Rudra Shankar Shatapathy, Abhijit Shukla, Sudhansu Mishra and Kunwar Krishna Menon, with their roles and full profiles.",
});

/**
 * Our Leadership: every leader, with their full profile, on one page (owner, 2 December 2026:
 * "it should not give a view the company does not have leaders"), in the roster order of
 * content/leadership.ts. Redesigned December 2026: components/about-v1/sub/leadership-page.tsx.
 */
export default async function OurLeadershipPage() {
  const { leadership } = await getCms();
  return (
    <>
      <BreadcrumbJsonLd path="/about/our-leadership/" name="Our Leadership" />
      <LeadershipPage leaders={leadership} />
    </>
  );
}
