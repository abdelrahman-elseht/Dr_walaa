import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PortableText } from "@portabletext/react";
import { JsonLd } from "@/components/ui/JsonLd";
import { getArticleBySlug, getArticles, getSiteSettings } from "@/lib/data";
import { articleJsonLd, breadcrumbJsonLd, buildMetadata, faqJsonLd } from "@/lib/seo";

export async function generateStaticParams() {
  const articles = await getArticles();
  return articles.map((article) => ({ slug: article.slug }));
}

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const [site, article] = await Promise.all([getSiteSettings(), getArticleBySlug(slug)]);
  if (!article) return buildMetadata(site, undefined, "/articles");
  return buildMetadata(site, article.seo || { title: article.title, description: article.summary }, `/articles/${article.slug}`);
}

export default async function ArticleDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const [site, article] = await Promise.all([getSiteSettings(), getArticleBySlug(slug)]);
  if (!article) notFound();

  return (
    <section className="section page-section">
      <div className="container narrow">
        <JsonLd data={articleJsonLd(article, site)} />
        <JsonLd data={breadcrumbJsonLd([{ name: "الرئيسية", path: "/" }, { name: "المقالات", path: "/articles" }, { name: article.title, path: `/articles/${article.slug}` }])} />
        {article.faq.length ? <JsonLd data={faqJsonLd(article.faq)} /> : null}
        <div className="detail-hero">
          <span className="section-eyebrow">{article.category}</span>
          <h1 className="section-title">{article.title}</h1>
          <p className="section-intro">{article.summary}</p>
          <p className="article-meta">مراجعة: {article.reviewer} | آخر مراجعة: {article.lastReviewedAt}</p>
        </div>
        <article className="prose detail-body">
          {Array.isArray(article.body) ? <PortableText value={article.body} /> : <p>{article.body}</p>}
        </article>
      </div>
    </section>
  );
}
