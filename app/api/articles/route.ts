import fs from "node:fs/promises";
import path from "node:path";

import matter from "gray-matter";
import { NextResponse } from "next/server";

import { sanitizeMdxContent } from "@/lib/mdx";
import { absoluteUrl } from "@/lib/seo";
import { assertSafeSegment } from "@/lib/slug";

export const runtime = "nodejs";

type ArticlePayload = {
  title?: unknown;
  description?: unknown;
  category?: unknown;
  slug?: unknown;
  content?: unknown;
  author?: unknown;
  reviewedBy?: unknown;
  tags?: unknown;
  faq?: unknown;
  references?: unknown;
  coverImage?: unknown;
  date?: unknown;
  updatedAt?: unknown;
  overwrite?: unknown;
};

const requiredStringFields = [
  "title",
  "description",
  "category",
  "slug",
  "content",
  "author",
  "reviewedBy"
] as const;

export async function POST(request: Request) {
  const configuredKey = process.env.N8N_API_KEY;
  const providedKey = request.headers.get("x-api-key");

  if (!configuredKey) {
    return NextResponse.json(
      { success: false, error: "N8N_API_KEY is not configured." },
      { status: 500 }
    );
  }

  if (!providedKey || providedKey !== configuredKey) {
    return NextResponse.json(
      { success: false, error: "Invalid API key." },
      { status: 401 }
    );
  }

  let payload: ArticlePayload;

  try {
    payload = (await request.json()) as ArticlePayload;
  } catch {
    return NextResponse.json(
      { success: false, error: "Request body must be valid JSON." },
      { status: 400 }
    );
  }

  const validationError = validatePayload(payload);

  if (validationError) {
    return NextResponse.json(
      { success: false, error: validationError },
      { status: 400 }
    );
  }

  const category = assertSafeSegment(payload.category as string, "category");
  const slug = assertSafeSegment(payload.slug as string, "slug");
  const overwrite =
    request.url.includes("overwrite=true") || payload.overwrite === true;
  const articlePath = path.join(
    process.cwd(),
    "content",
    "categories",
    category,
    `${slug}.mdx`
  );

  if (!overwrite && (await exists(articlePath))) {
    return NextResponse.json(
      {
        success: false,
        error: "Article slug already exists.",
        hint: "Send overwrite=true to replace the existing article."
      },
      { status: 409 }
    );
  }

  const now = new Date().toISOString();
  const frontmatter = {
    title: payload.title as string,
    description: payload.description as string,
    date: asOptionalString(payload.date) || now,
    updatedAt: asOptionalString(payload.updatedAt) || now,
    category,
    slug,
    author: payload.author as string,
    reviewedBy: payload.reviewedBy as string,
    coverImage: asOptionalString(payload.coverImage),
    tags: normalizeStringArray(payload.tags),
    faq: normalizeFaq(payload.faq),
    references: normalizeReferences(payload.references)
  };
  const body = sanitizeMdxContent(payload.content as string);
  const mdx = matter.stringify(body, frontmatter);

  await fs.mkdir(path.dirname(articlePath), { recursive: true });
  await fs.writeFile(articlePath, mdx, "utf8");

  return NextResponse.json(
    {
      success: true,
      article: {
        category,
        slug,
        url: absoluteUrl(`/${category}/${slug}`)
      }
    },
    { status: overwrite ? 200 : 201 }
  );
}

function validatePayload(payload: ArticlePayload): string | null {
  for (const field of requiredStringFields) {
    if (typeof payload[field] !== "string" || !payload[field]?.trim()) {
      return `${field} is required and must be a non-empty string.`;
    }
  }

  if (payload.tags !== undefined && !Array.isArray(payload.tags)) {
    return "tags must be an array when provided.";
  }

  if (payload.faq !== undefined && !Array.isArray(payload.faq)) {
    return "faq must be an array when provided.";
  }

  if (payload.references !== undefined && !Array.isArray(payload.references)) {
    return "references must be an array when provided.";
  }

  return null;
}

function normalizeStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map((item) => (typeof item === "string" ? item.trim() : ""))
    .filter(Boolean);
}

function normalizeFaq(value: unknown) {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map((item) => {
      if (!item || typeof item !== "object") {
        return null;
      }

      const record = item as Record<string, unknown>;
      const question = asOptionalString(record.question);
      const answer = asOptionalString(record.answer);

      return question && answer ? { question, answer } : null;
    })
    .filter(Boolean);
}

function normalizeReferences(value: unknown) {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map((item) => {
      if (typeof item === "string") {
        return item.trim();
      }

      if (!item || typeof item !== "object") {
        return null;
      }

      const record = item as Record<string, unknown>;
      const title = asOptionalString(record.title);

      return title
        ? {
            title,
            url: asOptionalString(record.url),
            source: asOptionalString(record.source),
            accessed: asOptionalString(record.accessed)
          }
        : null;
    })
    .filter(Boolean);
}

function asOptionalString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

async function exists(filePath: string): Promise<boolean> {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}
