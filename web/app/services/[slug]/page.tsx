import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd, FaqJsonLd } from "@/components/seo/json-ld";
import { ServicePageV2 } from "@/components/sections/service-page-v2";
import { PillarPageV1 } from "@/components/services-v1/pillar-page";
import { ServicePageV1 } from "@/components/services-v1/service-page";
import { OfferPageV1 } from "@/components/services-v1/offer-page";
import { getFastTrack } from "@/content/services-v1/fast-tracks";
import { servicePages } from "@/content/legacy-services";
import {
  enterpriseSystemsPillar,
  enterpriseSystemsServices,
  getEnterpriseSystemsService,
  retiredServiceSlugs,
} from "@/content/services-v1/enterprise-systems";
import { digitalDataAiPillar, getDigitalDataAiService } from "@/content/services-v1/digital-data-ai";
import { getService } from "@/lib/cms/content";

export async function generateStaticParams() {
  // /services/advisory/ has its own static route (app/services/advisory/page.tsx).
  const legacy = servicePages
    .map((page) => page.slug)
    .filter((slug) => slug !== "advisory" && !retiredServiceSlugs.includes(slug));
  const v1 = enterpriseSystemsServices.map((page) => page.slug);
  return [...new Set([...legacy, ...v1])].map((slug) => ({ slug }));
}

/**
 * The pages already moved onto the v1 services templates (December 2026). Their copy lives in
 * content/services-v1/ and is not overlaid by /admin/content edits.
 */
function v1Page(slug: string) {
  for (const pillar of [enterpriseSystemsPillar, digitalDataAiPillar]) {
    if (slug === pillar.slug) return { kind: "pillar" as const, page: pillar };
  }
  const service = getEnterpriseSystemsService(slug) ?? getDigitalDataAiService(slug);
  if (service) return { kind: "service" as const, page: service };
  // the six Fast tracks (16 Dec 2026), content/services-v1/fast-tracks.ts
  const offer = getFastTrack(slug);
  if (offer) return { kind: "offer" as const, page: offer };
  return null;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const v1 = v1Page(slug);
  if (v1) {
    return pageMetadata(`/services/${v1.page.slug}/`, {
      title: { absolute: v1.page.metaTitle },
      description: v1.page.metaDescription,
    });
  }
  const page = await getService(slug);
  if (!page) return pageMetadata(`/services/${slug}/`, { title: "Service" });
  return pageMetadata(`/services/${page.slug}/`, {
    title: page.metaTitle ?? page.name,
    description: page.metaDescription,
  });
}

/**
 * One template for every service the existing site's menu lists. The copy is the existing page's
 * own (content/legacy-services.ts) with any edit saved in /admin/content laid over it; the design is
 * the one approved on 2026-09-20 (v2.tsx). Pages already on the v1 templates render those instead.
 */
export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const v1 = v1Page(slug);
  if (v1) {
    return (
      <>
        <BreadcrumbJsonLd path={`/services/${v1.page.slug}/`} name={v1.page.name} />
        {v1.kind === "pillar" ? (
          <PillarPageV1 page={v1.page} />
        ) : v1.kind === "offer" ? (
          <OfferPageV1 page={v1.page} />
        ) : (
          <ServicePageV1 page={v1.page} />
        )}
      </>
    );
  }
  const page = await getService(slug);
  if (!page) notFound();
  return (
    <>
      <BreadcrumbJsonLd path={`/services/${page.slug}/`} name={page.name} />
      <FaqJsonLd route={`/services/${page.slug}/`} />
      <ServicePageV2 page={page} />
    </>
  );
}
