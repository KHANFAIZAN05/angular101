import type { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'template' },
  {
    path: 'template',
    title: 'Template-Driven · Forms Lab',
    loadComponent: () =>
      import('./template-form/template-form').then((m) => m.TemplateForm),
  },
  {
    path: 'reactive',
    title: 'Reactive · Forms Lab',
    loadComponent: () =>
      import('./reactive-form/reactive-form').then((m) => m.ReactiveForm),
  },
  {
    path: 'signal',
    title: 'Signal Forms · Forms Lab',
    loadComponent: () =>
      import('./signal-form/signal-form').then((m) => m.SignalForm),
  },
  { path: '**', redirectTo: 'template' },
];