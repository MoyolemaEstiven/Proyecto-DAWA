import { Component } from '@angular/core';
import { Curso, NuevoCurso } from './models/curso';
import { CursoFormComponent } from './components/course-form/course-form.component';
import { FooterComponent } from './components/footer/footer.component';
import { HeaderComponent } from './components/header/header.component';
import { CursoListComponent } from './components/course-list/course-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent,
    CursoFormComponent,
    CursoListComponent,
    FooterComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  cursos: Curso[] = [
    { id: 1, nombre: 'Desarrollo Web', docente: 'Ana Torres', activo: true },
    { id: 2, nombre: 'Bases de Datos', docente: 'Carlos Ruiz', activo: true },
    { id: 3, nombre: 'Programación', docente: 'María López', activo: false },
  ];

  agregarCurso(nuevoCurso: NuevoCurso): void {
    const siguienteId = Math.max(0, ...this.cursos.map((curso) => curso.id)) + 1;
    this.cursos = [...this.cursos, { id: siguienteId, ...nuevoCurso }];
  }
}
