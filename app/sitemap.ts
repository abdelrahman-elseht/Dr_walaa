import type { MetadataRoute } from "next";
import { getArticles, getServices } from "@/lib/data";
import { siteUrl } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, articles] = await Promise.all([getServices(), getArticles()]);
  const staticRoutes = ["", "/services", "/certificates", "/articles", "/privacy", "/medical-disclaimer"];
  return [
    ...staticRoutes.map((path) => ({ url: siteUrl(path), lastModified: new Date() })),
    ...services.map((service) => ({ url: siteUrl(`/services/${service.slug}`), lastModified: new Date() })),
    ...articles.map((article) => ({ url: siteUrl(`/articles/${article.slug}`), lastModified: new Date(article.lastReviewedAt || article.publishedAt) }))
  ];
}
