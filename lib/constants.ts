export const SITE_CONFIG = {
  name: "Gunung Rekomendasi",
  tagline: "Rekomendasi gear gunung buat pendaki Indonesia",
  description:
    "Rekomendasi perlengkapan gunung yang sudah teruji di gunung-gunung Indonesia. Dari tenda sampe cookset, semua berdasarkan pengalaman langsung.",
  url: "https://gunungrekomendasi.vercel.app",
  locale: "id_ID",
  author: "GunungRekomendasi",
  social: {
    instagram: "https://instagram.com/",
    tiktok: "https://tiktok.com/@",
  },
};

export const NAV_LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/kategori", label: "Kategori" },
  { href: "/tentang", label: "Tentang" },
];

export const SORT_OPTIONS = [
  { value: "newest", label: "Terbaru" },
  { value: "price-asc", label: "Harga Termurah" },
  { value: "price-desc", label: "Harga Termahal" },
  { value: "rating-desc", label: "Rating Tertinggi" },
  { value: "weight-asc", label: "Teringan" },
] as const;
