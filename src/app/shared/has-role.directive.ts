import { Directive, effect, inject, input, TemplateRef, untracked, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appHasRole]',
})
export class HasRoleDirective {

  // Injects the TemplateRef and ViewContainerRef to manage the view
  private readonly templateRef = inject<TemplateRef<unknown>>(TemplateRef);
  private readonly viewContainerRef = inject(ViewContainerRef);

  // 2. Match the microsyntax bindings (accepts a single role or a list of roles)
  readonly appHasRole = input.required<string | readonly string[]>();
  readonly appHasRoleCurrent = input.required<string>();
  // 3. Constructor sets up the effect to manage view based on role
  constructor() {

    // 3. Re-run whenever either role signal changes
    effect(() => {
      const required = this.appHasRole();
      const current = this.appHasRoleCurrent();
      const allowed = Array.isArray(required)
        ? required.includes(current)
        : required === current;

      // Prevent reads inside the created view from re-triggering this effect
      untracked(() => {
       // Update the view based on whether the current role is allowed
        if (allowed && this.viewContainerRef.length === 0) {
          this.viewContainerRef.createEmbeddedView(this.templateRef);
        }
        // Remove the view if the current role is not allowed
        else if (!allowed && this.viewContainerRef.length > 0) {
          this.viewContainerRef.clear();
        }
      });
    });
  }
}
