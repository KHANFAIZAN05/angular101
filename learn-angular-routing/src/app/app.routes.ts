import type { Routes } from '@angular/router';
import { Home } from './home/home';
import { NotFound } from './not-found/not-found';
import { adminOnlyMatch } from './auth/admin.guard';

export const routes: Routes = [
    { path: '', pathMatch: 'full', redirectTo: 'home' },
    { path: 'home', component: Home, title: 'Home · LearnAngularRouting' },
    {
        path: 'docs',
        title: 'Docs · LearnAngularRouting',
        loadComponent: () => import('./docs/docs').then((m) => m.Docs),
    },
    {
        path: 'docs/:id',
        title: 'Document Detail · LearnAngularRouting',
        loadComponent: () => import('./docs/doc-detail/doc-detail').then((m) => m.DocDetail),
    },
    {
        path: 'settings',
        loadChildren: () => import('./settings/settings.routes').then((m) => m.SETTINGS_ROUTES),
    },
    {
        path: 'admin',
        title: 'Admin · LearnAngularRouting',
        canMatch: [adminOnlyMatch],
        loadComponent: () => import('./admin/admin').then((m) => m.Admin),
    },
    {
        path: 'login',
        title: 'Login · LearnAngularRouting',
        loadComponent: () => import('./auth/login/login').then((m) => m.Login),
    },
    { path: '**', component: NotFound, title: 'Not Found · LearnAngularRouting' },
];