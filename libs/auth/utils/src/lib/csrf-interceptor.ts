import { HttpInterceptorFn } from '@angular/common/http';
import { PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export const csrfInterceptor: HttpInterceptorFn = (req, next) => {
  const platformId = inject(PLATFORM_ID);
  const isBrowser = isPlatformBrowser(platformId);

  // Skip CSRF on server-side rendering (no document/cookie available)
  if (!isBrowser) {
    return next(req);
  }

  const skipCsrf =
    req.method === 'GET' ||
    req.method === 'HEAD' ||
    req.method === 'OPTIONS';

  if (!skipCsrf) {
    const token = getCsrfToken();

    // If no token, just continue without it.
    // The backend will reject the request with 403 if CSRF is truly required.
  
    if (token) {
      req = req.clone({
        setHeaders: {
          'X-XSRF-TOKEN': token,
        },
      });
    } else {
      console.warn('[CSRF] CSRF token not found in cookies. Request will proceed without it.');
    }
  }

  return next(req);
};

function getCsrfToken(): string | null {
  const name = 'XSRF-TOKEN=';
  const cookies = document.cookie.split(';');
  for (let cookie of cookies) {
    cookie = cookie.trim();
    if (cookie.startsWith(name)) {
      return decodeURIComponent(cookie.substring(name.length));
    }
  }
  return null;
}