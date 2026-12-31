import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = 'demo-keycloak-jwt';

  const authReq = req.clone({
    headers: req.headers.set('Authorization', `Bearer ${token}`),
  });

  console.log(`[OUT] ${authReq.method} ${authReq.url}`);
  return next(authReq);
};