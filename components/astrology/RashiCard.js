import Image from "next/image";
import Link from "next/link";

export default function RashiCard({ rashi, compact = false }) {
  if (!rashi) return null;

  return (
    <Link
      href={`/rashifal/${rashi.slug}`}
      className={`group relative flex flex-col items-center border border-[#E4D9C8] bg-[#FFFDF9] text-center transition-all duration-300 hover:border-[#B89A62] hover:bg-white ${
        compact ? "p-4" : "p-5 sm:p-6"
      }`}
    >
      <div className="mb-1 flex w-full items-center justify-between text-[11px] font-medium text-[#72558B]">
        <span className="tracking-wider uppercase">{rashi.devanagari}</span>
        <span className="text-sm text-[#B89A62]" aria-hidden="true">
          {rashi.symbol}
        </span>
      </div>

      <div
        className={`relative my-2 transition-transform duration-300 group-hover:scale-105 ${
          compact ? "h-20 w-20 sm:h-24 sm:w-24" : "h-24 w-24 sm:h-28 sm:w-28"
        }`}
      >
        <Image
          src={rashi.image}
          alt={`${rashi.hindiName} (${rashi.englishName}) zodiac emblem`}
          fill
          sizes="120px"
          className="object-contain"
        />
      </div>

      <h3 className="mt-1 font-astro text-xl font-bold leading-tight text-[#493B55] group-hover:text-[#72558B] transition-colors">
        {rashi.hindiName}
      </h3>
      <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6E607A]">
        {rashi.englishName}
      </p>

      {!compact && (
        <p className="mt-2.5 border-t border-[#E4D9C8] pt-2.5 text-[11px] text-[#6E607A]">
          {rashi.rulingPlanet}
        </p>
      )}
    </Link>
  );
}
