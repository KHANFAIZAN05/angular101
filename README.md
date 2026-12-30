# FormLab — Angular Forms Playground

**TaskLab (`main` branch):** [https://khanfaizan05.github.io/angular101/](https://khanfaizan05.github.io/angular101/)  
**RouteLab (`angular-routing` branch):** [https://khanfaizan05.github.io/angular101/routing/](https://khanfaizan05.github.io/angular101/routing/)  
**Branch:** `angular-forms` (standalone Angular 22 app under `learn-angular-forms/`)

A focused Angular 22 application on the orphan `angular-forms` branch comparing **all three Angular form paradigms** side by side with the same fields, validation rules, live state pills, and matte dark/light theme:

1. **Template-Driven Forms** (`FormsModule` + `[(ngModel)]`)
2. **Reactive Forms** (`ReactiveFormsModule` + `FormGroup` / `FormControl` + `Validators`)
3. **Signal Forms** (`@angular/forms/signals` + `form()`, `[formRoot]`, `[formField]`)

---

## Architecture Comparison

```mermaid
flowchart TB
  app["App (FormLab Topbar + Theme)"] --> router["Lazy Routes (app.routes.ts)"]

  router -->|"/template"| td["TemplateForm"]
  router -->|"/reactive"| rf["ReactiveForm"]
  router -->|"/signal"| sf["SignalForm"]

  td --> tdFlow["FormsModule · ngForm · ngModel · HTML validators"]
  rf --> rfFlow["ReactiveFormsModule · FormGroup · nonNullable FormControl · Validators"]
  sf --> sfFlow["@angular/forms/signals · signal model · schema validation · submission action"]
```

---

## Side-by-Side Comparison

| Feature | 1. Template-Driven | 2. Reactive | 3. Signal Forms |
| :--- | :--- | :--- | :--- |
| **Imports** | `FormsModule` | `ReactiveFormsModule` | `FormRoot`, `FormField` (`@angular/forms/signals`) |
| **State Model** | Plain object (`user = { name: '', email: '' }`) | `FormGroup` with `nonNullable: true` `FormControl`s | `signal({ name: '', email: '' })` wrapped by `form()` |
| **Template Binding** | `[(ngModel)]="user.name"` + `#nameCtrl="ngModel"` | `[formGroup]="userForm"` + `formControlName="name"` | `[formRoot]="userForm"` + `[formField]="userForm.name"` |
| **Validation** | HTML attributes (`required`, `email`) | TypeScript `Validators.required`, `Validators.email` | Schema callbacks: `required(path, { message })`, `email(path, { message })` |
| **Error Rendering** | `@if (ctrl.hasError('required'))` | `@if (ctrl.hasError('required'))` | `@for (error of userForm.name().errors(); track error)` |
| **State Reading** | `ctrl.touched`, `ctrl.dirty`, `ctrl.valid` | `ctrl.touched`, `ctrl.dirty`, `ctrl.valid` | `field().touched()`, `field().dirty()`, `field().valid()` (signals) |
| **Submit Handling** | `(ngSubmit)="onSubmit(f)"` + `markAllAsTouched()` | `(ngSubmit)="onSubmit()"` + `markAllAsTouched()` | Built-in `submission.action` + `submitting()` signal |
| **Reset** | `form.resetForm({ name: '', email: '' })` | `this.userForm.reset()` (resets to initial `''` because `nonNullable`) | `field().reset({ name: '', email: '' })` |
| **Best Fit** | Small, simple forms | Complex enterprise forms, dynamic arrays, unit testing | Modern signal-first Angular apps with declarative schemas |

---

## Angular Concepts Covered

| Concept | Where It Lives | How It Works |
| :--- | :--- | :--- |
| **Lazy Route Navigation** | [`app.routes.ts`](learn-angular-forms/src/app/app.routes.ts), [`app.ts`](learn-angular-forms/src/app/app.ts), [`app.html`](learn-angular-forms/src/app/app.html) | Uses `loadComponent` for `/template`, `/reactive`, and `/signal` with `routerLink`, `routerLinkActive`, and `ariaCurrentWhenActive="page"`. |
| **Template-Driven Forms** | [`template-form.ts`](learn-angular-forms/src/app/template-form/template-form.ts), [`template-form.html`](learn-angular-forms/src/app/template-form/template-form.html) | Two-way `[(ngModel)]` binding, template reference variables (`#f="ngForm"`, `#nameCtrl="ngModel"`), HTML5 validation attributes, and `novalidate` for custom error UI. |
| **Typed Reactive Forms** | [`reactive-form.ts`](learn-angular-forms/src/app/reactive-form/reactive-form.ts), [`reactive-form.html`](learn-angular-forms/src/app/reactive-form/reactive-form.html) | Strictly typed `FormGroup` with `nonNullable: true` `FormControl`s, `Validators`, `markAllAsTouched()`, and `getRawValue()`. |
| **Signal Forms (`@angular/forms/signals`)** | [`signal-form.ts`](learn-angular-forms/src/app/signal-form/signal-form.ts), [`signal-form.html`](learn-angular-forms/src/app/signal-form/signal-form.html) | Signal-backed `userModel`, declarative schema validation messages (`required`, `email`), async `submission.action`, and reactive `submitting()` button state. |
| **Live Form Control State Pills** | All 3 form templates + [`styles.css`](learn-angular-forms/src/styles.css) | Color-coded pills tracking `Touched`, `Dirty`, and `Valid`/`Invalid` live, plus red border styling via `.ng-touched.ng-invalid`. |
| **Matte Dark/Light Theme** | [`styles.css`](learn-angular-forms/src/styles.css), [`index.html`](learn-angular-forms/src/index.html) | Shares the exact matte palette (`#252627` / `#2d2e2f` / `#1b78a0` / `#34b4e4`), `Nunito` + `Varela Round` fonts, and pre-paint `localStorage` toggle (`lf-theme`). |

---

## Project Structure

```text
.
├── .gitignore                        # Recursive ignores for node_modules/, dist/, .angular/, .vs/
├── README.md
└── learn-angular-forms/
    ├── angular.json
    ├── package.json
    └── src/
        ├── index.html                # Pre-paint theme script & Nunito / Varela Round fonts
        ├── main.ts                   # Application bootstrap
        ├── styles.css                # Shared matte dark/light theme & state pill styles
        └── app/
            ├── app.config.ts         # provideRouter(routes)
            ├── app.routes.ts         # Lazy routes for /template, /reactive, /signal
            ├── app.spec.ts           # Unit tests (Vitest)
            ├── app.ts / .html /.css  # FormLab topbar, nav links & theme toggle
            ├── template-form/        # 1. Template-Driven Form (FormsModule)
            ├── reactive-form/        # 2. Reactive Form (ReactiveFormsModule)
            └── signal-form/          # 3. Signal Form (@angular/forms/signals)
```

---

## Local Development

```bash
cd learn-angular-forms
npm install
npm start
```

Open `http://localhost:4200/` (redirects to `/template` and reloads automatically on save).

## Building & Testing

```bash
cd learn-angular-forms

# Production build
npx ng build --configuration production

# Development build
npx ng build --configuration development

# Run unit tests (Vitest)
npx ng test --watch=false
```

---

## Repository Branches

| Branch | App | Focus |
| :--- | :--- | :--- |
| **`main`** | **TaskLab** | Fundamentals: components, signals, services/DI, pipes, directives |
| **`angular-routing`** | **RouteLab** | Routing: lazy loading, query params, nested outlets, `canMatch` guards |
| **`angular-forms`** | **FormLab** | Forms: template-driven, reactive, and signal forms |
