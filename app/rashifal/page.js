import Image from "next/image";
import Link from "next/link";
import { RASHIS } from "@/features/astrology/data/rashis";
import {
  DAILY_PANCHANG_SNAPSHOT,
  getAllDailyHoroscopes,
} from "@/features/astrology/data/horoscopes";
import { createPageMetadata, buildBreadcrumbJsonLd } from "@/lib/seo/metadata";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { ArrowRightIcon } from "@/components/shared/Icons";

export const metadata = createPageMetadata({
  title: "All 12 Rashifal — Daily, Weekly & Monthly Zodiac Horoscopes",
  description:
    "Browse all twelve Vedic zodiac signs from Mesh to Meen for daily, weekly, and monthly career, business, finance, love, and health horoscopes.",
  path: "/rashifal",
  image: "/images/banners/astrology-observatory.jpg",
});

export default function RashifalIndexPage() {
  const dailyHoroscopes = getAllDailyHoroscopes();
  const dailyBySlug = Object.fromEntries(
    dailyHoroscopes.map((item) => [item.zodiacSlug, item])
  );

  const breadcrumbs = [
    { name: "Front Page", href: "/" },
    { name: "Astrology", href: "/astrology" },
    { name: "12 Rashifal", href: "/rashifal" },
  ];

  return (
    <div className="reveal-enter bg-[#F8F3EA] py-10 sm:py-14 text-[#493B55]">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbs} variant="astro" />

        <header className="mb-10 border-b border-[#B89A62]/50 pb-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#72558B]">
            Twelve Vedic Zodiac Signs &bull; {DAILY_PANCHANG_SNAPSHOT.dateLabel}
          </p>
          <h1 className="mt-1 font-astro text-4xl font-bold tracking-tight text-[#493B55] sm:text-5xl">
            Complete Rashifal Directory
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#6E607A] sm:text-base">
            Select any of the twelve Rashis below to view today&apos;s full
            prediction alongside Weekly and Monthly outlooks, lucky number, and
            lucky colour.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {RASHIS.map((rashi) => {
            const daily = dailyBySlug[rashi.slug];
            return (
              <article
                key={rashi.slug}
                className="group flex flex-col border border-[#E4D9C8] bg-[#FFFDF9] p-6 transition-colors hover:border-[#B89A62]"
              >
                <div className="flex items-start justify-between gap-4 border-b border-[#E4D9C8] pb-4">
                  <div>
                    <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#72558B]">
                      <span>{String(rashi.order).padStart(2, "0")}</span>
                      <span aria-hidden="true">&middot;</span>
                      <span>{rashi.devanagari}</span>
                      <span className="text-[#B89A62]" aria-hidden="true">
                        {rashi.symbol}
                      </span>
                    </div>
                    <h2 className="mt-1 font-astro text-2xl font-bold text-[#493B55] group-hover:text-[#72558B] transition-colors">
                      <Link href={`/rashifal/${rashi.slug}`}>
                        {rashi.hindiName} ({rashi.englishName})
                      </Link>
                    </h2>
                    <p className="mt-0.5 text-xs text-[#6E607A]">
                      {rashi.rulingPlanet} &bull; {rashi.element}
                    </p>
                  </div>

                  <Link
                    href={`/rashifal/${rashi.slug}`}
                    className="relative h-20 w-20 shrink-0 transition-transform duration-300 group-hover:scale-105"
                  >
                    <Image
                      src={rashi.image}
                      alt={`${rashi.hindiName} (${rashi.englishName}) zodiac emblem`}
                      fill
                      sizes="80px"
                      className="object-contain"
                    />
                  </Link>
                </div>

                <p className="mt-4 text-xs font-medium text-[#72558B]">
                  {rashi.essence}
                </p>

                {daily && (
                  <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#493B55]/90">
                    {daily.career}
                  </p>
                )}

                <div className="mt-auto pt-5 flex items-center justify-between border-t border-[#E4D9C8] text-xs">
                  {daily && (
                    <span className="text-[#6E607A]">
                      Lucky {daily.luckyNumber} &middot; {daily.luckyColour}
                    </span>
                  )}
                  <Link
                    href={`/rashifal/${rashi.slug}`}
                    className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-[0.12em] text-[#72558B] hover:text-[#493B55]"
                  >
                    <span>Read Forecast</span>
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
