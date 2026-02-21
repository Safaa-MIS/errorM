import { HttpInterceptorFn } from '@angular/common/http';
import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { throwError, catchError } from 'rxjs';
import { Router } from '@angular/router';
import { AuthService } from '@errormanagement/data-access-auth';
import { LoggerService } from '@errormanagement/shared/util-logging';
import { ROUTES } from '@errormanagement/shared/domain';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  const platformId = inject(PLATFORM_ID);
  const isBrowser = isPlatformBrowser(platformId);

  // Skip everything on server-side rendering
  if (!isBrowser) {
    return next(req);
  }

  // 1. CSRF Protection: Block cross-origin non-safe requests
  const isSafeMethod = ['GET', 'HEAD', 'OPTIONS'].includes(req.method);
// Remove or replace the cross-origin block with an allowlist:
const ALLOWED_ORIGINS = ['http://localhost:5200', window.location.origin];

if (!isSafeMethod) {
  const requestOrigin = new URL(req.url, window.location.origin).origin;
  if (!ALLOWED_ORIGINS.includes(requestOrigin)) {
    console.error('[Security] Cross-origin request blocked:', req.url);
    return throwError(() => new Error('Cross-origin request not allowed'));
  }
}

  // 2. Add security headers to all requests
  const securedReq = req.clone({
    withCredentials: true,
    setHeaders: {
      'X-Requested-With': 'XMLHttpRequest',
      'Accept': 'application/json',
      // Only set Content-Type for non-GET requests with a body
      ...(!isSafeMethod && { 'Content-Type': 'application/json' }),
    },
  });

  // but handle 401/403 centrally here.
  const authService = inject(AuthService);
  const router = inject(Router);
  const logger = inject(LoggerService);

  return next(securedReq).pipe(
    catchError((err: any) => {
      const status = err?.status;
      if (status === 401 || status === 403) {
        logger?.warn('[JWT Interceptor] Unauthorized response detected, clearing auth state and notify other tabs');
        try {
          authService.clearAuthState();
        } catch (e) {
          // ignore
        }

        // Notify UI in this tab and other tabs/windows.
        try {
          if (typeof BroadcastChannel !== 'undefined') {
            const bc = new BroadcastChannel('auth');
            bc.postMessage({ type: 'session-expired', status });
            bc.close();
          } else {
            localStorage.setItem('session_expired', JSON.stringify({ at: Date.now(), status }));
            try {
              window.dispatchEvent(new StorageEvent('storage', { key: 'session_expired', newValue: localStorage.getItem('session_expired') }));
            } catch (e) {
              // ignore
            }
          }
        } catch (e) {
          // ignore notification errors
        }

        try {
          window.dispatchEvent(new CustomEvent('session-expired', { detail: { status } }));
        } catch (e) {
          // ignore
        }

        // Redirect to login immediately
        router.navigate([ROUTES.AUTH.LOGIN]);
      }
      if (status === 0) {
        logger?.error('[JWT Interceptor] Network or CORS error', err);
      }
      return throwError(() => err);
    }),
  );
};