import type { Product } from "@/lib/types";
import { ProductCard } from "@/components/product/ProductCard";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface LatestPicksProps {
  products: Product[];
}

export function LatestPicks({ products }: LatestPicksProps) {
  if (products.length === 0) return null;

  return (
    <section>
      <div className="flex items-center justify-between mb-6 sm:mb-8">
        <h2 className="font-heading text-heading-lg sm:text-heading-xl font-bold text-earth-900 dark:text-white">
          Pilihan Terbaru
        </h2>
        <Link
          href="/kategori"
          className="hidden sm:flex items-center gap-1 text-sm font-medium text-mountain-600 hover:text-mountain-700 dark:text-mountain-400 dark:hover:text-mountain-300 transition-colors"
        >
          Semua Produk
          <ChevronRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
        {products.slice(0, 8).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
