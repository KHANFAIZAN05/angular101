# RxjsLab — Angular RxJS & Observables Playground

[![CI Angular RxJS](https://github.com/KHANFAIZAN05/angular101/actions/workflows/angular-rxjs-ci-cd.yml/badge.svg?branch=angular-rxjs)](https://github.com/KHANFAIZAN05/angular101/actions/workflows/angular-rxjs-ci-cd.yml)

**Live Demo (RxjsLab):** [https://khanfaizan05.github.io/angular101/rxjs/](https://khanfaizan05.github.io/angular101/rxjs/)  
**TaskLab (`main` branch):** [https://khanfaizan05.github.io/angular101/](https://khanfaizan05.github.io/angular101/)  
**RouteLab (`angular-routing` branch):** [https://khanfaizan05.github.io/angular101/routing/](https://khanfaizan05.github.io/angular101/routing/)

All deployed apps live **side by side** on GitHub Pages from the same repository without overwriting each other.

A focused Angular 22 **Doc Search Workbench** on the orphan `angular-rxjs` branch demonstrating real-world **RxJS**, **Observables**, **debouncing**, **cancellation**, **error recovery**, and **Angular's modern `rxResource()`** inside the shared matte dark theme.

---

## How It Works (Architecture Flow)

```mermaid
flowchart LR
  q["query signal (ngModel)"] -->|"toObservable()"| deb["debounceTime(350)"]
  deb -->|"toSignal()"| dq["debouncedQuery"]

  dq --> params["rxResource params()"]
  cat["category signal"] --> params
  st["status signal"] --> params

  params -->|"q length === 0 or >= 2"| stream["DocSearch.search(filters, simulateError)"]
  params -->|"q length === 1"| skip["undefined (skip API call)"]

  stream --> rx["timer(900) → map(filterDocs / throw)"]
  rx -->|"success"| val["searchResource.value()"]
  rx -->|"in-flight"| load["searchResource.isLoading()"]
  rx -->|"error"| err["searchResource.error()"]
```

### Step-by-Step Lifecycle
1. **User types or changes a filter:** Two-way `[(ngModel)]` updates `query`, `category`, or `status` signals.
2. **Debounce text only:** `query` passes through `toObservable` $\rightarrow$ `debounceTime(350)` $\rightarrow$ `toSignal` so rapid typing doesn't spam requests, while dropdown changes react immediately.
3. **Guard 1-character queries:** `rxResource`'s `params()` returns `undefined` when a trimmed query has length `1`, skipping unnecessary searches.
4. **Automatic cancellation:** When `params()` changes while a 900ms search is still running, `rxResource` unsubscribes from the old Observable, which cancels the previous `timer(900)` automatically — stale results never overwrite newer ones.
5. **Simulated async API:** `DocSearch.search()` uses `timer(900).pipe(map(...))` to simulate network latency, filter by title/summary/category/status, or throw an error when **Simulate API error** is checked.
6. **Clean UI states:** `searchResource.isLoading()` toggles the pulsing **`Searching...`** badge, `searchResource.error()` displays an alert banner (and recovers automatically on the next filter change), and `searchResource.value()` renders the matching document cards.

---

## C# / .NET Mental Model

```csharp
async Task<List<DocItem>> SearchAsync(SearchFilters filters, bool simulateError, CancellationToken ct)
{
    await Task.Delay(900, ct); // timer(900) — cancelled automatically if unsubscribed early!
    if (simulateError)
        throw new Exception("Simulated 500 from search API");

    return FilterDocs(filters);
}
```

In a production app calling an ASP.NET Core API, `timer(900).pipe(map(...))` is replaced directly by:

```ts
return this.http.get<DocItem[]>('/api/docs', { params: { ...filters } });
```

---

## Angular & RxJS Concepts Covered

| Concept | Where It Lives | How It Works |
| :--- | :--- | :--- |
| **Modern `rxResource()`** | [`app.ts`](doc-search-workbench/src/app/app.ts) | Connects reactive `params()` signals to an Observable `stream`, providing `value()`, `isLoading()`, `error()`, and automatic cancellation/cleanup. |
| **Signal $\leftrightarrow$ RxJS Interop** | [`app.ts`](doc-search-workbench/src/app/app.ts) | Uses `toObservable()` + `debounceTime(350)` + `toSignal()` to debounce only the search input before feeding `rxResource`. |
| **Lazy Observables & `timer()`** | [`doc-search.ts`](doc-search-workbench/src/app/docs/doc-search.ts) | Returns a cold `Observable<DocItem[]>` using `timer(900).pipe(map(...))` that auto-cancels on unsubscribe and auto-completes after emitting. |
| **Error Handling & Recovery** | [`doc-search.ts`](doc-search-workbench/src/app/docs/doc-search.ts), [`app.html`](doc-search-workbench/src/app/app.html) | Throwing inside `map()` surfaces in `searchResource.error()` without breaking future searches when filters change. |
| **Typed Models & Readonly Signals** | [`doc.model.ts`](doc-search-workbench/src/app/docs/doc.model.ts), [`doc-search.ts`](doc-search-workbench/src/app/docs/doc-search.ts) | Strong union types (`DocCategory`, `DocStatus`) and `this._catalog.asReadonly()` protect catalog state. |
| **Shared Matte Theme** | [`styles.css`](doc-search-workbench/src/styles.css), [`index.html`](doc-search-workbench/src/index.html) | Matches **TaskLab**, **RouteLab**, and **FormLab** (`#252627`, `#2d2e2f`, `#1b78a0`, `#34b4e4`, `Nunito` + `Varela Round`). |

---

## Project Structure

```text
.
├── .github/workflows/
│   └── angular-rxjs-ci-cd.yml        # CI test, build (/rxjs/) & trigger combined deploy
├── .gitignore                        # Recursive ignores for node_modules/, dist/, .angular/, .vs/
├── README.md
└── doc-search-workbench/
    ├── angular.json
    ├── package.json
    └── src/
        ├── index.html                # Title & Nunito / Varela Round fonts
        ├── main.ts                   # Application bootstrap
        ├── styles.css                # Shared matte dark theme & status pill styles
        └── app/
            ├── app.config.ts         # Application providers
            ├── app.spec.ts           # Vitest unit tests
            ├── app.ts                # Signals, debounceTime(350), rxResource()
            ├── app.html              # RxjsLab topbar, filters, error banner & results list
            └── docs/
                ├── doc.model.ts      # DocCategory, DocStatus, DocItem types
                └── doc-search.ts     # DocSearch service (timer + map + filterDocs)
```

---

## Local Development

```bash
cd doc-search-workbench
npm install
npm start
```

Open `http://localhost:4200/` (reloads automatically on save).

## Testing & Building

```bash
cd doc-search-workbench

# Run unit tests (Vitest)
npx ng test --watch=false

# Production build
npx ng build --configuration production

# Production build for GitHub Pages subpath
npx ng build --configuration production --base-href /angular101/rxjs/
```

---

## CI/CD Pipeline

The workflow in [`.github/workflows/angular-rxjs-ci-cd.yml`](.github/workflows/angular-rxjs-ci-cd.yml) runs on every push or pull request to `angular-rxjs` (and manual `workflow_dispatch`):

1. **Checkout** repository (`actions/checkout@v7`) and setup **Node 24** with npm cache (`actions/setup-node@v7`).
2. **Install** locked dependencies with `npm ci` inside `doc-search-workbench/`.
3. **Test** with `npx ng test --watch=false`.
4. **Build** production bundle with `--base-href /angular101/rxjs/`.
5. **Trigger Deploy** dispatches `main`'s combined `deploy.yml` workflow so **TaskLab (`/`)**, **RouteLab (`/routing/`)**, and **RxjsLab (`/rxjs/`)** are published together to GitHub Pages.

---

## Repository Branches

| Branch | App | Live URL |
| :--- | :--- | :--- |
| **`main`** | **TaskLab** | [https://khanfaizan05.github.io/angular101/](https://khanfaizan05.github.io/angular101/) |
| **`angular-routing`** | **RouteLab** | [https://khanfaizan05.github.io/angular101/routing/](https://khanfaizan05.github.io/angular101/routing/) |
| **`angular-rxjs`** | **RxjsLab** | [https://khanfaizan05.github.io/angular101/rxjs/](https://khanfaizan05.github.io/angular101/rxjs/) |
| **`angular-forms`** | **FormLab** | *(local/branch app under `learn-angular-forms/`)* |
