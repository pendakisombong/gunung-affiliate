"use client";

import { useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SORT_OPTIONS } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface FilterSidebarProps {
  minPrice?: number;
  maxPrice?: number;
  onPriceChange: (min?: number, max?: number) => void;
  onSortChange: (sort: string) => void;
  currentSort: string;
  productCount: number;
}

export function FilterSidebar({
  onPriceChange,
  onSortChange,
  currentSort,
  productCount,
}: FilterSidebarProps) {
  const [open, setOpen] = useState(false);
  const [localMin, setLocalMin] = useState("");
  const [localMax, setLocalMax] = useState("");

  const applyPrice = () => {
    const min = localMin ? parseInt(localMin) * 1000 : undefined;
    const max = localMax ? parseInt(localMax) * 1000 : undefined;
    onPriceChange(min, max);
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
              onClick={() => onSortChange(opt.value)}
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
      {/* Mobile filter button */}
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 px-4 py-2 rounded-xl border border-earth-300 dark:border-earth-600 text-sm font-medium text-earth-700 dark:text-earth-300 lg:hidden hover:bg-earth-50 dark:hover:bg-earth-800 transition-all"
      >
        <SlidersHorizontal className="h-4 w-4" />
        Filter
      </button>

      {/* Desktop sidebar */}
      <aside className="hidden lg:block w-64 shrink-0">{filterContent}</aside>

      {/* Mobile drawer */}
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
