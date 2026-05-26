import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-overview',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.css',
})
export class OverviewComponent {
  features = [
    {
      icon: '✦',
      title: 'AI-Assisted Buying',
      description: 'Our intelligent engine analyzes specs, reviews, and your needs to recommend the perfect device — not just a product list.',
      gradient: 'from-blue-500 to-indigo-600',
    },
    {
      icon: '◈',
      title: 'Smart Inventory Recommendations',
      description: 'AI badges like Best Camera, Best Battery, and Best Value help you decide faster with data-driven picks.',
      gradient: 'from-cyan-500 to-blue-600',
    },
    {
      icon: '🏢',
      title: 'Enterprise Bulk Pricing',
      description: 'Exclusive wholesale rates for businesses, schools, and resellers with dedicated executive procurement support.',
      gradient: 'from-indigo-500 to-purple-600',
    },
    {
      icon: '◎',
      title: 'Personalized Device Selection',
      description: 'Tell our AI Shopping Assistant your budget and use case — get tailored recommendations instantly.',
      gradient: 'from-purple-500 to-pink-600',
    },
    {
      icon: '🎯',
      title: 'Guided Purchase Support',
      description: 'Premium guided purchase experience from discovery to order — with fast executive follow-up.',
      gradient: 'from-amber-500 to-orange-600',
    },
    {
      icon: '⚡',
      title: 'Intelligent Shopping Assistant',
      description: 'Compare devices, ask about gaming, camera, students — get expert-level answers in seconds.',
      gradient: 'from-green-500 to-teal-600',
    },
  ];
}
