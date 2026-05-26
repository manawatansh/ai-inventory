import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, catchError, tap, throwError } from 'rxjs';
import { apiEndpoint } from '../config/api.config';
import { ChatRequest, ChatResponse, toProductSummary } from '../models/chat.model';
import { Product } from '../models/product.model';
import { getApiErrorMessage } from '../utils/api.util';
import { ProductService } from './product.service';

@Injectable({ providedIn: 'root' })
export class ChatbotService {
  private readonly http = inject(HttpClient);
  private readonly productService = inject(ProductService);
  private readonly chatUrl = apiEndpoint('chat');

  readonly isOpen = signal(false);
  readonly pendingMessage = signal<string | null>(null);
  readonly loading = signal(false);
  readonly sessionId = signal<string | null>(null);

  open(message?: string): void {
    if (message) {
      this.pendingMessage.set(message);
    }
    this.isOpen.set(true);
  }

  close(): void {
    this.isOpen.set(false);
  }

  toggle(): void {
    this.isOpen.update((v) => !v);
  }

  consumePendingMessage(): string | null {
    const msg = this.pendingMessage();
    this.pendingMessage.set(null);
    return msg;
  }

  /** Send message to Spring Boot → Gemini with full product catalog */
  sendMessage(message: string, contextProduct?: Product): Observable<ChatResponse> {
    const body: ChatRequest = {
      message,
      sessionId: this.sessionId() ?? undefined,
      contextProductId: contextProduct?.id,
      products: this.productService.getAllProducts().map(toProductSummary),
    };

    this.loading.set(true);

    return this.http.post<ChatResponse>(this.chatUrl, body).pipe(
      tap((response) => {
        this.loading.set(false);
        if (response.sessionId) {
          this.sessionId.set(response.sessionId);
        }
      }),
      catchError((error) => {
        this.loading.set(false);
        return throwError(() => getApiErrorMessage(error, 'AI assistant is temporarily unavailable.'));
      })
    );
  }
}
