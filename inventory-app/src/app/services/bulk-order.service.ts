import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, map, throwError } from 'rxjs';
import { apiEndpoint } from '../config/api.config';
import { BulkInquiryApiResponse } from '../models/api.model';
import { BulkInquiry, BulkInquiryRequest } from '../models/bulk-inquiry.model';
import { formatApiDate, getApiErrorMessage } from '../utils/api.util';

@Injectable({ providedIn: 'root' })
export class BulkOrderService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = apiEndpoint('bulk-inquiries');

  submit(inquiry: BulkInquiryRequest): Observable<BulkInquiry> {
    return this.http.post<BulkInquiryApiResponse>(this.baseUrl, inquiry).pipe(
      map((response) => this.mapInquiry(response)),
      catchError((error) => throwError(() => getApiErrorMessage(error, 'Failed to submit bulk inquiry.')))
    );
  }

  getInquiries(): Observable<BulkInquiry[]> {
    return this.http.get<BulkInquiryApiResponse[]>(this.baseUrl).pipe(
      map((inquiries) => inquiries.map((inquiry) => this.mapInquiry(inquiry))),
      catchError((error) => throwError(() => getApiErrorMessage(error, 'Failed to load bulk inquiries.')))
    );
  }

  private mapInquiry(inquiry: BulkInquiryApiResponse): BulkInquiry {
    return {
      id: String(inquiry.id),
      company: inquiry.company ?? inquiry.companyName ?? '',
      contactName: inquiry.contactName ?? inquiry.contactPerson ?? '',
      email: inquiry.email,
      phone: inquiry.phone,
      productInterest: inquiry.productInterest,
      quantity: inquiry.quantity ?? inquiry.estimatedQuantity ?? '',
      message: inquiry.message ?? '',
      status: (inquiry.status ?? 'pending') as BulkInquiry['status'],
      createdAt: formatApiDate(inquiry.createdAt),
    };
  }
}
