import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, map, of, tap } from 'rxjs';

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface AuthUser {
  username: string;
  fullname: string;
  email: string;
  token: string;
}

const STORAGE_KEY = 'optimax_blog_auth';
const BASE_URL = 'https://be.optimaxsuites.com';

@Injectable({ providedIn: 'root' })
export class BlogAuthService {
  private currentUser: AuthUser | null = null;

  constructor(private http: HttpClient) {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        this.currentUser = JSON.parse(stored);
      } catch {
        this.currentUser = null;
      }
    }
  }

  isAuthenticated(): boolean {
    return this.currentUser !== null;
  }

  getCurrentUser(): AuthUser | null {
    return this.currentUser;
  }

  login(credentials: LoginCredentials): Observable<{ success: boolean; error?: string }> {
    const payload = {
      username: credentials.username,
      password: credentials.password,
      project: 'ERP',
      clientId: 'optimax-erp-web',
      appVersion: '2026.05.30',
    };

    const headers = new HttpHeaders({ 'X-Tenant-ID': 'optimax' });

    return this.http
      .post<any>(`${BASE_URL}/x/api/v2/auth/signin`, payload, {
        headers,
        withCredentials: true,
      })
      .pipe(
        map((res) => {
          const token = res.accessToken || res.token || '';
          const user: AuthUser = {
            username: res.username || credentials.username,
            fullname: res.fullname || res.username || credentials.username,
            email: res.email || '',
            token,
          };
          this.currentUser = user;
          sessionStorage.setItem(STORAGE_KEY, JSON.stringify(user));
          return { success: true };
        }),
        catchError((err) => {
          const status = err?.status;
          let msg = 'Login failed. Please try again.';
          if (status === 400 || status === 401 || status === 500) {
            msg = 'Invalid username or password.';
          } else if (status === 0) {
            msg = 'Cannot reach the server. Check your internet connection.';
          } else if (err?.error?.message) {
            msg = err.error.message;
          }
          return of({ success: false, error: msg });
        })
      );
  }

  logout(): void {
    this.currentUser = null;
    sessionStorage.removeItem(STORAGE_KEY);
  }
}
