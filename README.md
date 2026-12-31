# ApiLab — Angular API Integration Playground

[![CI Angular API Integration](https://github.com/KHANFAIZAN05/angular101/actions/workflows/angular-api-ci-cd.yml/badge.svg?branch=angular-api-integration)](https://github.com/KHANFAIZAN05/angular101/actions/workflows/angular-api-ci-cd.yml)

**Live Demo (ApiLab):** [https://khanfaizan05.github.io/angular101/api-integrations/](https://khanfaizan05.github.io/angular101/api-integrations/)  
**TaskLab (`main` branch):** [https://khanfaizan05.github.io/angular101/](https://khanfaizan05.github.io/angular101/)  
**RouteLab (`angular-routing` branch):** [https://khanfaizan05.github.io/angular101/routing/](https://khanfaizan05.github.io/angular101/routing/)  
**RxjsLab (`angular-rxjs` branch):** [https://khanfaizan05.github.io/angular101/rxjs/](https://khanfaizan05.github.io/angular101/rxjs/)

All deployed apps live **side by side** on GitHub Pages from the same repository without overwriting each other.

A clean, hands-on Angular 22 lab comparing **all 7 ways to fetch data in Angular** against the same API (`https://jsonplaceholder.typicode.com/posts`) with identical controls, lazy-loaded tabs, and two live functional interceptors (`authInterceptor` and `errorInterceptor`).

---

## Short Answer (Interview Cheat Sheet)

- **`GET` (read):** **`httpResource()`** *(or `rxResource()` if you need RxJS operators like `debounceTime`)*
- **`POST` / `PUT` / `PATCH` / `DELETE` (write):** **`HttpClient`** directly (`.subscribe()` with `takeUntilDestroyed()`, or `firstValueFrom()` for `async`/`await`)

> **Never** use `resource()` / `httpResource()` / `rxResource()` for `POST`, `PUT`, or `DELETE` — resources re-run automatically when signals change, on mount, or on reload, which can cause duplicate writes.

---

## Architecture

```mermaid
flowchart LR
  shell["App Shell (7 Lazy Tabs)"] --> r1["1. httpResource"]
  shell --> r2["2. rxResource + Observable"]
  shell --> r3["3. resource + Promise"]
  shell --> r4["4. HttpClient + async"]
  shell --> r5["5. HttpClient + toSignal"]
  shell --> r6["6. HttpClient + subscribe"]
  shell --> r7["7. Native fetch"]

  r1 & r2 & r4 & r5 & r6 --> hc["HttpClient"]
  hc --> auth["authInterceptor (Bearer JWT)"]
  auth --> err["errorInterceptor (404 / Network log)"]
  err --> api["REST API (jsonplaceholder.typicode.com)"]

  r3 & r7 --> native["Browser fetch() (bypasses interceptors)"]
  native --> api
```

---

## Side-by-Side Comparison

| # | Technique | Return Type | Interceptors? | Auto-Cancel Stale? | Manual `loading`/`error`? | Needs RxJS? | Best For |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| **1** | **`httpResource()`** | Signal | **Yes** | **Yes** | **No** | **No** | Default choice for reactive `GET` reads in modern Angular |
| **2** | **`rxResource()`** | Signal | **Yes** | **Yes** | **No** | Light | Reads driven by an existing Observable service or RxJS operators |
| **3** | **`resource()` + `fetch()`** | Signal | **No** | **Yes** (`abortSignal`) | **No** | **No** | Non-HTTP async Promises (third-party SDKs, IndexedDB, browser APIs) |
| **4** | **`HttpClient` + `async` pipe** | `Observable<T>` | **Yes** | With `switchMap` | **Yes** | **Yes** | Classic Angular codebases (template auto-subscribes & cleans up) |
| **5** | **`HttpClient` + `toSignal()`** | Signal | **Yes** | With `switchMap` | **Yes** | **Yes** | Bridging existing RxJS services into modern Signal templates |
| **6** | **`HttpClient` + `.subscribe()`** | `Subscription` | **Yes** | **No** *(manual)* | **Yes** | Minimal | **Mutations (`POST` / `PUT` / `PATCH` / `DELETE`)** on click/submit |
| **7** | **Native `fetch()` + `async`/`await`** | `Promise<T>` | **No** | **No** *(manual `AbortController`)* | **Yes** | **No** | Standalone calls outside Angular DI (rare in real Angular apps) |

---

## Detailed Guide: All 7 Techniques

### 1. `httpResource()` — Modern Default for `GET`
Folder: [`src/app/1-http-resource-demo/`](learn-http-lab/src/app/1-http-resource-demo/)

- **How it works:** Think of it as an **async `computed()` signal**. It runs immediately on creation, tracks any signals called inside it (`triggerError()`, `limit()`), sends a `GET` via `HttpClient` (so interceptors run), auto-cancels stale requests, and exposes `.value()`, `.isLoading()`, `.error()`, `.status()`, `.statusCode()`, and `.reload()`.
- **Example:**
  ```ts
  protected readonly posts = httpResource<Post[]>(() => {
    return this.triggerError()
      ? 'https://jsonplaceholder.typicode.com/posts/foo/999'
      : `https://jsonplaceholder.typicode.com/posts?_limit=${this.limit()}`;
  });
  ```
- **When to use:** Reactive `GET` queries in Angular 19–22+ apps.
- **Tradeoffs:** Cleanest code & zero boilerplate, but not meant for mutations (`POST`/`PUT`/`DELETE`). Returning `undefined` skips the request and keeps the status `idle`.

---

### 2. `rxResource()` + Observable — Best When RxJS Is Involved
Folder: [`src/app/2-rx-resource-demo/`](learn-http-lab/src/app/2-rx-resource-demo/)

- **How it works:** Splits reactive **dependencies** (`params`) from the **Observable factory** (`stream`). Whenever `params()` returns a new value, Angular unsubscribes from the previous Observable and subscribes to the new one.
- **Example:**
  ```ts
  protected readonly posts = rxResource<Post[], { limit: number; triggerError: boolean }>({
    params: () => ({ limit: this.limit(), triggerError: this.triggerError() }),
    stream: ({ params }) => this.api.getPosts(params.limit, params.triggerError),
  });
  ```
- **When to use:** When calling a service that returns `Observable<T>`, or when combining RxJS operators like `debounceTime()`, `map()`, or `retry()`.
- **Tradeoffs:** Slightly more verbose than `httpResource()`, but gives you full RxJS power while keeping Signal-based `.value()` / `.isLoading()` / `.error()` states.

---

### 3. `resource()` + Promise (`fetch`) — Non-`HttpClient` Async Work
Folder: [`src/app/3-resource-demo/`](learn-http-lab/src/app/3-resource-demo/)

- **How it works:** Same reactive signal wrapper as `rxResource()`, except its `loader` returns a **`Promise<T>`** and receives an **`abortSignal`** you pass to `fetch()` (or any cancellable async API).
- **Example:**
  ```ts
  protected readonly posts = resource<Post[], { limit: number; triggerError: boolean }>({
    params: () => ({ limit: this.limit(), triggerError: this.triggerError() }),
    loader: async ({ params, abortSignal }) => {
      const res = await fetch(postsUrl(params.limit, params.triggerError), { signal: abortSignal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return (await res.json()) as Post[];
    },
  });
  ```
- **When to use:** Third-party Promise SDKs, IndexedDB, Cache API, or non-`HttpClient` async reads.
- **Tradeoffs:** **Bypasses Angular interceptors** (no `Authorization` header, no global error handler) and you must manually check `if (!res.ok)`.

---

### 4. `HttpClient` + `async` Pipe — Classic Angular Pattern
Folder: [`src/app/4-http-async-demo/`](learn-http-lab/src/app/4-http-async-demo/)

- **How it works:** Builds an `Observable<Post[]>` using `switchMap` + `catchError` and lets the template subscribe with `list$ | async`. Angular automatically unsubscribes when the component is destroyed.
- **Example:**
  ```html
  @if (list$ | async; as posts) {
    @for (post of posts; track post.id) {
      <li>#{{ post.id }} {{ post.title }}</li>
    }
  }
  ```
- **When to use:** Existing/enterprise Angular codebases built before Signals and `httpResource`.
- **Tradeoffs:** Full interceptor & RxJS support, battle-tested, but requires `AsyncPipe` import and manual `loading` / `error` signals.

---

### 5. `HttpClient` + `toSignal()` — RxJS-to-Signals Bridge
Folder: [`src/app/5-http-to-signal-demo/`](learn-http-lab/src/app/5-http-to-signal-demo/)

- **How it works:** Subscribes to an RxJS pipeline (`toObservable` $\rightarrow$ `switchMap` $\rightarrow$ `catchError`) and exposes the latest emission as a **Signal** (`posts()`), auto-unsubscribing when the component is destroyed.
- **Example:**
  ```ts
  protected readonly posts = toSignal(
    toObservable(this.params).pipe(
      switchMap((p) => this.api.getPosts(p.limit, p.triggerError).pipe(
        catchError(() => of([])),
      )),
    ),
    { initialValue: [] },
  );
  ```
- **When to use:** Modernizing an app that already has RxJS services so templates stay pure Signal reads (`posts()`) with no `async` pipe.
- **Tradeoffs:** Clean templates + full RxJS control, though you still manage `loading` and `error` state manually.

---

### 6. `HttpClient` + `.subscribe()` — Imperative Actions & Mutations
Folder: [`src/app/6-http-subscribe-demo/`](learn-http-lab/src/app/6-http-subscribe-demo/)

- **How it works:** Calls `.subscribe({ next, error })` directly inside a method when the user triggers an action. Guarded with `takeUntilDestroyed(this.destroyRef)` to cancel slow in-flight requests on destroy.
- **Example (Mutation `POST`):**
  ```ts
  this.http.post<Post>('https://jsonplaceholder.typicode.com/posts', body)
    .pipe(takeUntilDestroyed(this.destroyRef))
    .subscribe({
      next: (created) => this.saved.set(created),
      error: (err) => this.error.set(err.message),
    });
  ```
- **When to use:** **`POST`, `PUT`, `PATCH`, and `DELETE`** triggered by button clicks or form submits.
- **Tradeoffs:** Best fit for writes/mutations. For `GET` reads, it's more boilerplate than `httpResource` and does **not** automatically cancel stale overlapping requests unless you manage them yourself.

---

### 7. Native `fetch()` + `async` / `await` — Pure Browser API
Folder: [`src/app/7-fetch-await-demo/`](learn-http-lab/src/app/7-fetch-await-demo/)

- **How it works:** Uses standard browser `fetch()` with `try` / `catch` / `finally`, manual `AbortController` to cancel previous requests, and `ngOnDestroy()` cleanup.
- **Example:**
  ```ts
  const res = await fetch(url, { signal: controller.signal });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  this.posts.set(await res.json());
  ```
- **When to use:** Rare in Angular — mainly for isolated calls outside Angular DI where you deliberately want zero Angular HTTP involvement.
- **Tradeoffs:** **Most boilerplate**, **bypasses interceptors**, no automatic error handling on 4xx/5xx, and manual abort/cleanup required.

---

## Functional Interceptors & Key Gotchas

Configured in [`app.config.ts`](learn-http-lab/src/app/app.config.ts):

```ts
provideHttpClient(withInterceptors([authInterceptor, errorInterceptor]))
```

1. **Verify in DevTools:**
   - **Tabs 1, 2, 4, 5, 6** send `Authorization: Bearer demo-keycloak-jwt` (from `authInterceptor`) and log `HTTP error: 404` in the Console (from `errorInterceptor`).
   - **Tabs 3 & 7** bypass both interceptors because they use native `fetch()`.
2. **Execution order:** Requests run left $\rightarrow$ right (`auth` $\rightarrow$ `error`); responses/errors run right $\rightarrow$ left (`error` $\rightarrow$ `auth`).
3. **Immutability:** `HttpRequest`, `HttpHeaders`, and `HttpParams` are immutable — always use `req.clone(...)` and reassign `params = params.set(...)`.
4. **Never read `.value()` on an errored resource:** Always guard with `@if (posts.error()) ... @else if (posts.hasValue()) ...` because reading `.value()` in an error state throws.
5. **Cold Observables:** `HttpClient` Observables don't execute until subscribed and emit once before completing.

---

## Project Structure

```text
.
├── .github/workflows/
│   └── angular-api-ci-cd.yml             # CI test, build (/api-integrations/) & trigger deploy
├── .gitignore                            # Recursive ignores for node_modules/, dist/, .angular/, .vs/
├── README.md
└── learn-http-lab/
    ├── angular.json
    ├── package.json
    ├── tsconfig.json                     # noImplicitOverride: false for rxjs@7.8.2 + TS 6.0.3
    └── src/
        ├── index.html                    # SPA deep-link restore script & Nunito / Varela Round fonts
        ├── styles.css                    # Shared matte dark theme
        └── app/
            ├── app.config.ts             # provideRouter + provideHttpClient(withInterceptors(...))
            ├── app.routes.ts             # 7 lazy-loaded demo routes
            ├── app.spec.ts               # Vitest unit tests
            ├── app.ts / .html / .css     # ApiLab topbar & 7-tab navigation shell
            ├── models/post.model.ts      # Shared Post interface
            ├── services/post-api.service.ts # Shared postsUrl() + HttpClient service
            ├── interceptors/
            │   ├── auth-interceptor.ts   # Clones request with Bearer JWT header
            │   └── error-interceptor.ts  # Logs network & HTTP status errors
            ├── 1-http-resource-demo/
            ├── 2-rx-resource-demo/
            ├── 3-resource-demo/
            ├── 4-http-async-demo/
            ├── 5-http-to-signal-demo/
            ├── 6-http-subscribe-demo/
            └── 7-fetch-await-demo/
```

---

## Local Development, Testing & Building

```bash
cd learn-http-lab
npm install

# Dev server (http://localhost:4200/)
npm start

# Unit tests (Vitest)
npx ng test --watch=false

# Production build for GitHub Pages subpath
npx ng build --configuration production --base-href /angular101/api-integrations/
```

---

## CI/CD Pipeline

1. Pushing to `angular-api-integration` runs [`.github/workflows/angular-api-ci-cd.yml`](.github/workflows/angular-api-ci-cd.yml): `npm ci`, `ng test --watch=false`, and `ng build --configuration production --base-href /angular101/api-integrations/`.
2. Once green, it automatically triggers `main`'s combined `deploy.yml` workflow, publishing all live apps together:

| Branch | App | Live URL |
| :--- | :--- | :--- |
| **`main`** | **TaskLab** | [https://khanfaizan05.github.io/angular101/](https://khanfaizan05.github.io/angular101/) |
| **`angular-routing`** | **RouteLab** | [https://khanfaizan05.github.io/angular101/routing/](https://khanfaizan05.github.io/angular101/routing/) |
| **`angular-rxjs`** | **RxjsLab** | [https://khanfaizan05.github.io/angular101/rxjs/](https://khanfaizan05.github.io/angular101/rxjs/) |
| **`angular-api-integration`** | **ApiLab** | [https://khanfaizan05.github.io/angular101/api-integrations/](https://khanfaizan05.github.io/angular101/api-integrations/) |
| **`angular-forms`** | **FormLab** | *(branch app under `learn-angular-forms/`)* |
