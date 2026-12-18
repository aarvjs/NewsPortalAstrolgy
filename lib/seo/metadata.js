import { BRAND_CONFIG } from "@/config/brand";
import { buildAbsoluteUrl } from "@/lib/utils/format";

/**
 * Build consistent Next.js page metadata with canonical URL, OpenGraph, and Twitter card.
 */
export function createPageMetadata({
  title,
  description,
  path = "/",
  image,
  type = "website",
  publishedTime,
  modifiedTime,
  authors,
  section,
  noIndex = false,
}) {
  const resolvedTitle = title || BRAND_CONFIG.seo.defaultTitle;
  const resolvedDescription =
    description || BRAND_CONFIG.seo.defaultDescription;
  const canonicalUrl = buildAbsoluteUrl(BRAND_CONFIG.siteUrl, path);
  const ogImage = image
    ? buildAbsoluteUrl(BRAND_CONFIG.siteUrl, image)
    : buildAbsoluteUrl(BRAND_CONFIG.siteUrl, "/images/banners/editorial-lead.png");

  const metadata = {
    title: resolvedTitle,
    description: resolvedDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: resolvedTitle,
      description: resolvedDescription,
      url: canonicalUrl,
      siteName: BRAND_CONFIG.name,
      locale: BRAND_CONFIG.seo.locale,
      type,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 675,
          alt: resolvedTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description: resolvedDescription,
      images: [ogImage],
    },
  };

  if (type === "article") {
    metadata.openGraph.publishedTime = publishedTime;
    if (modifiedTime) metadata.openGraph.modifiedTime = modifiedTime;
    if (authors?.length) metadata.openGraph.authors = authors;
    if (section) metadata.openGraph.section = section;
  }

  if (noIndex) {
    metadata.robots = {
      index: false,
      follow: true,
    };
  }

  return metadata;
}

/**
 * Organization & WebSite JSON-LD schema for root layout.
 */
export function buildOrganizationJsonLd() {
  const sameAs = BRAND_CONFIG.social
    .map((item) => item.href)
    .filter(Boolean);

  return [
    {
      "@context": "https://schema.org",
      "@type": "NewsMediaOrganization",
      name: BRAND_CONFIG.name,
      url: BRAND_CONFIG.siteUrl,
      description: BRAND_CONFIG.seo.defaultDescription,
      ...(BRAND_CONFIG.logo?.src
        ? {
            logo: {
              "@type": "ImageObject",
              url: buildAbsoluteUrl(BRAND_CONFIG.siteUrl, BRAND_CONFIG.logo.src),
            },
          }
        : {}),
      ...(sameAs.length > 0 ? { sameAs } : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: BRAND_CONFIG.name,
      url: BRAND_CONFIG.siteUrl,
      potentialAction: {
        "@type": "SearchAction",
        target: `${BRAND_CONFIG.siteUrl}/search?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
  ];
}

/**
 * NewsArticle JSON-LD structured data.
 */
export function buildNewsArticleJsonLd(article, category) {
  const url = buildAbsoluteUrl(BRAND_CONFIG.siteUrl, `/news/${article.slug}`);
  const imageUrl = buildAbsoluteUrl(
    BRAND_CONFIG.siteUrl,
    article.featuredImage?.src || "/images/banners/editorial-lead.png"
  );

  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    headline: article.seoTitle || article.title,
    description: article.seoDescription || article.excerpt,
    image: [imageUrl],
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    articleSection: category?.name || article.category,
    author: {
      "@type": "Person",
      name: article.author?.name || "Editorial Desk",
    },
    publisher: {
      "@type": "NewsMediaOrganization",
      name: BRAND_CONFIG.name,
      url: BRAND_CONFIG.siteUrl,
    },
  };
}

/**
 * BreadcrumbList JSON-LD structured data.
 */
export function buildBreadcrumbJsonLd(items = []) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: buildAbsoluteUrl(BRAND_CONFIG.siteUrl, item.href),
    })),
  };
}

/**
 * Article JSON-LD structured data for Rashifal / Astrology pages.
 */
export function buildHoroscopeJsonLd({ title, description, path, date, image }) {
  const url = buildAbsoluteUrl(BRAND_CONFIG.siteUrl, path);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    headline: title,
    description,
    image: [buildAbsoluteUrl(BRAND_CONFIG.siteUrl, image)],
    datePublished: date,
    dateModified: date,
    author: {
      "@type": "Organization",
      name: `${BRAND_CONFIG.name} Jyotish Desk`,
    },
    publisher: {
      "@type": "Organization",
      name: BRAND_CONFIG.name,
    },
  };
}
