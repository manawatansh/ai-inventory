import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Product } from '../../models/product.model';
import { AuthService } from '../../services/auth.service';
import { NotificationService } from '../../services/notification.service';
import { OrderService } from '../../services/order.service';

@Component({
  selector: 'app-order-modal',
  standalone: true,
  imports: [FormsModule, CurrencyPipe],
  templateUrl: './order-modal.component.html',
  styleUrl: './order-modal.component.css',
})
export class OrderModalComponent implements OnChanges {
  @Input({ required: true }) product!: Product;
  @Input() open = false;
  @Output() closed = new EventEmitter<void>();

  private authService = inject(AuthService);

  name = '';
  email = '';
  phone = '';
  quantity = 1;
  message = '';
  submitted = false;
  loading = false;
  error = '';

  constructor(
    private orderService: OrderService,
    private notification: NotificationService
  ) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['open']?.currentValue === true) {
      this.prefillFromUser();
    }
  }

  onBackdropClick(): void {
    if (!this.loading) this.close();
  }

  close(): void {
    this.submitted = false;
    this.error = '';
    this.resetForm();
    this.closed.emit();
  }

  onSubmit(): void {
    this.error = '';
    this.loading = true;

    this.orderService
      .placeOrder({
        name: this.name,
        email: this.email,
        phone: this.phone,
        quantity: this.quantity,
        message: this.message,
        productId: this.product.id,
        productName: this.product.name,
      })
      .subscribe({
        next: () => {
          this.loading = false;
          this.submitted = true;
          this.notification.success('Order placed successfully!');
        },
        error: (message: string) => {
          this.loading = false;
          this.error = message;
          this.notification.error(message);
        },
      });
  }

  private prefillFromUser(): void {
    const user = this.authService.getCurrentUser();
    if (user) {
      this.name = user.fullName;
      this.email = user.email;
    }
  }

  private resetForm(): void {
    this.name = '';
    this.email = '';
    this.phone = '';
    this.quantity = 1;
    this.message = '';
  }
}
