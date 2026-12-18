import { SITE_CONFIG } from "@/config/site";

/**
 * Format an ISO date string into an editorial display date.
 */
export function formatEditorialDate(isoDate, options = {}) {
  if (!isoDate) return "";
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "";

  return new Intl.DateTimeFormat(SITE_CONFIG.locale, {
    day: "numeric",
    month: options.shortMonth ? "short" : "long",
    year: "numeric",
    timeZone: SITE_CONFIG.timeZone,
  }).format(date);
}

/**
 * Format an ISO date string with time (IST) for newsroom timestamps.
 */
export function formatEditorialDateTime(isoDate) {
  if (!isoDate) return "";
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "";

  const formatted = new Intl.DateTimeFormat(SITE_CONFIG.locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: SITE_CONFIG.timeZone,
  }).format(date);

  return `${formatted} IST`;
}

/**
 * Estimate reading time in minutes from article content blocks.
 */
export function estimateReadingTime(contentBlocks = []) {
  if (!Array.isArray(contentBlocks)) return 3;
  const wordCount = contentBlocks.reduce((total, block) => {
    const text =
      typeof block === "string"
        ? block
        : block?.text || block?.caption || "";
    const words = text.trim().split(/\s+/).filter(Boolean).length;
    return total + words;
  }, 0);

  return Math.max(2, Math.ceil(wordCount / SITE_CONFIG.wordsPerMinute));
}

/**
 * Build a clean absolute URL from a relative path and base site URL.
 */
export function buildAbsoluteUrl(siteUrl, path = "/") {
  const cleanBase = String(siteUrl || "").replace(/\/+$/, "");
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${cleanBase}${cleanPath}`;
}
