import type { Metadata } from "next";

const fallbackUrl = "http://localhost:3000";

function normalizeBaseUrl(value: string): string {
  return value.replace(/\/+$/, "");
}

export const siteConfig = {
  name: "Clarity Health Library",
  description:
    "Evidence-informed health articles written for careful readers and reviewed with clear editorial standards.",
  url: normalizeBaseUrl(process.env.NEXT_PUBLIC_SITE_URL || fallbackUrl),
  contactEmail:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL || "editorial@yourdomain.com",
  locale: "en_US",
  defaultCoverImage:
    "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1600&q=80"
};

export function absoluteUrl(pathOrUrl = "/"): string {
  if (/^https?:\/\//i.test(pathOrUrl)) {
    return pathOrUrl;
  }

  const path = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return `${siteConfig.url}${path}`;
}

export function buildMetadata({
  title,
  description,
  path = "/",
  image = "/site-card.svg",
  type = "website",
  publishedTime,
  modifiedTime,
  noIndex = false
}: {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  noIndex?: boolean;
}): Metadata {
  const canonical = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);
  const resolvedTitle =
    title === siteConfig.name ? title : `${title} | ${siteConfig.name}`;

  return {
    metadataBase: new URL(siteConfig.url),
    title: resolvedTitle,
    description,
    alternates: {
      canonical
    },
    robots: noIndex
      ? {
          index: false,
          follow: false
        }
      : undefined,
    openGraph: {
      type,
      url: canonical,
      siteName: siteConfig.name,
      title: resolvedTitle,
      description,
      locale: siteConfig.locale,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title
        }
      ],
      publishedTime,
      modifiedTime
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description,
      images: [imageUrl]
    }
  };
}
