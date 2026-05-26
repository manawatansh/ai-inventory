import { Injectable, signal } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class CompareService {
  private readonly maxItems = 3;
  readonly items = signal<Product[]>([]);

  add(product: Product): boolean {
    const current = this.items();
    if (current.some((p) => p.id === product.id)) return true;
    if (current.length >= this.maxItems) return false;
    this.items.update((list) => [...list, product]);
    return true;
  }

  remove(productId: string): void {
    this.items.update((list) => list.filter((p) => p.id !== productId));
  }

  isInCompare(productId: string): boolean {
    return this.items().some((p) => p.id === productId);
  }

  clear(): void {
    this.items.set([]);
  }
}
