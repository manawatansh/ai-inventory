import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { BulkOrderService } from '../../services/bulk-order.service';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-bulk-order-section',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './bulk-order-section.component.html',
  styleUrl: './bulk-order-section.component.css',
})
export class BulkOrderSectionComponent implements OnInit {
  private authService = inject(AuthService);
  private router = inject(Router);

  company = '';
  contactName = '';
  email = '';
  phone = '';
  productInterest = '';
  quantity = '';
  message = '';
  submitted = false;
  loading = false;
  error = '';

  constructor(
    private bulkOrderService: BulkOrderService,
    private notification: NotificationService
  ) {}

  ngOnInit(): void {
    this.prefillFromUser();
  }

  onSubmit(): void {
    if (!this.authService.isLoggedIn()) {
      this.authService.redirectToLogin(this.router.url || '/', 'bulk');
      return;
    }

    this.error = '';
    this.loading = true;

    this.bulkOrderService
      .submit({
        company: this.company,
        contactName: this.contactName,
        email: this.email,
        phone: this.phone,
        productInterest: this.productInterest,
        quantity: this.quantity,
        message: this.message,
      })
      .subscribe({
        next: () => {
          this.loading = false;
          this.submitted = true;
          this.notification.success('Bulk inquiry submitted successfully!');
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
      this.contactName = user.fullName;
      this.email = user.email;
    }
  }
}
