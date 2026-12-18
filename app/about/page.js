import Link from "next/link";
import { BRAND_CONFIG } from "@/config/brand";
import { NEWS_CATEGORIES } from "@/config/navigation";
import { createPageMetadata, buildBreadcrumbJsonLd } from "@/lib/seo/metadata";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";

export const metadata = createPageMetadata({
  title: "About the Publication & Editorial Standards",
  description: `Learn about ${BRAND_CONFIG.name}, our newsroom verification principles, Jyotish editorial desk, and open public access commitment.`,
  path: "/about",
});

export default function AboutPage() {
  const breadcrumbs = [
    { name: "Front Page", href: "/" },
    { name: "About Us", href: "/about" },
  ];

  return (
    <div className="reveal-enter bg-white py-10 sm:py-14">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbs} />

        <header className="mb-10 border-b-2 border-[#242424] pb-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#851F2B]">
            Masthead &amp; Mandate
          </p>
          <h1 className="mt-1 font-serif-display text-3xl font-bold tracking-tight text-[#242424] sm:text-5xl">
            About {BRAND_CONFIG.name}
          </h1>
          <p className="mt-3 text-lg leading-relaxed text-[#77716B]">
            {BRAND_CONFIG.tagline}
          </p>
        </header>

        <div className="article-prose space-y-6">
          <p>
            <strong>{BRAND_CONFIG.name}</strong> is a digital broadsheet and
            Jyotish publication built around two distinct yet complementary
            editorial pillars: disciplined public-interest news reporting and
            classical Vedic Rashifal commentary.
          </p>

          <h2>Editorial Independence &amp; Open Access</h2>
          <p>
            Readers can explore every news desk, analytical dispatch, and daily,
            weekly, or monthly Rashi forecast openly without creating an account
            or navigating paywall prompts. Our layout prioritizes calm
            readability, verifiable attribution, and clear separation between
            factual reporting and astrological reflection.
          </p>

          <h2>Newsroom Desks</h2>
          <p>
            Our editorial coverage spans {NEWS_CATEGORIES.length} core bureaus:
            National, International, Politics, Sports, Crime, Business &amp;
            Finance, Entertainment, Technology, Education, and Health &amp;
            Lifestyle.
          </p>

          <h2>Jyotish Desk Methodology</h2>
          <p>
            All twelve Rashifal pages — from Mesh to Meen — are structured
            around traditional Chandra Rashi (Moon Sign) editorial frameworks
            covering career, commerce, finance, relationships, and health. We do
            not make automated claims of name-based Rashi calculation without
            proper astronomical birth-chart parameters.
          </p>

          <div className="my-8 border border-[#E5E0D8] bg-[#F7F5F1] p-6 text-sm leading-relaxed">
            <p className="font-semibold uppercase tracking-[0.14em] text-[#851F2B] text-xs">
              Publication Configuration Notice
            </p>
            <p className="mt-2 text-[#242424]">
              Company branding, masthead logo, registered office address, phone
              details, and official social handles are centralized in{" "}
              <code>config/brand.js</code>. Sample editorial dispatches in this
              phase demonstrate the schema designed for integration with the
              upcoming Next.js Admin Panel and Flutter mobile application.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href="/contact"
              className="bg-[#851F2B] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#6B1721] transition-colors"
            >
              Contact the Newsroom
            </Link>
            <Link
              href="/rashifal"
              className="border border-[#E4D9C8] bg-[#F8F3EA] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#493B55] hover:border-[#B89A62] transition-colors"
            >
              Explore 12 Rashifal
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
