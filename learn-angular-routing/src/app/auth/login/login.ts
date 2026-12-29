import { Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService, type UserRole } from '../auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
})
export class Login {
  protected readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly returnUrl = input<string | undefined>();

  signInAs(role: UserRole): void {
    this.auth.setRole(role);
    this.router.navigateByUrl(this.safeReturnUrl());
  }

  private safeReturnUrl(): string {
    const raw = this.returnUrl();
    // Guard against external or protocol-relative redirects like "//example.com"
    return raw && raw.startsWith('/') && !raw.startsWith('//') ? raw : '/home';
  }
}