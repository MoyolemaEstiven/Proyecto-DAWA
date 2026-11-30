import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NuevoCurso } from '../../models/curso';

@Component({
  selector: 'app-curso-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="card shadow-sm">
      <div class="card-header bg-white py-3">
        <h2 class="h5 mb-0">Registrar un curso</h2>
      </div>
      <div class="card-body">
        <div class="mb-3">
          <label for="nombre" class="form-label">Nombre del curso</label>
          <input
            id="nombre"
            class="form-control"
            type="text"
            name="nombre"
            [(ngModel)]="nuevoCurso.nombre"
            maxlength="100"
            required
          />
        </div>
        <div class="mb-3">
          <label for="docente" class="form-label">Nombre del docente</label>
          <input
            id="docente"
            class="form-control"
            type="text"
            name="docente"
            [(ngModel)]="nuevoCurso.docente"
            maxlength="100"
            required
          />
        </div>
        <div class="mb-3">
          <label for="activo" class="form-label">Estado</label>
          <select
            id="activo"
            class="form-select"
            name="activo"
            [(ngModel)]="nuevoCurso.activo"
          >
            <option [ngValue]="true">Activo</option>
            <option [ngValue]="false">Inactivo</option>
          </select>
        </div>
        <p class="text-danger small mb-3" *ngIf="mensajeError" aria-live="polite">
          {{ mensajeError }}
        </p>
        <button class="btn btn-primary" type="button" (click)="registrarCurso()">
          Registrar curso
        </button>
      </div>
    </section>
  `,
})
export class CursoFormComponent {
  @Output() cursoRegistrado = new EventEmitter<NuevoCurso>();

  nuevoCurso: NuevoCurso = {
    nombre: '',
    docente: '',
    activo: true,
  };

  mensajeError = '';

  registrarCurso(): void {
    const nombre = this.nuevoCurso.nombre.trim();
    const docente = this.nuevoCurso.docente.trim();

    if (!nombre || !docente) {
      this.mensajeError = 'Ingresa el nombre del curso y del docente.';
      return;
    }

    this.cursoRegistrado.emit({
      nombre,
      docente,
      activo: this.nuevoCurso.activo,
    });
    this.nuevoCurso = { nombre: '', docente: '', activo: true };
    this.mensajeError = '';
  }
}
