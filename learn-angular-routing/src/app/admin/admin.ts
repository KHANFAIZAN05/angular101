import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../auth/auth.service';
import { DocsService } from '../docs/docs.service';

@Component({
  selector: 'app-admin',
  imports: [RouterLink],
  templateUrl: './admin.html',
})
export class Admin {
  protected readonly auth = inject(AuthService);
  protected readonly docsService = inject(DocsService);
  private readonly router = inject(Router);

  signOut(): void {
    this.auth.setRole('guest');
    this.router.navigateByUrl('/home');
  }
}
