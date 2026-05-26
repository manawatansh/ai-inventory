import { HttpErrorResponse } from '@angular/common/http';

/** Extract a user-friendly message from Spring Boot API errors */
export function getApiErrorMessage(error: unknown, fallback = 'Something went wrong. Please try again.'): string {
  if (error instanceof HttpErrorResponse) {
    if (error.status === 0) {
      return 'Cannot reach the server. Make sure the backend is running on http://localhost:8080';
    }
    const body = error.error;
    if (body && typeof body === 'object' && typeof body.message === 'string' && body.message.trim()) {
      return body.message;
    }
    if (typeof error.message === 'string' && error.message.trim()) {
      return error.message;
    }
  }
  return fallback;
}

/** Format ISO date/time from backend for display */
export function formatApiDate(value: string): string {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}
