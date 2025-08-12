import { Component, inject } from '@angular/core';
import { ThemeService } from './theme.service';
import { MatButtonModule } from '@angular/material/button';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MatButtonModule, RouterOutlet],
  template: `
    <div style="padding:16px;">
      <button mat-raised-button color="primary" (click)="themeService.toggleTheme()">
        Cambiar Tema
      </button>
    </div>
    <router-outlet></router-outlet>
  `
})
export class AppComponent {
  themeService = inject(ThemeService);
}
