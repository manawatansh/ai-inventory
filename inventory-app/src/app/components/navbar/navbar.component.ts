import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ChatbotService } from '../../services/chatbot.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
  menuOpen = false;
  private chatbotService = inject(ChatbotService);
  readonly authService = inject(AuthService);
  private router = inject(Router);

  navLinks = [
    { path: '/', label: 'Home' },
    { path: '/overview', label: 'Overview' },
    { path: '/products', label: 'Products' },
    { path: '/services', label: 'Services' },
    { path: '/contact', label: 'Contact' },
  ];

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  openAi(): void {
    this.menuOpen = false;
    this.chatbotService.open();
  }

  logout(): void {
    this.menuOpen = false;
    this.authService.logout();
  }

  goToBulkInquiry(): void {
    this.menuOpen = false;
    if (!this.authService.isLoggedIn()) {
      this.authService.redirectToLogin('/', 'bulk');
      return;
    }
    this.router.navigate(['/'], { queryParams: { openBulk: 'true' } });
  }
}
