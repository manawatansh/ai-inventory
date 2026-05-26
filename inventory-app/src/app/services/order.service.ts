import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, map, throwError } from 'rxjs';
import { apiEndpoint } from '../config/api.config';
import { OrderApiResponse } from '../models/api.model';
import { OrderRecord, OrderRequest } from '../models/order.model';
import { formatApiDate, getApiErrorMessage } from '../utils/api.util';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = apiEndpoint('orders');

  placeOrder(request: OrderRequest): Observable<OrderRecord> {
    return this.http.post<OrderApiResponse>(this.baseUrl, request).pipe(
      map((response) => this.mapOrder(response)),
      catchError((error) => throwError(() => getApiErrorMessage(error, 'Failed to place order.')))
    );
  }

  getOrders(): Observable<OrderRecord[]> {
    return this.http.get<OrderApiResponse[]>(this.baseUrl).pipe(
      map((orders) => orders.map((order) => this.mapOrder(order))),
      catchError((error) => throwError(() => getApiErrorMessage(error, 'Failed to load orders.')))
    );
  }

  private mapOrder(order: OrderApiResponse): OrderRecord {
    return {
      id: String(order.id),
      name: order.name ?? order.customerName ?? '',
      email: order.email,
      phone: order.phone,
      quantity: order.quantity,
      message: order.message,
      productId: order.productId,
      productName: order.productName,
      status: order.status as OrderRecord['status'],
      createdAt: formatApiDate(order.createdAt),
    };
  }
}
