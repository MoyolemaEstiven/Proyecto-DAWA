import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="border-top bg-white mt-auto">
      <div class="container py-3 text-center small text-secondary">
        Universidad de Guayaquil · Desarrollo de Aplicaciones Web Avanzado
      </div>
    </footer>
  `,
})
export class FooterComponent {}
