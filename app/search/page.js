import { Suspense } from "react";
import { createPageMetadata, buildBreadcrumbJsonLd } from "@/lib/seo/metadata";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import SearchWorkspace from "@/components/search/SearchWorkspace";
import JsonLd from "@/components/seo/JsonLd";

export const metadata = createPageMetadata({
  title: "Search News & Rashifal Archive",
  description:
    "Search across editorial news dispatches, bureaus, topics, and all twelve Vedic zodiac signs.",
  path: "/search",
});

function SearchSkeleton() {
  return (
    <div className="space-y-6">
      <div className="h-28 w-full animate-pulse border border-[#E5E0D8] bg-[#F7F5F1]" />
      <div className="h-44 w-full animate-pulse border border-[#E5E0D8] bg-[#F7F5F1]" />
      <div className="h-44 w-full animate-pulse border border-[#E5E0D8] bg-[#F7F5F1]" />
    </div>
  );
}

export default function SearchPage() {
  const breadcrumbs = [
    { name: "Front Page", href: "/" },
    { name: "Search", href: "/search" },
  ];

  return (
    <div className="reveal-enter bg-white py-10 sm:py-14">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbs} />

        <header className="mb-8 border-b-2 border-[#242424] pb-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#851F2B]">
            Publication Index
          </p>
          <h1 className="mt-1 font-serif-display text-3xl font-bold tracking-tight text-[#242424] sm:text-4xl">
            Search Archive
          </h1>
          <p className="mt-2 text-sm text-[#77716B]">
            Filter stories by bureau desk, keyword, correspondent, or jump
            directly to a Rashi forecast.
          </p>
        </header>

        <Suspense fallback={<SearchSkeleton />}>
          <SearchWorkspace />
        </Suspense>
      </div>
    </div>
  );
}
