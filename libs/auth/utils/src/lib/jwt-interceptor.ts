import { HttpInterceptorFn } from '@angular/common/http';
import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { throwError } from 'rxjs';

// List of URLs that should skip security headers (auth endpoints)
const AUTH_URLS = ['/auth/login', '/auth/logout', '/auth/status', '/auth/refresh'];

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  const platformId = inject(PLATFORM_ID);
  const isBrowser = isPlatformBrowser(platformId);

  // Skip everything on server-side rendering
  if (!isBrowser) {
    return next(req);
  }

  // 1. CSRF Protection: Block cross-origin non-safe requests
  const isSafeMethod = ['GET', 'HEAD', 'OPTIONS'].includes(req.method);
  if (!isSafeMethod) {
    const requestOrigin = new URL(req.url, window.location.origin).origin;
    const currentOrigin = window.location.origin;
    if (requestOrigin !== currentOrigin) {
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

  // 3. Just pass the request through — NO auth status check here!
  // Auth checking is the responsibility of guards, not interceptors.
  return next(securedReq);
};