import { pageMetadata } from "@/lib/metadata";
import { ArticleJsonLd, BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { notFound } from "next/navigation";
import { ArticlePage } from "@/components/insights-v1/article-page";
import { insightArticles } from "@/content/insights";
import { getArticle } from "@/lib/cms/content";

export async function generateStaticParams() {
  return insightArticles.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return pageMetadata(`/insights/${slug}/`, { title: "Insight" });
  return pageMetadata(`/insights/${slug}/`, {
    title: article.title,
    description: article.excerpt,
  });
}

/** One article on the v1 template (December 2026): components/insights-v1/article-page.tsx. */
export default async function InsightPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  return (
    <>
      <BreadcrumbJsonLd path={`/insights/${article.slug}/`} name={article.title} />
      <ArticleJsonLd
        slug={article.slug}
        title={article.title}
        date={article.date}
        excerpt={article.excerpt}
        author={article.authorName || article.body?.author}
      />
      <ArticlePage article={article} />
    </>
  );
}
