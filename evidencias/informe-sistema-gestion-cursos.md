# Informe académico

## Portada

**Universidad de Guayaquil**  
**Carrera:** Ingeniería de Software  
**Asignatura:** DESARROLLO DE APLICACIONES WEB AVANZADO  
**Proyecto integrador del primer parcial:** Sistema web de gestión de cursos  
**Estudiante:** Moyolema Cayambe Estiven  
**Docente:** JOEL ALEJANDRO BARBA SALAZAR  
**Fecha:** 29 de noviembre de 2026  
**Proyecto:** Sistema de Gestión de Cursos  

## Repositorios

- **Repositorio del proyecto:** [MoyolemaEstiven/Proyecto-DAWA](https://github.com/MoyolemaEstiven/Proyecto-DAWA)
- **Frontend Angular:** [carpeta frontend](https://github.com/MoyolemaEstiven/Proyecto-DAWA/tree/main/frontend/gestion-cursos-angular)
- **Backend ASP.NET Core:** [carpeta backend](https://github.com/MoyolemaEstiven/Proyecto-DAWA/tree/main/backend/GestionCursosAPI)

El frontend y el backend se entregan en un único repositorio, organizados en carpetas separadas.

## 1. Introducción

El proyecto implementa dos aplicaciones independientes para aplicar conceptos de desarrollo web avanzado. El frontend presenta una lista local de cursos y permite registrar nuevos elementos. El backend expone una API REST para administrar cursos mediante operaciones CRUD sobre una lista en memoria.

El documento académico establece que las aplicaciones no deben conectarse entre sí y que no se debe utilizar una base de datos. Por ello, el frontend no consume la API y los datos del backend se reinician al detener el proceso.

## 2. Objetivo y alcance

Desarrollar una interfaz de administración sencilla con Angular y una API de cursos con ASP.NET Core Web API. Cada curso contiene `id`, `nombre`, `docente` y `activo`.

El alcance cumple la rúbrica sin añadir autenticación, persistencia en base de datos ni integración HTTP entre frontend y backend.

## 3. Frontend Angular

La aplicación fue desarrollada con Angular 21, Bootstrap 5 y CSS. Muestra tres cursos de ejemplo en una tabla adaptable y permite ingresar nombre, docente y estado. La validación evita registrar valores obligatorios vacíos; al guardar, el curso aparece inmediatamente en la lista local.

### Componentes

- **HeaderComponent:** nombre del sistema, universidad y asignatura.
- **CursoListComponent:** muestra ID, nombre, docente y estado; utiliza `*ngFor`, `*ngIf` e interpolación.
- **CursoFormComponent:** utiliza `[(ngModel)]`, botón `(click)`, valida campos y emite el curso mediante `@Output()`.
- **FooterComponent:** identifica a la Universidad de Guayaquil y la asignatura.
- **App:** conserva los tres ejemplos locales, recibe cursos nuevos y pasa la lista al componente de tabla mediante `@Input()`.

Bootstrap proporciona la cuadrícula, tabla y controles visuales; CSS aplica estilos generales.

## 4. Backend ASP.NET Core Web API

El backend utiliza .NET 8 y Swagger. El modelo `Curso` define `Id`, `Nombre`, `Docente` y `Activo`.

`CursoService` se registra como Singleton y administra una lista inicial de tres cursos. Asigna IDs automáticamente y concentra las operaciones de consulta, alta, actualización y eliminación. `CursosController` expone las rutas y responde con códigos HTTP adecuados. Los campos `Nombre` y `Docente` son obligatorios.

## 5. Endpoints

| Método | Ruta | Función y respuestas |
|---|---|---|
| GET | `/api/cursos` | Lista cursos: `200 OK`. |
| GET | `/api/cursos/{id}` | Consulta un curso: `200 OK` o `404 Not Found`. |
| POST | `/api/cursos` | Registra un curso: `201 Created` o `400 Bad Request`. |
| PUT | `/api/cursos/{id}` | Actualiza un curso: `200 OK`, `400 Bad Request` o `404 Not Found`. |
| DELETE | `/api/cursos/{id}` | Elimina un curso: `204 No Content` o `404 Not Found`. |

Swagger documenta los endpoints en `/swagger` mientras la API está en ejecución.

## 6. Verificación con Newman

La colección de Postman se ejecutó con Newman contra una instancia limpia del backend. La ejecución terminó con **6 solicitudes y 6 aserciones aprobadas**:

| Solicitud | Estado observado |
|---|---|
| Listar cursos | `200 OK` |
| Consultar curso con ID 1 | `200 OK` |
| Registrar un curso | `201 Created` |
| Actualizar curso con ID 1 | `200 OK` |
| Eliminar curso con ID 1 | `204 No Content` |
| Consultar el curso eliminado | `404 Not Found` |

El reporte estructurado se incluye en [`newman-results.json`](./newman-results.json) y la colección en [`Gestion de Cursos API.postman_collection.json`](./Gestion%20de%20Cursos%20API.postman_collection.json). Para repetir la colección se debe reiniciar la API porque los datos son volátiles y la prueba elimina el curso con ID 1.

## 7. Evidencias visuales

Las capturas reales incluidas en la carpeta `evidencias` son:

1. [`captura-frontend-inicial.png`](./captura-frontend-inicial.png): frontend con los tres cursos de ejemplo.
2. [`captura-validacion-formulario.png`](./captura-validacion-formulario.png): mensaje al intentar guardar el formulario vacío.
3. [`captura-registro-curso.png`](./captura-registro-curso.png): nuevo curso agregado y visible en la tabla.
4. [`captura-swagger.png`](./captura-swagger.png): documentación de la API y sus endpoints.

El reporte JSON de Newman respalda las pruebas automatizadas; no se presenta como captura de la interfaz de Postman.

## 8. Fragmentos de código relevantes

El modelo declara sus campos y valida los nombres obligatorios:

```csharp
public int Id { get; set; }

[Required(ErrorMessage = "El nombre del curso es obligatorio.")]
public string Nombre { get; set; } = string.Empty;

[Required(ErrorMessage = "El nombre del docente es obligatorio.")]
public string Docente { get; set; } = string.Empty;

public bool Activo { get; set; }
```

El servicio crea el curso y asigna el identificador:

```csharp
var nuevoCurso = new Curso
{
    Id = siguienteId++,
    Nombre = curso.Nombre.Trim(),
    Docente = curso.Docente.Trim(),
    Activo = curso.Activo
};

cursos.Add(nuevoCurso);
```

El controlador responde `404 Not Found` o `200 OK` al consultar por ID:

```csharp
[HttpGet("{id:int}")]
public ActionResult<Curso> ObtenerPorId(int id)
{
    var curso = cursoService.ObtenerPorId(id);
    return curso is null ? NotFound() : Ok(curso);
}
```

El frontend evidencia las directivas y enlaces de Angular requeridos:

```html
<tr *ngFor="let curso of cursos">
  <td>{{ curso.id }}</td>
  <td>{{ curso.nombre }}</td>
</tr>

[(ngModel)]="nuevoCurso.nombre"
(click)="registrarCurso()"
```

El código completo se encuentra en:

- Modelo: `backend/GestionCursosAPI/Models/Curso.cs`.
- Gestión de lista e IDs: `backend/GestionCursosAPI/Services/CursoService.cs`.
- Rutas HTTP: `backend/GestionCursosAPI/Controllers/CursosController.cs`.
- Componentes Angular: `frontend/gestion-cursos-angular/src/app/components/`.
- Modelo frontend: `frontend/gestion-cursos-angular/src/app/models/curso.ts`.

## 9. Conclusión

El desarrollo permitió aplicar la organización por componentes de Angular, el enlace de datos en formularios, la comunicación entre componentes y la presentación de información con Bootstrap. En el backend se implementaron rutas REST, validaciones, inyección de dependencias y respuestas HTTP apropiadas.

La ejecución de Newman permitió comprobar las operaciones CRUD y los casos de error de la API. Como decisión del alcance académico, el frontend y el backend permanecen independientes; la lista de la API se almacena solo en memoria y se reinicia al detener el proceso.

## Material entregado

- Código fuente del frontend y backend en el repositorio GitHub enlazado.
- Colección de Newman, reporte de resultados y capturas reales en la carpeta `evidencias`.
- Este informe en formato Markdown y PDF.
