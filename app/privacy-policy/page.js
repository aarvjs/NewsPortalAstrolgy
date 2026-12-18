import { BRAND_CONFIG } from "@/config/brand";
import { createPageMetadata, buildBreadcrumbJsonLd } from "@/lib/seo/metadata";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description: `Privacy practices and reader data commitments for ${BRAND_CONFIG.name}.`,
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  const breadcrumbs = [
    { name: "Front Page", href: "/" },
    { name: "Privacy Policy", href: "/privacy-policy" },
  ];

  return (
    <div className="reveal-enter bg-white py-10 sm:py-14">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbs} />

        <header className="mb-10 border-b-2 border-[#242424] pb-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#851F2B]">
            Reader Trust &amp; Governance
          </p>
          <h1 className="mt-1 font-serif-display text-3xl font-bold tracking-tight text-[#242424] sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-2 text-xs text-[#77716B]">
            Effective Date: 18 December 2026 &middot; Publisher:{" "}
            {BRAND_CONFIG.legal.publisherEntity}
          </p>
        </header>

        <div className="article-prose space-y-6">
          <h2>1. No Account Required to Read</h2>
          <p>
            Visitors may read every news report, category index, and all
            twelve Rashifal forecasts on {BRAND_CONFIG.name} without creating an
            account, submitting phone numbers, or sharing personal birth
            details.
          </p>

          <h2>2. Information We Collect</h2>
          <p>
            During this public editorial release, we do not maintain user
            profiles or collect registration data. Standard web server request
            logs (such as anonymized IP headers, browser user-agent, and
            requested URLs) may be processed solely for operational security,
            caching, and uptime reliability.
          </p>

          <h2>3. Voluntary Correspondence</h2>
          <p>
            If you choose to write to our editorial or grievance desks by email
            via the Contact page, your message and sender address are used
            exclusively to respond to your inquiry or address an editorial
            correction.
          </p>

          <h2>4. External Links &amp; Sharing</h2>
          <p>
            Article pages include optional share links (such as X, LinkedIn, and
            WhatsApp). Clicking an external share action opens that third-party
            platform under its own privacy terms; no automatic third-party
            tracking widgets are embedded without disclosure.
          </p>

          <h2>5. Grievance Officer &amp; Contact</h2>
          <p>
            Questions regarding privacy or content governance may be directed to{" "}
            <strong>{BRAND_CONFIG.legal.grievanceOfficer}</strong> at{" "}
            <a
              href={`mailto:${BRAND_CONFIG.contact.grievanceEmail}`}
              className="text-[#851F2B] underline underline-offset-2"
            >
              {BRAND_CONFIG.contact.grievanceEmail}
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
