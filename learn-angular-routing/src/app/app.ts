import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from './auth/auth.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly auth = inject(AuthService);
  protected readonly isDark = signal(this.readInitialTheme());

  constructor() {
    this.applyTheme(this.isDark());
  }

  protected toggleTheme(): void {
    const next = !this.isDark();
    this.isDark.set(next);
    this.applyTheme(next);
    try {
      localStorage.setItem('lar-theme', next ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in restricted environments
    }
  }

  private readInitialTheme(): boolean {
    try {
      return localStorage.getItem('lar-theme') !== 'light';
    } catch {
      return true;
    }
  }

  private applyTheme(dark: boolean): void {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    }
  }
}
