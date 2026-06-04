import { sanitizeSlug } from "./slug";

export type TocHeading = {
  id: string;
  text: string;
  depth: 2 | 3;
};

export function extractHeadings(source: string): TocHeading[] {
  const headings: TocHeading[] = [];
  const seen = new Map<string, number>();
  let inFence = false;

  for (const line of source.split(/\r?\n/)) {
    const trimmed = line.trim();

    if (/^(```|~~~)/.test(trimmed)) {
      inFence = !inFence;
      continue;
    }

    if (inFence) {
      continue;
    }

    const match = line.match(/^(#{2,3})\s+(.+?)\s*#*\s*$/);

    if (!match) {
      continue;
    }

    const text = cleanHeadingText(match[2]);
    const baseId = sanitizeSlug(text);

    if (!baseId) {
      continue;
    }

    const count = seen.get(baseId) ?? 0;
    seen.set(baseId, count + 1);

    headings.push({
      id: count === 0 ? baseId : `${baseId}-${count}`,
      text,
      depth: match[1].length as 2 | 3
    });
  }

  return headings;
}

export function readingTime(source: string): number {
  const words = source
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;

  return Math.max(1, Math.ceil(words / 220));
}

export function formatDate(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("en", {
    month: "long",
    day: "numeric",
    year: "numeric"
  }).format(date);
}

export function sanitizeMdxContent(input: string): string {
  let source = input.replace(/^\uFEFF/, "").trim();

  if (source.startsWith("---")) {
    source = source.replace(/^---[\s\S]*?---/, "").trim();
  }

  const safeLines = source
    .split(/\r?\n/)
    .filter((line) => !/^\s*(import|export)\s+/.test(line));

  return `${safeLines.join("\n").trim()}\n`;
}

function cleanHeadingText(value: string): string {
  return value
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/<[^>]*>/g, "")
    .replace(/[`*_~]/g, "")
    .trim();
}
