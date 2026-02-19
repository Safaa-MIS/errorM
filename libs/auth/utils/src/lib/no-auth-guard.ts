import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '@errormanagement/data-access-auth';

export const noAuthGuard: CanActivateFn = () => {
  const router = inject(Router);
  const authService = inject(AuthService);
  const platformId = inject(PLATFORM_ID);

  // Skip on server side
  if (!isPlatformBrowser(platformId)) {
    return true;
  }
  const isLoggedIn = authService.isLoggedIn();
  //console.log('NoAuthGuard - isLoggedIn:', isLoggedIn);
  if (isLoggedIn === true) {
    console.warn('[noAuthGuard] is loggedin');
    return router.parseUrl('/applications');
  }
  console.warn('[noAuthGuard] is not loggedin');
  // Allow access to login if not logged in or status unknown
  return true;
};
