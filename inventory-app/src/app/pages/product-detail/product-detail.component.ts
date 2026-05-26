import { Component, OnInit, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AiAssistantPanelComponent } from '../../components/ai-assistant-panel/ai-assistant-panel.component';
import { AiBadgeComponent } from '../../components/ai-badge/ai-badge.component';
import { OrderModalComponent } from '../../components/order-modal/order-modal.component';
import { Product } from '../../models/product.model';
import { AuthService } from '../../services/auth.service';
import { ChatbotService } from '../../services/chatbot.service';
import { CompareService } from '../../services/compare.service';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [RouterLink, OrderModalComponent, AiAssistantPanelComponent, AiBadgeComponent, CurrencyPipe],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.css',
})
export class ProductDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private productService = inject(ProductService);
  private chatbotService = inject(ChatbotService);
  private compareService = inject(CompareService);
  private authService = inject(AuthService);

  product: Product | undefined;
  selectedImageIndex = 0;
  orderModalOpen = false;

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const productId = params.get('product') ?? '';
      this.product = this.productService.getProductById(productId);
      this.selectedImageIndex = 0;
    });

    this.route.queryParamMap.subscribe((params) => {
      if (params.get('openOrder') === 'true' && this.authService.isLoggedIn()) {
        this.orderModalOpen = true;
      }
    });
  }

  selectImage(index: number): void {
    this.selectedImageIndex = index;
  }

  openOrderModal(): void {
    if (!this.authService.isLoggedIn()) {
      this.authService.redirectToLogin(this.router.url, 'order');
      return;
    }
    this.orderModalOpen = true;
  }

  closeOrderModal(): void {
    this.orderModalOpen = false;
  }

  addToCompare(): void {
    if (this.product) this.compareService.add(this.product);
  }

  askAiAboutProduct(): void {
    if (this.product) {
      this.chatbotService.open(`Tell me everything about ${this.product.name}`);
    }
  }

  get specEntries(): { key: string; value: string }[] {
    if (!this.product) return [];
    const s = this.product.specifications;
    const entries: { key: string; value: string }[] = [
      { key: 'Processor', value: s.processor },
      { key: 'Display', value: s.display },
    ];
    if (s.ram) entries.push({ key: 'RAM', value: s.ram });
    if (s.storage) entries.push({ key: 'Storage', value: s.storage });
    if (s.gpu) entries.push({ key: 'GPU', value: s.gpu });
    if (s.camera !== 'N/A') entries.unshift({ key: 'Camera', value: s.camera });
    entries.push({ key: 'Battery', value: s.battery });
    return entries;
  }
}
