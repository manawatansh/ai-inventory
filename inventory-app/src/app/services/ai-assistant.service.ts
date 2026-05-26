import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';

/** Static suggested prompts only — all AI replies come from Gemini via ChatbotService */
@Injectable({ providedIn: 'root' })
export class AiAssistantService {
  getSuggestedPrompts(product?: Product): string[] {
    if (product) {
      return [
        'Is this good for gaming?',
        'How is the camera quality?',
        'Compare with Samsung S24 Ultra',
        'Is this good for students?',
      ];
    }
    return [
      'Best camera phone under ₹80k?',
      'Best gaming laptop?',
      'Compare iPhone 15 vs Samsung Galaxy S24',
      'Best battery life phone',
    ];
  }
}
