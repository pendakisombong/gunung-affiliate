import { HeroSection } from "@/components/home/HeroSection";
import { FeaturedCategories } from "@/components/home/FeaturedCategories";
import { LatestPicks } from "@/components/home/LatestPicks";
import categories from "@/data/categories.json";
import type { Product, Category } from "@/lib/types";

async function getProducts(): Promise<Product[]> {
  const { default: products } = await import("@/data/products.json");
  return products as Product[];
}

export default async function HomePage() {
  const products = await getProducts();
  const cats = categories as Category[];

  const productCounts: Record<string, number> = {};
  cats.forEach((cat) => {
    productCounts[cat.slug] = products.filter(
      (p) => p.category === cat.slug
    ).length;
  });

  const latest = [...products]
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    )
    .slice(0, 8);

  return (
    <div className="space-y-12 sm:space-y-16 lg:space-y-20">
      <HeroSection />
      <FeaturedCategories categories={cats} productCounts={productCounts} />
      <LatestPicks products={latest} />

      <section className="rounded-3xl bg-earth-50 dark:bg-earth-800/50 border border-earth-200 dark:border-earth-700 p-8 sm:p-12 text-center">
        <h2 className="font-heading text-heading-md sm:text-heading-lg font-bold text-earth-900 dark:text-white mb-3">
          Punya Rekomendasi Gear?
        </h2>
        <p className="text-earth-500 dark:text-earth-400 max-w-lg mx-auto leading-relaxed mb-6">
          Lo punya barang gunung favorit yang gak ada di sini? Kirim link afiliasi
          lo dan gue bakal review & tampilin di sini.
        </p>
        <div className="inline-flex items-center gap-2 text-sm text-mountain-600 dark:text-mountain-400 font-medium">
          <span>Hubungi gue via Instagram</span>
          <span className="text-earth-300 dark:text-earth-600">·</span>
          <span>Coming soon: form submit</span>
        </div>
      </section>
    </div>
  );
}
