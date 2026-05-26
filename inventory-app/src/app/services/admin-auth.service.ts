import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, catchError, map, tap, throwError } from 'rxjs';
import { apiEndpoint } from '../config/api.config';
import { AuthResponse, AuthUser, LoginRequest } from '../models/user.model';
import { getApiErrorMessage } from '../utils/api.util';

const ADMIN_TOKEN_KEY = 'admin_token';
const ADMIN_USER_KEY = 'admin_user';

@Injectable({ providedIn: 'root' })
export class AdminAuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly adminUser = signal<AuthUser | null>(this.loadStoredAdmin());

  private readonly loginUrl = apiEndpoint('admin/login');

  readonly user = computed(() => this.adminUser());
  readonly isLoggedIn = computed(() => !!this.adminUser() && !!this.getToken());

  /** Admin-only login — separate from customer auth */
  login(request: LoginRequest): Observable<AuthUser> {
    return this.http.post<AuthResponse>(this.loginUrl, request).pipe(
      tap((response) => this.persistSession(response)),
      map((response) => response.user),
      catchError((error) =>
        throwError(() => getApiErrorMessage(error, 'Invalid admin credentials.'))
      )
    );
  }

  logout(): void {
    sessionStorage.removeItem(ADMIN_TOKEN_KEY);
    sessionStorage.removeItem(ADMIN_USER_KEY);
    this.adminUser.set(null);
    this.router.navigate(['/admin-login']);
  }

  getToken(): string | null {
    return sessionStorage.getItem(ADMIN_TOKEN_KEY);
  }

  getCurrentAdmin(): AuthUser | null {
    return this.adminUser();
  }

  private persistSession(response: AuthResponse): void {
    sessionStorage.setItem(ADMIN_TOKEN_KEY, response.token);
    sessionStorage.setItem(ADMIN_USER_KEY, JSON.stringify(response.user));
    this.adminUser.set(response.user);
  }

  private loadStoredAdmin(): AuthUser | null {
    const token = sessionStorage.getItem(ADMIN_TOKEN_KEY);
    const raw = sessionStorage.getItem(ADMIN_USER_KEY);
    if (!token || !raw) return null;
    try {
      const user = JSON.parse(raw) as AuthUser;
      return user.role === 'ADMIN' ? user : null;
    } catch {
      return null;
    }
  }
}
