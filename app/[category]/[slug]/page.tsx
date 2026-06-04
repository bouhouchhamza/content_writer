import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import { notFound } from "next/navigation";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";

import { AdSlot } from "@/components/AdSlot";
import { AuthorBox } from "@/components/AuthorBox";
import { Disclaimer } from "@/components/Disclaimer";
import { FAQ } from "@/components/FAQ";
import { JsonLd } from "@/components/JsonLd";
import { References } from "@/components/References";
import { RelatedPosts } from "@/components/RelatedPosts";
import { TableOfContents } from "@/components/TableOfContents";
import { mdxComponents } from "@/components/mdx-components";
import {
  getAllArticles,
  getArticleBySlug,
  getRelatedArticles
} from "@/lib/content";
import { extractHeadings, formatDate } from "@/lib/mdx";
import {
  createArticleSchema,
  createBreadcrumbSchema,
  createFAQSchema
} from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const revalidate = 3600;

type ArticlePageProps = {
  params: Promise<{
    category: string;
    slug: string;
  }>;
};

export async function generateStaticParams() {
  const articles = await getAllArticles();

  return articles.map((article) => ({
    category: article.category,
    slug: article.slug
  }));
}

export async function generateMetadata({
  params
}: ArticlePageProps): Promise<Metadata> {
  const { category, slug } = await params;
  const article = await getArticleBySlug(category, slug);

  if (!article) {
    return buildMetadata({
      title: "Article",
      description: "Health article not found.",
      path: `/${category}/${slug}`,
      noIndex: true
    });
  }

  return buildMetadata({
    title: article.title,
    description: article.description,
    path: article.url,
    image: article.coverImage,
    type: "article",
    publishedTime: article.date,
    modifiedTime: article.updatedAt || article.date
  });
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { category, slug } = await params;
  const article = await getArticleBySlug(category, slug);

  if (!article) {
    notFound();
  }

  const headings = extractHeadings(article.content);
  const relatedPosts = await getRelatedArticles(article);
  const faqSchema = createFAQSchema(article);

  return (
    <>
      <JsonLd data={createArticleSchema(article)} />
      <JsonLd data={createBreadcrumbSchema(article)} />
      {faqSchema ? <JsonLd data={faqSchema} /> : null}
      <main className="article-page">
        <article className="container article-layout">
          <header className="article-header">
            <p className="eyebrow">{article.categoryName}</p>
            <h1>{article.title}</h1>
            <p>{article.description}</p>
            <div className="article-meta">
              <span>Published {formatDate(article.date)}</span>
              <span>Updated {formatDate(article.updatedAt || article.date)}</span>
              <span>{article.readingMinutes} min read</span>
            </div>
          </header>

          <img className="article-cover" src={article.coverImage} alt="" />

          <AuthorBox author={article.author} reviewedBy={article.reviewedBy} />

          <AdSlot placement="article-top" />

          <div className="article-content-grid">
            <div className="article-body">
              <MDXRemote
                source={article.content}
                components={mdxComponents}
                options={{
                  mdxOptions: {
                    remarkPlugins: [remarkGfm],
                    rehypePlugins: [
                      rehypeSlug,
                      [
                        rehypeAutolinkHeadings,
                        {
                          behavior: "wrap"
                        }
                      ]
                    ]
                  }
                }}
              />
            </div>
            <aside className="article-aside">
              <TableOfContents headings={headings} />
            </aside>
          </div>

          <FAQ items={article.faq} />
          <References items={article.references} />
          <RelatedPosts posts={relatedPosts} />
          <Disclaimer />
          <AdSlot placement="article-bottom" />
        </article>
      </main>
    </>
  );
}
