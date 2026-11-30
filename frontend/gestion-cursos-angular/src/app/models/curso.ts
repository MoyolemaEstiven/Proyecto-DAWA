export interface Curso {
  id: number;
  nombre: string;
  docente: string;
  activo: boolean;
}

export type NuevoCurso = Omit<Curso, 'id'>;
