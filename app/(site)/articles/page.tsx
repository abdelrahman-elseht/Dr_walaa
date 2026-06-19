import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getArticles, getSiteSettings } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteSettings();
  return buildMetadata(site, {
    title: "مقالات توعوية عن أمراض الصدر والتنفس",
    description: "مقالات عربية مبسطة عن أمراض الصدر والحساسية والتنفس مع مراجعة طبية."
  }, "/articles");
}

export default async function ArticlesPage() {
  const articles = await getArticles();
  return (
    <section className="section page-section">
      <div className="container">
        <SectionHeader eyebrow="المقالات" title="تثقيف صحي مبسط" intro="محتوى طبي تعليمي لا يغني عن الكشف أو استشارة الطبيب." />
        <div className="articles-grid">
          {articles.map((article) => (
            <article className="article-card" key={article.slug}>
              <span className="section-eyebrow">{article.category}</span>
              <h2>{article.title}</h2>
              <p>{article.summary}</p>
              <Link href={`/articles/${article.slug}`} className="service-link">قراءة المقال</Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
