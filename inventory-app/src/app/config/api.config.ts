import { environment } from '../../environments/environment';

/**
 * Builds a full backend URL (never a relative /api path).
 * Example: apiEndpoint('auth/signup') → http://localhost:8080/api/auth/signup
 */
export function apiEndpoint(path: string): string {
  const base = (environment.apiUrl || 'http://localhost:8080/api').replace(/\/$/, '');
  const segment = path.replace(/^\//, '');
  return `${base}/${segment}`;
}
