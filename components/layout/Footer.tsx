import Link from "next/link";
import { Mountain } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import categories from "@/data/categories.json";
import type { Category } from "@/lib/types";

export function Footer() {
  const cats = categories as Category[];

  return (
    <footer className="border-t border-earth-200 dark:border-earth-700 bg-earth-50 dark:bg-earth-900/50 mt-auto">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-mountain">
                <Mountain className="h-5 w-5 text-white" />
              </div>
              <span className="font-heading text-lg font-semibold text-earth-900 dark:text-white">
                {SITE_CONFIG.name}
              </span>
            </Link>
            <p className="text-sm text-earth-500 dark:text-earth-400 leading-relaxed">
              {SITE_CONFIG.tagline}
            </p>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold text-earth-900 dark:text-white mb-3">
              Navigasi
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-sm text-earth-500 hover:text-mountain-600 dark:text-earth-400 dark:hover:text-mountain-400 transition-colors"
                >
                  Beranda
                </Link>
              </li>
              <li>
                <Link
                  href="/kategori"
                  className="text-sm text-earth-500 hover:text-mountain-600 dark:text-earth-400 dark:hover:text-mountain-400 transition-colors"
                >
                  Semua Kategori
                </Link>
              </li>
              <li>
                <Link
                  href="/tentang"
                  className="text-sm text-earth-500 hover:text-mountain-600 dark:text-earth-400 dark:hover:text-mountain-400 transition-colors"
                >
                  Tentang
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold text-earth-900 dark:text-white mb-3">
              Kategori
            </h3>
            <ul className="space-y-2">
              {cats.slice(0, 6).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/kategori/${cat.slug}`}
                    className="text-sm text-earth-500 hover:text-mountain-600 dark:text-earth-400 dark:hover:text-mountain-400 transition-colors"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold text-earth-900 dark:text-white mb-3">
              Disclaimer
            </h3>
            <p className="text-sm text-earth-500 dark:text-earth-400 leading-relaxed">
              Beberapa link di website ini adalah link afiliasi. Harga tetap sama,
              kami mendapat komisi kecil dari pembelian melalui link tersebut.
              Terima kasih sudah mendukung kami!
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-earth-200 dark:border-earth-700">
          <p className="text-center text-xs text-earth-400 dark:text-earth-500">
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. Semua konten
            adalah rekomendasi pribadi berdasarkan pengalaman langsung.
          </p>
        </div>
      </div>
    </footer>
  );
}
