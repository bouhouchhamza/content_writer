export function sanitizeSlug(value: string): string {
  return value
    .toString()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");
}

export function assertSafeSegment(value: string, fieldName: string): string {
  const slug = sanitizeSlug(value);

  if (!slug) {
    throw new Error(`${fieldName} must contain at least one letter or number.`);
  }

  return slug;
}

export function titleFromSlug(slug: string): string {
  return sanitizeSlug(slug)
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}
