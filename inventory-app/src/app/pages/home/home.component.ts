import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BulkOrderSectionComponent } from '../../components/bulk-order-section/bulk-order-section.component';
import { CategoryCardComponent } from '../../components/category-card/category-card.component';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { AuthService } from '../../services/auth.service';
import { ChatbotService } from '../../services/chatbot.service';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CategoryCardComponent, ProductCardComponent, BulkOrderSectionComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements OnInit {
  private productService = inject(ProductService);
  private chatbotService = inject(ChatbotService);
  private route = inject(ActivatedRoute);
  private authService = inject(AuthService);

  categories = this.productService.getCategories();
  featuredProducts = this.productService.getFeaturedProducts(4);

  uspFeatures = [
    { icon: '✦', title: 'AI Product Recommendations', description: 'Get intelligent device suggestions tailored to your needs, budget, and use case.', gradient: 'from-blue-500 to-indigo-600' },
    { icon: '◈', title: 'Best Bulk Order Pricing', description: 'Exclusive wholesale rates for businesses, institutions, and resellers with executive support.', gradient: 'from-cyan-500 to-blue-600' },
    { icon: '⬡', title: 'Smart Device Comparison', description: 'Compare up to 3 devices side-by-side with AI-powered insights and spec analysis.', gradient: 'from-indigo-500 to-purple-600' },
    { icon: '◎', title: 'Expert Purchase Assistance', description: 'Premium guided purchase experience with personalized buying assistance.', gradient: 'from-purple-500 to-pink-600' },
  ];

  ngOnInit(): void {
    this.route.fragment.subscribe((fragment) => {
      if (fragment === 'bulk-order' && !this.authService.isLoggedIn()) {
        this.authService.redirectToLogin('/', 'bulk');
        return;
      }
      if (fragment === 'bulk-order') {
        this.scrollToBulk();
      }
    });

    this.route.queryParamMap.subscribe((params) => {
      if (params.get('openBulk') === 'true') {
        setTimeout(() => this.scrollToBulk(), 150);
      }
    });
  }

  openAiAssistant(): void {
    this.chatbotService.open();
  }

  scrollToBulk(): void {
    document.getElementById('bulk-order')?.scrollIntoView({ behavior: 'smooth' });
  }
}
