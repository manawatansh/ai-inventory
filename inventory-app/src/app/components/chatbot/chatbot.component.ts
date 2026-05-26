import { AfterViewChecked, Component, ElementRef, ViewChild, effect, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ChatbotService } from '../../services/chatbot.service';

interface ChatMessage {
  role: 'user' | 'bot';
  text: string;
}

@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './chatbot.component.html',
  styleUrl: './chatbot.component.css',
})
export class ChatbotComponent implements AfterViewChecked {
  @ViewChild('messagesContainer') private messagesContainer?: ElementRef<HTMLDivElement>;

  readonly chatbot = inject(ChatbotService);

  input = '';
  error = '';
  messages: ChatMessage[] = [
    {
      role: 'bot',
      text: "Hello! I'm your AI Shopping Assistant powered by Gemini. Ask me about cameras, gaming, comparisons, battery life, or the best device for your budget.",
    },
  ];

  private shouldScroll = false;

  constructor() {
    effect(() => {
      if (this.chatbot.isOpen()) {
        const pending = this.chatbot.consumePendingMessage();
        if (pending) {
          this.input = pending;
          this.send();
        }
      }
    });
  }

  ngAfterViewChecked(): void {
    if (this.shouldScroll) {
      this.scrollToBottom();
      this.shouldScroll = false;
    }
  }

  toggle(): void {
    this.chatbot.toggle();
  }

  send(): void {
    const text = this.input.trim();
    if (!text || this.chatbot.loading()) return;

    this.error = '';
    this.messages.push({ role: 'user', text });
    this.input = '';
    this.shouldScroll = true;

    this.chatbot.sendMessage(text).subscribe({
      next: (response) => {
        this.messages.push({ role: 'bot', text: response.reply });
        this.shouldScroll = true;
      },
      error: (message: string) => {
        this.error = message;
        this.shouldScroll = true;
      },
    });
  }

  private scrollToBottom(): void {
    const el = this.messagesContainer?.nativeElement;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }
}
