using GestionCursosAPI.Models;

namespace GestionCursosAPI.Services;

public class CursoService
{
    private readonly List<Curso> cursos =
    [
        new() { Id = 1, Nombre = "Desarrollo Web", Docente = "Ana Torres", Activo = true },
        new() { Id = 2, Nombre = "Bases de Datos", Docente = "Carlos Ruiz", Activo = true },
        new() { Id = 3, Nombre = "Programación", Docente = "María López", Activo = false }
    ];

    private int siguienteId = 4;

    public IReadOnlyList<Curso> ObtenerTodos()
    {
        return cursos.ToList();
    }

    public Curso? ObtenerPorId(int id)
    {
        return cursos.FirstOrDefault(curso => curso.Id == id);
    }

    public Curso Agregar(Curso curso)
    {
        var nuevoCurso = new Curso
        {
            Id = siguienteId++,
            Nombre = curso.Nombre.Trim(),
            Docente = curso.Docente.Trim(),
            Activo = curso.Activo
        };

        cursos.Add(nuevoCurso);
        return nuevoCurso;
    }

    public Curso? Actualizar(int id, Curso curso)
    {
        var cursoExistente = ObtenerPorId(id);
        if (cursoExistente is null)
        {
            return null;
        }

        cursoExistente.Nombre = curso.Nombre.Trim();
        cursoExistente.Docente = curso.Docente.Trim();
        cursoExistente.Activo = curso.Activo;
        return cursoExistente;
    }

    public bool Eliminar(int id)
    {
        var curso = ObtenerPorId(id);
        return curso is not null && cursos.Remove(curso);
    }
}
