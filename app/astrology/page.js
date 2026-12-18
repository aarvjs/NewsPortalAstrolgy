import Image from "next/image";
import Link from "next/link";
import { createPageMetadata, buildBreadcrumbJsonLd } from "@/lib/seo/metadata";
import {
  DAILY_PANCHANG_SNAPSHOT,
  getAllDailyHoroscopes,
} from "@/features/astrology/data/horoscopes";
import { RASHIS } from "@/features/astrology/data/rashis";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import RashiGrid from "@/components/astrology/RashiGrid";
import SectionHeading from "@/components/shared/SectionHeading";
import JsonLd from "@/components/seo/JsonLd";
import { ArrowRightIcon, CelestialOrbIcon } from "@/components/shared/Icons";

export const metadata = createPageMetadata({
  title: "Jyotish & Astrology Desk — Daily Rashifal & Twelve Signs",
  description:
    "Explore daily, weekly, and monthly Vedic Rashifal readings across all twelve zodiac signs, Panchang highlights, and planetary perspectives.",
  path: "/astrology",
  image: "/images/banners/astrology-observatory.jpg",
});

export default function AstrologyPage() {
  const dailyReadings = getAllDailyHoroscopes();
  const featuredReadings = dailyReadings.slice(0, 3);

  const breadcrumbs = [
    { name: "Front Page", href: "/" },
    { name: "Astrology", href: "/astrology" },
  ];

  return (
    <div className="reveal-enter bg-[#F8F3EA] text-[#493B55]">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />

      {/* Editorial Celestial Hero */}
      <section className="border-b border-[#E4D9C8] bg-[#FFFDF9] py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} variant="astro" />

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 border border-[#E4D9C8] bg-[#E9DDF4]/55 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#72558B]">
                <CelestialOrbIcon className="h-3.5 w-3.5 text-[#B89A62]" />
                <span>Jyotish Editorial Desk</span>
              </div>

              <h1 className="font-astro text-4xl font-bold leading-[1.1] tracking-tight text-[#493B55] sm:text-5xl">
                Classical Celestial Insights for Everyday Clarity
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-[#6E607A]">
                Structured around the twelve Vedic Chandra Rashis, our daily,
                weekly, and monthly horoscopes offer measured reflections on
                vocation, enterprise, personal finance, and well-being — freely
                accessible with no account required.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/rashifal"
                  className="inline-flex items-center gap-2 bg-[#493B55] px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#F8F3EA] hover:bg-[#72558B] transition-colors"
                >
                  <span>Explore All 12 Rashis</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/rashifal/mesh"
                  className="inline-flex items-center gap-2 border border-[#B89A62] bg-[#F8F3EA] px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#493B55] hover:bg-[#E9DDF4]/50 transition-colors"
                >
                  <span>Start with Mesh (Aries)</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure className="border border-[#E4D9C8] bg-[#F8F3EA] p-2.5">
                <div className="relative aspect-16/9 w-full overflow-hidden">
                  <Image
                    src="/images/banners/astrology-observatory.jpg"
                    alt="Historic Jantar Mantar sandstone astronomical sundial observatory in Jaipur"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 600px"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-[#6E607A]">
                  <span>
                    Samrat Yantra astronomical observatory, Jaipur — traditional
                    Indian positional astronomy heritage.
                  </span>
                  <span className="font-semibold text-[#72558B]">
                    {DAILY_PANCHANG_SNAPSHOT.dateLabel}
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Panchang Snapshot Strip */}
      <section className="border-b border-[#E4D9C8] bg-[#E9DDF4]/45 py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#72558B]">
                Edition Date
              </p>
              <p className="mt-1 font-astro text-xl font-bold text-[#493B55]">
                {DAILY_PANCHANG_SNAPSHOT.dateLabel}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#72558B]">
                Vikram Samvat
              </p>
              <p className="mt-1 font-astro text-xl font-bold text-[#493B55]">
                {DAILY_PANCHANG_SNAPSHOT.vikramSamvat}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#72558B]">
                Masa &amp; Paksha
              </p>
              <p className="mt-1 font-astro text-xl font-bold text-[#493B55]">
                {DAILY_PANCHANG_SNAPSHOT.masa} &middot;{" "}
                {DAILY_PANCHANG_SNAPSHOT.paksha}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#72558B]">
                Nakshatra
              </p>
              <p className="mt-1 font-astro text-xl font-bold text-[#493B55]">
                {DAILY_PANCHANG_SNAPSHOT.nakshatra}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Complete 12-Rashi Grid */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            variant="astro"
            eyebrow="Twelve Zodiac Signs"
            title="Select Your Rashi"
            href="/rashifal"
            linkLabel="Full Rashi Directory"
          />
          <RashiGrid columns="six" />
        </div>
      </section>

      {/* Featured Daily Highlights */}
      <section className="border-t border-[#E4D9C8] bg-[#FFFDF9] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            variant="astro"
            eyebrow="Selected Readings"
            title="Today's Editorial Highlights"
            href="/rashifal"
            linkLabel="Compare All Signs"
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {featuredReadings.map((reading) => {
              const rashi = RASHIS.find((r) => r.slug === reading.zodiacSlug);
              if (!rashi) return null;
              return (
                <article
                  key={reading.id}
                  className="flex flex-col border border-[#E4D9C8] bg-[#F8F3EA] p-6"
                >
                  <div className="flex items-center justify-between border-b border-[#E4D9C8] pb-4">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#72558B]">
                        {rashi.devanagari} &bull; {rashi.englishName}
                      </p>
                      <h3 className="font-astro text-2xl font-bold text-[#493B55]">
                        {rashi.hindiName}
                      </h3>
                    </div>
                    <div className="relative h-14 w-14">
                      <Image
                        src={rashi.image}
                        alt={`${rashi.hindiName} artwork`}
                        fill
                        sizes="56px"
                        className="object-contain"
                      />
                    </div>
                  </div>

                  <p className="mt-4 flex-1 text-sm leading-relaxed text-[#493B55]/90">
                    {reading.career}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-[#E4D9C8] pt-3 text-xs">
                    <span className="text-[#6E607A]">
                      Lucky: <strong className="text-[#493B55]">{reading.luckyNumber}</strong> &middot; {reading.luckyColour}
                    </span>
                    <Link
                      href={`/rashifal/${rashi.slug}`}
                      className="font-semibold uppercase tracking-wider text-[#72558B] hover:text-[#493B55]"
                    >
                      Read &rarr;
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="mt-8 border-t border-[#E4D9C8] pt-5 text-xs leading-relaxed text-[#6E607A]">
            {DAILY_PANCHANG_SNAPSHOT.editorialNote}
          </p>
        </div>
      </section>
    </div>
  );
}
