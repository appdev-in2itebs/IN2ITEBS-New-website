import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { ServicePageV1 } from "@/components/services-v1/service-page";
import { advisoryServices, getAdvisoryService } from "@/content/services-v1/advisory";

/** The four Advisory service pages on the v1 services template (December 2026). */
export const dynamicParams = false;

export function generateStaticParams() {
  return advisoryServices.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getAdvisoryService(slug);
  if (!page) return pageMetadata(`/services/advisory/${slug}/`, { title: "Advisory" });
  return pageMetadata(`/services/advisory/${page.slug}/`, {
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
  });
}

export default async function AdvisoryService({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getAdvisoryService(slug);
  if (!page) notFound();
  return (
    <>
      <BreadcrumbJsonLd path={`/services/advisory/${page.slug}/`} name={page.name} />
      <ServicePageV1 page={page} />
    </>
  );
}
