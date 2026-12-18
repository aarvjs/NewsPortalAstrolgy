/**
 * Central Brand Configuration
 *
 * Replace the placeholder values below with your official company branding,
 * editorial masthead, logo asset path, contact details, and social profiles.
 * All public pages, metadata, structured data (JSON-LD), RSS feed, and UI chrome
 * read exclusively from this single source of truth.
 */

export const BRAND_CONFIG = {
  // Official publication name (configurable placeholder)
  name: "Your Publication Name",
  shortName: "YPN",
  mastheadSubtitle: "National Dispatch & Jyotish Chronicle",
  tagline: "Independent Journalism. Timeless Celestial Wisdom.",
  editionLabel: "Digital Broadsheet Edition",

  // Replace with official company logo file path in /public/icons/ when available
  logo: {
    src: null,
    alt: "Publication Masthead Emblem",
    width: 180,
    height: 40,
  },

  // Base canonical domain (set NEXT_PUBLIC_SITE_URL in production environment)
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://example.com",

  // Editorial & corporate contact placeholders
  contact: {
    editorialEmail: "editorial@example.com",
    grievanceEmail: "grievance@example.com",
    advertisingEmail: "partnerships@example.com",
    phone: "[Official Editorial Desk Phone — Configure in config/brand.js]",
    address:
      "[Official Newsroom & Registered Office Address — Configure in config/brand.js]",
    pressHours: "Monday – Saturday, 09:30 AM – 06:30 PM IST",
  },

  // Legal entity placeholder for Privacy Policy, Terms & Copyright
  legal: {
    publisherEntity: "[Publisher Legal Entity Name — Configure in config/brand.js]",
    grievanceOfficer: "[Grievance Officer Name — Configure in config/brand.js]",
    jurisdiction: "[Registered Jurisdiction — Configure in config/brand.js]",
    copyrightYear: 2026,
    copyrightNotice:
      "All editorial reports, photographs, and astrological writings are protected by copyright.",
  },

  // Official social profiles (populate URLs when company accounts are supplied)
  social: [
    { id: "x", label: "X (Twitter)", href: null },
    { id: "instagram", label: "Instagram", href: null },
    { id: "youtube", label: "YouTube", href: null },
    { id: "linkedin", label: "LinkedIn", href: null },
  ],

  // Default SEO defaults
  seo: {
    defaultTitle: "Your Publication Name — National News, Analysis & Daily Rashifal",
    titleTemplate: "%s | Your Publication Name",
    defaultDescription:
      "An independent digital broadsheet delivering verified editorial reporting across national, global, business, technology, and daily Vedic Rashifal insights.",
    locale: "en_IN",
    language: "en",
  },
};
