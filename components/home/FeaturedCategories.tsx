import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Category } from "@/lib/types";
import { cn } from "@/lib/utils";

interface FeaturedCategoriesProps {
  categories: Category[];
  productCounts: Record<string, number>;
}

const categoryIcons: Record<string, string> = {
  tenda: "🏕️",
  "sleeping-bag": "🛌",
  mattress: "🛏️",
  backpack: "🎒",
  jaket: "🧥",
  sepatu: "🥾",
  headlamp: "🔦",
  cookset: "🍳",
  aksesoris: "🧰",
};

export function FeaturedCategories({
  categories,
  productCounts,
}: FeaturedCategoriesProps) {
  return (
    <section>
      <div className="flex items-center justify-between mb-6 sm:mb-8">
        <h2 className="font-heading text-heading-lg sm:text-heading-xl font-bold text-earth-900 dark:text-white">
          Kategori Perlengkapan
        </h2>
        <Link
          href="/kategori"
          className="hidden sm:flex items-center gap-1 text-sm font-medium text-mountain-600 hover:text-mountain-700 dark:text-mountain-400 dark:hover:text-mountain-300 transition-colors"
        >
          Lihat Semua
          <ChevronRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            href={`/kategori/${cat.slug}`}
            className={cn(
              "group relative overflow-hidden rounded-2xl",
              "border border-earth-200 dark:border-earth-700",
              "bg-white dark:bg-earth-800/80",
              "shadow-card transition-all duration-300",
              "hover:shadow-card-hover hover:-translate-y-0.5",
              "p-6 sm:p-8"
            )}
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-mountain-100 dark:bg-mountain-900/20 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 transition-transform group-hover:scale-150 duration-500" />

            <div className="relative">
              <span className="inline-flex items-center justify-center h-12 w-12 rounded-2xl bg-mountain-100 dark:bg-mountain-900/50 text-2xl mb-4">
                {categoryIcons[cat.slug]}
              </span>
              <h3 className="font-heading text-lg font-semibold text-earth-900 dark:text-white mb-2">
                {cat.label}
              </h3>
              <p className="text-sm text-earth-500 dark:text-earth-400 line-clamp-2 leading-relaxed mb-4">
                {cat.description}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-earth-400 dark:text-earth-500">
                  {productCounts[cat.slug] || 0} produk
                </span>
                <span className="text-sm text-mountain-600 dark:text-mountain-400 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                  Lihat →
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-6 text-center sm:hidden">
        <Link
          href="/kategori"
          className="inline-flex items-center gap-1 text-sm font-medium text-mountain-600 hover:text-mountain-700 transition-colors"
        >
          Lihat Semua Kategori
          <ChevronRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
