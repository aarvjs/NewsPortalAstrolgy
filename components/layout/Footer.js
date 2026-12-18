import Link from "next/link";
import { BRAND_CONFIG } from "@/config/brand";
import {
  NEWS_CATEGORIES,
  ASTROLOGY_NAV_LINKS,
  COMPANY_NAV_LINKS,
} from "@/config/navigation";
import BrandMark from "@/components/layout/BrandMark";

export default function Footer() {
  const currentYear = BRAND_CONFIG.legal.copyrightYear || 2026;
  const activeSocial = BRAND_CONFIG.social.filter((s) => Boolean(s.href));

  return (
    <footer className="border-t-2 border-[#242424] bg-[#242424] text-[#F7F5F1]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Masthead & Editorial Mission */}
          <div className="md:col-span-4 space-y-4">
            <BrandMark variant="footer" />
            <p className="max-w-sm text-sm leading-relaxed text-[#C7C1B8]">
              {BRAND_CONFIG.tagline} Dedicated to disciplined public-interest
              journalism and classical Vedic Rashifal guidance.
            </p>
            <div className="pt-2 text-xs text-[#A39C93] space-y-1">
              <p>Editorial Desk: {BRAND_CONFIG.contact.editorialEmail}</p>
              <p>{BRAND_CONFIG.contact.pressHours}</p>
            </div>
            {activeSocial.length > 0 && (
              <div className="flex flex-wrap gap-3 pt-2">
                {activeSocial.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-[#44403B] px-3 py-1.5 text-xs text-[#F7F5F1] hover:border-[#B89A62] transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* News Sections */}
          <div className="md:col-span-4">
            <h2 className="mb-4 border-b border-[#3D3935] pb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#D9C398]">
              News Sections
            </h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-[#D6D0C8]">
              {NEWS_CATEGORIES.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/category/${category.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Astrology & Publication Links */}
          <div className="md:col-span-2">
            <h2 className="mb-4 border-b border-[#3D3935] pb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#D9C398]">
              Jyotish &amp; Rashi
            </h2>
            <ul className="space-y-2.5 text-sm text-[#D6D0C8]">
              {ASTROLOGY_NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="mb-4 border-b border-[#3D3935] pb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#D9C398]">
              Publication
            </h2>
            <ul className="space-y-2.5 text-sm text-[#D6D0C8]">
              {COMPANY_NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/search"
                  className="hover:text-white transition-colors"
                >
                  Search Archive
                </Link>
              </li>
              <li>
                <a
                  href="/rss.xml"
                  className="hover:text-white transition-colors"
                >
                  RSS Feed
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col gap-3 border-t border-[#3D3935] pt-6 text-xs text-[#A39C93] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {BRAND_CONFIG.name}. {BRAND_CONFIG.legal.copyrightNotice}
          </p>
          <p className="text-[11px] text-[#8D867E]">
            Sample editorial showcase &mdash; configure official branding in{" "}
            <code className="text-[#D9C398]">config/brand.js</code>
          </p>
        </div>
      </div>
    </footer>
  );
}
