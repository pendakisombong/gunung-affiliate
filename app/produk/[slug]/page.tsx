import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, CheckCircle2, Star } from "lucide-react";
import categories from "@/data/categories.json";
import type { Product, Category } from "@/lib/types";
import { AffiliateButtons } from "@/components/product/AffiliateButtons";
import { SpecsTable } from "@/components/product/SpecsTable";
import { Badge } from "@/components/ui/Badge";
import { formatDate, timeAgo } from "@/lib/utils";

type Props = {
  params: Promise<{ slug: string }>;
};

async function getAllProducts(): Promise<Product[]> {
  const { default: products } = await import("@/data/products.json");
  return products as Product[];
}

export async function generateStaticParams() {
  const products = await getAllProducts();
  return products.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const products = await getAllProducts();
  const product = products.find((p) => p.id === slug);
  if (!product) return { title: "Produk Tidak Ditemukan" };
  return {
    title: product.name,
    description: product.shortDesc,
    openGraph: {
      title: product.name,
      description: product.shortDesc,
      images: [{ url: product.thumbnail }],
    },
  };
}

export default async function ProdukPage({ params }: Props) {
  const { slug } = await params;
  const products = await getAllProducts();
  const product = products.find((p) => p.id === slug);
  if (!product) notFound();

  const cat = (categories as Category[]).find(
    (c) => c.slug === product.category
  );

  return (
    <div className="space-y-8">
      <nav className="flex items-center gap-2 text-sm text-earth-500 dark:text-earth-400">
        <Link
          href="/"
          className="hover:text-mountain-600 dark:hover:text-mountain-400 transition-colors"
        >
          Beranda
        </Link>
        <span>/</span>
        <Link
          href="/kategori"
          className="hover:text-mountain-600 dark:hover:text-mountain-400 transition-colors"
        >
          Kategori
        </Link>
        <span>/</span>
        {cat && (
          <>
            <Link
              href={`/kategori/${cat.slug}`}
              className="hover:text-mountain-600 dark:hover:text-mountain-400 transition-colors"
            >
              {cat.label}
            </Link>
            <span>/</span>
          </>
        )}
        <span className="text-earth-800 dark:text-earth-200 truncate max-w-[200px]">
          {product.name}
        </span>
      </nav>

      <Link
        href={cat ? `/kategori/${cat.slug}` : "/kategori"}
        className="inline-flex items-center gap-1.5 text-sm text-earth-500 hover:text-mountain-600 dark:text-earth-400 dark:hover:text-mountain-400 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Kembali ke {cat?.label || "Kategori"}
      </Link>

      <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
        <div className="lg:col-span-3 space-y-6">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-earth-100 dark:bg-earth-800 shadow-lg">
            <Image
              src={product.thumbnail}
              alt={product.name}
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover"
              priority
            />
          </div>

          {product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {product.images.map((img, i) => (
                <div
                  key={i}
                  className="relative aspect-[4/3] w-24 shrink-0 rounded-xl overflow-hidden bg-earth-100 dark:bg-earth-800 border border-earth-200 dark:border-earth-700"
                >
                  <Image
                    src={img}
                    alt={`${product.name} ${i + 1}`}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              {product.tags.map((tag) => (
                <Badge key={tag} variant="sun" size="sm">
                  {tag}
                </Badge>
              ))}
            </div>
            <h1 className="font-heading text-display-sm sm:text-heading-xl font-bold text-earth-900 dark:text-white">
              {product.name}
            </h1>
            <p className="text-lg font-semibold text-mountain-600 dark:text-mountain-400 mt-2">
              {product.priceRange}
            </p>
            {product.rating && (
              <div className="flex items-center gap-1.5 mt-2">
                <Star className="h-4 w-4 fill-sun-400 text-sun-400" />
                <span className="font-medium text-earth-800 dark:text-earth-200">
                  {product.rating}
                </span>
                {product.reviewCount && (
                  <span className="text-sm text-earth-500 dark:text-earth-400">
                    ({product.reviewCount} ulasan)
                  </span>
                )}
              </div>
            )}
          </div>

          <p className="text-earth-600 dark:text-earth-300 leading-relaxed">
            {product.shortDesc}
          </p>

          {product.longDesc && (
            <p className="text-earth-600 dark:text-earth-300 leading-relaxed text-sm">
              {product.longDesc}
            </p>
          )}

          <div>
            <h3 className="font-heading text-sm font-semibold text-earth-900 dark:text-white mb-3">
              Kenapa gue rekomendasiin ini?
            </h3>
            <ul className="space-y-2">
              {product.whyWeRecommend.map((point, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-sm text-earth-600 dark:text-earth-300"
                >
                  <CheckCircle2 className="h-4 w-4 text-mountain-500 mt-0.5 shrink-0" />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          {product.specs && Object.keys(product.specs).length > 0 && (
            <div>
              <h3 className="font-heading text-sm font-semibold text-earth-900 dark:text-white mb-3">
                Spesifikasi
              </h3>
              <SpecsTable specs={product.specs} />
            </div>
          )}

          <div className="pt-4 border-t border-earth-200 dark:border-earth-700">
            <h3 className="font-heading text-sm font-semibold text-earth-900 dark:text-white mb-3">
              Beli di sini:
            </h3>
            <AffiliateButtons
              links={product.links}
              productName={product.name}
              category={product.category}
            />
          </div>

          <div className="flex items-center gap-2 text-xs text-earth-400 dark:text-earth-500">
            <span>Dipublikasikan: {formatDate(product.publishedAt)}</span>
            <span>·</span>
            <span>Diupdate {timeAgo(product.updatedAt)}</span>
          </div>

          <div className="rounded-2xl bg-sun-50 dark:bg-earth-800 border border-sun-200 dark:border-sun-900/50 p-4 text-xs text-earth-600 dark:text-earth-400 leading-relaxed">
            <strong className="text-earth-800 dark:text-earth-200">
              Disclaimer:
            </strong>{" "}
            Link di atas adalah link afiliasi. Harga tetap sama untuk lo, gue
            dapet komisi kecil dari pembelian lewat link ini. Ini bikin website
            ini tetap bisa jalan dan terus ngasih rekomendasi gear terbaik. Makasih
            ya dukungannya! 🙏
          </div>
        </div>
      </div>
    </div>
  );
}
