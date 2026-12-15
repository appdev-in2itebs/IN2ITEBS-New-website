import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { InsightsPage } from "@/components/insights-v1/insights-page";
import { getCms } from "@/lib/cms/content";

export const metadata = pageMetadata("/insights/", {
  title: "Insights",
  description:
    "Points of view from our Advisory, Enterprise Platforms and Digital, Data & AI practices on SAP, SuccessFactors and enterprise programmes.",
});

/** v1 (December 2026): see components/insights-v1/insights-page.tsx. */
export default async function Page() {
  const { articles } = await getCms();
  return (
    <>
      <BreadcrumbJsonLd path="/insights/" />
      <InsightsPage articles={articles.filter((a) => !a.href)} />
    </>
  );
}
