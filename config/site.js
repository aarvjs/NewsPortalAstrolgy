/**
 * Site-wide Configuration & Future API Architecture Constants
 *
 * Designed so the upcoming Next.js Admin Panel and Flutter mobile client
 * can share identical content schemas, slugs, and API endpoints.
 */

export const SITE_CONFIG = {
  // Future headless API base URL (unused while reading structured local data modules)
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || "/api/v1",

  // Editorial defaults
  defaultAuthorRole: "Staff Correspondent",
  wordsPerMinute: 210,
  articlesPerCategoryPage: 9,
  trendingLimit: 6,
  relatedLimit: 4,

  // Formatting locale
  locale: "en-IN",
  timeZone: "Asia/Kolkata",

  // Schema version for Admin Panel & Flutter sync readiness
  contentSchemaVersion: "1.0.0",
};
