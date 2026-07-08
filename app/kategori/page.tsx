import type { Metadata } from "next";
import Link from "next/link";
import categories from "@/data/categories.json";
import type { Product, Category } from "@/lib/types";

export const metadata: Metadata = {
  title: "Semua Kategori",
  description: "Jelajahi semua kategori perlengkapan gunung.",
};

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

async function getProductCounts(): Promise<Record<string, number>> {
  const { default: products } = await import("@/data/products.json");
  const productList = products as Product[];
  const cats = categories as Category[];
  const counts: Record<string, number> = {};
  cats.forEach((cat) => {
    counts[cat.slug] = productList.filter(
      (p) => p.category === cat.slug
    ).length;
  });
  return counts;
}

export default async function KategoriIndexPage() {
  const cats = categories as Category[];
  const productCounts = await getProductCounts();

  return (
    <div className="space-y-8">
      <div>
        <nav className="flex items-center gap-2 text-sm text-earth-500 dark:text-earth-400 mb-4">
          <Link href="/" className="hover:text-mountain-600 transition-colors">
            Beranda
          </Link>
          <span>/</span>
          <span className="text-earth-800 dark:text-earth-200">
            Kategori
          </span>
        </nav>
        <h1 className="font-heading text-display-sm sm:text-display-md font-bold text-earth-900 dark:text-white">
          Semua Kategori
        </h1>
        <p className="text-earth-500 dark:text-earth-400 mt-2 max-w-2xl">
          Pilih kategori perlengkapan gunung yang lo butuhin. Semua produk
          udah gue coba langsung atau based on riset dari komunitas pendaki
          Indonesia.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cats.map((cat) => (
          <Link
            key={cat.slug}
            href={`/kategori/${cat.slug}`}
            className="group relative overflow-hidden rounded-2xl border border-earth-200 dark:border-earth-700 bg-white dark:bg-earth-800/80 p-6 shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-mountain-100 dark:bg-mountain-900/20 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 transition-transform group-hover:scale-150 duration-500" />
            <div className="relative">
              <span className="inline-flex items-center justify-center h-12 w-12 rounded-2xl bg-mountain-100 dark:bg-mountain-900/50 text-2xl mb-4">
                {categoryIcons[cat.slug]}
              </span>
              <h2 className="font-heading text-lg font-semibold text-earth-900 dark:text-white mb-2">
                {cat.label}
              </h2>
              <p className="text-sm text-earth-500 dark:text-earth-400 line-clamp-2 leading-relaxed">
                {cat.description}
              </p>
              <div className="mt-4 flex items-center justify-between">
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
    </div>
  );
}
