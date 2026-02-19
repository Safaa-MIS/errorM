import { HttpInterceptorFn } from '@angular/common/http';
import { throwError } from 'rxjs';

export const csrfInterceptor: HttpInterceptorFn = (req, next) => {
  const skipCsrf =
    req.method === 'GET' || req.method === 'HEAD' || req.method === 'OPTIONS';

  if (!skipCsrf) {
    const token = getCsrfToken();
    if (!token) {
      console.error('CSRF token missing');
      return throwError(() => new Error('CSRF token missing'));
    }
    req = req.clone({
      setHeaders: {
        'X-XSRF-TOKEN': token,
      },
    });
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
