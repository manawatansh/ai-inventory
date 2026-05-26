import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AdminAuthService } from '../../services/admin-auth.service';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './admin-login.component.html',
  styleUrl: './admin-login.component.css',
})
export class AdminLoginComponent {
  email = '';
  password = '';
  error = '';
  loading = false;

  constructor(
    private adminAuth: AdminAuthService,
    private router: Router,
    private notification: NotificationService
  ) {}

  onSubmit(): void {
    this.error = '';
    this.loading = true;

    this.adminAuth.login({ email: this.email.trim(), password: this.password }).subscribe({
      next: () => {
        this.loading = false;
        this.notification.success('Admin access granted');
        this.router.navigate(['/admin']);
      },
      error: (message: string) => {
        this.loading = false;
        this.error = message;
      },
    });
  }
}
