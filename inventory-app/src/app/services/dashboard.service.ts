import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, map, throwError } from 'rxjs';
import { apiEndpoint } from '../config/api.config';
import { CustomerApiResponse, DashboardStats } from '../models/api.model';
import { CustomerRecord } from '../models/order.model';
import { formatApiDate, getApiErrorMessage } from '../utils/api.util';

@Injectable({ providedIn: 'root' })
export class DashboardService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = apiEndpoint('dashboard');

  getStats(): Observable<DashboardStats> {
    return this.http.get<DashboardStats>(`${this.baseUrl}/stats`).pipe(
      catchError((error) => throwError(() => getApiErrorMessage(error, 'Failed to load dashboard stats.')))
    );
  }

  getCustomers(): Observable<CustomerRecord[]> {
    return this.http.get<CustomerApiResponse[]>(`${this.baseUrl}/customers`).pipe(
      map((customers) =>
        customers.map((customer) => ({
          id: customer.id,
          name: customer.name,
          email: customer.email,
          phone: customer.phone,
          totalOrders: customer.totalOrders,
          lastOrderDate: formatApiDate(customer.lastOrderDate),
        }))
      ),
      catchError((error) => throwError(() => getApiErrorMessage(error, 'Failed to load customers.')))
    );
  }
}
