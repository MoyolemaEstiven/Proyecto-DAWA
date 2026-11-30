# Sistema de Gestión de Cursos

Proyecto académico compuesto por dos aplicaciones independientes:

- **Frontend:** Angular 21, lista local de cursos y formulario de registro.
- **Backend:** ASP.NET Core Web API con .NET 8 y lista Singleton en memoria.
- **Repositorio:** [MoyolemaEstiven/Proyecto-DAWA](https://github.com/MoyolemaEstiven/Proyecto-DAWA)

Por requisito del documento académico, el frontend no consume la API. No se utilizan bases de datos ni Entity Framework Core. La API conserva sus datos solo mientras permanece en ejecución.

## Requisitos previos

- Node.js 24 o una versión compatible con Angular 21 y npm.
- .NET SDK 8.
- Newman para ejecutar la colección de pruebas (`npm install -g newman`).

## Ejecutar el backend

Desde PowerShell, en la carpeta `backend\GestionCursosAPI`:

```powershell
dotnet restore
dotnet run
```

La API escucha en `http://localhost:5080`. Swagger está disponible en `http://localhost:5080/swagger`.

## Ejecutar el frontend

Desde PowerShell, en `frontend\gestion-cursos-angular`:

```powershell
npm install
npm start
```

Abre `http://localhost:4200`. El frontend muestra tres cursos de ejemplo y permite agregar cursos a su lista local. Al recargar la página, esa lista local vuelve a los ejemplos iniciales.

## Endpoints de la API

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/cursos` | Listar cursos |
| GET | `/api/cursos/{id}` | Consultar un curso |
| POST | `/api/cursos` | Registrar un curso |
| PUT | `/api/cursos/{id}` | Actualizar un curso |
| DELETE | `/api/cursos/{id}` | Eliminar un curso |

El modelo contiene `id`, `nombre`, `docente` y `activo`. Los campos `nombre` y `docente` son obligatorios. La API responde `404` cuando el curso solicitado no existe.

## Pruebas con Newman

Desde la raíz del proyecto, ejecuta la colección exportada de Postman con Newman:

```powershell
newman run "evidencias\Gestion de Cursos API.postman_collection.json" --env-var "baseUrl=http://localhost:5080"
```

La colección prueba las seis solicitudes en orden. Como elimina el curso con ID 1 y la API usa memoria, reinicia el backend antes de repetir la colección. El reporte JSON de una ejecución limpia está en `evidencias\newman-results.json`; incluye seis solicitudes y seis aserciones aprobadas.

## Estructura

```text
backend/
  GestionCursosAPI/
    Controllers/
    Models/
    Services/
frontend/
  gestion-cursos-angular/
    src/app/components/
    src/app/models/
evidencias/
  informe-sistema-gestion-cursos.pdf
  captura-frontend-inicial.png
  captura-validacion-formulario.png
  captura-registro-curso.png
  captura-swagger.png
  Gestion de Cursos API.postman_collection.json
  informe-sistema-gestion-cursos.md
  newman-results.json
```

El informe final está en `evidencias\informe-sistema-gestion-cursos.pdf` y su fuente editable en `evidencias\informe-sistema-gestion-cursos.md`. Las capturas reales, el reporte de Newman y los enlaces a las carpetas frontend/backend en GitHub están incluidos.
