import type { Metadata } from "next";
import { Lora, Raleway } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  display: "swap",
});

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://gunung-affiliate.vercel.app"),
  title: {
    default: "Gunung Rekomendasi - Gear Gunung Buat Pendaki Indonesia",
    template: "%s | Gunung Rekomendasi",
  },
  description:
    "Rekomendasi perlengkapan gunung yang sudah teruji di gunung-gunung Indonesia. Dari tenda sampe cookset, semua berdasarkan pengalaman langsung.",
  openGraph: {
    title: "Gunung Rekomendasi",
    description:
      "Rekomendasi perlengkapan gunung untuk pendaki Indonesia.",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${lora.variable} ${raleway.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-white dark:bg-earth-900 text-earth-800 dark:text-earth-200 antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Header />
          <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
