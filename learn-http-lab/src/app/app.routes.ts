import type { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'http-resource' },
  {
    path: 'http-resource',
    title: '1. httpResource · ApiLab',
    loadComponent: () =>
      import('./1-http-resource-demo/http-resource-demo').then((m) => m.HttpResourceDemo),
  },
  {
    path: 'rx-resource',
    title: '2. rxResource + Observable · ApiLab',
    loadComponent: () =>
      import('./2-rx-resource-demo/rx-resource-demo').then((m) => m.RxResourceDemo),
  },
  {
    path: 'resource',
    title: '3. resource + Promise · ApiLab',
    loadComponent: () =>
      import('./3-resource-demo/resource-demo').then((m) => m.ResourceDemo),
  },
  {
    path: 'http-async',
    title: '4. HttpClient + async · ApiLab',
    loadComponent: () =>
      import('./4-http-async-demo/http-async-demo').then((m) => m.HttpAsyncDemo),
  },
  {
    path: 'http-to-signal',
    title: '5. HttpClient + toSignal · ApiLab',
    loadComponent: () =>
      import('./5-http-to-signal-demo/http-to-signal-demo').then((m) => m.HttpToSignalDemo),
  },
  {
    path: 'http-subscribe',
    title: '6. HttpClient + subscribe · ApiLab',
    loadComponent: () =>
      import('./6-http-subscribe-demo/http-subscribe-demo').then((m) => m.HttpSubscribeDemo),
  },
  {
    path: 'fetch-await',
    title: '7. Native fetch · ApiLab',
    loadComponent: () =>
      import('./7-fetch-await-demo/fetch-await-demo').then((m) => m.FetchAwaitDemo),
  },
  { path: '**', redirectTo: 'http-resource' },
];
