import { Category, Product } from '../models/product.model';
import { ACCESSORIES } from './catalog/accessories';
import { LAPTOPS } from './catalog/laptops';
import { SMARTPHONES } from './catalog/smartphones';
import { TABLETS } from './catalog/tablets';

export const PRODUCTS: Product[] = [...SMARTPHONES, ...LAPTOPS, ...TABLETS, ...ACCESSORIES];

function countBySlug(slug: string): number {
  return PRODUCTS.filter((p) => p.categorySlug === slug).length;
}

export const CATEGORIES: Category[] = [
  {
    id: '1',
    name: 'Smartphones',
    slug: 'smartphones',
    description: 'AI-curated flagship & premium smartphones',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=400&fit=crop',
    productCount: countBySlug('smartphones'),
  },
  {
    id: '2',
    name: 'Laptops',
    slug: 'laptops',
    description: 'Smart-matched laptops for work, gaming & enterprise',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=400&fit=crop',
    productCount: countBySlug('laptops'),
  },
  {
    id: '3',
    name: 'Tablets',
    slug: 'tablets',
    description: 'Premium tablets for productivity & creativity',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&h=400&fit=crop',
    productCount: countBySlug('tablets'),
  },
  {
    id: '4',
    name: 'Accessories',
    slug: 'accessories',
    description: 'Premium audio, wearables & productivity gear',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=400&fit=crop',
    productCount: countBySlug('accessories'),
  },
];
