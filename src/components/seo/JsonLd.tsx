import { branchesData } from "@/data/branches";
import { getConfirmedFacilitiesForBranch } from "@/data/facilities";
import { siteConfig } from "@/data/site";
import { getSiteUrl } from "@/lib/seo";
import type { BlogPost, Branch } from "@/types";

interface JsonLdProps {
  data: Record<string, unknown> | Array<Record<string, unknown>>;
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function buildOrganizationSchema(): Record<string, unknown> {
  const sameAs = siteConfig.socialLinks
    .map((s) => s.url.trim())
    .filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.hostelName,
    description: siteConfig.shortDescription,
    ...(siteConfig.domain ? { url: siteConfig.domain } : {}),
    ...(siteConfig.domain
      ? { logo: `${siteConfig.domain}${siteConfig.logo.src}` }
      : {}),
    ...(siteConfig.contact.phone
      ? { telephone: siteConfig.contact.phone }
      : {}),
    ...(siteConfig.contact.email ? { email: siteConfig.contact.email } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.city,
      addressRegion: siteConfig.state,
      addressCountry: siteConfig.country,
    },
  };
}

export function buildWebSiteSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.hostelName,
    description: siteConfig.shortDescription,
    ...(siteConfig.domain ? { url: siteConfig.domain } : {}),
  };
}

export function buildBranchHostelSchema(branch: Branch): Record<string, unknown> {
  const confirmedAmenities = getConfirmedFacilitiesForBranch(branch.id);
  const baseUrl = siteConfig.domain || getSiteUrl();
  const branchUrl = siteConfig.domain
    ? `${siteConfig.domain}/branches/${branch.slug}`
    : undefined;
  const phone = branch.phone.trim() || siteConfig.contact.phone.trim();

  return {
    "@context": "https://schema.org",
    "@type": ["Hostel", "LodgingBusiness"],
    name: branch.name,
    description: branch.description,
    ...(branchUrl ? { url: branchUrl } : {}),
    ...(phone ? { telephone: phone } : {}),
    image: branch.images.map((img) =>
      siteConfig.domain ? `${baseUrl}${img.src}` : img.src
    ),
    address: {
      "@type": "PostalAddress",
      ...(branch.address.isConfigured && branch.address.line1
        ? { streetAddress: branch.address.line1 }
        : {}),
      addressLocality: `${branch.address.area}, ${branch.address.city}`,
      addressRegion: branch.address.state,
      ...(branch.address.isConfigured && branch.address.pincode
        ? { postalCode: branch.address.pincode }
        : {}),
      addressCountry: branch.address.country,
    },
    ...(branch.coordinates.lat !== null && branch.coordinates.lng !== null
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: branch.coordinates.lat,
            longitude: branch.coordinates.lng,
          },
        }
      : {}),
    ...(confirmedAmenities.length > 0
      ? {
          amenityFeature: confirmedAmenities.map((item) => ({
            "@type": "LocationFeatureSpecification",
            name: item.name,
            value: true,
          })),
        }
      : {}),
  };
}

export function buildAllBranchesSchema(): Array<Record<string, unknown>> {
  return branchesData.map(buildBranchHostelSchema);
}

export function buildBreadcrumbSchema(
  items: { name: string; href: string }[]
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(siteConfig.domain
        ? { item: `${siteConfig.domain}${item.href === "/" ? "" : item.href}` }
        : {}),
    })),
  };
}

export function buildArticleSchema(post: BlogPost): Record<string, unknown> {
  const url = siteConfig.domain
    ? `${siteConfig.domain}/blog/${post.slug}`
    : undefined;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    ...(url ? { mainEntityOfPage: url } : {}),
    image: siteConfig.domain
      ? `${siteConfig.domain}${post.image.src}`
      : post.image.src,
    author: {
      "@type": "Organization",
      name: siteConfig.hostelName,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.hostelName,
    },
  };
}
