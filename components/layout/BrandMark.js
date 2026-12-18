import Image from "next/image";
import Link from "next/link";
import { BRAND_CONFIG } from "@/config/brand";

/**
 * Editorial Masthead / Brand Mark
 * Reads exclusively from BRAND_CONFIG so official logo & name replace seamlessly.
 */
export default function BrandMark({ variant = "header" }) {
  const isFooter = variant === "footer";

  return (
    <Link
      href="/"
      className="inline-flex items-center gap-3 group focus-visible:outline-2 focus-visible:outline-offset-4"
      aria-label={`${BRAND_CONFIG.name} — Home`}
    >
      {BRAND_CONFIG.logo?.src ? (
        <Image
          src={BRAND_CONFIG.logo.src}
          alt={BRAND_CONFIG.logo.alt || BRAND_CONFIG.name}
          width={BRAND_CONFIG.logo.width || 180}
          height={BRAND_CONFIG.logo.height || 40}
          className="h-9 w-auto object-contain"
          priority={!isFooter}
        />
      ) : (
        <span
          className={`inline-flex h-9 w-9 shrink-0 items-center justify-center border font-serif-display text-sm font-bold tracking-wider transition-colors ${
            isFooter
              ? "border-[#D9C398]/50 bg-[#242424] text-[#F8F3EA]"
              : "border-[#242424] bg-[#851F2B] text-white group-hover:bg-[#6B1721]"
          }`}
          aria-hidden="true"
        >
          {BRAND_CONFIG.shortName}
        </span>
      )}

      <span className="flex flex-col leading-none">
        <span
          className={`font-serif-display font-bold tracking-tight ${
            isFooter
              ? "text-xl sm:text-2xl text-[#F7F5F1]"
              : "text-xl sm:text-2xl text-[#242424]"
          }`}
        >
          {BRAND_CONFIG.name}
        </span>
        <span
          className={`mt-1 text-[10px] uppercase tracking-[0.18em] font-medium ${
            isFooter ? "text-[#B5AEA6]" : "text-[#77716B]"
          }`}
        >
          {BRAND_CONFIG.mastheadSubtitle}
        </span>
      </span>
    </Link>
  );
}
