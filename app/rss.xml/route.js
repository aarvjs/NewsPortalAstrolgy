import { BRAND_CONFIG } from "@/config/brand";
import { getAllPublishedArticles } from "@/features/news/utils/news";
import { buildAbsoluteUrl } from "@/lib/utils/format";

function escapeXml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const articles = getAllPublishedArticles();
  const feedUrl = buildAbsoluteUrl(BRAND_CONFIG.siteUrl, "/rss.xml");

  const itemsXml = articles
    .map((article) => {
      const link = buildAbsoluteUrl(
        BRAND_CONFIG.siteUrl,
        `/news/${article.slug}`
      );
      const pubDate = new Date(article.publishedAt).toUTCString();
      return `
    <item>
      <title>${escapeXml(article.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <category>${escapeXml(article.categoryName)}</category>
      <pubDate>${escapeXml(pubDate)}</pubDate>
      <description>${escapeXml(article.excerpt)}</description>
    </item>`;
    })
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(BRAND_CONFIG.name)}</title>
    <link>${escapeXml(BRAND_CONFIG.siteUrl)}</link>
    <description>${escapeXml(BRAND_CONFIG.seo.defaultDescription)}</description>
    <language>${escapeXml(BRAND_CONFIG.seo.language)}</language>
    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />
    ${itemsXml}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
