import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { NEWS_CATEGORIES, getCategoryBySlug } from "@/config/navigation";
import {
  getArticlesByCategory,
  getTrendingArticles,
} from "@/features/news/utils/news";
import {
  createPageMetadata,
  buildBreadcrumbJsonLd,
} from "@/lib/seo/metadata";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import ArticleCard from "@/components/news/ArticleCard";
import TrendingSidebar from "@/components/news/TrendingSidebar";
import JsonLd from "@/components/seo/JsonLd";

export async function generateStaticParams() {
  return NEWS_CATEGORIES.map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) {
    return createPageMetadata({
      title: "Section Not Found",
      path: `/category/${slug}`,
      noIndex: true,
    });
  }

  return createPageMetadata({
    title: `${category.name} News & Dispatches`,
    description: category.description,
    path: `/category/${category.slug}`,
  });
}

async function CategoryContent({ params }) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) {
    notFound();
  }

  const articles = getArticlesByCategory(category.slug);
  const trending = getTrendingArticles(5);
  const lead = articles[0] || null;
  const rest = articles.slice(1);

  const breadcrumbs = [
    { name: "Front Page", href: "/" },
    { name: category.name, href: `/category/${category.slug}` },
  ];

  return (
    <div className="reveal-enter bg-white py-8 sm:py-12">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbs} />

        {/* Category Masthead */}
        <header className="mb-10 border-b-2 border-[#242424] pb-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#851F2B]">
            Editorial Desk
          </p>
          <h1 className="mt-1 font-serif-display text-3xl font-bold tracking-tight text-[#242424] sm:text-5xl">
            {category.name}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#77716B] sm:text-base">
            {category.description}
          </p>

          {/* Sibling Category Quick Links */}
          <div className="mt-5 flex flex-wrap gap-2">
            {NEWS_CATEGORIES.map((item) => {
              const active = item.slug === category.slug;
              return (
                <Link
                  key={item.slug}
                  href={`/category/${item.slug}`}
                  className={`border px-3 py-1 text-xs font-medium transition-colors ${
                    active
                      ? "border-[#851F2B] bg-[#851F2B] text-white"
                      : "border-[#E5E0D8] bg-[#F7F5F1] text-[#242424] hover:border-[#851F2B]"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>
        </header>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {articles.length === 0 ? (
              <div className="border border-[#E5E0D8] bg-[#F7F5F1] p-8 text-center">
                <p className="font-serif-display text-xl font-bold text-[#242424]">
                  No dispatches published in {category.name} yet.
                </p>
                <p className="mt-2 text-sm text-[#77716B]">
                  Explore other desks or return to the Front Page.
                </p>
                <Link
                  href="/"
                  className="mt-4 inline-block bg-[#851F2B] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white"
                >
                  Return to Front Page
                </Link>
              </div>
            ) : (
              <div className="space-y-8">
                {lead && (
                  <ArticleCard article={lead} variant="featured" priority />
                )}

                {rest.length > 0 && (
                  <div className="space-y-6 pt-2">
                    {rest.map((article) => (
                      <ArticleCard
                        key={article.id}
                        article={article}
                        variant="horizontal"
                      />
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-36 space-y-6">
              <TrendingSidebar
                articles={trending}
                title="Most Read Across Desks"
              />
              <div className="border border-[#E4D9C8] bg-[#F8F3EA] p-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#72558B]">
                  Jyotish Desk
                </p>
                <h2 className="mt-1 font-astro text-2xl font-bold text-[#493B55]">
                  Daily &amp; Weekly Rashifal
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6E607A]">
                  Read today&apos;s Vedic horoscope insights across all twelve
                  zodiac signs.
                </p>
                <Link
                  href="/rashifal"
                  className="mt-4 inline-block bg-[#493B55] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#F8F3EA] hover:bg-[#72558B] transition-colors"
                >
                  Explore 12 Rashis
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CategorySkeleton() {
  return (
    <div className="bg-white py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="h-12 w-1/2 animate-pulse bg-[#F7F5F1]" />
        <div className="h-64 animate-pulse bg-[#F7F5F1]" />
      </div>
    </div>
  );
}

export default function CategoryPage({ params }) {
  return (
    <Suspense fallback={<CategorySkeleton />}>
      <CategoryContent params={params} />
    </Suspense>
  );
}
