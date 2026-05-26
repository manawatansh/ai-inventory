import { Component, Input, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Product } from '../../models/product.model';
import { AiAssistantService } from '../../services/ai-assistant.service';
import { ChatbotService } from '../../services/chatbot.service';

interface PanelMessage {
  role: 'user' | 'ai';
  text: string;
}

@Component({
  selector: 'app-ai-assistant-panel',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './ai-assistant-panel.component.html',
  styleUrl: './ai-assistant-panel.component.css',
})
export class AiAssistantPanelComponent implements OnInit {
  @Input({ required: true }) product!: Product;

  private aiPrompts = inject(AiAssistantService);
  readonly chatbot = inject(ChatbotService);

  input = '';
  error = '';
  messages: PanelMessage[] = [];
  suggestedPrompts: string[] = [];

  ngOnInit(): void {
    this.suggestedPrompts = this.aiPrompts.getSuggestedPrompts(this.product);
    this.messages = [
      {
        role: 'ai',
        text: `Ask me anything about the ${this.product.name}. I'll analyze real specs and compare with our catalog using Gemini AI.`,
      },
    ];
  }

  askPrompt(prompt: string): void {
    this.input = prompt;
    this.send();
  }

  send(): void {
    const text = this.input.trim();
    if (!text || this.chatbot.loading()) return;

    this.error = '';
    this.messages.push({ role: 'user', text });
    this.input = '';

    this.chatbot.sendMessage(text, this.product).subscribe({
      next: (response) => {
        this.messages.push({ role: 'ai', text: response.reply });
      },
      error: (message: string) => {
        this.error = message;
      },
    });
  }
}
