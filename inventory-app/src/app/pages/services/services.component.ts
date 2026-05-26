import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './services.component.html',
  styleUrl: './services.component.css',
})
export class ServicesComponent {
  services = [
    {
      icon: '✦',
      title: 'AI Product Guidance',
      description: 'Intelligent recommendations based on your budget, use case, and preferences — powered by spec analysis.',
      highlight: true,
    },
    {
      icon: '🏢',
      title: 'Enterprise Bulk Orders',
      description: 'Best wholesale rates for businesses, institutions, and resellers with dedicated account executives.',
      highlight: true,
    },
    {
      icon: '🎯',
      title: 'Personalized Recommendations',
      description: 'One-on-one style guidance through our AI assistant — camera, gaming, battery, and more.',
      highlight: false,
    },
    {
      icon: '⚡',
      title: 'Priority Executive Support',
      description: 'Fast executive follow-up on every order. Bulk buyers get dedicated procurement managers.',
      highlight: false,
    },
    {
      icon: '💬',
      title: 'Device Consultation',
      description: 'Expert consultation for choosing the right device — work, gaming, education, or enterprise.',
      highlight: false,
    },
    {
      icon: '🚀',
      title: 'Fast Procurement Solutions',
      description: 'Streamlined bulk procurement with quotes within 24 hours and flexible payment terms.',
      highlight: false,
    },
  ];
}
