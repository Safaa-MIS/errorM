import { HttpInterceptorFn } from '@angular/common/http';
import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { AuthService } from '@errormanagement/data-access-auth';
import { throwError, switchMap, catchError } from 'rxjs';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const route = inject(ActivatedRoute);
  const platformId = inject(PLATFORM_ID);
  const isBrowser = isPlatformBrowser(platformId);

  // 1. CSRF Protection: Origin Validation (Browser Only)
  if (isBrowser) {
    const isSafeMethod = ['GET', 'HEAD', 'OPTIONS'].includes(req.method);
    if (!isSafeMethod) {
      const requestOrigin = new URL(req.url, window.location.origin).origin;
      const currentOrigin = window.location.origin;

      if (requestOrigin !== currentOrigin) {
        console.error('[CSRF] Cross-origin request blocked');
        return throwError(() => new Error('Cross-origin request not allowed'));
      }
    }
  }

  // 2. Clone request with security headers & credentials
  const securedReq = req.clone({
    withCredentials: true,
    setHeaders: {
      'X-Requested-With': 'XMLHttpRequest', // Standard CSRF defense
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
  });

  // 3. Bypass Auth Endpoints to prevent recursion (Infinite Loops)
  const isAuthRequest = req.url.includes('/login');
  if (isAuthRequest) {
    return next(securedReq);
  }

  // 4. Strict Security Chain: Auth Status -> Permission Check -> Execute
  return authService.checkAuthStatus().pipe(
    switchMap((isAuthenticated) => {
      // Security Check A: Must be logged in
      if (!isAuthenticated) {
        return throwError(() => new Error('User not authenticated'));
      }

      // Security Check B: Route Permission Validation
      const requiredPermission = route.snapshot?.data?.['permission'];

      if (requiredPermission) {
        return authService
          .validatePermissionWithBackend(requiredPermission)
          .pipe(
            switchMap((isAuthorized) => {
              if (!isAuthorized) {
                console.warn(
                  `[jwtInterceptor] Permission validation failed for: ${requiredPermission}`,
                );
                return throwError(
                  () => new Error('Permission validation failed'),
                );
              }
              // All checks passed
              return next(securedReq);
            }),
          );
      }

      // Default: Authenticated but no specific permission assigned to route
      return next(securedReq);
    }),
    catchError((error) => {
      // SSR FIX: Return error as Observable to stabilize the application
      return throwError(() => error);
    }),
  );
};
