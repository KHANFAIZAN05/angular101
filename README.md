# TaskLab — Angular Fundamentals Playground

[![Deploy to GitHub Pages](https://github.com/KHANFAIZAN05/angular101/actions/workflows/deploy.yml/badge.svg?branch=main)](https://github.com/KHANFAIZAN05/angular101/actions/workflows/deploy.yml)

**Live Demo (TaskLab):** [https://khanfaizan05.github.io/angular101/](https://khanfaizan05.github.io/angular101/)  
**RouteLab (`angular-routing` branch):** [https://khanfaizan05.github.io/angular101/routing/](https://khanfaizan05.github.io/angular101/routing/)  
**RxjsLab (`angular-rxjs` branch):** [https://khanfaizan05.github.io/angular101/rxjs/](https://khanfaizan05.github.io/angular101/rxjs/)  
**ApiLab (`angular-api-integration` branch):** [https://khanfaizan05.github.io/angular101/api-integrations/](https://khanfaizan05.github.io/angular101/api-integrations/)

All four apps are deployed **side by side** on GitHub Pages from the same repository without overwriting each other.

A focused Angular 22 application on the `main` branch covering core Angular fundamentals — standalone components, signals, services & DI, custom pipes, attribute & structural directives, event/property bindings, control flow, and a matte dark/light UI theme.

---

## Component & Data Flow Architecture

```mermaid
flowchart LR
  app["App (Topbar + Theme)"] --> taskCard["TaskCard (tasks.ts)"]
  taskCard -->|"userRole signal"| roleMenu["Role Dropdown (viewer / editor / admin)"]
  taskCard --> addTask["AddTask (appAutoFocus)"]
  taskCard -->|"[userRole]"| listTasks["ListTasks (appHighlight)"]

  addTask -->|"(taskAdded)"| taskCard
  taskCard -->|"inject()"| taskSvc["TaskService (signals)"]
  listTasks -->|"inject()"| taskSvc

  listTasks --> pipes["TitleCase · Date · TaskStatus | uppercase"]
  taskCard --> hasRoleAdmin["*appHasRole='admin' (Clear Tasks)"]
  listTasks --> hasRoleRemove["*appHasRole=['editor','admin'] (Remove)"]
```

---

## Angular Concepts Covered

| Concept | Where It Lives | How It Works |
| :--- | :--- | :--- |
| **Standalone Components** | [`app.ts`](src/app/app.ts), [`tasks.ts`](src/app/tasks/tasks.ts), [`add-task.ts`](src/app/tasks/AddTask/add-task.ts), [`list-tasks.ts`](src/app/tasks/ListTasks/list-tasks.ts) | Every component declares its own `imports` array directly (no `NgModule` boilerplate). |
| **Signals & Computed State** | [`task.service.ts`](src/app/tasks/task.service.ts), [`tasks.ts`](src/app/tasks/tasks.ts) | Reactive state using `signal()`, `asReadonly()`, `computed()`, and immutable `.update()` operations. |
| **Dependency Injection (`inject()`)** | [`tasks.ts`](src/app/tasks/tasks.ts), [`list-tasks.ts`](src/app/tasks/ListTasks/list-tasks.ts) | Shares the root `TaskService` instance cleanly across parent and child components via `inject()`. |
| **Component Inputs & Outputs** | [`add-task.ts`](src/app/tasks/AddTask/add-task.ts), [`list-tasks.ts`](src/app/tasks/ListTasks/list-tasks.ts) | Uses modern signal APIs: `output<string>()` (`taskAdded`) and `input<string>('viewer')` (`userRole`). |
| **Built-in Control Flow** | [`tasks.html`](src/app/tasks/tasks.html), [`list-tasks.html`](src/app/tasks/ListTasks/list-tasks.html) | Uses `@if`, `@else`, and `@for (...; track item.id)` for efficient keyed DOM updates. |
| **Custom Pipe & Pipe Chaining** | [`task-status.pipe.ts`](src/app/tasks/task-status.pipe.ts), [`list-tasks.html`](src/app/tasks/ListTasks/list-tasks.html) | Pure pipe mapping `completed: boolean` $\rightarrow$ `'Done'`/`'Open'`, chained with `UpperCasePipe` (`item.completed \| taskStatus \| uppercase`) alongside `TitleCasePipe` and `DatePipe`. |
| **Attribute Directive (`host` metadata)** | [`highlight.directive.ts`](src/app/shared/highlight.directive.ts) | Uses `host` listeners (`mouseenter`/`mouseleave`), `input()`, and `signal()` to dynamically highlight row borders by task status. |
| **Render Lifecycle Hook** | [`appAutoFocus.ts`](src/app/shared/appAutoFocus.ts) | Demonstrates `ElementRef` injection and Angular render hooks to focus the task input. |
| **Structural Directive (`*appHasRole`)** | [`has-role.directive.ts`](src/app/shared/has-role.directive.ts) | Uses `TemplateRef`, `ViewContainerRef`, `effect()`, and `untracked()` to conditionally render controls for either a single role or a role list. |
| **Class Binding & Accessibility** | [`list-tasks.html`](src/app/tasks/ListTasks/list-tasks.html), [`tasks.html`](src/app/tasks/tasks.html) | Uses `[class.foo]="expr"`, semantic `<time>`, `aria-pressed`, `aria-expanded`, `role="listbox"` / `role="option"`, and keyboard `Escape` handling. |
| **Matte Dark/Light Theme** | [`styles.css`](src/styles.css), [`index.html`](src/index.html) | CSS custom-property theme tokens with a pre-paint `localStorage` script and instant toggle button (Nunito + Varela Round fonts). |

---

## Role Permissions

| Role | View & Add Tasks | Toggle Status | Remove Task | Clear All Tasks |
| :--- | :---: | :---: | :---: | :---: |
| **Viewer** | Yes | Yes | Hidden | Hidden |
| **Editor** | Yes | Yes | Visible | Hidden |
| **Admin** | Yes | Yes | Visible | Visible |

> **Note:** Structural directives control UI visibility only — in production apps, always enforce authorization on the backend API.

---

## Project Structure

```text
.
├── .github/workflows/
│   └── deploy.yml                    # Combined build & GitHub Pages deploy (/, /routing/, /rxjs/, /api-integrations/)
├── README.md
├── angular.json
├── package.json
└── src/
    ├── index.html                    # Pre-paint theme script & Nunito / Varela Round fonts
    ├── main.ts                       # Application bootstrap
    ├── styles.css                    # Shared matte dark/light theme tokens & components
    └── app/
        ├── app.config.ts             # Application providers
        ├── app.routes.ts             # Root route configuration
        ├── app.spec.ts               # Unit tests (Vitest)
        ├── app.ts / .html / .css     # Sticky topbar shell & theme toggle
        ├── shared/
        │   ├── appAutoFocus.ts       # Auto-focus attribute directive
        │   ├── has-role.directive.ts # Structural RBAC directive (*appHasRole)
        │   └── highlight.directive.ts# Hover border highlight directive ([appHighlight])
        └── tasks/
            ├── TaskModel.ts          # Task interface (id, title, completed, createdAt)
            ├── task.service.ts       # Signal-based task store (add, toggle, remove, clear)
            ├── task-status.pipe.ts   # Custom pure pipe (taskStatus)
            ├── tasks.ts / .html /.css# TaskCard container & custom role dropdown
            ├── AddTask/              # Task input & emit button
            └── ListTasks/            # Task rows, status toggle pill, date subtitle & pipes
```

---

## Local Development

```bash
npm install
npm start
```

Open `http://localhost:4200/` (reloads automatically on save).

## Testing & Building

```bash
# Run unit tests (Vitest)
npx ng test --watch=false

# Production build
npx ng build --configuration production

# Production build for GitHub Pages base path
npx ng build --configuration production --base-href /angular101/
```

---

## CI/CD Pipeline

The workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) runs on every push to `main` (and when dispatched by branch CI workflows or manually via `workflow_dispatch`):

1. **Checkout** `main` (TaskLab), `angular-routing` (RouteLab), `angular-rxjs` (RxjsLab), and `angular-api-integration` (ApiLab).
2. **Setup Node 24** (`actions/setup-node@v7`) with npm caching.
3. **Install & Build TaskLab** at root (`--base-href /angular101/`).
4. **Install, Test & Build RouteLab** inside `_angular-routing/learn-angular-routing` (`--base-href /angular101/routing/`).
5. **Install, Test & Build RxjsLab** inside `_angular-rxjs/doc-search-workbench` (`--base-href /angular101/rxjs/`).
6. **Install, Test & Build ApiLab** inside `_angular-api-integration/learn-http-lab` (`--base-href /angular101/api-integrations/`).
7. **Combine & SPA Fallback** copies TaskLab to `_site/`, RouteLab to `_site/routing/`, RxjsLab to `_site/rxjs/`, ApiLab to `_site/api-integrations/`, and builds a smart root `404.html` that routes `/angular101/routing/*` and `/angular101/api-integrations/*` deep links back into their respective apps.
8. **Deploy** the single combined artifact to GitHub Pages (`actions/deploy-pages@v5`).
