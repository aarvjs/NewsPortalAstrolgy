import { BRAND_CONFIG } from "@/config/brand";
import { createPageMetadata, buildBreadcrumbJsonLd } from "@/lib/seo/metadata";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";

export const metadata = createPageMetadata({
  title: "Terms & Conditions",
  description: `Editorial usage terms, intellectual property, and Rashifal disclaimer for ${BRAND_CONFIG.name}.`,
  path: "/terms",
});

export default function TermsPage() {
  const breadcrumbs = [
    { name: "Front Page", href: "/" },
    { name: "Terms & Conditions", href: "/terms" },
  ];

  return (
    <div className="reveal-enter bg-white py-10 sm:py-14">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbs} />

        <header className="mb-10 border-b-2 border-[#242424] pb-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#851F2B]">
            Editorial Terms
          </p>
          <h1 className="mt-1 font-serif-display text-3xl font-bold tracking-tight text-[#242424] sm:text-5xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-2 text-xs text-[#77716B]">
            Last Updated: 18 December 2026 &middot; Publisher:{" "}
            {BRAND_CONFIG.legal.publisherEntity}
          </p>
        </header>

        <div className="article-prose space-y-6">
          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing and reading {BRAND_CONFIG.name}, you agree to use its
            news archives, editorial commentary, and Rashifal sections strictly
            for lawful, personal, non-commercial informational purposes.
          </p>

          <h2>2. Intellectual Property</h2>
          <p>
            All articles, headlines, layouts, custom zodiac illustrations, and
            curated visual materials remain the intellectual property of{" "}
            {BRAND_CONFIG.legal.publisherEntity} or their respective credited
            sources. Automated bulk scraping or republishing without written
            syndication permission is prohibited.
          </p>

          <h2>3. Astrology &amp; Rashifal Editorial Disclaimer</h2>
          <p>
            Daily, weekly, and monthly Rashifal insights are published for
            cultural, traditional, and reflective reading. They do not
            constitute financial, medical, legal, or investment advice. Readers
            should consult qualified professionals before making consequential
            financial or medical decisions.
          </p>

          <h2>4. Corrections &amp; Updates</h2>
          <p>
            We strive for accuracy and update stories transparently with revised
            timestamps when new verified facts emerge. Correction requests may
            be submitted to{" "}
            <a
              href={`mailto:${BRAND_CONFIG.contact.editorialEmail}`}
              className="text-[#851F2B] underline underline-offset-2"
            >
              {BRAND_CONFIG.contact.editorialEmail}
            </a>
            .
          </p>

          <h2>5. Governing Law</h2>
          <p>
            These terms are governed in accordance with applicable laws under{" "}
            {BRAND_CONFIG.legal.jurisdiction}.
          </p>
        </div>
      </div>
    </div>
  );
}
