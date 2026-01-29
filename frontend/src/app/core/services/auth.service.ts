import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

interface LoginResponse {
  token: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly API_URL = 'http://localhost:5000/api/auth';
  private readonly TOKEN_KEY = 'jwt_token';

  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    console.log('[AuthService] Initialized');
    console.log('[AuthService] Current token:', this.getToken() ? 'Present' : 'Missing');
  }

  login(email: string, password: string): Observable<LoginResponse> {
    console.log('[AuthService] Attempting login for:', email);
    return this.http.post<LoginResponse>(`${this.API_URL}/login`, { email }).pipe(
      tap({
        next: (response) => {
          console.log('[AuthService] Login successful, token received:', response.token.substring(0, 20) + '...');
          this.setToken(response.token);
        },
        error: (error) => {
          console.error('[AuthService] Login failed:', error);
        }
      })
    );
  }

  logout(): void {
    console.log('[AuthService] Logging out');
    this.removeToken();
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    const token = this.getCookie(this.TOKEN_KEY);
    return token;
  }

  isAuthenticated(): boolean {
    const authenticated = !!this.getToken();
    console.log('[AuthService] Is authenticated:', authenticated);
    return authenticated;
  }

  private setToken(token: string): void {
    console.log('[AuthService] Setting token in cookies');
    const expires = new Date();
    expires.setDate(expires.getDate() + 7);
    document.cookie = `${this.TOKEN_KEY}=${token}; expires=${expires.toUTCString()}; path=/; SameSite=Strict`;
    console.log('[AuthService] Token saved, cookies:', document.cookie);
  }

  private removeToken(): void {
    console.log('[AuthService] Removing token from cookies');
    document.cookie = `${this.TOKEN_KEY}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
  }

  private getCookie(name: string): string | null {
    const nameEQ = name + '=';
    const ca = document.cookie.split(';');
    for (let i = 0; i < ca.length; i++) {
      let c = ca[i];
      while (c.charAt(0) === ' ') c = c.substring(1, c.length);
      if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
    }
    return null;
  }
}
