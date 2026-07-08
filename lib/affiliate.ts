import type { Product } from "./types";

interface AffiliateParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
}

export function buildAffiliateUrl(
  baseUrl: string,
  params?: AffiliateParams
): string {
  const url = new URL(baseUrl);
  const defaultParams = {
    utm_source: "gunungaffiliate",
    utm_medium: "affiliate",
    utm_campaign: params?.utm_campaign || "general",
  };
  const mergedParams = { ...defaultParams, ...params };
  Object.entries(mergedParams).forEach(([key, value]) => {
    if (value) url.searchParams.set(key, value);
  });
  return url.toString();
}

export const MARKETPLACE_INFO = {
  shopee: {
    label: "Shopee",
    color: "#EE4D2D",
    bgClass: "bg-[#EE4D2D] hover:bg-[#D93B1E]",
  },
  tokopedia: {
    label: "Tokopedia",
    color: "#44B559",
    bgClass: "bg-[#44B559] hover:bg-[#3AA04E]",
  },
  tiktokShop: {
    label: "TikTok Shop",
    color: "#000000",
    bgClass: "bg-black hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200",
  },
  lazada: {
    label: "Lazada",
    color: "#0F146E",
    bgClass: "bg-[#0F146E] hover:bg-[#0C1159]",
  },
  blibli: {
    label: "Blibli",
    color: "#2D9CDB",
    bgClass: "bg-[#2D9CDB] hover:bg-[#2389C2]",
  },
} as const;

export type Marketplace = keyof typeof MARKETPLACE_INFO;

export function getProductsByCategory(
  products: Product[],
  categorySlug: string
): Product[] {
  return products.filter((p) => p.category === categorySlug);
}

export function getFeaturedProducts(products: Product[]): Product[] {
  return products.filter((p) => p.featured);
}

export function getLatestProducts(products: Product[]): Product[] {
  return [...products].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getProductBySlug(
  products: Product[],
  slug: string
): Product | undefined {
  return products.find((p) => p.id === slug);
}

export function getProductCountByCategory(
  products: Product[],
  categorySlug: string
): number {
  return products.filter((p) => p.category === categorySlug).length;
}
