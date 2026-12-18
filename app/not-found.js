import Link from "next/link";

export default function NotFound() {
  return (
    <div className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#851F2B]">
          Archive Notice &bull; 404
        </p>
        <h1 className="mt-3 font-serif-display text-4xl font-bold text-[#242424] sm:text-5xl">
          Edition Page Not Found
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#77716B] sm:text-base">
          The dispatch or Rashifal entry you requested could not be located.
          Return to the Front Page or browse our twelve zodiac forecasts.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="bg-[#851F2B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#6B1721] transition-colors"
          >
            Front Page
          </Link>
          <Link
            href="/rashifal"
            className="border border-[#E4D9C8] bg-[#F8F3EA] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#493B55] hover:border-[#B89A62] transition-colors"
          >
            12 Rashifal
          </Link>
        </div>
      </div>
    </div>
  );
}
