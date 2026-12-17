import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { ServicePageV1 } from "@/components/services-v1/service-page";
import { erpAreaPages, getErpAreaPage } from "@/content/services-v1/erp-areas";

/**
 * Pages one level below a service. Today only ERP transformation's business areas
 * (/services/erp-transformation/<area>/, owner, 17 Dec 2026); every other pair is a 404.
 */
export const dynamicParams = false;

const PARENT = "erp-transformation";

export function generateStaticParams() {
  return erpAreaPages.map((page) => ({ slug: PARENT, area: page.slug }));
}

function find(slug: string, area: string) {
  return slug === PARENT ? getErpAreaPage(area) : undefined;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string; area: string }> }) {
  const { slug, area } = await params;
  const page = find(slug, area);
  if (!page) return pageMetadata(`/services/${slug}/${area}/`, { title: "Service" });
  return pageMetadata(`/services/${PARENT}/${page.slug}/`, {
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
  });
}

export default async function ServiceArea({ params }: { params: Promise<{ slug: string; area: string }> }) {
  const { slug, area } = await params;
  const page = find(slug, area);
  if (!page) notFound();
  return (
    <>
      <BreadcrumbJsonLd path={`/services/${PARENT}/${page.slug}/`} name={page.name} />
      <ServicePageV1 page={page} />
    </>
  );
}
