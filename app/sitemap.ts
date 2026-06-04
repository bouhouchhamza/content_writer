import type { MetadataRoute } from "next";

import { getAllArticles, getCategories } from "@/lib/content";
import { absoluteUrl } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [articles, categories] = await Promise.all([
    getAllArticles(),
    getCategories()
  ]);

  const staticPages = [
    "",
    "about",
    "contact",
    "privacy-policy",
    "terms",
    "disclaimer"
  ].map((path) => ({
    url: absoluteUrl(`/${path}`),
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: path ? 0.6 : 1
  }));

  const categoryPages = categories.map((category) => ({
    url: absoluteUrl(`/${category.slug}`),
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8
  }));

  const articlePages = articles.map((article) => ({
    url: absoluteUrl(article.url),
    lastModified: new Date(article.updatedAt || article.date),
    changeFrequency: "monthly" as const,
    priority: 0.9
  }));

  return [...staticPages, ...categoryPages, ...articlePages];
}
