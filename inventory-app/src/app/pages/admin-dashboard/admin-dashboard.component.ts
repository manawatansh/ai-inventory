import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { StatsCardComponent } from '../../components/stats-card/stats-card.component';
import { DashboardStats } from '../../models/api.model';
import { BulkInquiry } from '../../models/bulk-inquiry.model';
import { CustomerRecord, OrderRecord } from '../../models/order.model';
import { AdminAuthService } from '../../services/admin-auth.service';
import { BulkOrderService } from '../../services/bulk-order.service';
import { DashboardService } from '../../services/dashboard.service';
import { NotificationService } from '../../services/notification.service';
import { OrderService } from '../../services/order.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [RouterLink, StatsCardComponent],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css',
})
export class AdminDashboardComponent implements OnInit {
  activeSidebar = 'Dashboard';
  sidebarItems = ['Dashboard', 'Orders', 'Bulk Inquiries', 'Customers'];

  private orderService = inject(OrderService);
  private bulkOrderService = inject(BulkOrderService);
  private dashboardService = inject(DashboardService);
  private adminAuth = inject(AdminAuthService);
  private notification = inject(NotificationService);

  orders: OrderRecord[] = [];
  bulkInquiries: BulkInquiry[] = [];
  customers: CustomerRecord[] = [];
  stats: DashboardStats = {
    totalOrders: 0,
    pendingOrders: 0,
    totalBulkInquiries: 0,
    totalCustomers: 0,
  };

  loading = true;
  error = '';

  ngOnInit(): void {
    this.loadDashboardData();
  }

  get pendingOrders(): number {
    return this.stats.pendingOrders;
  }

  get pendingBulk(): number {
    return this.bulkInquiries.filter((i) => i.status === 'pending').length;
  }

  get totalOrders(): number {
    return this.stats.totalOrders;
  }

  setActive(item: string): void {
    this.activeSidebar = item;
  }

  logout(): void {
    this.adminAuth.logout();
  }

  reload(): void {
    this.loadDashboardData();
  }

  statusClass(status: string): string {
    if (status === 'pending') return 'bg-amber-100 text-amber-800';
    if (status === 'contacted') return 'bg-blue-100 text-blue-800';
    if (status === 'completed') return 'bg-green-100 text-green-800';
    return 'bg-slate-100 text-slate-800';
  }

  private loadDashboardData(): void {
    this.loading = true;
    this.error = '';

    forkJoin({
      orders: this.orderService.getOrders(),
      bulkInquiries: this.bulkOrderService.getInquiries(),
      stats: this.dashboardService.getStats(),
      customers: this.dashboardService.getCustomers(),
    }).subscribe({
      next: ({ orders, bulkInquiries, stats, customers }) => {
        this.orders = orders;
        this.bulkInquiries = bulkInquiries;
        this.stats = stats;
        this.customers = customers;
        this.loading = false;
      },
      error: (message: string) => {
        this.loading = false;
        this.error = message;
        this.notification.error(message);
      },
    });
  }
}
