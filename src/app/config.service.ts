import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ConfigService {
  config = signal<any>(null);

  loadConfig(): Promise<void> {
    return new Promise((resolve) => {
      setTimeout(() => {
        this.config.set({ ready: true });
        resolve();
      }, 5000);
    });
  }
}
