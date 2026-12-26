import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { PlanPage } from "@/components/plan-v1/plan-page";
import type { Hub } from "@/components/plan-v1/hub-picker";
import { getCms } from "@/lib/cms/content";
import { planHubList } from "@/content/plan-v1";
import { briefStories } from "@/lib/brief-stories";

export const metadata = pageMetadata("/contact/", {
  title: "Plan your next change",
  description:
    "Build a one-page brief for the change you have in mind, attach a document if you have one, and find the In2IT EBS office nearest you.",
});

/**
 * Plan your next change (v1, December 2026): see components/plan-v1/plan-page.tsx. It replaces the
 * old contact page (form, India offices, global entities, role mailboxes), which is in git history.
 */
export default async function ContactPage() {
  // Offices as edited in /admin/content.
  const { offices } = await getCms();
  const bySlug = new Map(offices.map((o) => [o.slug, o]));
  const hubs: Hub[] = planHubList.flatMap((h) => {
    const o = bySlug.get(h.office);
    if (!o) return [];
    return [
      {
        id: h.id,
        region: h.region,
        city: o.city,
        address: o.address ?? "",
        email: o.email ?? "",
        timeZone: h.timeZone,
        lead: h.lead,
        at: h.at,
        also: h.also.map((s) => bySlug.get(s)?.city).filter((c): c is string => Boolean(c)),
      },
    ];
  });
  return (
    <>
      <BreadcrumbJsonLd path="/contact/" />
      <PlanPage hubs={hubs} stories={briefStories()} />
    </>
  );
}
