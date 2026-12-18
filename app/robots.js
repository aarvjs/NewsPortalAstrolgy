import { BRAND_CONFIG } from "@/config/brand";
import { buildAbsoluteUrl } from "@/lib/utils/format";

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: buildAbsoluteUrl(BRAND_CONFIG.siteUrl, "/sitemap.xml"),
  };
}
