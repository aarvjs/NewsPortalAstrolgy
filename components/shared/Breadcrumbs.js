import Link from "next/link";
import { ChevronRightIcon } from "@/components/shared/Icons";

export default function Breadcrumbs({ items = [], variant = "news" }) {
  if (!items.length) return null;
  const isAstro = variant === "astro";

  return (
    <nav aria-label="Breadcrumb" className="mb-5">
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-xs ${
          isAstro ? "text-[#6E607A]" : "text-[#77716B]"
        }`}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.href}-${idx}`} className="inline-flex items-center gap-1.5">
              {idx > 0 && <ChevronRightIcon className="h-3.5 w-3.5 opacity-60" />}
              {isLast ? (
                <span
                  aria-current="page"
                  className={`font-medium ${
                    isAstro ? "text-[#493B55]" : "text-[#242424]"
                  }`}
                >
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className={`hover:underline underline-offset-2 ${
                    isAstro ? "hover:text-[#493B55]" : "hover:text-[#242424]"
                  }`}
                >
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
