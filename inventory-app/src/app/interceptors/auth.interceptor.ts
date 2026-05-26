import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AdminAuthService } from '../services/admin-auth.service';
import { AuthService } from '../services/auth.service';

/** Only attach tokens to requests targeting the Spring Boot backend */
function isBackendRequest(url: string): boolean {
  return url.startsWith('http://localhost:8080') || url.includes('localhost:8080/api');
}

function isAdminApi(url: string, method: string): boolean {
  if (!isBackendRequest(url)) return false;
  if (url.includes('/auth/') || url.includes('/admin/login')) return false;
  if (url.includes('/dashboard')) return true;
  if (url.includes('/orders') && method !== 'POST') return true;
  if (url.includes('/bulk-inquiries') && method !== 'POST') return true;
  return false;
}

function isUserApi(url: string, method: string): boolean {
  if (!isBackendRequest(url)) return false;
  if (url.includes('/auth/')) return false;
  if (method === 'POST' && url.includes('/orders')) return true;
  if (method === 'POST' && url.includes('/bulk-inquiries')) return true;
  return false;
}

/** Attaches the correct JWT — user token or admin token — for backend API calls only */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const userAuth = inject(AuthService);
  const adminAuth = inject(AdminAuthService);

  let token: string | null = null;
  if (isAdminApi(req.url, req.method)) {
    token = adminAuth.getToken();
  } else if (isUserApi(req.url, req.method)) {
    token = userAuth.getToken();
  }

  if (token) {
    req = req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
  }

  return next(req);
};
