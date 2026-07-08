import Link from "next/link";
import { Mountain } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-earth-100 dark:bg-earth-800 mb-6">
        <Mountain className="h-8 w-8 text-earth-400" />
      </div>
      <h1 className="font-heading text-display-sm font-bold text-earth-900 dark:text-white mb-3">
        Halaman Gak Ketemu
      </h1>
      <p className="text-earth-500 dark:text-earth-400 max-w-md mb-8">
        Maaf, halaman yang lo cari gak ada. Mungkin udah dihapus atau URL-nya
        salah. Yuk balik ke beranda.
      </p>
      <Link href="/">
        <Button variant="primary" size="lg">
          Kembali ke Beranda
        </Button>
      </Link>
    </div>
  );
}
