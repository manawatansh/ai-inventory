import { Component, inject } from '@angular/core';
import { CompareService } from '../../services/compare.service';
import { ChatbotService } from '../../services/chatbot.service';

@Component({
  selector: 'app-compare-tray',
  standalone: true,
  imports: [],
  templateUrl: './compare-tray.component.html',
  styleUrl: './compare-tray.component.css',
})
export class CompareTrayComponent {
  compareService = inject(CompareService);
  private chatbotService = inject(ChatbotService);

  remove(id: string): void {
    this.compareService.remove(id);
  }

  askAiCompare(): void {
    const names = this.compareService.items().map((p) => p.name).join(' vs ');
    this.chatbotService.open(`Compare ${names}`);
  }
}
