import { Component, Input } from '@angular/core';
import { AiBadgeType } from '../../models/product.model';

@Component({
  selector: 'app-ai-badge',
  standalone: true,
  template: `
    <span [class]="badgeClass">{{ badge }}</span>
  `,
})
export class AiBadgeComponent {
  @Input({ required: true }) badge!: AiBadgeType;

  get badgeClass(): string {
    const base = 'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-semibold';
    switch (this.badge) {
      case 'Best Camera':
        return `${base} badge-camera`;
      case 'Best Battery':
        return `${base} badge-battery`;
      case 'Best Performance':
        return `${base} badge-performance`;
      case 'Best Value':
        return `${base} badge-value`;
      case 'AI Recommended':
      default:
        return `${base} badge-ai text-indigo-700`;
    }
  }
}
