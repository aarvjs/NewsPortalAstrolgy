"use client";

import { useState } from "react";
import { HOROSCOPE_PERIODS } from "@/features/astrology/data/horoscopes";

const ASPECT_LABELS = [
  { key: "career", title: "Career & Vocation" },
  { key: "business", title: "Business & Commerce" },
  { key: "finance", title: "Finance & Resources" },
  { key: "love", title: "Love & Relationships" },
  { key: "health", title: "Health & Vitality" },
];

export default function HoroscopeReadingTabs({ readings, editionDateLabel }) {
  const [activePeriod, setActivePeriod] = useState("daily");
  const current = readings?.[activePeriod] || readings?.daily;

  if (!current) return null;

  return (
    <div className="space-y-6">
      {/* Daily / Weekly / Monthly Navigation */}
      <div
        role="tablist"
        aria-label="Horoscope time horizon"
        className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4D9C8] pb-4"
      >
        <div className="flex flex-wrap gap-2">
          {HOROSCOPE_PERIODS.map((tab) => {
            const selected = activePeriod === tab.key;
            return (
              <button
                key={tab.key}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => setActivePeriod(tab.key)}
                className={`border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                  selected
                    ? "border-[#493B55] bg-[#493B55] text-[#F8F3EA]"
                    : "border-[#E4D9C8] bg-[#FFFDF9] text-[#493B55] hover:border-[#B89A62]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <p className="text-xs font-medium text-[#6E607A]">
          Edition Date: <span className="text-[#493B55]">{editionDateLabel}</span>
        </p>
      </div>

      {/* Lucky Indicators */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="border border-[#E4D9C8] bg-[#E9DDF4]/50 p-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#72558B]">
            Lucky Number
          </p>
          <p className="mt-1 font-astro text-3xl font-bold text-[#493B55]">
            {current.luckyNumber}
          </p>
        </div>
        <div className="border border-[#E4D9C8] bg-[#E9DDF4]/50 p-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#72558B]">
            Lucky Colour
          </p>
          <p className="mt-1 font-astro text-3xl font-bold text-[#493B55]">
            {current.luckyColour}
          </p>
        </div>
      </div>

      {/* Five Structured Prediction Domains */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {ASPECT_LABELS.map((aspect, idx) => (
          <section
            key={aspect.key}
            className={`border border-[#E4D9C8] bg-[#FFFDF9] p-6 ${
              idx === ASPECT_LABELS.length - 1 ? "md:col-span-2" : ""
            }`}
          >
            <div className="mb-2.5 flex items-center justify-between border-b border-[#E4D9C8] pb-2">
              <h2 className="font-astro text-xl font-bold text-[#493B55]">
                {aspect.title}
              </h2>
              <span
                className="h-2 w-2 rounded-full bg-[#B89A62]"
                aria-hidden="true"
              />
            </div>
            <p className="text-[15px] leading-relaxed text-[#493B55]/90">
              {current[aspect.key]}
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}
