export interface ProductLink {
  shopee?: string;
  tokopedia?: string;
  tiktokShop?: string;
  lazada?: string;
  blibli?: string;
}

export interface ProductSpecs {
  weight?: string;
  capacity?: string;
  seasons?: string;
  material?: string;
  waterproof?: string;
  temperatureRating?: string;
  volume?: string;
  brightness?: string;
  type?: string;
  [key: string]: string | undefined;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  subcategory?: string;
  links: ProductLink;
  images: string[];
  thumbnail: string;
  specs: ProductSpecs;
  shortDesc: string;
  longDesc?: string;
  whyWeRecommend: string[];
  priceRange: string;
  rating?: number;
  reviewCount?: number;
  tags: string[];
  featured: boolean;
  publishedAt: string;
  updatedAt: string;
}

export interface Category {
  slug: string;
  label: string;
  icon: string;
  description: string;
  filterSpecs: string[];
  sortOptions: string[];
}
