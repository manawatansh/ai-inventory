import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, catchError, map, tap, throwError } from 'rxjs';
import { apiEndpoint } from '../config/api.config';
import { AuthResponse, AuthUser, LoginRequest, SignupRequest } from '../models/user.model';
import { getApiErrorMessage } from '../utils/api.util';

const USER_TOKEN_KEY = 'user_token';
const USER_DATA_KEY = 'user_data';
const RETURN_URL_KEY = 'user_return_url';
const RETURN_ACTION_KEY = 'user_return_action';

export type AuthAction = 'order' | 'bulk';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly currentUser = signal<AuthUser | null>(this.loadStoredUser());

  private readonly signupUrl = apiEndpoint('auth/signup');
  private readonly loginUrl = apiEndpoint('auth/login');

  readonly user = computed(() => this.currentUser());
  readonly isLoggedIn = computed(() => !!this.currentUser() && !!this.getToken());

  signup(request: SignupRequest): Observable<AuthUser> {
    return this.http.post<AuthResponse>(this.signupUrl, request).pipe(
      tap((response) => this.persistSession(response)),
      map((response) => response.user),
      catchError((error) =>
        throwError(() => getApiErrorMessage(error, 'Signup failed. Please try again.'))
      )
    );
  }

  /** Customer login — USER role only */
  login(request: LoginRequest): Observable<AuthUser> {
    return this.http.post<AuthResponse>(this.loginUrl, request).pipe(
      tap((response) => this.persistSession(response)),
      map((response) => response.user),
      catchError((error) =>
        throwError(() => getApiErrorMessage(error, 'Invalid email or password.'))
      )
    );
  }

  logout(): void {
    localStorage.removeItem(USER_TOKEN_KEY);
    localStorage.removeItem(USER_DATA_KEY);
    this.currentUser.set(null);
    this.router.navigate(['/']);
  }

  getCurrentUser(): AuthUser | null {
    return this.currentUser();
  }

  getToken(): string | null {
    return localStorage.getItem(USER_TOKEN_KEY);
  }

  redirectToLogin(returnUrl: string, action?: AuthAction): void {
    sessionStorage.setItem(RETURN_URL_KEY, returnUrl);
    if (action) sessionStorage.setItem(RETURN_ACTION_KEY, action);
    else sessionStorage.removeItem(RETURN_ACTION_KEY);
    this.router.navigate(['/login']);
  }

  completeAuthNavigation(): void {
    const returnUrl = sessionStorage.getItem(RETURN_URL_KEY) || '/';
    const action = sessionStorage.getItem(RETURN_ACTION_KEY) as AuthAction | null;
    sessionStorage.removeItem(RETURN_URL_KEY);
    sessionStorage.removeItem(RETURN_ACTION_KEY);

    const tree = this.router.parseUrl(returnUrl);
    if (action === 'order') tree.queryParams = { ...tree.queryParams, openOrder: 'true' };
    if (action === 'bulk') tree.queryParams = { ...tree.queryParams, openBulk: 'true' };
    this.router.navigateByUrl(tree);
  }

  requireAuth(returnUrl: string, action?: AuthAction): boolean {
    if (this.isLoggedIn()) return true;
    this.redirectToLogin(returnUrl, action);
    return false;
  }

  private persistSession(response: AuthResponse): void {
    if (response.user.role !== 'USER') return;
    localStorage.setItem(USER_TOKEN_KEY, response.token);
    localStorage.setItem(USER_DATA_KEY, JSON.stringify(response.user));
    this.currentUser.set(response.user);
  }

  private loadStoredUser(): AuthUser | null {
    const token = localStorage.getItem(USER_TOKEN_KEY);
    const raw = localStorage.getItem(USER_DATA_KEY);
    if (!token || !raw) return null;
    try {
      const user = JSON.parse(raw) as AuthUser;
      return user.role === 'USER' ? user : null;
    } catch {
      return null;
    }
  }
}
