import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  template: `
    <header class="site-header text-white">
      <div class="container py-4">
        <p class="mb-1 text-uppercase small fw-semibold">Universidad de Guayaquil</p>
        <h1 class="h2 mb-1">Gestión de Cursos</h1>
        <p class="mb-0 opacity-75">Desarrollo de Aplicaciones Web Avanzado</p>
      </div>
    </header>
  `,
  styles: [
    `
      .site-header {
        background: linear-gradient(120deg, #123b62, #1d5c87);
      }
    `,
  ],
})
export class HeaderComponent {}
