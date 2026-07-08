import type { MetadataRoute } from "next";
import categories from "@/data/categories.json";
import type { Product, Category } from "@/lib/types";

async function getAllProducts(): Promise<Product[]> {
  const { default: products } = await import("@/data/products.json");
  return products as Product[];
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://gunungrekomendasi.vercel.app";
  const products = await getAllProducts();
  const cats = categories as Category[];

  const staticPages = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 1 },
    { url: `${baseUrl}/kategori`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.9 },
    { url: `${baseUrl}/tentang`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.5 },
    { url: `${baseUrl}/cari`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6 },
  ];

  const categoryPages = cats.map((cat) => ({
    url: `${baseUrl}/kategori/${cat.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const productPages = products.map((product) => ({
    url: `${baseUrl}/produk/${product.id}`,
    lastModified: new Date(product.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...categoryPages, ...productPages];
}
