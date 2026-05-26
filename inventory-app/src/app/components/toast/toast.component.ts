import { Component, inject } from '@angular/core';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  template: `
    @if (notification.toast(); as msg) {
      <p
        class="fixed top-4 right-4 z-[200] max-w-sm px-4 py-3 rounded-xl shadow-lg text-sm font-medium border animate-fade-in"
        [class]="msg.type === 'success'
          ? 'bg-green-50 text-green-800 border-green-200'
          : 'bg-red-50 text-red-800 border-red-200'"
        role="alert"
      >
        {{ msg.text }}
      </p>
    }
  `,
  styles: `
    @keyframes fade-in {
      from { opacity: 0; transform: translateY(-8px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .animate-fade-in { animation: fade-in 0.25s ease-out; }
  `,
})
export class ToastComponent {
  readonly notification = inject(NotificationService);
}
