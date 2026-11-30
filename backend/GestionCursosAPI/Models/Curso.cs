using System.ComponentModel.DataAnnotations;

namespace GestionCursosAPI.Models;

public class Curso
{
    public int Id { get; set; }

    [Required(ErrorMessage = "El nombre del curso es obligatorio.")]
    public string Nombre { get; set; } = string.Empty;

    [Required(ErrorMessage = "El nombre del docente es obligatorio.")]
    public string Docente { get; set; } = string.Empty;

    public bool Activo { get; set; }
}
