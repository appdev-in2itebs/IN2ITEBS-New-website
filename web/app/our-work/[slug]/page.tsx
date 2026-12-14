import { notFound, permanentRedirect } from "next/navigation";
import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { StoryPage } from "@/components/our-work/story-page";
import { publicCaseStudies, getCaseStudy, canonicalCaseStudySlug } from "@/content/case-studies";

export async function generateStaticParams() {
  return publicCaseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return pageMetadata(`/our-work/${slug}/`, { title: "Client story" });
  // The title is the client label alone (the solution stays on the page). A study without its own
  // summary falls back to a sentence boundary, so the description does not end mid-word.
  const fallback = study.scenario.slice(0, 152);
  const cut = fallback.lastIndexOf(". ");
  return pageMetadata(`/our-work/${slug}/`, {
    title: study.metaTitle ?? study.client,
    description: study.summary ?? (cut > 70 ? fallback.slice(0, cut + 1) : `${fallback.trimEnd()}…`),
  });
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const moved = canonicalCaseStudySlug(slug);
  if (moved) permanentRedirect(`/our-work/${moved}/`);
  const study = getCaseStudy(slug);
  if (!study) notFound();
  return (
    <>
      <BreadcrumbJsonLd path={`/our-work/${study.slug}/`} name={study.client} />
      <StoryPage study={study} />
    </>
  );
}
