/**
 * Navigation & Editorial Taxonomy Configuration
 */

export const NEWS_CATEGORIES = [
  {
    slug: "national",
    name: "National",
    shortName: "National",
    description:
      "In-depth reporting on civic governance, infrastructure, public policy, and developments across India.",
  },
  {
    slug: "international",
    name: "International",
    shortName: "World",
    description:
      "Diplomatic dispatches, global economic shifts, and geopolitical analysis from world capitals.",
  },
  {
    slug: "politics",
    name: "Politics",
    shortName: "Politics",
    description:
      "Parliamentary debates, legislative policy, state affairs, and electoral analysis.",
  },
  {
    slug: "sports",
    name: "Sports",
    shortName: "Sports",
    description:
      "Cricket, athletics, Olympic disciplines, match analysis, and sporting institutions.",
  },
  {
    slug: "crime",
    name: "Crime",
    shortName: "Crime",
    description:
      "Investigative policing reports, court proceedings, cyber-fraud alerts, and civic law enforcement.",
  },
  {
    slug: "business-finance",
    name: "Business & Finance",
    shortName: "Business",
    description:
      "Markets, banking policy, corporate earnings, trade corridors, and macroeconomic commentary.",
  },
  {
    slug: "entertainment",
    name: "Entertainment",
    shortName: "Culture",
    description:
      "Cinema, classical and contemporary arts, literature, music, and cultural criticism.",
  },
  {
    slug: "technology",
    name: "Technology",
    shortName: "Tech",
    description:
      "Artificial intelligence, semiconductor manufacturing, digital public infrastructure, and cybersecurity.",
  },
  {
    slug: "education",
    name: "Education",
    shortName: "Education",
    description:
      "Universities, curriculum reforms, scientific research fellowships, and competitive examinations.",
  },
  {
    slug: "health-lifestyle",
    name: "Health & Lifestyle",
    shortName: "Health",
    description:
      "Public health research, preventive medicine, nutrition, architecture, and mindful living.",
  },
];

export const PRIMARY_NAV_CATEGORIES = NEWS_CATEGORIES.slice(0, 7);
export const SECONDARY_NAV_CATEGORIES = NEWS_CATEGORIES.slice(7);

export const ASTROLOGY_NAV_LINKS = [
  { label: "Astrology Desk", href: "/astrology" },
  { label: "All 12 Rashis", href: "/rashifal" },
  { label: "Today's Mesh", href: "/rashifal/mesh" },
  { label: "Today's Singh", href: "/rashifal/singh" },
  { label: "Today's Tula", href: "/rashifal/tula" },
];

export const COMPANY_NAV_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
];

export function getCategoryBySlug(slug) {
  return NEWS_CATEGORIES.find((category) => category.slug === slug) || null;
}
