import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css',
})
export class SignupComponent {
  fullName = '';
  email = '';
  password = '';
  confirmPassword = '';
  error = '';
  loading = false;

  constructor(
    private authService: AuthService,
    private notification: NotificationService
  ) {}

  onSubmit(): void {
    this.error = '';
    if (this.password.length < 6) {
      this.error = 'Password must be at least 6 characters.';
      return;
    }
    if (this.password !== this.confirmPassword) {
      this.error = 'Passwords do not match.';
      return;
    }

    this.loading = true;
    this.authService
      .signup({ fullName: this.fullName.trim(), email: this.email.trim(), password: this.password })
      .subscribe({
        next: (user) => {
          this.loading = false;
          this.notification.success(`Welcome, ${user.fullName}!`);
          this.authService.completeAuthNavigation();
        },
        error: (message: string) => {
          this.loading = false;
          this.error = message;
        },
      });
  }
}
