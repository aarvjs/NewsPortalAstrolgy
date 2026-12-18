import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RASHIS, getRashiBySlug } from "@/features/astrology/data/rashis";
import {
  DAILY_PANCHANG_SNAPSHOT,
  getAllHoroscopesByRashi,
} from "@/features/astrology/data/horoscopes";
import {
  createPageMetadata,
  buildBreadcrumbJsonLd,
  buildHoroscopeJsonLd,
} from "@/lib/seo/metadata";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import HoroscopeReadingTabs from "@/components/astrology/HoroscopeReadingTabs";
import JsonLd from "@/components/seo/JsonLd";

export async function generateStaticParams() {
  return RASHIS.map((rashi) => ({
    slug: rashi.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const rashi = getRashiBySlug(slug);
  if (!rashi) {
    return createPageMetadata({
      title: "Rashi Not Found",
      path: `/rashifal/${slug}`,
      noIndex: true,
    });
  }

  return createPageMetadata({
    title: `${rashi.hindiName} (${rashi.englishName}) Rashifal — Daily, Weekly & Monthly`,
    description: `Read today's ${rashi.hindiName} (${rashi.englishName}) horoscope for career, business, finance, love, health, lucky number, and lucky colour.`,
    path: `/rashifal/${rashi.slug}`,
    image: "/images/banners/astrology-observatory.jpg",
  });
}

async function RashiDetailContent({ params }) {
  const { slug } = await params;
  const rashi = getRashiBySlug(slug);
  if (!rashi) {
    notFound();
  }

  const readings = getAllHoroscopesByRashi(rashi.slug);
  const otherRashis = RASHIS.filter((item) => item.slug !== rashi.slug);

  const breadcrumbs = [
    { name: "Front Page", href: "/" },
    { name: "Astrology", href: "/astrology" },
    { name: "Rashifal", href: "/rashifal" },
    {
      name: `${rashi.hindiName} (${rashi.englishName})`,
      href: `/rashifal/${rashi.slug}`,
    },
  ];

  return (
    <div className="reveal-enter bg-[#F8F3EA] py-10 sm:py-14 text-[#493B55]">
      <JsonLd
        data={[
          buildBreadcrumbJsonLd(breadcrumbs),
          buildHoroscopeJsonLd({
            title: `${rashi.hindiName} (${rashi.englishName}) Rashifal`,
            description: `${rashi.hindiName} horoscope covering career, business, finance, love, and health.`,
            path: `/rashifal/${rashi.slug}`,
            date: readings.daily?.date || "2026-12-18",
            image: rashi.image,
          }),
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbs} variant="astro" />

        {/* Rashi Header Card */}
        <header className="mb-10 border border-[#E4D9C8] bg-[#FFFDF9] p-6 sm:p-10">
          <div className="flex flex-col-reverse items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#72558B]">
                <span>{rashi.devanagari}</span>
                <span className="text-[#B89A62]" aria-hidden="true">
                  {rashi.symbol}
                </span>
                <span>&bull;</span>
                <span>{DAILY_PANCHANG_SNAPSHOT.dateLabel}</span>
              </div>

              <h1 className="font-astro text-4xl font-bold tracking-tight text-[#493B55] sm:text-5xl">
                {rashi.hindiName} Rashifal{" "}
                <span className="font-normal text-[#6E607A]">
                  ({rashi.englishName})
                </span>
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-[#6E607A]">
                {rashi.essence}
              </p>

              <dl className="flex flex-wrap gap-x-8 gap-y-2 pt-2 text-xs">
                <div>
                  <dt className="uppercase tracking-wider text-[#6E607A]">
                    Ruling Planet
                  </dt>
                  <dd className="mt-0.5 font-semibold text-[#493B55]">
                    {rashi.rulingPlanet}
                  </dd>
                </div>
                <div>
                  <dt className="uppercase tracking-wider text-[#6E607A]">
                    Element
                  </dt>
                  <dd className="mt-0.5 font-semibold text-[#493B55]">
                    {rashi.element}
                  </dd>
                </div>
                <div>
                  <dt className="uppercase tracking-wider text-[#6E607A]">
                    Solar Window
                  </dt>
                  <dd className="mt-0.5 font-semibold text-[#493B55]">
                    {rashi.dateRange}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="relative h-36 w-36 shrink-0 self-center border border-[#E4D9C8] bg-[#F8F3EA] p-4 sm:h-44 sm:w-44 md:self-auto">
              <Image
                src={rashi.image}
                alt={`${rashi.hindiName} (${rashi.englishName}) gold celestial illustration`}
                fill
                priority
                sizes="176px"
                className="object-contain p-3"
              />
            </div>
          </div>
        </header>

        {/* Interactive Daily / Weekly / Monthly Horoscope Tabs */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <HoroscopeReadingTabs
              readings={readings}
              editionDateLabel={DAILY_PANCHANG_SNAPSHOT.dateLabel}
            />
          </div>

          {/* Switch to Other Rashis Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="border border-[#E4D9C8] bg-[#FFFDF9] p-6">
              <h2 className="border-b border-[#E4D9C8] pb-3 font-astro text-2xl font-bold text-[#493B55]">
                Other Zodiac Signs
              </h2>
              <ul className="mt-4 grid grid-cols-2 gap-2.5">
                {otherRashis.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/rashifal/${item.slug}`}
                      className="flex items-center gap-2.5 border border-[#E4D9C8] bg-[#F8F3EA]/60 p-2.5 hover:border-[#B89A62] hover:bg-white transition-colors"
                    >
                      <div className="relative h-8 w-8 shrink-0">
                        <Image
                          src={item.image}
                          alt={item.hindiName}
                          fill
                          sizes="32px"
                          className="object-contain"
                        />
                      </div>
                      <div className="min-w-0">
                        <span className="block truncate font-astro text-sm font-bold text-[#493B55]">
                          {item.hindiName}
                        </span>
                        <span className="block truncate text-[10px] uppercase tracking-wider text-[#6E607A]">
                          {item.englishName}
                        </span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-[#E4D9C8] bg-[#E9DDF4]/45 p-5 text-xs leading-relaxed text-[#493B55]">
              <p className="font-semibold uppercase tracking-[0.14em] text-[#72558B]">
                Editorial Note
              </p>
              <p className="mt-1.5">
                {DAILY_PANCHANG_SNAPSHOT.editorialNote}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

function RashiDetailSkeleton() {
  return (
    <div className="bg-[#F8F3EA] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="h-44 animate-pulse border border-[#E4D9C8] bg-[#FFFDF9]" />
        <div className="h-64 animate-pulse border border-[#E4D9C8] bg-[#FFFDF9]" />
      </div>
    </div>
  );
}

export default function RashiDetailPage({ params }) {
  return (
    <Suspense fallback={<RashiDetailSkeleton />}>
      <RashiDetailContent params={params} />
    </Suspense>
  );
}
