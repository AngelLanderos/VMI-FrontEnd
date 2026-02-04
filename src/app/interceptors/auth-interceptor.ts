import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { catchError, switchMap, throwError } from 'rxjs';
import {shouldSkipAuth} from '../helpers/whiteList'

export const AuthInterceptor: HttpInterceptorFn = (req, next) => {

  // 1️⃣ Skip endpoints públicos
  if (shouldSkipAuth(req.url)) {
    return next(req);
  }

  const authService = inject(AuthService);
  const token = authService.getAccessToken();

  // 2️⃣ Si NO hay token, no intentes refrescar
  if (!token) {
    return next(req);
  }

  // 3️⃣ Clonar request con token
  const authReq = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`
    }
  });

  return next(authReq).pipe(
    catchError(error => {

      // 4️⃣ Solo refrescar si:
      // - Es 401
      // - NO es refresh
      if (error.status === 401 && !req.url.includes('/auth/refresh')) {

        return authService.refreshToken().pipe(
          switchMap(res => {
            authService.setAccessToken(res.token);

            const retryReq = req.clone({
              setHeaders: {
                Authorization: `Bearer ${res.token}`
              }
            });

            return next(retryReq);
          }),
          catchError(() => {
            authService.clearSession();
            return throwError(() => error);
          })
        );
      }

      return throwError(() => error);
    })
  );
};
