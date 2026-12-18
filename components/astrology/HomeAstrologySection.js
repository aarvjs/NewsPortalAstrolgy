"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { RASHIS } from "@/features/astrology/data/rashis";
import { ArrowRightIcon, CelestialOrbIcon } from "@/components/shared/Icons";

export default function HomeAstrologySection({
  dailyHoroscopes = [],
  editionDateLabel,
}) {
  const [selectedSlug, setSelectedSlug] = useState(RASHIS[0].slug);

  const selectedRashi =
    RASHIS.find((r) => r.slug === selectedSlug) || RASHIS[0];
  const selectedReading =
    dailyHoroscopes.find((h) => h.zodiacSlug === selectedSlug) ||
    dailyHoroscopes[0];

  return (
    <section
      aria-labelledby="home-astrology-heading"
      className="border-t border-b border-[#E4D9C8] bg-[#F8F3EA] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Transition Header */}
        <div className="mb-10 flex flex-col gap-4 border-b border-[#E4D9C8] pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#72558B]">
              <CelestialOrbIcon className="h-4 w-4 text-[#B89A62]" />
              <span>Jyotish &amp; Daily Rashifal</span>
              {editionDateLabel && (
                <>
                  <span aria-hidden="true">&middot;</span>
                  <span>{editionDateLabel}</span>
                </>
              )}
            </div>
            <h2
              id="home-astrology-heading"
              className="font-astro text-3xl sm:text-4xl font-bold tracking-tight text-[#493B55]"
            >
              Today&apos;s Rashifal Across Twelve Signs
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#6E607A]">
              Explore daily guidance across career, commerce, finance, health,
              and personal relationships — structured around classical Chandra
              Rashi signposts.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/astrology"
              className="inline-flex items-center gap-2 border border-[#72558B] bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#493B55] hover:bg-[#E9DDF4]/40 transition-colors"
            >
              <span>Astrology Desk</span>
            </Link>
            <Link
              href="/rashifal"
              className="inline-flex items-center gap-2 bg-[#493B55] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F8F3EA] hover:bg-[#72558B] transition-colors"
            >
              <span>Complete Rashifal</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Interactive Daily Horoscope Preview + 12 Rashi Selector */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Selected Sign Daily Preview Panel */}
          <div className="border border-[#E4D9C8] bg-[#FFFDF9] p-6 sm:p-8 lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-4 border-b border-[#E4D9C8] pb-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#72558B]">
                    Daily Preview &bull; {selectedRashi.devanagari}
                  </p>
                  <h3 className="mt-1 font-astro text-3xl font-bold text-[#493B55]">
                    {selectedRashi.hindiName}{" "}
                    <span className="font-normal text-[#6E607A]">
                      ({selectedRashi.englishName})
                    </span>
                  </h3>
                  <p className="mt-1 text-xs text-[#6E607A]">
                    {selectedRashi.rulingPlanet} &bull; {selectedRashi.element}
                  </p>
                </div>

                <div className="relative h-20 w-20 shrink-0">
                  <Image
                    src={selectedRashi.image}
                    alt={`${selectedRashi.hindiName} emblem`}
                    fill
                    sizes="80px"
                    className="object-contain"
                  />
                </div>
              </div>

              {selectedReading && (
                <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#493B55]">
                  <div>
                    <h4 className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#72558B]">
                      Career &amp; Work
                    </h4>
                    <p className="mt-1 text-[#493B55]/90">
                      {selectedReading.career}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#72558B]">
                      Finance &amp; Stability
                    </h4>
                    <p className="mt-1 text-[#493B55]/90">
                      {selectedReading.finance}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-3 border-t border-[#E4D9C8] pt-4 text-xs">
                    <div className="bg-[#E9DDF4]/45 px-3 py-2.5">
                      <span className="block text-[10px] uppercase tracking-wider text-[#6E607A]">
                        Lucky Number
                      </span>
                      <span className="mt-0.5 block font-astro text-lg font-bold text-[#493B55]">
                        {selectedReading.luckyNumber}
                      </span>
                    </div>
                    <div className="bg-[#E9DDF4]/45 px-3 py-2.5">
                      <span className="block text-[10px] uppercase tracking-wider text-[#6E607A]">
                        Lucky Colour
                      </span>
                      <span className="mt-0.5 block font-astro text-lg font-bold text-[#493B55]">
                        {selectedReading.luckyColour}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-[#E4D9C8]">
              <Link
                href={`/rashifal/${selectedRashi.slug}`}
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#72558B] hover:text-[#493B55]"
              >
                <span>
                  Read Full {selectedRashi.hindiName} Daily, Weekly &amp; Monthly
                </span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* 12 Rashi Selector Grid */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
              {RASHIS.map((rashi) => {
                const isSelected = rashi.slug === selectedSlug;
                return (
                  <div
                    key={rashi.slug}
                    className={`group flex flex-col items-center border p-3.5 text-center transition-all ${
                      isSelected
                        ? "border-[#B89A62] bg-white shadow-[0_6px_18px_rgba(73,59,85,0.08)]"
                        : "border-[#E4D9C8] bg-[#FFFDF9] hover:border-[#B89A62] hover:bg-white"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedSlug(rashi.slug)}
                      className="flex w-full flex-col items-center focus:outline-none"
                      aria-pressed={isSelected}
                    >
                      <div className="flex w-full items-center justify-between text-[10px] text-[#72558B]">
                        <span>{rashi.devanagari}</span>
                        <span className="text-[#B89A62]" aria-hidden="true">
                          {rashi.symbol}
                        </span>
                      </div>
                      <div className="relative my-1.5 h-16 w-16 transition-transform duration-300 group-hover:scale-105">
                        <Image
                          src={rashi.image}
                          alt={`${rashi.hindiName} (${rashi.englishName}) illustration`}
                          fill
                          sizes="64px"
                          className="object-contain"
                        />
                      </div>
                      <span className="font-astro text-base font-bold text-[#493B55]">
                        {rashi.hindiName}
                      </span>
                      <span className="text-[10px] uppercase tracking-wider text-[#6E607A]">
                        {rashi.englishName}
                      </span>
                    </button>

                    <Link
                      href={`/rashifal/${rashi.slug}`}
                      className="mt-2 border-t border-[#E4D9C8] pt-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#72558B] hover:text-[#493B55]"
                    >
                      Open Page
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
