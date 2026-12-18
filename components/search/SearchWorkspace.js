"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams, useRouter } from "next/navigation";
import { NEWS_CATEGORIES } from "@/config/navigation";
import { searchArticles } from "@/features/news/utils/news";
import { RASHIS } from "@/features/astrology/data/rashis";
import ArticleCard from "@/components/news/ArticleCard";
import { SearchIcon } from "@/components/shared/Icons";

function SearchWorkspaceInner({ initialQuery, initialCategory }) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  const matchingArticles = useMemo(
    () => searchArticles(query, selectedCategory),
    [query, selectedCategory]
  );

  const matchingRashis = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q || selectedCategory) return [];
    return RASHIS.filter((r) =>
      [r.hindiName, r.englishName, r.slug, r.rulingPlanet, r.element]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [query, selectedCategory]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (selectedCategory) params.set("category", selectedCategory);
    const qs = params.toString();
    router.push(qs ? `/search?${qs}` : "/search");
  };

  return (
    <div className="space-y-8">
      {/* Search & Category Filter Form */}
      <form
        onSubmit={handleSubmit}
        role="search"
        className="border border-[#E5E0D8] bg-[#F7F5F1] p-5 sm:p-6 space-y-4"
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <label htmlFor="archive-search-input" className="sr-only">
              Search news and Rashifal
            </label>
            <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#77716B]" />
            <input
              id="archive-search-input"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search headlines, reporters, tags, or zodiac signs..."
              className="w-full border border-[#CFC8BC] bg-white py-3 pl-10 pr-4 text-sm text-[#242424] placeholder:text-[#77716B] focus:border-[#851F2B] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="bg-[#851F2B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#6B1721] transition-colors"
          >
            Search Archive
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#77716B]">
            Desk Filter:
          </span>
          <button
            type="button"
            onClick={() => setSelectedCategory("")}
            className={`border px-2.5 py-1 text-xs font-medium transition-colors ${
              selectedCategory === ""
                ? "border-[#242424] bg-[#242424] text-white"
                : "border-[#CFC8BC] bg-white text-[#242424] hover:border-[#242424]"
            }`}
          >
            All Desks
          </button>
          {NEWS_CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setSelectedCategory(cat.slug)}
              className={`border px-2.5 py-1 text-xs font-medium transition-colors ${
                selectedCategory === cat.slug
                  ? "border-[#851F2B] bg-[#851F2B] text-white"
                  : "border-[#CFC8BC] bg-white text-[#242424] hover:border-[#851F2B]"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </form>

      {/* Matching Rashis (when query matches zodiac signs) */}
      {matchingRashis.length > 0 && (
        <section
          aria-label="Matching Zodiac Signs"
          className="border border-[#E4D9C8] bg-[#F8F3EA] p-6"
        >
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#72558B]">
            Matching Rashis
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {matchingRashis.map((rashi) => (
              <Link
                key={rashi.slug}
                href={`/rashifal/${rashi.slug}`}
                className="flex items-center gap-3 border border-[#E4D9C8] bg-[#FFFDF9] p-3.5 hover:border-[#B89A62] transition-colors"
              >
                <div className="relative h-12 w-12 shrink-0">
                  <Image
                    src={rashi.image}
                    alt={rashi.hindiName}
                    fill
                    sizes="48px"
                    className="object-contain"
                  />
                </div>
                <div>
                  <span className="block font-astro text-lg font-bold text-[#493B55]">
                    {rashi.hindiName} ({rashi.englishName})
                  </span>
                  <span className="block text-xs text-[#6E607A]">
                    {rashi.rulingPlanet} &bull; View Rashifal
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Results Header */}
      <div className="flex items-center justify-between border-b border-[#E5E0D8] pb-3 text-xs text-[#77716B]">
        <p>
          Showing <strong className="text-[#242424]">{matchingArticles.length}</strong>{" "}
          {matchingArticles.length === 1 ? "dispatch" : "dispatches"}
          {query.trim() ? (
            <>
              {" "}
              for <strong className="text-[#242424]">&ldquo;{query.trim()}&rdquo;</strong>
            </>
          ) : null}
        </p>
        {(query || selectedCategory) && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("");
              router.push("/search");
            }}
            className="font-semibold uppercase tracking-wider text-[#851F2B] hover:underline"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Article Results */}
      {matchingArticles.length === 0 ? (
        <div className="border border-[#E5E0D8] bg-[#F7F5F1] p-10 text-center">
          <h2 className="font-serif-display text-2xl font-bold text-[#242424]">
            No matching dispatches found
          </h2>
          <p className="mt-2 text-sm text-[#77716B]">
            Try broader keywords, switch desk filters, or browse Today&apos;s
            Rashifal directly.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {matchingArticles.map((article) => (
            <ArticleCard
              key={article.id}
              article={article}
              variant="horizontal"
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function SearchWorkspace() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const initialCategory = searchParams.get("category") || "";
  const urlKey = `${initialQuery}::${initialCategory}`;

  return (
    <SearchWorkspaceInner
      key={urlKey}
      initialQuery={initialQuery}
      initialCategory={initialCategory}
    />
  );
}
