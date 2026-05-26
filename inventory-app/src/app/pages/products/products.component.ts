import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CategoryCardComponent } from '../../components/category-card/category-card.component';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [RouterLink, CategoryCardComponent, ProductCardComponent],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css',
})
export class ProductsComponent {
  private productService = inject(ProductService);
  categories = this.productService.getCategories();
  aiPicks = this.productService.getAllProducts().filter((p) => p.aiBadges.includes('AI Recommended')).slice(0, 4);
}
