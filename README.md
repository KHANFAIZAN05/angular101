# ApiLab — Angular API Integration Playground

**TaskLab (`main` branch):** [https://khanfaizan05.github.io/angular101/](https://khanfaizan05.github.io/angular101/)  
**RouteLab (`angular-routing` branch):** [https://khanfaizan05.github.io/angular101/routing/](https://khanfaizan05.github.io/angular101/routing/)  
**RxjsLab (`angular-rxjs` branch):** [https://khanfaizan05.github.io/angular101/rxjs/](https://khanfaizan05.github.io/angular101/rxjs/)  
**FormLab (`angular-forms` branch):** *(branch app under `learn-angular-forms/`)*

A clean orphan branch **`angular-api-integration`** ready for building **ApiLab** — Angular `HttpClient`, typed API integration, functional HTTP interceptors, error handling, loading/retry states, and real backend connectivity (e.g., ASP.NET Core Web API).

---

## Planned Architecture

```mermaid
flowchart LR
  ui["Angular Components (Signals / rxResource)"] --> svc["API Service (HttpClient)"]
  svc --> int1["Functional Interceptor (Auth Header)"]
  int1 --> int2["Functional Interceptor (Error Handling / Logging)"]
  int2 --> api["REST API (ASP.NET Core / Public API)"]
```

---

## Core Concepts to Cover

- **`provideHttpClient(withInterceptors([...]))`** — modern standalone HTTP setup in `app.config.ts` (replacing legacy `HttpClientModule`)
- **Typed CRUD Requests** — `get<T>()`, `post<T>()`, `put<T>()`, `patch<T>()`, `delete<T>()` with TypeScript DTO interfaces
- **Functional Interceptors (`HttpInterceptorFn`)** — attach `Authorization: Bearer <token>`, trace headers, and handle `401`/`500` errors centrally
- **Query Params (`HttpParams`)** — safe typed filtering, sorting, and pagination
- **Error Handling & Retry** — `HttpErrorResponse`, `ProblemDetails` parsing, `catchError`, and `rxResource()` `.error()` / `.reload()`
- **Environment Config** — separating local API (`http://localhost:...`) and production API base URLs
- **CORS & Auth (with .NET API)** — configuring `AddCors()` in ASP.NET Core for `http://localhost:4200` and `https://khanfaizan05.github.io`

---

## Repository Branches

| Branch | App | Focus | Live URL |
| :--- | :--- | :--- | :--- |
| **`main`** | **TaskLab** | Components, signals, DI, pipes, directives | [Live](https://khanfaizan05.github.io/angular101/) |
| **`angular-routing`** | **RouteLab** | Lazy routes, query params, nested outlets, `canMatch` guards | [Live](https://khanfaizan05.github.io/angular101/routing/) |
| **`angular-rxjs`** | **RxjsLab** | RxJS, Observables, `debounceTime`, `timer`, `rxResource()` | [Live](https://khanfaizan05.github.io/angular101/rxjs/) |
| **`angular-forms`** | **FormLab** | Template-driven, reactive, and signal forms | *(branch only)* |
| **`angular-api-integration`** | **ApiLab** | `HttpClient`, interceptors, CRUD, error handling | *(in progress)* |

---

## Setup Next

Scaffold the Angular project inside this branch (for example `ng new learn-angular-api`), then wire up:
1. `provideHttpClient(withInterceptors([...]))`
2. Typed models + API service
3. Uniform matte dark/light theme (matching **TaskLab**, **RouteLab**, **FormLab**, and **RxjsLab**)
4. Unit tests (`ng test --watch=false`) and GitHub Pages CI/CD under `/angular101/api/`
