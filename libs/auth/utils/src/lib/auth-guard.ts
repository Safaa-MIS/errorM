import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '@errormanagement/data-access-auth';
import { map, catchError, of } from 'rxjs';
import { ROUTES } from '@errormanagement/shared/domain';

// Auth Guard - Protects routes that require authentication

export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const platformId = inject(PLATFORM_ID);

  // On the server (SSR), do not check auth — the browser will  handle it
  if (!isPlatformBrowser(platformId)) {
    // Return true during SSR — the actual check happens in the browser
    // The server routes config handles this with RenderMode.Server
    return true;
  }
  // Get current logged-in status
  const currentStatus = authService.isLoggedIn();

  // If already confirmed logged in, allow immediately
  // If already confirmed logged in, verify with backend to handle session
  // invalidation (logged out in another window) or backend down.
  if (currentStatus === true) {
    return authService.checkAuthStatus().pipe(
      map((isAuthenticated) => {
        if (isAuthenticated) {
          return true;
        }

        console.warn('[AuthGuard] User not authenticated (verification), redirecting to login');
        return router.parseUrl(ROUTES.AUTH.LOGIN);
      }),
      catchError((error) => {
        console.error('[AuthGuard] Auth verification failed:', error);
        // On error, redirect to login for security
        return of(router.parseUrl(ROUTES.AUTH.LOGIN));
      }),
    );
  }
 //  Check if we already KNOW the user is NOT logged in
  // loggedIn = false means we already confirmed they are not logged in
  if (currentStatus === false) {
    return router.parseUrl(ROUTES.AUTH.LOGIN);
  }
  // If status unknown(null) , check with backend
  // Return Observable for async guard support
  return authService.checkAuthStatus().pipe(
    map((isAuthenticated) => {
      if (isAuthenticated) {
        //console.log('[AuthGuard] User authenticated, allowing access');
        return true;
      }

      console.warn('[AuthGuard] User not authenticated, redirecting to login');
      return router.parseUrl(ROUTES.AUTH.LOGIN);
    }),
    catchError((error) => {
      console.error('[AuthGuard] Auth check failed:', error);
      // On error, redirect to login for security
      return of(router.parseUrl(ROUTES.AUTH.LOGIN));
    }),
  );
};
