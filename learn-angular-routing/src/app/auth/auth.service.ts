import { Injectable, signal } from '@angular/core';

export type UserRole = 'guest' | 'user' | 'admin';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly _role = signal<UserRole>('guest');
  readonly role = this._role.asReadonly();

  setRole(role: UserRole): void {
    this._role.set(role);
  }
}