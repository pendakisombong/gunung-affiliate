import Link from "next/link";
import type { Category } from "@/lib/types";

interface CategoryHeroProps {
  category: Category;
  productCount: number;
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

export function CategoryHero({ category, productCount }: CategoryHeroProps) {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-mountain p-8 sm:p-12">
      <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] mix-blend-overlay" />
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-sun-400/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="relative">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-4xl">{categoryIcons[category.slug] || "🎯"}</span>
          <div>
            <h1 className="font-heading text-3xl sm:text-4xl font-bold text-white">
              {category.label}
            </h1>
            <p className="text-sm text-white/70 mt-1">
              {productCount} produk rekomendasi
            </p>
          </div>
        </div>
        <p className="text-base text-white/80 max-w-2xl leading-relaxed">
          {category.description}
        </p>
        <nav className="flex items-center gap-2 mt-6 text-sm text-white/60">
          <Link href="/" className="hover:text-white transition-colors">
            Beranda
          </Link>
          <span>/</span>
          <Link href="/kategori" className="hover:text-white transition-colors">
            Kategori
          </Link>
          <span>/</span>
          <span className="text-white/80">{category.label}</span>
        </nav>
      </div>
    </section>
  );
}
