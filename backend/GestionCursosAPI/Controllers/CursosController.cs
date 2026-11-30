using GestionCursosAPI.Models;
using GestionCursosAPI.Services;
using Microsoft.AspNetCore.Mvc;

namespace GestionCursosAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CursosController(CursoService cursoService) : ControllerBase
{
    [HttpGet]
    public ActionResult<IReadOnlyList<Curso>> ObtenerTodos()
    {
        return Ok(cursoService.ObtenerTodos());
    }

    [HttpGet("{id:int}")]
    public ActionResult<Curso> ObtenerPorId(int id)
    {
        var curso = cursoService.ObtenerPorId(id);
        return curso is null ? NotFound() : Ok(curso);
    }

    [HttpPost]
    public ActionResult<Curso> Agregar([FromBody] Curso curso)
    {
        var nuevoCurso = cursoService.Agregar(curso);
        return CreatedAtAction(nameof(ObtenerPorId), new { id = nuevoCurso.Id }, nuevoCurso);
    }

    [HttpPut("{id:int}")]
    public ActionResult<Curso> Actualizar(int id, [FromBody] Curso curso)
    {
        var cursoActualizado = cursoService.Actualizar(id, curso);
        return cursoActualizado is null ? NotFound() : Ok(cursoActualizado);
    }

    [HttpDelete("{id:int}")]
    public IActionResult Eliminar(int id)
    {
        return cursoService.Eliminar(id) ? NoContent() : NotFound();
    }
}
