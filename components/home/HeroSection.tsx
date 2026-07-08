import Link from "next/link";
import { ArrowDown, Mountain } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SITE_CONFIG } from "@/lib/constants";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-mountain min-h-[480px] sm:min-h-[560px] flex items-center">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] mix-blend-overlay" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-sun-400/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-mountain-400/10 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full px-6 sm:px-12 py-16 sm:py-20">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 mb-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15 backdrop-blur-sm">
              <Mountain className="h-4 w-4 text-white" />
            </div>
            <span className="text-sm font-medium text-white/70">
              Rekomendasi gear dari pendaki untuk pendaki
            </span>
          </div>

          <h1 className="font-heading text-display-md sm:text-display-lg lg:text-display-xl font-bold text-white leading-tight">
            {SITE_CONFIG.name}
          </h1>

          <p className="mt-4 text-lg sm:text-xl text-white/80 max-w-2xl leading-relaxed">
            {SITE_CONFIG.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/kategori">
              <Button
                variant="cta"
                size="lg"
                className="gap-2"
              >
                Jelajahi Kategori
                <ArrowDown className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/tentang">
              <Button
                variant="secondary"
                size="lg"
                className="bg-white/15 text-white hover:bg-white/25 backdrop-blur-sm"
              >
                Tentang Situs Ini
              </Button>
            </Link>
          </div>

          <div className="mt-10 flex items-center gap-8 text-white/60">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="h-8 w-8 rounded-full border-2 border-mountain-700 bg-earth-300"
                />
              ))}
            </div>
            <p className="text-sm">
              Dipercaya oleh{" "}
              <span className="font-semibold text-white/80">500+</span> pendaki
              Indonesia
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
