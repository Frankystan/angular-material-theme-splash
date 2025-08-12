import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  theme = signal<'light' | 'dark'>('light');

  constructor() {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark') this.setTheme('dark');
  }

  setTheme(mode: 'light' | 'dark') {
    this.theme.set(mode);
    const html = document.documentElement;
    if (mode === 'dark') html.classList.add('dark-theme');
    else html.classList.remove('dark-theme');
    localStorage.setItem('theme', mode);
  }

  toggleTheme() { this.setTheme(this.theme() === 'light' ? 'dark' : 'light'); }
}
