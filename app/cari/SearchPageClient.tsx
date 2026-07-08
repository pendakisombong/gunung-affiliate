"use client";

import { useState, useEffect, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import Fuse from "fuse.js";
import productsData from "@/data/products.json";
import type { Product } from "@/lib/types";
import { ProductGrid } from "@/components/product/ProductGrid";

export function SearchPageClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const q = searchParams.get("q") || "";
  const [query, setQuery] = useState(q);

  const products = productsData as unknown as Product[];

  const fuse = useMemo(
    () =>
      new Fuse(products, {
        keys: [
          { name: "name", weight: 3 },
          { name: "shortDesc", weight: 2 },
          { name: "tags", weight: 2 },
          { name: "longDesc", weight: 1 },
          { name: "specs.weight", weight: 0.5 },
          { name: "specs.material", weight: 0.5 },
          { name: "specs.capacity", weight: 0.5 },
        ],
        threshold: 0.4,
      }),
    [products]
  );

  const results = useMemo(() => {
    if (!query.trim()) return products;
    return fuse.search(query).map((r) => r.item);
  }, [query, fuse, products]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (query !== q) {
        const params = new URLSearchParams();
        if (query) params.set("q", query);
        router.replace(`/cari?${params.toString()}`);
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [query, q, router]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-display-sm sm:text-display-md font-bold text-earth-900 dark:text-white">
          Cari Produk
        </h1>
        <p className="text-earth-500 dark:text-earth-400 mt-2">
          Cari perlengkapan gunung yang lo butuhin.
        </p>
      </div>

      <div className="relative max-w-2xl">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-earth-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari tenda, sleeping bag, jaket..."
          className="w-full rounded-2xl border-2 border-earth-200 dark:border-earth-700 bg-white dark:bg-earth-800 pl-12 pr-12 py-3.5 text-base text-earth-900 dark:text-white placeholder:text-earth-400 focus:outline-none focus:border-mountain-500 dark:focus:border-mountain-600 transition-colors"
          autoFocus
        />
        {query && (
          <button
            onClick={() => setQuery("")}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-earth-400 hover:text-earth-600 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      <div>
        <p className="text-sm text-earth-500 dark:text-earth-400 mb-4">
          {query.trim()
            ? `${results.length} hasil untuk "${query}"`
            : `${results.length} produk`}
        </p>
        <ProductGrid
          products={results}
          emptyMessage={
            query.trim()
              ? `Produk "${query}" gak ketemu. Coba kata kunci lain ya.`
              : "Belum ada produk."
          }
        />
      </div>
    </div>
  );
}
