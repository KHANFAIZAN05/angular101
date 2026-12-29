# RouteLab — Angular Routing Playground

[![CI & Deploy Angular Routing](https://github.com/KHANFAIZAN05/angular101/actions/workflows/angular-routing-ci-cd.yml/badge.svg?branch=angular-routing)](https://github.com/KHANFAIZAN05/angular101/actions/workflows/angular-routing-ci-cd.yml)

**Live Demo:** [https://khanfaizan05.github.io/angular101/](https://khanfaizan05.github.io/angular101/)

> **Note:** GitHub Pages hosts one active deployment per repository. Running the `angular-routing` deploy workflow publishes this branch to the URL above (and running `main`'s workflow restores `main`).

A focused Angular 22 application on the orphan `angular-routing` branch exploring modern **Angular Router** patterns inside a clean matte dark/light workspace.

---

## Route Architecture

```mermaid
flowchart LR
  root["/"] -->|"redirectTo (full)"| home["/home"]
  home --> docs["/docs (lazy)"]
  home --> settings["/settings (loadChildren)"]
  home --> admin["/admin (canMatch + lazy)"]
  home --> login["/login (lazy)"]

  docs -->|"queryParams: ?q="| docs
  docs --> docDetail["/docs/:id (lazy)"]

  settings -->|"redirectTo"| profile["/settings/profile"]
  settings --> security["/settings/security"]

  admin -->|"not admin"| login
  wild["**"] --> notFound["NotFound (404)"]
```

---

## Angular Concepts Covered

| Concept | Where It Lives | How It Works |
| :--- | :--- | :--- |
| **Route Configuration & Redirects** | [`app.routes.ts`](learn-angular-routing/src/app/app.routes.ts) | Uses `pathMatch: 'full'` to redirect `/` $\rightarrow$ `/home`, sets per-route page `title`, and handles unknown URLs with `**`. |
| **Lazy Loading (`loadComponent`)** | [`app.routes.ts`](learn-angular-routing/src/app/app.routes.ts) | Splits `Docs`, `DocDetail`, `Admin`, and `Login` into separate JS chunks downloaded only when navigated to. |
| **Lazy Child Routes (`loadChildren`)** | [`settings.routes.ts`](learn-angular-routing/src/app/settings/settings.routes.ts) | Loads the `Settings` route tree lazily with nested `profile` and `security` routes rendered inside a child `<router-outlet>`. |
| **Component Input Binding** | [`app.config.ts`](learn-angular-routing/src/app/app.config.ts), [`doc-detail.ts`](learn-angular-routing/src/app/docs/doc-detail/doc-detail.ts), [`docs.ts`](learn-angular-routing/src/app/docs/docs.ts), [`login.ts`](learn-angular-routing/src/app/auth/login/login.ts) | `withComponentInputBinding()` automatically maps route params (`:id`) and query params (`?q=`, `?returnUrl=`) directly into signal `input()` properties. |
| **URL-Synced Query Params** | [`docs.ts`](learn-angular-routing/src/app/docs/docs.ts) | Typing in the search input calls `router.navigate(..., { queryParams: { q: value || null }, queryParamsHandling: 'merge', replaceUrl: true })` so filters are shareable without polluting browser history. |
| **Functional Route Guard (`CanMatchFn`)** | [`admin.guard.ts`](learn-angular-routing/src/app/auth/admin.guard.ts) | Checks `authService.role() === 'admin'`. Non-admins are redirected via `router.createUrlTree(['/login'], { queryParams: { returnUrl } })` **before** the lazy admin bundle is even fetched. |
| **Open-Redirect Protection** | [`login.ts`](learn-angular-routing/src/app/auth/login/login.ts) | `safeReturnUrl()` validates `returnUrl` starts with `/` and not `//` before navigating back after sign-in. |
| **Active Links & Accessibility** | [`app.html`](learn-angular-routing/src/app/app.html), [`settings.html`](learn-angular-routing/src/app/settings/settings.html) | Uses `routerLink`, `routerLinkActive="active"`, and `ariaCurrentWhenActive="page"` for styling and screen-reader state. |
| **Shared Root Services + Signals** | [`auth.service.ts`](learn-angular-routing/src/app/auth/auth.service.ts), [`docs.service.ts`](learn-angular-routing/src/app/docs/docs.service.ts) | `@Injectable({ providedIn: 'root' })` singletons expose read-only signals (`role`, `docs`) consumed reactively across eager and lazy routes. |
| **Reactive Inline SVGs & Theme** | [`home.html`](learn-angular-routing/src/app/home/home.html), [`styles.css`](learn-angular-routing/src/styles.css) | Animated Router SVG hero and mini concept tiles react live to both dark/light theme (`localStorage`) and `auth.role()` (guard locked/unlocked state). |

---

## Pages

- **Home (`/home`)** — Interactive animated Router SVG hero + mini SVG cards for Lazy Chunks, Query Params, and Route Guard (live role state).
- **Docs (`/docs`)** — Filterable list synced with `?q=` and result counter.
- **Document Detail (`/docs/:id`)** — Route-param-bound detail view with Previous / Next navigation and missing-ID fallback.
- **Settings (`/settings/profile`, `/settings/security`)** — Nested child route layout with tab navigation.
- **Admin (`/admin`)** — Guarded console unlocked only when role is `admin`, with status rows and Sign out.
- **Login (`/login`)** — Mock role switcher (`guest`, `user`, `admin`) with `returnUrl` redirect banner.
- **404 (`**`)** — Clean wildcard fallback page.

---

## Project Structure

```text
.
├── .github/workflows/
│   └── angular-routing-ci-cd.yml   # CI test, build & GitHub Pages deploy
├── README.md
└── learn-angular-routing/
    ├── angular.json
    ├── package.json
    └── src/
        ├── index.html              # Theme pre-paint script & Nunito / Varela Round fonts
        ├── styles.css              # Shared dark/light matte theme
        └── app/
            ├── app.config.ts       # provideRouter + withComponentInputBinding()
            ├── app.routes.ts       # Top-level routes, lazy loading, canMatch, wildcard
            ├── app.spec.ts         # Vitest unit tests
            ├── auth/               # AuthService, adminOnlyMatch guard, Login page
            ├── docs/               # DocsService, DocItem model, Docs & DocDetail pages
            ├── settings/           # SETTINGS_ROUTES, Settings layout, Profile & Security
            ├── admin/              # Guarded Admin console
            ├── home/               # Animated SVG Router hero
            └── not-found/          # 404 wildcard page
```

---

## Local Development

```bash
cd learn-angular-routing
npm install
npm start
```

Open `http://localhost:4200/` (reloads automatically on save).

## Testing & Building

```bash
cd learn-angular-routing

# Run unit tests (Vitest)
npx ng test --watch=false

# Production build
npx ng build --configuration production

# Production build for GitHub Pages base path
npx ng build --configuration production --base-href /angular101/
```

---

## CI/CD Pipeline

The workflow in [`.github/workflows/angular-routing-ci-cd.yml`](.github/workflows/angular-routing-ci-cd.yml) runs on every push or pull request to `angular-routing` (and manual `workflow_dispatch`):

1. **Checkout** repository (`actions/checkout@v7`) and setup **Node 24** with npm cache (`actions/setup-node@v7`).
2. **Install** locked dependencies with `npm ci` inside `learn-angular-routing/`.
3. **Test** with `npx ng test --watch=false`.
4. **Build** production bundle with `--base-href /angular101/`.
5. **SPA Fallback** copies `index.html` $\rightarrow$ `404.html` so refreshing nested routes like `/docs/4` or `/settings/security` works on GitHub Pages.
6. **Deploy** artifact to GitHub Pages (`actions/deploy-pages@v5`) on pushes and manual runs (skipped for PRs).
