import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-security',
  imports: [RouterLink],
  templateUrl: './security.html',
})
export class Security {
  protected readonly auth = inject(AuthService);
  protected readonly canAccessAdmin = computed(() => this.auth.role() === 'admin');
}