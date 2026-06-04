import "server-only";

import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";

import { readingTime } from "./mdx";
import { siteConfig } from "./seo";
import { sanitizeSlug, titleFromSlug } from "./slug";

const categoriesRoot = path.join(process.cwd(), "content", "categories");

export type FAQItem = {
  question: string;
  answer: string;
};

export type ReferenceItem =
  | string
  | {
      title: string;
      url?: string;
      source?: string;
      accessed?: string;
    };

export type Article = {
  title: string;
  description: string;
  date: string;
  updatedAt: string;
  category: string;
  categoryName: string;
  slug: string;
  author: string;
  reviewedBy: string;
  coverImage: string;
  tags: string[];
  faq: FAQItem[];
  references: ReferenceItem[];
  content: string;
  url: string;
  readingMinutes: number;
};

export type CategorySummary = {
  slug: string;
  name: string;
  description: string;
  count: number;
};

const categoryDescriptions: Record<string, string> = {
  diabetes:
    "Practical diabetes guides focused on symptoms, food choices, treatment conversations, and safer next steps."
};

export async function getCategorySlugs(): Promise<string[]> {
  try {
    const entries = await fs.readdir(categoriesRoot, { withFileTypes: true });
    return entries
      .filter((entry) => entry.isDirectory())
      .map((entry) => sanitizeSlug(entry.name))
      .filter(Boolean)
      .sort();
  } catch (error) {
    if (isNotFound(error)) {
      return [];
    }

    throw error;
  }
}

export async function getCategories(): Promise<CategorySummary[]> {
  const slugs = await getCategorySlugs();
  const summaries = await Promise.all(
    slugs.map(async (slug) => {
      const articles = await getArticlesByCategory(slug);

      return {
        slug,
        name: titleFromSlug(slug),
        description:
          categoryDescriptions[slug] ||
          `Clear, reviewed articles about ${titleFromSlug(slug).toLowerCase()}.`,
        count: articles.length
      };
    })
  );

  return summaries;
}

export async function getAllArticles(): Promise<Article[]> {
  const categories = await getCategorySlugs();
  const groups = await Promise.all(categories.map(getArticlesByCategory));
  return sortArticles(groups.flat());
}

export async function getArticlesByCategory(
  category: string
): Promise<Article[]> {
  const safeCategory = sanitizeSlug(category);
  const categoryPath = path.join(categoriesRoot, safeCategory);

  try {
    const entries = await fs.readdir(categoryPath, { withFileTypes: true });
    const articles = await Promise.all(
      entries
        .filter((entry) => entry.isFile() && entry.name.endsWith(".mdx"))
        .map((entry) =>
          readArticleFile(
            path.join(categoryPath, entry.name),
            safeCategory,
            entry.name.replace(/\.mdx$/, "")
          )
        )
    );

    return sortArticles(articles);
  } catch (error) {
    if (isNotFound(error)) {
      return [];
    }

    throw error;
  }
}

export async function getArticleBySlug(
  category: string,
  slug: string
): Promise<Article | null> {
  const safeCategory = sanitizeSlug(category);
  const safeSlug = sanitizeSlug(slug);
  const filePath = path.join(categoriesRoot, safeCategory, `${safeSlug}.mdx`);

  try {
    return await readArticleFile(filePath, safeCategory, safeSlug);
  } catch (error) {
    if (isNotFound(error)) {
      return null;
    }

    throw error;
  }
}

export async function getLatestArticles(limit = 6): Promise<Article[]> {
  const articles = await getAllArticles();
  return articles.slice(0, limit);
}

export async function getRelatedArticles(
  article: Article,
  limit = 3
): Promise<Article[]> {
  const categoryArticles = await getArticlesByCategory(article.category);
  const tagSet = new Set(article.tags.map((tag) => tag.toLowerCase()));

  return categoryArticles
    .filter((candidate) => candidate.slug !== article.slug)
    .sort((a, b) => scoreRelated(b, tagSet) - scoreRelated(a, tagSet))
    .slice(0, limit);
}

async function readArticleFile(
  filePath: string,
  directoryCategory: string,
  fileSlug: string
): Promise<Article> {
  const raw = await fs.readFile(filePath, "utf8");
  const parsed = matter(raw);
  const data = parsed.data;
  const category = sanitizeSlug(asString(data.category) || directoryCategory);
  const slug = sanitizeSlug(asString(data.slug) || fileSlug);

  return {
    title: asString(data.title) || titleFromSlug(slug),
    description: asString(data.description),
    date: asString(data.date),
    updatedAt: asString(data.updatedAt) || asString(data.date),
    category,
    categoryName: titleFromSlug(category),
    slug,
    author: asString(data.author) || "Editorial Team",
    reviewedBy: asString(data.reviewedBy),
    coverImage: asString(data.coverImage) || siteConfig.defaultCoverImage,
    tags: normalizeStringArray(data.tags),
    faq: normalizeFaq(data.faq),
    references: normalizeReferences(data.references),
    content: parsed.content.trim(),
    url: `/${category}/${slug}`,
    readingMinutes: readingTime(parsed.content)
  };
}

function sortArticles(articles: Article[]): Article[] {
  return [...articles].sort(
    (a, b) => Date.parse(b.date || "") - Date.parse(a.date || "")
  );
}

function scoreRelated(article: Article, tagSet: Set<string>): number {
  return article.tags.reduce(
    (score, tag) => score + (tagSet.has(tag.toLowerCase()) ? 1 : 0),
    0
  );
}

function normalizeStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map((item) => (typeof item === "string" ? item.trim() : ""))
    .filter(Boolean);
}

function normalizeFaq(value: unknown): FAQItem[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map((item) => {
      if (!item || typeof item !== "object") {
        return null;
      }

      const record = item as Record<string, unknown>;
      const question = asString(record.question);
      const answer = asString(record.answer);

      return question && answer ? { question, answer } : null;
    })
    .filter((item): item is FAQItem => Boolean(item));
}

function normalizeReferences(value: unknown): ReferenceItem[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map((item): ReferenceItem | "" => {
      if (typeof item === "string") {
        return item.trim();
      }

      if (!item || typeof item !== "object") {
        return "";
      }

      const record = item as Record<string, unknown>;
      const title = asString(record.title);

      if (!title) {
        return "";
      }

      const reference: Exclude<ReferenceItem, string> = { title };
      const url = asString(record.url);
      const source = asString(record.source);
      const accessed = asString(record.accessed);

      if (url) {
        reference.url = url;
      }

      if (source) {
        reference.source = source;
      }

      if (accessed) {
        reference.accessed = accessed;
      }

      return reference;
    })
    .filter((item): item is ReferenceItem => Boolean(item));
}

function asString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function isNotFound(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code?: string }).code === "ENOENT"
  );
}
