import { Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority }: ProductCardProps) {
  return (
    <Link
      href={`/produk/${product.id}`}
      className={cn(
        "group block rounded-2xl border border-earth-200 dark:border-earth-700",
        "bg-white dark:bg-earth-800/80",
        "shadow-card transition-all duration-300",
        "hover:shadow-card-hover hover:-translate-y-0.5 hover:border-mountain-200 dark:hover:border-mountain-700"
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-t-2xl bg-earth-100 dark:bg-earth-800">
        <Image
          src={product.thumbnail}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          priority={priority}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {product.tags.slice(0, 2).map((tag) => (
            <Badge key={tag} variant="sun" size="sm">
              {tag}
            </Badge>
          ))}
        </div>
        {product.rating && (
          <div className="absolute top-3 right-3">
            <Badge variant="default" size="sm">
              <Star className="h-3 w-3 fill-sun-400 text-sun-400 mr-1" />
              {product.rating}
            </Badge>
          </div>
        )}
      </div>

      <div className="p-4 space-y-2">
        <h3 className="font-heading text-base font-semibold text-earth-900 dark:text-white line-clamp-2 group-hover:text-mountain-600 dark:group-hover:text-mountain-400 transition-colors">
          {product.name}
        </h3>

        <p className="text-sm text-earth-500 dark:text-earth-400 line-clamp-2 leading-relaxed">
          {product.shortDesc}
        </p>

        <div className="flex items-center gap-2 text-sm">
          {product.specs.weight && (
            <span className="text-earth-400 dark:text-earth-500">
              {product.specs.weight}
            </span>
          )}
          {product.specs.weight && product.specs.capacity && (
            <span className="text-earth-300 dark:text-earth-600">·</span>
          )}
          {product.specs.capacity && (
            <span className="text-earth-400 dark:text-earth-500">
              {product.specs.capacity}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between pt-2">
          <span className="font-semibold text-earth-900 dark:text-white">
            {product.priceRange}
          </span>
          <span className="text-xs text-earth-400 dark:text-earth-500">
            {product.links.shopee && "Shopee"}
            {product.links.shopee && product.links.tokopedia && " · "}
            {product.links.tokopedia && "Tokped"}
          </span>
        </div>
      </div>
    </Link>
  );
}
