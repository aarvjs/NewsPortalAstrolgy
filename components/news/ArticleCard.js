import Image from "next/image";
import Link from "next/link";
import { formatEditorialDate, estimateReadingTime } from "@/lib/utils/format";

export default function ArticleCard({
  article,
  variant = "standard",
  priority = false,
}) {
  if (!article) return null;

  const readingMins = estimateReadingTime(article.content);
  const dateLabel = formatEditorialDate(article.publishedAt, { shortMonth: true });
  const imageSrc = article.featuredImage?.src || "/images/banners/editorial-lead.jpg";
  const imageAlt = article.featuredImage?.alt || article.title;

  if (variant === "compact") {
    return (
      <article className="group border-b border-[#E5E0D8] py-4 first:pt-0 last:border-b-0 last:pb-0">
        <div className="mb-1.5 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#851F2B]">
          <Link href={`/category/${article.category}`} className="hover:underline">
            {article.categoryName}
          </Link>
          <span className="text-[#CFC8BC]" aria-hidden="true">
            &bull;
          </span>
          <span className="font-medium text-[#77716B]">{dateLabel}</span>
        </div>
        <h3 className="font-serif-display text-lg font-bold leading-snug text-[#242424] group-hover:text-[#851F2B] transition-colors">
          <Link href={`/news/${article.slug}`}>{article.title}</Link>
        </h3>
        {article.excerpt && (
          <p className="mt-1.5 line-clamp-2 text-sm text-[#77716B]">
            {article.excerpt}
          </p>
        )}
      </article>
    );
  }

  if (variant === "horizontal") {
    return (
      <article className="group grid grid-cols-1 gap-4 border-b border-[#E5E0D8] pb-6 sm:grid-cols-12 sm:gap-6">
        <Link
          href={`/news/${article.slug}`}
          className="editorial-img-wrap relative aspect-16/9 sm:col-span-5"
        >
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            sizes="(max-width: 640px) 100vw, 320px"
            className="editorial-img-zoom object-cover"
          />
        </Link>
        <div className="flex flex-col justify-center sm:col-span-7">
          <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#851F2B]">
            <Link href={`/category/${article.category}`} className="hover:underline">
              {article.categoryName}
            </Link>
          </div>
          <h3 className="font-serif-display text-xl font-bold leading-snug text-[#242424] group-hover:text-[#851F2B] transition-colors">
            <Link href={`/news/${article.slug}`}>{article.title}</Link>
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#77716B]">
            {article.excerpt}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[#77716B]">
            <span className="font-medium text-[#242424]">
              {article.author?.name}
            </span>
            <span aria-hidden="true">&middot;</span>
            <time dateTime={article.publishedAt}>{dateLabel}</time>
            <span aria-hidden="true">&middot;</span>
            <span>{readingMins} min read</span>
          </div>
        </div>
      </article>
    );
  }

  const isFeatured = variant === "featured";

  return (
    <article className="group flex h-full flex-col border-b border-[#E5E0D8] pb-5">
      <Link
        href={`/news/${article.slug}`}
        className="editorial-img-wrap relative mb-3.5 block aspect-16/9 w-full"
      >
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority={priority}
          sizes={
            isFeatured
              ? "(max-width: 768px) 100vw, 50vw"
              : "(max-width: 768px) 100vw, 33vw"
          }
          className="editorial-img-zoom object-cover"
        />
      </Link>

      <div className="mb-2 flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.14em]">
        <Link
          href={`/category/${article.category}`}
          className="text-[#851F2B] hover:underline underline-offset-2"
        >
          {article.categoryName}
        </Link>
        <span className="font-medium text-[#77716B]">{readingMins} min read</span>
      </div>

      <h3
        className={`font-serif-display font-bold leading-snug text-[#242424] group-hover:text-[#851F2B] transition-colors ${
          isFeatured ? "text-2xl sm:text-[26px]" : "text-lg sm:text-xl"
        }`}
      >
        <Link href={`/news/${article.slug}`}>{article.title}</Link>
      </h3>

      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#77716B]">
        {article.excerpt}
      </p>

      <div className="mt-auto pt-3 flex items-center gap-2 text-xs text-[#77716B]">
        <span className="font-medium text-[#242424]">{article.author?.name}</span>
        <span aria-hidden="true">&middot;</span>
        <time dateTime={article.publishedAt}>{dateLabel}</time>
      </div>
    </article>
  );
}
