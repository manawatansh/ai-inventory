import { Injectable } from '@angular/core';
import { CATEGORIES, PRODUCTS } from '../data/products';
import { AiBadgeType, Category, Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  getCategories(): Category[] {
    return CATEGORIES;
  }

  getAllProducts(): Product[] {
    return PRODUCTS;
  }

  getProductsByCategory(slug: string): Product[] {
    return PRODUCTS.filter((p) => p.categorySlug === slug);
  }

  getCategoryBySlug(slug: string): Category | undefined {
    return CATEGORIES.find((c) => c.slug === slug);
  }

  getProductById(id: string): Product | undefined {
    return PRODUCTS.find((p) => p.id === id);
  }

  getFeaturedProducts(limit = 4): Product[] {
    const aiPicks = PRODUCTS.filter((p) => p.aiBadges.includes('AI Recommended'));
    return aiPicks.slice(0, limit);
  }

  getProductsByBadge(badge: AiBadgeType): Product[] {
    return PRODUCTS.filter((p) => p.aiBadges.includes(badge));
  }

  searchProducts(query: string): Product[] {
    const q = query.toLowerCase().trim();
    if (!q) return [];
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.brand?.toLowerCase().includes(q) ?? false) ||
        p.description.toLowerCase().includes(q) ||
        p.specifications.processor.toLowerCase().includes(q) ||
        (p.ram?.toLowerCase().includes(q) ?? false) ||
        (p.storage?.toLowerCase().includes(q) ?? false)
    );
  }
}
