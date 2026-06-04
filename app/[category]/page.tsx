import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ArticleCard } from "@/components/ArticleCard";
import {
  getArticlesByCategory,
  getCategories,
  getCategorySlugs
} from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { titleFromSlug } from "@/lib/slug";

export const revalidate = 3600;

type CategoryPageProps = {
  params: Promise<{
    category: string;
  }>;
};

export async function generateStaticParams() {
  const categories = await getCategorySlugs();
  return categories.map((category) => ({ category }));
}

export async function generateMetadata({
  params
}: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const categories = await getCategories();
  const summary = categories.find((item) => item.slug === category);

  if (!summary) {
    return buildMetadata({
      title: "Category",
      description: "Browse health articles by category.",
      path: `/${category}`,
      noIndex: true
    });
  }

  return buildMetadata({
    title: `${summary.name} Articles`,
    description: summary.description,
    path: `/${summary.slug}`
  });
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  const articles = await getArticlesByCategory(category);

  if (!articles.length) {
    notFound();
  }

  const categoryName = titleFromSlug(category);

  return (
    <main className="container page-shell">
      <p className="eyebrow">Category</p>
      <h1>{categoryName}</h1>
      <p className="page-intro">
        Browse reviewed articles in this topic. Each guide includes visible
        dates, authorship, references, and a clear medical disclaimer.
      </p>
      <div className="article-grid">
        {articles.map((article) => (
          <ArticleCard key={article.url} article={article} />
        ))}
      </div>
    </main>
  );
}
