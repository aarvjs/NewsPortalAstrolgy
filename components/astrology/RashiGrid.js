import { RASHIS } from "@/features/astrology/data/rashis";
import RashiCard from "@/components/astrology/RashiCard";

export default function RashiGrid({ compact = false, columns = "six" }) {
  const gridClass =
    columns === "four"
      ? "grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4 sm:gap-5"
      : "grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 sm:gap-4";

  return (
    <div className={gridClass}>
      {RASHIS.map((rashi) => (
        <RashiCard key={rashi.slug} rashi={rashi} compact={compact} />
      ))}
    </div>
  );
}
