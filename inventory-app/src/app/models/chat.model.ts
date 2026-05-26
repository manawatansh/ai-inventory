import { Product } from './product.model';

export interface ChatRequest {
  message: string;
  sessionId?: string;
  contextProductId?: string;
  products: ProductSummaryPayload[];
}

export interface ProductSummaryPayload {
  id: string;
  name: string;
  brand?: string;
  category: string;
  categorySlug: string;
  price: number;
  rating?: number;
  description: string;
  features: string[];
  aiBadges: string[];
  camera: string;
  battery: string;
  processor: string;
  display: string;
  ram?: string;
  storage?: string;
  gpu?: string;
}

export interface ChatResponse {
  reply: string;
  sessionId: string;
  aiEnabled: boolean;
}

export function toProductSummary(product: Product): ProductSummaryPayload {
  return {
    id: product.id,
    name: product.name,
    brand: product.brand,
    category: product.category,
    categorySlug: product.categorySlug,
    price: product.price,
    rating: product.rating,
    description: product.description,
    features: product.features,
    aiBadges: product.aiBadges,
    camera: product.specifications.camera,
    battery: product.specifications.battery,
    processor: product.specifications.processor,
    display: product.specifications.display,
    ram: product.specifications.ram ?? product.ram,
    storage: product.specifications.storage ?? product.storage,
    gpu: product.specifications.gpu,
  };
}
