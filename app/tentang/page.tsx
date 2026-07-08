import type { Metadata } from "next";
import { Mountain, Heart, Shield, RefreshCw } from "lucide-react";

export const metadata: Metadata = {
  title: "Tentang",
  description: "Tentang Gunung Rekomendasi dan cara kami memilih gear.",
};

const values = [
  {
    icon: Mountain,
    title: "Berdasarkan Pengalaman",
    description:
      "Setiap produk yang kami rekomendasikan udah diuji langsung di gunung-gunung Indonesia. Bukan cuma dari spek doang.",
  },
  {
    icon: Heart,
    title: "Kejujuran",
    description:
      "Kami cuma merekomendasiin barang yang beneran worth it. Kalo ada barang jelek, kita bilang jelek. Trust > komisi.",
  },
  {
    icon: Shield,
    title: "Kualitas",
    description:
      "Gear gunung adalah investasi keselamatan. Kami prioritize kualitas dan durabilitas di atas segalanya.",
  },
  {
    icon: RefreshCw,
    title: "Update Terus",
    description:
      "Dunia gear gunung selalu berubah. Kami update rekomendasi secara berkala biar lo dapet info terbaru.",
  },
];

export default function TentangPage() {
  return (
    <div className="space-y-12 max-w-4xl">
      <section>
        <h1 className="font-heading text-display-sm sm:text-display-md font-bold text-earth-900 dark:text-white">
          Tentang Gunung Rekomendasi
        </h1>
        <p className="text-lg text-earth-600 dark:text-earth-300 mt-4 leading-relaxed">
          Website ini lahir dari kecintaan gue sama aktivitas naik gunung dan
          frustrasi nyari gear yang cocok buat kondisi tropis Indonesia.
        </p>
      </section>

      <section className="prose prose-earth dark:prose-invert max-w-none">
        <h2 className="font-heading text-heading-md font-bold text-earth-900 dark:text-white">
          Kenapa Website Ini Ada?
        </h2>
        <p className="text-earth-600 dark:text-earth-300 leading-relaxed">
          Lo tau sendiri kan gimana susahnya nyari gear gunung yang cocok buat
          kondisi Indonesia? Cuaca tropis kita beda sama cuaca di Eropa atau
          Amerika. Hujan tiba-tiba, lembab, panas menyengat, angin kencang di
          atas 3000m — semua butuh gear yang tepat.
        </p>
        <p className="text-earth-600 dark:text-earth-300 leading-relaxed">
          Masalahnya, banyak review gear bagus dari luar yang kondisi cuacanya
          beda sama Indonesia. Makanya gue bikin website ini: biar lo bisa dapet
          rekomendasi gear yang udah teruji di Rinjani, Semeru, Kerinci, Prau,
          dan gunung-gunung lainnya.
        </p>
      </section>

      <section>
        <h2 className="font-heading text-heading-md font-bold text-earth-900 dark:text-white mb-6">
          Prinsip Kami
        </h2>
        <div className="grid sm:grid-cols-2 gap-6">
          {values.map((value) => {
            const Icon = value.icon;
            return (
              <div
                key={value.title}
                className="rounded-2xl border border-earth-200 dark:border-earth-700 bg-white dark:bg-earth-800/80 p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-mountain-100 dark:bg-mountain-900/50 mb-4">
                  <Icon className="h-5 w-5 text-mountain-600 dark:text-mountain-400" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-earth-900 dark:text-white mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-earth-500 dark:text-earth-400 leading-relaxed">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="rounded-3xl bg-earth-50 dark:bg-earth-800/50 border border-earth-200 dark:border-earth-700 p-8 sm:p-10">
        <h2 className="font-heading text-heading-md font-bold text-earth-900 dark:text-white mb-3">
          Cara Kami Memilih Produk
        </h2>
        <ol className="space-y-4 text-earth-600 dark:text-earth-300">
          <li className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-mountain-600 text-white text-xs font-bold">
              1
            </span>
            <div>
              <strong className="text-earth-800 dark:text-earth-200">
                Riset & Pengalaman:
              </strong>{" "}
              Gue pilih produk berdasarkan pengalaman pribadi dan review dari
              komunitas pendaki Indonesia.
            </div>
          </li>
          <li className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-mountain-600 text-white text-xs font-bold">
              2
            </span>
            <div>
              <strong className="text-earth-800 dark:text-earth-200">
                Verifikasi Link:
              </strong>{" "}
              Setiap link diverifikasi dulu biar nyambung ke produk yang bener.
            </div>
          </li>
          <li className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-mountain-600 text-white text-xs font-bold">
              3
            </span>
            <div>
              <strong className="text-earth-800 dark:text-earth-200">
                Update Berkala:
              </strong>{" "}
              Harga dan ketersediaan barang diupdate secara rutin.
            </div>
          </li>
          <li className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-mountain-600 text-white text-xs font-bold">
              4
            </span>
            <div>
              <strong className="text-earth-800 dark:text-earth-200">
                Transparansi:
              </strong>{" "}
              Kami selalu kasih tau kalo ada link afiliasi. Gak ada tipu-tipu.
            </div>
          </li>
        </ol>
      </section>

      <section className="prose prose-earth dark:prose-invert max-w-none">
        <h2 className="font-heading text-heading-md font-bold text-earth-900 dark:text-white">
          Disclaimer Afiliasi
        </h2>
        <p className="text-earth-600 dark:text-earth-300 leading-relaxed">
          Website ini menggunakan link afiliasi dari Shopee, Tokopedia, TikTok
          Shop, dan marketplace lainnya. Ketika lo klik link dan melakukan
          pembelian, kami mendapat komisi kecil tanpa biaya tambahan buat lo.
          Komisi ini membantu kami maintain website dan terus ngasih rekomendasi
          gear terbaik.
        </p>
        <p className="text-earth-600 dark:text-earth-300 leading-relaxed">
          Rekomendasi kami tetap objektif dan gak dipengaruhi oleh komisi.
          Kami cuma merekomendasiin barang yang beneran worth it buat lo.
        </p>
      </section>
    </div>
  );
}
