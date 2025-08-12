import { Component } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-home',
  template: `
    <div style="padding:24px;">
      <h1>Bienvenido a la demo 🎉</h1>
      <p>El splash desaparece después de 5s. Cambia el tema con el botón arriba.</p>
    </div>
  `
})
export class HomeComponent {}
