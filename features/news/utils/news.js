import { NEWS_ARTICLES } from "@/features/news/data/articles";
import { getCategoryBySlug, NEWS_CATEGORIES } from "@/config/navigation";
import { SITE_CONFIG } from "@/config/site";

function enrichArticle(article) {
  const categoryMeta = getCategoryBySlug(article.category);
  return {
    ...article,
    categoryName: categoryMeta?.name || article.category,
  };
}

export function getAllPublishedArticles() {
  return NEWS_ARTICLES.filter((a) => a.status === "published")
    .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt))
    .map(enrichArticle);
}

export function getHeroLeadArticle() {
  const all = getAllPublishedArticles();
  return all.find((a) => a.heroLead) || all[0] || null;
}

export function getBreakingArticles() {
  return getAllPublishedArticles().filter((a) => a.breaking);
}

export function getTrendingArticles(limit = SITE_CONFIG.trendingLimit) {
  const all = getAllPublishedArticles();
  const trending = all
    .filter((a) => a.trending)
    .sort((a, b) => (a.trendingRank || 99) - (b.trendingRank || 99));
  if (trending.length >= limit) return trending.slice(0, limit);
  const ids = new Set(trending.map((a) => a.id));
  const fallback = all.filter((a) => !ids.has(a.id));
  return [...trending, ...fallback].slice(0, limit);
}

export function getArticleBySlug(slug) {
  const found = NEWS_ARTICLES.find(
    (a) => a.slug === slug && a.status === "published"
  );
  return found ? enrichArticle(found) : null;
}

export function getArticlesByCategory(categorySlug) {
  return getAllPublishedArticles().filter((a) => a.category === categorySlug);
}

export function getRelatedArticles(article, limit = SITE_CONFIG.relatedLimit) {
  const all = getAllPublishedArticles().filter((a) => a.id !== article.id);
  const sameCategory = all.filter((a) => a.category === article.category);
  const sharedTags = all.filter(
    (a) =>
      a.category !== article.category &&
      a.tags?.some((tag) => article.tags?.includes(tag))
  );
  const combined = [...sameCategory, ...sharedTags];
  const seen = new Set(combined.map((a) => a.id));
  const remaining = all.filter((a) => !seen.has(a.id));
  return [...combined, ...remaining].slice(0, limit);
}

export function searchArticles(query, categorySlug = "") {
  const q = String(query || "").trim().toLowerCase();
  let pool = getAllPublishedArticles();

  if (categorySlug) {
    pool = pool.filter((a) => a.category === categorySlug);
  }

  if (!q) return pool;

  return pool.filter((article) => {
    const haystack = [
      article.title,
      article.subtitle,
      article.excerpt,
      article.categoryName,
      article.author?.name,
      ...(article.tags || []),
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
}

export function getCategorySpotlights() {
  const all = getAllPublishedArticles();
  return NEWS_CATEGORIES.map((cat) => {
    const items = all.filter((a) => a.category === cat.slug);
    return {
      ...cat,
      lead: items[0] || null,
      items,
    };
  });
}
