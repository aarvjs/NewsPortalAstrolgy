"use client";

import { useState } from "react";
import Link from "next/link";
import { PauseIcon, PlayIcon } from "@/components/shared/Icons";

export default function BreakingNewsTicker({ items = [] }) {
  const [paused, setPaused] = useState(false);

  if (!items.length) return null;

  // Duplicate list for seamless continuous loop when motion is enabled
  const repeatedItems = [...items, ...items];

  return (
    <section
      aria-label="Latest headlines ticker"
      className="border-b border-[#E5E0D8] bg-[#F7F5F1]"
    >
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2 sm:px-6 lg:px-8">
        <div className="flex shrink-0 items-center gap-2 bg-[#851F2B] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" />
          <span>Dispatch</span>
        </div>

        <div className="relative flex-1 overflow-hidden">
          <div
            className="ticker-track items-center gap-8"
            data-paused={paused ? "true" : "false"}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            {repeatedItems.map((item, index) => (
              <div
                key={`${item.id}-${index}`}
                className="flex shrink-0 items-center gap-3 text-xs sm:text-[13px]"
              >
                <span className="font-semibold uppercase tracking-wider text-[#851F2B]">
                  {item.categoryName}
                </span>
                <Link
                  href={`/news/${item.slug}`}
                  className="font-medium text-[#242424] hover:text-[#851F2B] hover:underline underline-offset-2"
                >
                  {item.title}
                </Link>
                <span className="text-[#CFC8BC]" aria-hidden="true">
                  /
                </span>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setPaused((prev) => !prev)}
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center border border-[#CFC8BC] bg-white text-[#242424] hover:bg-[#E5E0D8]/50 transition-colors"
          aria-pressed={paused}
          aria-label={paused ? "Resume headline ticker" : "Pause headline ticker"}
          title={paused ? "Resume headline ticker" : "Pause headline ticker"}
        >
          {paused ? <PlayIcon /> : <PauseIcon />}
        </button>
      </div>
    </section>
  );
}
