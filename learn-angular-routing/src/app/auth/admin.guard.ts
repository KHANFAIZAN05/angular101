import { inject } from '@angular/core';
import { Router, CanMatchFn } from '@angular/router';
import { AuthService } from './auth.service';

export const adminOnlyMatch: CanMatchFn = (_route, segments, _currentSnapshot) => {

    const authService = inject(AuthService);
    const router = inject(Router);
    const returnUrl = '/' + segments.map((s) => s.path).join('/');

    return authService.role() === 'admin'
        ? true
        : (router.createUrlTree(['/login'], { queryParams: { returnUrl } }));
} 