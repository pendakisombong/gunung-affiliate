import { cn } from "@/lib/utils";
import type { ProductSpecs } from "@/lib/types";

const specLabels: Record<string, string> = {
  weight: "Berat",
  capacity: "Kapasitas",
  seasons: "Season",
  material: "Material",
  waterproof: "Waterproof",
  temperatureRating: "Suhu Nyaman",
  volume: "Volume",
  brightness: "Kecerahan",
  type: "Tipe",
};

const specIcons: Record<string, string> = {
  weight: "⚖️",
  capacity: "👥",
  seasons: "🌤️",
  material: "🧵",
  waterproof: "💧",
  temperatureRating: "🌡️",
  volume: "📏",
  brightness: "💡",
  type: "📋",
};

interface SpecsTableProps {
  specs: ProductSpecs;
  className?: string;
  showLabels?: string[];
}

export function SpecsTable({
  specs,
  className,
  showLabels,
}: SpecsTableProps) {
  const entries = Object.entries(specs).filter(
    ([, value]) => value !== undefined && value !== ""
  );

  const filtered = showLabels
    ? entries.filter(([key]) => showLabels.includes(key))
    : entries;

  if (filtered.length === 0) return null;

  return (
    <div className={cn("divide-y divide-earth-100 dark:divide-earth-700", className)}>
      {filtered.map(([key, value]) => (
        <div
          key={key}
          className="flex items-center justify-between py-2.5 first:pt-0 last:pb-0"
        >
          <span className="flex items-center gap-2 text-sm text-earth-500 dark:text-earth-400">
            <span>{specIcons[key] || "•"}</span>
            {specLabels[key] || key}
          </span>
          <span className="text-sm font-medium text-earth-800 dark:text-earth-200">
            {value}
          </span>
        </div>
      ))}
    </div>
  );
}
