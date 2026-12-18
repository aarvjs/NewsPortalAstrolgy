"use client";

import { useState, useEffect, useRef, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  PRIMARY_NAV_CATEGORIES,
  SECONDARY_NAV_CATEGORIES,
  ASTROLOGY_NAV_LINKS,
  NEWS_CATEGORIES,
} from "@/config/navigation";
import { BRAND_CONFIG } from "@/config/brand";
import BrandMark from "@/components/layout/BrandMark";
import {
  SearchIcon,
  MenuIcon,
  CloseIcon,
  ChevronDownIcon,
  CelestialOrbIcon,
} from "@/components/shared/Icons";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpenPath, setMobileOpenPath] = useState(null);
  const [moreOpenPath, setMoreOpenPath] = useState(null);
  const [searchOpenPath, setSearchOpenPath] = useState(null);
  const [query, setQuery] = useState("");
  const moreRef = useRef(null);
  const searchInputRef = useRef(null);

  const mobileOpen = mobileOpenPath === pathname;
  const moreOpen = moreOpenPath === pathname;
  const searchOpen = searchOpenPath === pathname;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (moreRef.current && !moreRef.current.contains(event.target)) {
        setMoreOpenPath(null);
      }
    };
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMoreOpenPath(null);
        setSearchOpenPath(null);
        setMobileOpenPath(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearchOpenPath(null);
    setMobileOpenPath(null);
    const trimmed = query.trim();
    if (!trimmed) {
      router.push("/search");
      return;
    }
    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  const emptySubscribe = () => () => {};
  const todayFormatted = useSyncExternalStore(
    emptySubscribe,
    () =>
      new Intl.DateTimeFormat("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "Asia/Kolkata",
      }).format(new Date()),
    () => "Today's Edition"
  );

  const isAstroSection =
    pathname?.startsWith("/astrology") || pathname?.startsWith("/rashifal");

  return (
    <header className="sticky top-0 z-40 bg-white">
      {/* Top Editorial Utility Bar */}
      <div className="border-b border-[#E5E0D8] bg-[#F7F5F1]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-[11px] font-medium tracking-wide text-[#77716B] sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span>{todayFormatted}</span>
            <span className="hidden h-3 w-px bg-[#CFC8BC] sm:inline-block" aria-hidden="true" />
            <span className="hidden uppercase tracking-[0.14em] sm:inline-block">
              {BRAND_CONFIG.editionLabel}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/rashifal"
              className="inline-flex items-center gap-1.5 text-[#72558B] hover:text-[#493B55] transition-colors"
            >
              <CelestialOrbIcon className="h-3.5 w-3.5 text-[#B89A62]" />
              <span>Today&apos;s Rashifal</span>
            </Link>
            <span className="hidden h-3 w-px bg-[#CFC8BC] sm:inline-block" aria-hidden="true" />
            <Link
              href="/about"
              className="hidden hover:text-[#242424] transition-colors sm:inline-block"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="hidden hover:text-[#242424] transition-colors sm:inline-block"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>

      {/* Main Masthead & Controls */}
      <div
        className={`border-b border-[#E5E0D8] bg-white transition-shadow duration-200 ${
          scrolled ? "shadow-[0_4px_16px_rgba(36,36,36,0.06)]" : ""
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpenPath((prev) => (prev === pathname ? null : pathname))}
              className="inline-flex h-10 w-10 items-center justify-center border border-[#E5E0D8] text-[#242424] hover:bg-[#F7F5F1] lg:hidden"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
            <BrandMark />
          </div>

          {/* Desktop Right Actions */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <Link
              href="/astrology"
              className={`hidden sm:inline-flex items-center gap-2 border px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                isAstroSection
                  ? "border-[#72558B] bg-[#493B55] text-[#F8F3EA]"
                  : "border-[#E4D9C8] bg-[#F8F3EA] text-[#493B55] hover:border-[#B89A62] hover:bg-[#E9DDF4]/50"
              }`}
            >
              <CelestialOrbIcon className="h-3.5 w-3.5 text-[#B89A62]" />
              <span>Jyotish &amp; Rashifal</span>
            </Link>

            <button
              type="button"
              onClick={() => setSearchOpenPath((prev) => (prev === pathname ? null : pathname))}
              className="inline-flex h-10 items-center gap-2 border border-[#E5E0D8] bg-white px-3 text-xs font-medium text-[#242424] hover:bg-[#F7F5F1] transition-colors"
              aria-expanded={searchOpen}
              aria-label="Toggle search bar"
            >
              <SearchIcon className="h-4 w-4 text-[#77716B]" />
              <span className="hidden md:inline">Search</span>
            </button>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div className="border-t border-[#E5E0D8] bg-[#F7F5F1]">
            <form
              onSubmit={handleSearchSubmit}
              role="search"
              className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-3 sm:px-6 lg:px-8"
            >
              <label htmlFor="header-search-input" className="sr-only">
                Search news articles and zodiac signs
              </label>
              <SearchIcon className="h-4 w-4 shrink-0 text-[#77716B]" />
              <input
                ref={searchInputRef}
                id="header-search-input"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search headlines, topics, or Rashi (e.g. Economy, Mesh, Technology)..."
                className="w-full bg-transparent py-1.5 text-sm text-[#242424] placeholder:text-[#77716B] focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 bg-[#851F2B] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#6B1721] transition-colors"
              >
                Search
              </button>
            </form>
          </div>
        )}

        {/* Desktop Category Strip */}
        <nav
          aria-label="Primary sections"
          className="hidden border-t border-[#E5E0D8] bg-white lg:block"
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
            <ul className="flex items-center gap-6 text-[13px] font-medium text-[#242424]">
              <li>
                <Link
                  href="/"
                  className={`inline-block py-3 editorial-link-underline ${
                    pathname === "/" ? "font-semibold text-[#851F2B]" : ""
                  }`}
                >
                  Front Page
                </Link>
              </li>
              {PRIMARY_NAV_CATEGORIES.map((category) => {
                const active = pathname === `/category/${category.slug}`;
                return (
                  <li key={category.slug}>
                    <Link
                      href={`/category/${category.slug}`}
                      className={`inline-block py-3 editorial-link-underline ${
                        active ? "font-semibold text-[#851F2B]" : "hover:text-[#851F2B]"
                      }`}
                    >
                      {category.name}
                    </Link>
                  </li>
                );
              })}

              {/* More Sections Dropdown */}
              <li className="relative" ref={moreRef}>
                <button
                  type="button"
                  onClick={() => setMoreOpenPath((prev) => (prev === pathname ? null : pathname))}
                  className="inline-flex items-center gap-1 py-3 text-[13px] font-medium text-[#242424] hover:text-[#851F2B]"
                  aria-expanded={moreOpen}
                  aria-haspopup="true"
                >
                  <span>More Sections</span>
                  <ChevronDownIcon
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      moreOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {moreOpen && (
                  <div className="absolute left-0 top-full z-50 w-60 border border-[#E5E0D8] bg-white py-2 shadow-[0_12px_32px_rgba(36,36,36,0.1)]">
                    <div className="px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#77716B]">
                      Desks &amp; Supplements
                    </div>
                    {SECONDARY_NAV_CATEGORIES.map((category) => (
                      <Link
                        key={category.slug}
                        href={`/category/${category.slug}`}
                        className="block px-4 py-2 text-sm text-[#242424] hover:bg-[#F7F5F1] hover:text-[#851F2B]"
                      >
                        {category.name}
                      </Link>
                    ))}
                    <div className="my-1.5 border-t border-[#E5E0D8]" />
                    <div className="px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#72558B]">
                      Jyotish Desk
                    </div>
                    {ASTROLOGY_NAV_LINKS.slice(0, 2).map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block px-4 py-2 text-sm text-[#493B55] hover:bg-[#F8F3EA]"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </li>
            </ul>

            <div className="flex items-center gap-5 border-l border-[#E5E0D8] pl-5 text-[13px] font-medium">
              <Link
                href="/astrology"
                className={`py-3 editorial-link-underline ${
                  pathname === "/astrology"
                    ? "font-semibold text-[#72558B]"
                    : "text-[#493B55] hover:text-[#72558B]"
                }`}
              >
                Astrology
              </Link>
              <Link
                href="/rashifal"
                className={`py-3 editorial-link-underline ${
                  pathname?.startsWith("/rashifal")
                    ? "font-semibold text-[#72558B]"
                    : "text-[#493B55] hover:text-[#72558B]"
                }`}
              >
                12 Rashifal
              </Link>
            </div>
          </div>
        </nav>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-b border-[#E5E0D8] bg-white lg:hidden max-h-[82vh] overflow-y-auto"
        >
          <div className="mx-auto max-w-7xl px-4 py-5 space-y-6">
            <form onSubmit={handleSearchSubmit} role="search" className="flex gap-2">
              <label htmlFor="mobile-search-input" className="sr-only">
                Search
              </label>
              <input
                id="mobile-search-input"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search news or Rashi..."
                className="w-full border border-[#CFC8BC] bg-[#F7F5F1] px-3 py-2.5 text-sm text-[#242424] focus:outline-none"
              />
              <button
                type="submit"
                className="bg-[#851F2B] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white"
              >
                Go
              </button>
            </form>

            <div>
              <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#77716B]">
                News Sections
              </p>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                <Link
                  href="/"
                  className="border-b border-[#E5E0D8] py-2.5 text-sm font-medium text-[#242424]"
                >
                  Front Page
                </Link>
                {NEWS_CATEGORIES.map((category) => (
                  <Link
                    key={category.slug}
                    href={`/category/${category.slug}`}
                    className="border-b border-[#E5E0D8] py-2.5 text-sm font-medium text-[#242424]"
                  >
                    {category.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="border border-[#E4D9C8] bg-[#F8F3EA] p-4">
              <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#72558B]">
                Astrology &amp; Rashifal
              </p>
              <div className="flex flex-col gap-2">
                <Link
                  href="/astrology"
                  className="text-sm font-semibold text-[#493B55]"
                >
                  Astrology Overview
                </Link>
                <Link
                  href="/rashifal"
                  className="text-sm font-semibold text-[#493B55]"
                >
                  All 12 Zodiac Rashifal
                </Link>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-1 text-xs font-medium text-[#77716B]">
              <Link href="/about">About</Link>
              <Link href="/contact">Contact</Link>
              <Link href="/privacy-policy">Privacy Policy</Link>
              <Link href="/terms">Terms</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
