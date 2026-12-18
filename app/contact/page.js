import { BRAND_CONFIG } from "@/config/brand";
import { createPageMetadata, buildBreadcrumbJsonLd } from "@/lib/seo/metadata";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import ContactInquiryForm from "@/components/shared/ContactInquiryForm";
import JsonLd from "@/components/seo/JsonLd";
import { MailIcon, PhoneIcon, MapPinIcon } from "@/components/shared/Icons";

export const metadata = createPageMetadata({
  title: "Contact Editorial Desk & Newsroom",
  description: `Reach the editorial desk, grievance officer, and partnerships team at ${BRAND_CONFIG.name}.`,
  path: "/contact",
});

export default function ContactPage() {
  const breadcrumbs = [
    { name: "Front Page", href: "/" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <div className="reveal-enter bg-white py-10 sm:py-14">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbs} />

        <header className="mb-10 border-b-2 border-[#242424] pb-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#851F2B]">
            Reader &amp; Press Correspondence
          </p>
          <h1 className="mt-1 font-serif-display text-3xl font-bold tracking-tight text-[#242424] sm:text-5xl">
            Contact Us
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#77716B] sm:text-base">
            Direct channels for editorial clarifications, letters to the editor,
            grievance redressal, and institutional inquiries.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-[#E5E0D8] bg-[#F7F5F1] p-6 space-y-5">
              <h2 className="border-b border-[#CFC8BC] pb-2 font-serif-display text-xl font-bold text-[#242424]">
                Publication Desks
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#851F2B]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#77716B]">
                      Editorial &amp; Letters
                    </p>
                    <p className="font-medium text-[#242424]">
                      {BRAND_CONFIG.contact.editorialEmail}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#851F2B]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#77716B]">
                      Grievance Redressal
                    </p>
                    <p className="font-medium text-[#242424]">
                      {BRAND_CONFIG.contact.grievanceEmail}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#851F2B]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#77716B]">
                      Newsroom Desk Phone
                    </p>
                    <p className="font-medium text-[#242424]">
                      {BRAND_CONFIG.contact.phone}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#851F2B]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#77716B]">
                      Registered Office
                    </p>
                    <p className="font-medium text-[#242424]">
                      {BRAND_CONFIG.contact.address}
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#CFC8BC] pt-4 text-xs text-[#77716B]">
                <p>
                  <strong>Desk Hours:</strong> {BRAND_CONFIG.contact.pressHours}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactInquiryForm />
          </div>
        </div>
      </div>
    </div>
  );
}
