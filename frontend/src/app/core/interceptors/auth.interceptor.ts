import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const token = authService.getToken();

  console.log('[Interceptor] Request:', req.method, req.url);
  console.log('[Interceptor] Token:', token ? 'Present' : 'Missing');

  if (token && !req.url.includes('/auth/login')) {
    const clonedRequest = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
    console.log('[Interceptor] Added Authorization header');
    return next(clonedRequest).pipe(
      catchError((error: HttpErrorResponse) => {
        console.error('[Interceptor] Error:', error);
        if (error.status === 401) {
          console.log('[Interceptor] Unauthorized - redirecting to login');
          authService.logout();
        }
        return throwError(() => error);
      })
    );
  }

  console.log('[Interceptor] No token or login request - skipping auth');
  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      console.error('[Interceptor] Error:', error);
      return throwError(() => error);
    })
  );
};
