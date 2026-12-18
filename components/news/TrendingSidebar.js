import Link from "next/link";
import { formatEditorialDate } from "@/lib/utils/format";

export default function TrendingSidebar({
  articles = [],
  title = "Most Read",
  eyebrow = "Trending Dispatches",
}) {
  if (!articles.length) return null;

  return (
    <aside
      aria-label={title}
      className="border border-[#E5E0D8] bg-[#F7F5F1] p-5 sm:p-6"
    >
      <div className="mb-4 border-b border-[#242424] pb-3">
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#851F2B]">
          {eyebrow}
        </p>
        <h2 className="mt-1 font-serif-display text-xl font-bold text-[#242424]">
          {title}
        </h2>
      </div>

      <ol className="divide-y divide-[#E5E0D8]">
        {articles.map((article, idx) => (
          <li key={article.id} className="py-3.5 first:pt-1 last:pb-0">
            <article className="group flex items-start gap-3.5">
              <span
                className="font-serif-special text-2xl font-normal leading-none text-[#851F2B]/75 tabular-nums"
                aria-hidden="true"
              >
                {String(idx + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0 flex-1">
                <Link
                  href={`/category/${article.category}`}
                  className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.15em] text-[#77716B] hover:text-[#851F2B]"
                >
                  {article.categoryName}
                </Link>
                <h3 className="font-serif-display text-[15px] font-bold leading-snug text-[#242424] group-hover:text-[#851F2B] transition-colors">
                  <Link href={`/news/${article.slug}`}>{article.title}</Link>
                </h3>
                <time
                  dateTime={article.publishedAt}
                  className="mt-1 block text-[11px] text-[#77716B]"
                >
                  {formatEditorialDate(article.publishedAt, { shortMonth: true })}
                </time>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </aside>
  );
}
