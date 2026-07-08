import { ProductGrid } from "@/components/product/ProductGrid";

export default function Loading() {
  return (
    <div className="space-y-8">
      <div className="h-8 w-48 rounded-xl bg-earth-200 dark:bg-earth-700 animate-pulse-soft" />
      <ProductGrid products={[]} loading />
    </div>
  );
}
