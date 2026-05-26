import { Component } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs/operators';
import { ChatbotComponent } from './components/chatbot/chatbot.component';
import { CompareTrayComponent } from './components/compare-tray/compare-tray.component';
import { FooterComponent } from './components/footer/footer.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { ToastComponent } from './components/toast/toast.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent, ChatbotComponent, CompareTrayComponent, ToastComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  showStoreLayout = true;

  constructor(private router: Router) {
    this.updateLayout(this.router.url);
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => this.updateLayout(e.urlAfterRedirects));
  }

  private updateLayout(url: string): void {
    this.showStoreLayout =
      !url.startsWith('/admin') &&
      !url.startsWith('/login') &&
      !url.startsWith('/signup') &&
      !url.startsWith('/admin-login');
  }
}
