import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Curso } from '../../models/curso';

@Component({
  selector: 'app-curso-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="card shadow-sm">
      <div class="card-header bg-white py-3">
        <h2 class="h5 mb-0">Cursos registrados</h2>
      </div>
      <div class="card-body p-0">
        <div class="table-responsive" *ngIf="cursos.length > 0; else sinCursos">
          <table class="table table-hover align-middle mb-0">
            <thead class="table-light">
              <tr>
                <th scope="col">ID</th>
                <th scope="col">Curso</th>
                <th scope="col">Docente</th>
                <th scope="col">Estado</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let curso of cursos">
                <td>{{ curso.id }}</td>
                <td class="fw-semibold">{{ curso.nombre }}</td>
                <td>{{ curso.docente }}</td>
                <td>
                  <span
                    class="badge"
                    [class.text-bg-success]="curso.activo"
                    [class.text-bg-secondary]="!curso.activo"
                  >
                    {{ curso.activo ? 'Activo' : 'Inactivo' }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <ng-template #sinCursos>
          <p class="text-secondary text-center p-4 mb-0">No hay cursos registrados.</p>
        </ng-template>
      </div>
    </section>
  `,
})
export class CursoListComponent {
  @Input() cursos: Curso[] = [];
}
