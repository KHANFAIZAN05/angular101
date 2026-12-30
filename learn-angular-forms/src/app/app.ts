import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('learn-angular-forms');
  protected readonly isDark = signal(this.readInitialTheme());

  constructor() {
    this.applyTheme(this.isDark());
  }

  protected toggleTheme(): void {
    const next = !this.isDark();
    this.isDark.set(next);
    this.applyTheme(next);
    try {
      localStorage.setItem('lf-theme', next ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in restricted environments
    }
  }

  private readInitialTheme(): boolean {
    try {
      return localStorage.getItem('lf-theme') !== 'light';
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
