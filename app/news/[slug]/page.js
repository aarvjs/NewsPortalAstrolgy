import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategoryBySlug } from "@/config/navigation";
import {
  getAllPublishedArticles,
  getArticleBySlug,
  getRelatedArticles,
  getTrendingArticles,
} from "@/features/news/utils/news";
import {
  createPageMetadata,
  buildNewsArticleJsonLd,
  buildBreadcrumbJsonLd,
} from "@/lib/seo/metadata";
import {
  formatEditorialDateTime,
  estimateReadingTime,
} from "@/lib/utils/format";
import { BRAND_CONFIG } from "@/config/brand";
import { buildAbsoluteUrl } from "@/lib/utils/format";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import ShareBar from "@/components/news/ShareBar";
import ArticleCard from "@/components/news/ArticleCard";
import TrendingSidebar from "@/components/news/TrendingSidebar";
import SectionHeading from "@/components/shared/SectionHeading";
import JsonLd from "@/components/seo/JsonLd";
import { CalendarIcon, ClockIcon } from "@/components/shared/Icons";

export async function generateStaticParams() {
  return getAllPublishedArticles().map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return createPageMetadata({
      title: "Article Not Found",
      path: `/news/${slug}`,
      noIndex: true,
    });
  }

  return createPageMetadata({
    title: article.seoTitle || article.title,
    description: article.seoDescription || article.excerpt,
    path: `/news/${article.slug}`,
    image: article.featuredImage?.src,
    type: "article",
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt || article.publishedAt,
    authors: article.author?.name ? [article.author.name] : undefined,
    section: article.categoryName,
  });
}

async function NewsArticleContent({ params }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const category = getCategoryBySlug(article.category);
  const readingMins = estimateReadingTime(article.content);
  const related = getRelatedArticles(article, 4);
  const trending = getTrendingArticles(5);
  const canonicalUrl = buildAbsoluteUrl(
    BRAND_CONFIG.siteUrl,
    `/news/${article.slug}`
  );

  const breadcrumbs = [
    { name: "Front Page", href: "/" },
    {
      name: category?.name || article.categoryName,
      href: `/category/${article.category}`,
    },
    { name: article.title, href: `/news/${article.slug}` },
  ];

  return (
    <div className="reveal-enter bg-white py-8 sm:py-12">
      <JsonLd
        data={[
          buildNewsArticleJsonLd(article, category),
          buildBreadcrumbJsonLd(breadcrumbs),
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbs} />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Primary Article Column */}
          <article className="lg:col-span-8">
            <header className="mb-6">
              <div className="mb-3 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em]">
                <Link
                  href={`/category/${article.category}`}
                  className="bg-[#851F2B] px-2.5 py-1 text-white hover:bg-[#6B1721] transition-colors"
                >
                  {article.categoryName}
                </Link>
                <span className="text-[#77716B]">Sample Editorial Dispatch</span>
              </div>

              <h1 className="font-serif-display text-3xl font-bold leading-[1.16] tracking-tight text-[#242424] sm:text-4xl lg:text-[42px]">
                {article.title}
              </h1>

              {article.subtitle && (
                <p className="mt-4 max-w-3xl text-lg leading-relaxed text-[#77716B] sm:text-xl">
                  {article.subtitle}
                </p>
              )}

              {/* Author & Publication Metadata */}
              <div className="mt-6 flex flex-col gap-3 border-t border-[#E5E0D8] pt-4 text-xs text-[#77716B] sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-[#242424]">
                    {article.author?.name}
                  </p>
                  <p>
                    {article.author?.role}
                    {article.author?.location
                      ? ` — ${article.author.location}`
                      : ""}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarIcon className="h-3.5 w-3.5 text-[#851F2B]" />
                    <time dateTime={article.publishedAt}>
                      Published {formatEditorialDateTime(article.publishedAt)}
                    </time>
                  </span>
                  {article.updatedAt && (
                    <span className="text-[#77716B]">
                      Updated {formatEditorialDateTime(article.updatedAt)}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#242424]">
                    <ClockIcon className="h-3.5 w-3.5 text-[#851F2B]" />
                    <span>{readingMins} min read</span>
                  </span>
                </div>
              </div>
            </header>

            {/* Featured Photograph */}
            {article.featuredImage?.src && (
              <figure className="mb-7">
                <div className="relative aspect-16/9 w-full overflow-hidden bg-[#F7F5F1]">
                  <Image
                    src={article.featuredImage.src}
                    alt={article.featuredImage.alt || article.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 820px"
                    className="object-cover"
                  />
                </div>
                {(article.featuredImage.caption ||
                  article.featuredImage.credit) && (
                  <figcaption className="mt-2.5 border-b border-[#E5E0D8] pb-2.5 text-xs leading-relaxed text-[#77716B]">
                    {article.featuredImage.caption}{" "}
                    {article.featuredImage.credit && (
                      <span className="font-medium text-[#242424]">
                        Credit: {article.featuredImage.credit}
                      </span>
                    )}
                  </figcaption>
                )}
              </figure>
            )}

            {/* Share Interaction */}
            <div className="mb-8">
              <ShareBar title={article.title} url={canonicalUrl} />
            </div>

            {/* Optimal Reading Width Prose */}
            <div className="article-prose max-w-[68ch]">
              {article.content.map((block, index) => {
                if (block.type === "heading") {
                  return <h2 key={index}>{block.text}</h2>;
                }
                if (block.type === "quote") {
                  return <blockquote key={index}>{block.text}</blockquote>;
                }
                if (block.type === "image") {
                  return (
                    <figure key={index} className="my-8">
                      <div className="relative aspect-16/9 w-full overflow-hidden bg-[#F7F5F1]">
                        <Image
                          src={block.src}
                          alt={block.alt || article.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 680px"
                          className="object-cover"
                        />
                      </div>
                      {block.caption && (
                        <figcaption className="mt-2 text-xs text-[#77716B]">
                          {block.caption}
                        </figcaption>
                      )}
                    </figure>
                  );
                }
                return <p key={index}>{block.text}</p>;
              })}
            </div>

            {/* Tags */}
            {article.tags?.length > 0 && (
              <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-[#E5E0D8] pt-6">
                <span className="mr-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#77716B]">
                  Topics:
                </span>
                {article.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/search?q=${encodeURIComponent(tag)}`}
                    className="border border-[#E5E0D8] bg-[#F7F5F1] px-3 py-1 text-xs font-medium text-[#242424] hover:border-[#851F2B] hover:text-[#851F2B] transition-colors"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            )}

            {/* Related Coverage */}
            {related.length > 0 && (
              <section
                aria-labelledby="related-coverage-heading"
                className="mt-14 border-t border-[#E5E0D8] pt-10"
              >
                <SectionHeading
                  eyebrow="Continue Reading"
                  title="Related Coverage"
                  href={`/category/${article.category}`}
                  linkLabel={`More ${article.categoryName}`}
                />
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                  {related.map((item) => (
                    <ArticleCard key={item.id} article={item} />
                  ))}
                </div>
              </section>
            )}
          </article>

          {/* Trending & Editorial Sidebar */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-36 space-y-6">
              <TrendingSidebar articles={trending} />

              <div className="border border-[#E4D9C8] bg-[#F8F3EA] p-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#72558B]">
                  Daily Rashifal
                </p>
                <h2 className="mt-1 font-astro text-2xl font-bold text-[#493B55]">
                  Check Your Rashi Today
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6E607A]">
                  Read career, finance, and wellness insights across all twelve
                  signs — no account required.
                </p>
                <Link
                  href="/rashifal"
                  className="mt-4 inline-block bg-[#493B55] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#F8F3EA] hover:bg-[#72558B] transition-colors"
                >
                  Open Rashifal
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

function NewsArticleSkeleton() {
  return (
    <div className="bg-white py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="h-10 w-3/4 animate-pulse bg-[#F7F5F1]" />
        <div className="aspect-16/9 max-w-3xl animate-pulse bg-[#F7F5F1]" />
        <div className="h-40 max-w-3xl animate-pulse bg-[#F7F5F1]" />
      </div>
    </div>
  );
}

export default function NewsArticlePage({ params }) {
  return (
    <Suspense fallback={<NewsArticleSkeleton />}>
      <NewsArticleContent params={params} />
    </Suspense>
  );
}
