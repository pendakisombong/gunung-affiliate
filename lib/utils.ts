import type { Product } from "./types";

export function cn(...inputs: (string | undefined | null | false)[]): string {
  return inputs.filter(Boolean).join(" ");
}

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function timeAgo(dateString: string): string {
  const now = new Date();
  const date = new Date(dateString);
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "Hari ini";
  if (diffDays === 1) return "Kemarin";
  if (diffDays < 7) return `${diffDays} hari lalu`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} minggu lalu`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} bulan lalu`;
  return `${Math.floor(diffDays / 365)} tahun lalu`;
}

export function getCategoryIconName(categorySlug: string): string {
  const icons: Record<string, string> = {
    tenda: "tent",
    "sleeping-bag": "bed",
    mattress: "bed-double",
    backpack: "backpack",
    jaket: "jacket",
    sepatu: "boot",
    headlamp: "lamp",
    cookset: "cooking-pot",
    aksesoris: "package",
  };
  return icons[categorySlug] || "package";
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 11);
}

export function sortProducts(
  products: Product[],
  sortBy: string
): Product[] {
  const sorted = [...products];
  switch (sortBy) {
    case "price-asc":
      return sorted.sort((a, b) => {
        const aMin = extractMinPrice(a.priceRange);
        const bMin = extractMinPrice(b.priceRange);
        return aMin - bMin;
      });
    case "price-desc":
      return sorted.sort((a, b) => {
        const aMin = extractMinPrice(a.priceRange);
        const bMin = extractMinPrice(b.priceRange);
        return bMin - aMin;
      });
    case "weight-asc":
      return sorted.sort((a, b) => {
        const aWeight = parseFloat(a.specs.weight || "999");
        const bWeight = parseFloat(b.specs.weight || "999");
        return aWeight - bWeight;
      });
    case "rating-desc":
      return sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    case "newest":
      return sorted.sort(
        (a, b) =>
          new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
      );
    default:
      return sorted;
  }
}

function extractMinPrice(priceRange: string): number {
  const match = priceRange.match(/[\d.]+/g);
  if (match) {
    return parseInt(match[0].replace(/\./g, ""), 10);
  }
  return Infinity;
}

export function filterByPrice(
  products: Product[],
  minPrice?: number,
  maxPrice?: number
): Product[] {
  return products.filter((p) => {
    const min = extractMinPrice(p.priceRange);
    if (minPrice && min < minPrice) return false;
    if (maxPrice && min > maxPrice) return false;
    return true;
  });
}
