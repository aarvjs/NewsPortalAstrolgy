import Link from "next/link";
import { ArrowRightIcon } from "@/components/shared/Icons";

export default function SectionHeading({
  eyebrow,
  title,
  href,
  linkLabel = "View all",
  variant = "news",
}) {
  const isAstro = variant === "astro";

  return (
    <div
      className={`mb-6 flex flex-wrap items-end justify-between gap-3 border-b pb-3 ${
        isAstro ? "border-[#E4D9C8]" : "border-[#242424]"
      }`}
    >
      <div>
        {eyebrow && (
          <p
            className={`mb-1 text-[11px] font-semibold uppercase tracking-[0.18em] ${
              isAstro ? "text-[#72558B]" : "text-[#851F2B]"
            }`}
          >
            {eyebrow}
          </p>
        )}
        <h2
          className={`text-2xl sm:text-[28px] font-bold leading-tight tracking-tight ${
            isAstro
              ? "font-astro text-[#493B55]"
              : "font-serif-display text-[#242424]"
          }`}
        >
          {title}
        </h2>
      </div>

      {href && (
        <Link
          href={href}
          className={`inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
            isAstro
              ? "text-[#72558B] hover:text-[#493B55]"
              : "text-[#851F2B] hover:text-[#242424]"
          }`}
        >
          <span>{linkLabel}</span>
          <ArrowRightIcon className="h-3.5 w-3.5" />
        </Link>
      )}
    </div>
  );
}
