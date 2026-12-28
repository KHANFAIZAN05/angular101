import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TaskCard } from './tasks/tasks';

@Component({
  imports: [RouterOutlet, TaskCard],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly isDark = signal(this.readInitialTheme());

  private readInitialTheme(): boolean {
    if (typeof document === 'undefined') {
      return true;
    }
    return document.documentElement.getAttribute('data-theme') !== 'light';
  }

  protected toggleTheme() {
    const nextDark = !this.isDark();
    this.isDark.set(nextDark);
    const theme = nextDark ? 'dark' : 'light';
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', theme);
    }
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('la-theme', theme);
    }
  }
}
