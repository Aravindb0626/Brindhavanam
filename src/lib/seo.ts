import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

interface BuildPageMetadataInput {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
  type?: "website" | "article";
  keywords?: string[];
}

export function getSiteUrl(): string {
  return siteConfig.domain || "https://example.com";
}

export function buildCanonicalUrl(path: string): string | undefined {
  if (!siteConfig.domain) return undefined;
  const normalizedPath = path === "/" ? "" : path;
  return `${siteConfig.domain}${normalizedPath}`;
}

export function buildPageMetadata({
  title,
  description,
  path,
  ogImage = "/images/hostel/hero-lounge.webp",
  type = "website",
  keywords = [],
}: BuildPageMetadataInput): Metadata {
  const canonical = buildCanonicalUrl(path);
  const robotsPolicy = siteConfig.isProductionIndexingEnabled
    ? { index: true, follow: true }
    : { index: false, follow: false };

  return {
    title: {
      absolute: title,
    },
    description,
    keywords: keywords.length > 0 ? keywords : undefined,
    robots: robotsPolicy,
    ...(canonical
      ? {
          alternates: {
            canonical,
          },
        }
      : {}),
    openGraph: {
      title,
      description,
      type,
      siteName: siteConfig.hostelName,
      locale: "en_IN",
      ...(canonical ? { url: canonical } : {}),
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 800,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}
