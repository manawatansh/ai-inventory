export type AiBadgeType =
  | 'AI Recommended'
  | 'Best Camera'
  | 'Best Battery'
  | 'Best Performance'
  | 'Best Value';

export interface ProductSpecs {
  camera: string;
  battery: string;
  processor: string;
  display: string;
  ram?: string;
  storage?: string;
  gpu?: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  categorySlug: string;
  price: number;
  image: string;
  images: string[];
  description: string;
  features: string[];
  specifications: ProductSpecs;
  aiBadges: AiBadgeType[];
  rating?: number;
  stock?: number;
  brand?: string;
  ram?: string;
  storage?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  productCount: number;
}
