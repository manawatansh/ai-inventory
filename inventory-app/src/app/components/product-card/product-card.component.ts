import { Component, Input, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AiBadgeComponent } from '../ai-badge/ai-badge.component';
import { Product } from '../../models/product.model';
import { ChatbotService } from '../../services/chatbot.service';
import { CompareService } from '../../services/compare.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [RouterLink, AiBadgeComponent, CurrencyPipe],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css',
})
export class ProductCardComponent {
  @Input({ required: true }) product!: Product;
  @Input() showActions = true;

  private compareService = inject(CompareService);
  private chatbotService = inject(ChatbotService);

  compareAdded = false;
  compareFull = false;

  onCompareClick(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    if (this.compareService.isInCompare(this.product.id)) {
      this.compareService.remove(this.product.id);
      this.compareAdded = false;
      return;
    }
    const ok = this.compareService.add(this.product);
    this.compareAdded = ok;
    this.compareFull = !ok;
  }

  onAskAiClick(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.chatbotService.open(`Tell me about ${this.product.name} and whether it's right for me`);
  }

  isComparing(): boolean {
    return this.compareService.isInCompare(this.product.id);
  }
}
