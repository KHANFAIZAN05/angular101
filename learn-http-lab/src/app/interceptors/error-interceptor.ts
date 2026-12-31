import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) =>
  next(req).pipe(
    catchError((err: unknown) => {
      if (err instanceof HttpErrorResponse) {
        const label = err.status === 0 ? 'Network error' : `HTTP ${err.status}`;
        console.error(`[ERR] ${label} on ${req.url}`);
      }
      return throwError(() => err);
    }),
  );