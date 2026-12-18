import Image from "next/image";
import Link from "next/link";
import { BRAND_CONFIG } from "@/config/brand";
import { NEWS_CATEGORIES } from "@/config/navigation";
import { createPageMetadata } from "@/lib/seo/metadata";
import { formatEditorialDate, estimateReadingTime } from "@/lib/utils/format";
import {
  getAllPublishedArticles,
  getBreakingArticles,
  getHeroLeadArticle,
  getTrendingArticles,
  getCategorySpotlights,
} from "@/features/news/utils/news";
import {
  DAILY_PANCHANG_SNAPSHOT,
  getAllDailyHoroscopes,
} from "@/features/astrology/data/horoscopes";
import BreakingNewsTicker from "@/components/news/BreakingNewsTicker";
import ArticleCard from "@/components/news/ArticleCard";
import TrendingSidebar from "@/components/news/TrendingSidebar";
import SectionHeading from "@/components/shared/SectionHeading";
import HomeAstrologySection from "@/components/astrology/HomeAstrologySection";
import { ArrowRightIcon } from "@/components/shared/Icons";

export const metadata = createPageMetadata({
  title: BRAND_CONFIG.seo.defaultTitle,
  description: BRAND_CONFIG.seo.defaultDescription,
  path: "/",
});

export default function HomePage() {
  const allArticles = getAllPublishedArticles();
  const heroLead = getHeroLeadArticle();
  const breakingItems = getBreakingArticles();
  const trendingItems = getTrendingArticles(6);
  const spotlights = getCategorySpotlights();
  const dailyHoroscopes = getAllDailyHoroscopes();

  const remaining = allArticles.filter((a) => a.id !== heroLead?.id);
  const secondaryHero = remaining.slice(0, 3);
  const latestFeatured = remaining.slice(3, 5);
  const latestGrid = remaining.slice(5, 9);

  // Split 10 categories cleanly: 4 primary visual desks + 6 broadsheet desk index
  const primaryDeskSlugs = [
    "national",
    "business-finance",
    "international",
    "technology",
  ];
  const primaryDesks = spotlights.filter((d) =>
    primaryDeskSlugs.includes(d.slug)
  );
  const broadsheetDesks = spotlights.filter(
    (d) => !primaryDeskSlugs.includes(d.slug)
  );

  return (
    <div className="reveal-enter">
      {/* Breaking News Strip */}
      <BreakingNewsTicker items={breakingItems} />

      {/* HERO EDITORIAL SECTION */}
      {heroLead && (
        <section
          aria-labelledby="hero-lead-headline"
          className="border-b border-[#E5E0D8] bg-white py-8 sm:py-10"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Primary Lead Story */}
              <article className="group lg:col-span-8 lg:border-r lg:border-[#E5E0D8] lg:pr-8">
                <Link
                  href={`/news/${heroLead.slug}`}
                  className="editorial-img-wrap relative mb-5 block aspect-16/9 w-full"
                >
                  <Image
                    src={heroLead.featuredImage.src}
                    alt={heroLead.featuredImage.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    className="editorial-img-zoom object-cover"
                  />
                </Link>

                <div className="mb-2.5 flex flex-wrap items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em]">
                  <Link
                    href={`/category/${heroLead.category}`}
                    className="text-[#851F2B] hover:underline underline-offset-2"
                  >
                    {heroLead.categoryName}
                  </Link>
                  <span className="text-[#CFC8BC]" aria-hidden="true">
                    &bull;
                  </span>
                  <span className="text-[#77716B]">Lead Report</span>
                </div>

                <h1
                  id="hero-lead-headline"
                  className="font-serif-display text-3xl font-bold leading-[1.15] tracking-tight text-[#242424] group-hover:text-[#851F2B] transition-colors sm:text-4xl lg:text-[44px]"
                >
                  <Link href={`/news/${heroLead.slug}`}>{heroLead.title}</Link>
                </h1>

                <p className="mt-3.5 max-w-3xl text-base leading-relaxed text-[#77716B] sm:text-lg">
                  {heroLead.subtitle || heroLead.excerpt}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2.5 text-xs text-[#77716B]">
                  <span className="font-semibold text-[#242424]">
                    By {heroLead.author?.name}
                  </span>
                  <span aria-hidden="true">&middot;</span>
                  <span>{heroLead.author?.location}</span>
                  <span aria-hidden="true">&middot;</span>
                  <time dateTime={heroLead.publishedAt}>
                    {formatEditorialDate(heroLead.publishedAt)}
                  </time>
                  <span aria-hidden="true">&middot;</span>
                  <span>
                    {estimateReadingTime(heroLead.content)} min read
                  </span>
                </div>
              </article>

              {/* Supporting Secondary Stories */}
              <div className="lg:col-span-4 flex flex-col justify-between">
                <div>
                  <div className="mb-3 border-b-2 border-[#242424] pb-2">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#851F2B]">
                      Front Page Briefings
                    </p>
                  </div>
                  <div className="divide-y divide-[#E5E0D8]">
                    {secondaryHero.map((story) => (
                      <ArticleCard
                        key={story.id}
                        article={story}
                        variant="compact"
                      />
                    ))}
                  </div>
                </div>

                {/* Quick Astrology Callout Box */}
                <div className="mt-6 border border-[#E4D9C8] bg-[#F8F3EA] p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#72558B]">
                    Jyotish Edition &bull; {DAILY_PANCHANG_SNAPSHOT.dateLabel}
                  </p>
                  <p className="mt-1 font-astro text-lg font-bold text-[#493B55]">
                    {DAILY_PANCHANG_SNAPSHOT.masa} &middot;{" "}
                    {DAILY_PANCHANG_SNAPSHOT.paksha}
                  </p>
                  <p className="mt-1 text-xs text-[#6E607A]">
                    Nakshatra: {DAILY_PANCHANG_SNAPSHOT.nakshatra} &middot;
                    Vikram Samvat {DAILY_PANCHANG_SNAPSHOT.vikramSamvat}
                  </p>
                  <Link
                    href="/rashifal"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#72558B] hover:text-[#493B55]"
                  >
                    <span>Check All 12 Rashis</span>
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* LATEST NEWS & TRENDING SIDEBAR */}
      <section
        aria-labelledby="latest-news-heading"
        className="bg-white py-12 sm:py-14"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <SectionHeading
                eyebrow="Editorial Dispatch"
                title="Latest Reporting"
                href="/search"
                linkLabel="Browse Archive"
              />

              {/* Two Larger Featured Cards */}
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                {latestFeatured.map((article) => (
                  <ArticleCard
                    key={article.id}
                    article={article}
                    variant="featured"
                  />
                ))}
              </div>

              {/* Four Standard Editorial Cards */}
              <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2">
                {latestGrid.map((article) => (
                  <ArticleCard
                    key={article.id}
                    article={article}
                    variant="standard"
                  />
                ))}
              </div>
            </div>

            {/* Numbered Trending Column */}
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-36 space-y-6">
                <TrendingSidebar articles={trendingItems} />

                {/* Category Index Pill Directory */}
                <div className="border border-[#E5E0D8] bg-white p-5">
                  <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#77716B]">
                    Explore All Desks
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {NEWS_CATEGORIES.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/category/${cat.slug}`}
                        className="border border-[#E5E0D8] bg-[#F7F5F1] px-2.5 py-1 text-xs font-medium text-[#242424] hover:border-[#851F2B] hover:text-[#851F2B] transition-colors"
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRIMARY CATEGORY DESKS */}
      <section
        aria-labelledby="desk-spotlights-heading"
        className="border-t border-[#E5E0D8] bg-[#F7F5F1] py-12 sm:py-14"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Bureau Coverage"
            title="Key Editorial Desks"
          />

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-4">
            {primaryDesks.map((desk) => (
              <div
                key={desk.slug}
                className="flex flex-col border border-[#E5E0D8] bg-white p-5"
              >
                <div className="mb-3 flex items-center justify-between border-b border-[#242424] pb-2">
                  <h3 className="font-serif-display text-lg font-bold text-[#242424]">
                    <Link
                      href={`/category/${desk.slug}`}
                      className="hover:text-[#851F2B]"
                    >
                      {desk.name}
                    </Link>
                  </h3>
                  <Link
                    href={`/category/${desk.slug}`}
                    className="text-[11px] font-semibold uppercase tracking-wider text-[#851F2B]"
                    aria-label={`More in ${desk.name}`}
                  >
                    More &rarr;
                  </Link>
                </div>

                {desk.lead && (
                  <article className="group flex-1 flex flex-col">
                    <Link
                      href={`/news/${desk.lead.slug}`}
                      className="editorial-img-wrap relative mb-3 block aspect-16/9 w-full"
                    >
                      <Image
                        src={desk.lead.featuredImage.src}
                        alt={desk.lead.featuredImage.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 25vw"
                        className="editorial-img-zoom object-cover"
                      />
                    </Link>
                    <h4 className="font-serif-display text-base font-bold leading-snug text-[#242424] group-hover:text-[#851F2B] transition-colors">
                      <Link href={`/news/${desk.lead.slug}`}>
                        {desk.lead.title}
                      </Link>
                    </h4>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#77716B]">
                      {desk.lead.excerpt}
                    </p>
                    <div className="mt-auto pt-3 text-[11px] text-[#77716B]">
                      {formatEditorialDate(desk.lead.publishedAt, {
                        shortMonth: true,
                      })}
                    </div>
                  </article>
                )}

                {desk.items.length > 1 && (
                  <ul className="mt-4 space-y-2.5 border-t border-[#E5E0D8] pt-3">
                    {desk.items.slice(1, 3).map((extra) => (
                      <li key={extra.id} className="text-xs leading-snug">
                        <Link
                          href={`/news/${extra.slug}`}
                          className="font-medium text-[#242424] hover:text-[#851F2B]"
                        >
                          {extra.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

          {/* Remaining 6 Category Desks in Clean Broadsheet Columns */}
          <div className="mt-10 border-t border-[#CFC8BC] pt-10">
            <h3 className="mb-6 text-xs font-semibold uppercase tracking-[0.18em] text-[#77716B]">
              Politics, Sports, Law, Culture, Education &amp; Health
            </h3>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {broadsheetDesks.map((desk) => (
                <div
                  key={desk.slug}
                  className="border-t-2 border-[#242424] bg-white p-5"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <Link
                      href={`/category/${desk.slug}`}
                      className="text-xs font-bold uppercase tracking-[0.16em] text-[#851F2B] hover:underline"
                    >
                      {desk.name}
                    </Link>
                    <Link
                      href={`/category/${desk.slug}`}
                      className="text-[11px] text-[#77716B] hover:text-[#242424]"
                    >
                      View Desk
                    </Link>
                  </div>
                  {desk.lead && (
                    <article className="group">
                      <Link
                        href={`/news/${desk.lead.slug}`}
                        className="editorial-img-wrap relative mb-3 block aspect-16/9 w-full"
                      >
                        <Image
                          src={desk.lead.featuredImage.src}
                          alt={desk.lead.featuredImage.alt}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="editorial-img-zoom object-cover"
                        />
                      </Link>
                      <h4 className="font-serif-display text-lg font-bold leading-snug text-[#242424] group-hover:text-[#851F2B] transition-colors">
                        <Link href={`/news/${desk.lead.slug}`}>
                          {desk.lead.title}
                        </Link>
                      </h4>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#77716B]">
                        {desk.lead.excerpt}
                      </p>
                    </article>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ASTROLOGY FEATURE SECTION */}
      <HomeAstrologySection
        dailyHoroscopes={dailyHoroscopes}
        editionDateLabel={DAILY_PANCHANG_SNAPSHOT.dateLabel}
      />
    </div>
  );
}
