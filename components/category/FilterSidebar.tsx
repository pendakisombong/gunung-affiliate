"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SORT_OPTIONS } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface FilterSidebarProps {
  currentSort: string;
  productCount: number;
}

export function FilterSidebar({ currentSort, productCount }: FilterSidebarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [open, setOpen] = useState(false);
  const [localMin, setLocalMin] = useState(searchParams.get("minPrice") || "");
  const [localMax, setLocalMax] = useState(searchParams.get("maxPrice") || "");

  const updateUrl = (params: Record<string, string | undefined>) => {
    const newParams = new URLSearchParams(searchParams.toString());
    Object.entries(params).forEach(([key, value]) => {
      if (value) newParams.set(key, value);
      else newParams.delete(key);
    });
    const qs = newParams.toString();
    router.push(qs ? `?${qs}` : window.location.pathname, { scroll: false });
  };

  const handleSort = (value: string) => {
    updateUrl({ sort: value === "newest" ? undefined : value });
  };

  const applyPrice = () => {
    const min = localMin || undefined;
    const max = localMax || undefined;
    updateUrl({ minPrice: min, maxPrice: max });
  };

  const filterContent = (
    <div className="space-y-6">
      <div>
        <h3 className="font-heading text-sm font-semibold text-earth-900 dark:text-white mb-3">
          Urutkan
        </h3>
        <div className="space-y-1">
          {SORT_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => handleSort(opt.value)}
              className={cn(
                "block w-full text-left px-3 py-2 text-sm rounded-lg transition-all",
                currentSort === opt.value
                  ? "bg-mountain-100 text-mountain-800 font-medium dark:bg-mountain-900/50 dark:text-mountain-200"
                  : "text-earth-600 hover:bg-earth-100 dark:text-earth-400 dark:hover:bg-earth-800"
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-heading text-sm font-semibold text-earth-900 dark:text-white mb-3">
          Rentang Harga (ribu)
        </h3>
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="Min"
            value={localMin}
            onChange={(e) => setLocalMin(e.target.value)}
            className="w-full rounded-xl border border-earth-300 dark:border-earth-600 bg-white dark:bg-earth-800 px-3 py-2 text-sm text-earth-900 dark:text-white placeholder:text-earth-400 focus:outline-none focus:ring-2 focus:ring-mountain-500"
          />
          <span className="text-earth-400">-</span>
          <input
            type="number"
            placeholder="Max"
            value={localMax}
            onChange={(e) => setLocalMax(e.target.value)}
            className="w-full rounded-xl border border-earth-300 dark:border-earth-600 bg-white dark:bg-earth-800 px-3 py-2 text-sm text-earth-900 dark:text-white placeholder:text-earth-400 focus:outline-none focus:ring-2 focus:ring-mountain-500"
          />
        </div>
        <Button
          variant="primary"
          size="sm"
          className="mt-2 w-full"
          onClick={applyPrice}
        >
          Terapkan
        </Button>
      </div>

      <div className="text-sm text-earth-500 dark:text-earth-400 text-center">
        {productCount} produk ditemukan
      </div>
    </div>
  );

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 px-4 py-2 rounded-xl border border-earth-300 dark:border-earth-600 text-sm font-medium text-earth-700 dark:text-earth-300 lg:hidden hover:bg-earth-50 dark:hover:bg-earth-800 transition-all"
      >
        <SlidersHorizontal className="h-4 w-4" />
        Filter
      </button>

      <aside className="hidden lg:block w-64 shrink-0">{filterContent}</aside>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <div className="absolute right-0 top-0 bottom-0 w-80 max-w-[85vw] bg-white dark:bg-earth-900 p-6 overflow-y-auto animate-slide-up shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-heading text-lg font-semibold text-earth-900 dark:text-white">
                Filter
              </h2>
              <button
                onClick={() => setOpen(false)}
                className="p-2 rounded-xl hover:bg-earth-100 dark:hover:bg-earth-800 transition-all"
              >
                <X className="h-5 w-5 text-earth-500" />
              </button>
            </div>
            {filterContent}
          </div>
        </div>
      )}
    </>
  );
}
