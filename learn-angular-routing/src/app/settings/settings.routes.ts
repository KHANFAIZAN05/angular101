import { Routes } from '@angular/router';
import { Settings } from '../settings/settings';
import { Profile } from '../settings/profile/profile';
import { Security } from '../settings/security/security';

export const SETTINGS_ROUTES: Routes = [
    {
        path: '',
        component: Settings,
        children: [
            { path: '', pathMatch: 'full', redirectTo: 'profile' },
            { path: 'profile', component: Profile, title: 'Profile · Settings' },
            { path: 'security', component: Security, title: 'Security · Settings' },
        ]
    }
];
