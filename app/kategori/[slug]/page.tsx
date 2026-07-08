import type { Metadata } from "next";
import { notFound } from "next/navigation";
import categories from "@/data/categories.json";
import type { Product, Category } from "@/lib/types";
import { CategoryHero } from "@/components/category/CategoryHero";
import { ProductGrid } from "@/components/product/ProductGrid";
import { FilterSidebar } from "@/components/category/FilterSidebar";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ sort?: string; minPrice?: string; maxPrice?: string }>;
};

async function getAllProducts(): Promise<Product[]> {
  const { default: products } = await import("@/data/products.json");
  return products as Product[];
}

export async function generateStaticParams() {
  const cats = categories as Category[];
  return cats.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cat = (categories as Category[]).find((c) => c.slug === slug);
  if (!cat) return { title: "Kategori Tidak Ditemukan" };
  return {
    title: cat.label,
    description: cat.description,
  };
}

export default async function KategoriPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { sort, minPrice, maxPrice } = await searchParams;
  const cat = (categories as Category[]).find((c) => c.slug === slug);
  if (!cat) notFound();

  const allProducts = await getAllProducts();
  let products = allProducts.filter((p) => p.category === slug);

  if (sort === "price-asc") {
    products.sort((a, b) => {
      const aMin = parseInt(a.priceRange.replace(/\D/g, ""));
      const bMin = parseInt(b.priceRange.replace(/\D/g, ""));
      return aMin - bMin;
    });
  } else if (sort === "price-desc") {
    products.sort((a, b) => {
      const aMin = parseInt(a.priceRange.replace(/\D/g, ""));
      const bMin = parseInt(b.priceRange.replace(/\D/g, ""));
      return bMin - aMin;
    });
  } else if (sort === "weight-asc") {
    products.sort((a, b) => {
      const aW = parseFloat(a.specs.weight || "999");
      const bW = parseFloat(b.specs.weight || "999");
      return aW - bW;
    });
  } else if (sort === "rating-desc") {
    products.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  } else if (sort === "newest" || !sort) {
    products.sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
  }

  if (minPrice) {
    const min = parseInt(minPrice);
    products = products.filter(
      (p) => parseInt(p.priceRange.replace(/\D/g, "")) >= min
    );
  }
  if (maxPrice) {
    const max = parseInt(maxPrice);
    products = products.filter(
      (p) => parseInt(p.priceRange.replace(/\D/g, "")) <= max
    );
  }

  return (
    <div className="space-y-8">
      <CategoryHero category={cat} productCount={allProducts.filter((p) => p.category === slug).length} />

      <div className="flex gap-8">
        <FilterSidebar
          currentSort={sort || "newest"}
          onSortChange={() => {}}
          onPriceChange={() => {}}
          productCount={products.length}
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <p className="text-sm text-earth-500 dark:text-earth-400">
              {products.length} produk ditemukan
            </p>
          </div>
          <ProductGrid products={products} />
        </div>
      </div>
    </div>
  );
}
