import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  email = '';
  password = '';
  error = '';
  loading = false;

  constructor(
    private authService: AuthService,
    private notification: NotificationService
  ) {}

  onSubmit(): void {
    this.error = '';
    this.loading = true;

    this.authService.login({ email: this.email.trim(), password: this.password }).subscribe({
      next: (user) => {
        this.loading = false;
        this.notification.success(`Welcome back, ${user.fullName}!`);
        this.authService.completeAuthNavigation();
      },
      error: (message: string) => {
        this.loading = false;
        this.error = message;
      },
    });
  }
}
