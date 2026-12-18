import { BRAND_CONFIG } from "@/config/brand";
import { NEWS_CATEGORIES } from "@/config/navigation";
import { getAllPublishedArticles } from "@/features/news/utils/news";
import { RASHIS } from "@/features/astrology/data/rashis";
import { buildAbsoluteUrl } from "@/lib/utils/format";

export default function sitemap() {
  const baseUrl = BRAND_CONFIG.siteUrl;
  const now = new Date("2026-12-18T12:00:00+05:30");

  const staticRoutes = [
    "",
    "/astrology",
    "/rashifal",
    "/search",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms",
  ].map((path) => ({
    url: buildAbsoluteUrl(baseUrl, path || "/"),
    lastModified: now,
    changeFrequency: path === "" || path === "/astrology" || path === "/rashifal" ? "daily" : "monthly",
    priority: path === "" ? 1.0 : 0.7,
  }));

  const categoryRoutes = NEWS_CATEGORIES.map((category) => ({
    url: buildAbsoluteUrl(baseUrl, `/category/${category.slug}`),
    lastModified: now,
    changeFrequency: "daily",
    priority: 0.8,
  }));

  const articleRoutes = getAllPublishedArticles().map((article) => ({
    url: buildAbsoluteUrl(baseUrl, `/news/${article.slug}`),
    lastModified: new Date(article.updatedAt || article.publishedAt),
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const rashiRoutes = RASHIS.map((rashi) => ({
    url: buildAbsoluteUrl(baseUrl, `/rashifal/${rashi.slug}`),
    lastModified: now,
    changeFrequency: "daily",
    priority: 0.8,
  }));

  return [...staticRoutes, ...categoryRoutes, ...articleRoutes, ...rashiRoutes];
}
