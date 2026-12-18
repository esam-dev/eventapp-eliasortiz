# EventApp

Aplicación móvil para explorar eventos, consultar su información e inscribirse. El proyecto está desarrollado con Ionic y Angular, y consume una API REST para gestionar eventos, categorías e inscripciones.

**Repositorio:** [github.com/esam-dev/eventapp-eliasortiz](https://github.com/esam-dev/eventapp-eliasortiz)

## Funcionalidades

- Listado de eventos con búsqueda por nombre y filtro por categoría.
- Vista de detalle con fecha, lugar, estado, capacidad y cantidad de inscriptos.
- Formulario de inscripción con validaciones para los datos requeridos.
- Consulta de inscripciones mediante número de documento.
- Indicadores de carga y mensajes de error en las consultas principales.

## Tecnologías

- Angular 22 con componentes standalone.
- Ionic 9 e Ionicons.
- TypeScript 6.
- RxJS y `HttpClient` para las solicitudes HTTP.

## Requisitos

- Node.js y npm instalados.
- Acceso a la API REST configurada para el proyecto.

## Instalación y ejecución

Clona el repositorio e instala las dependencias:

```bash
git clone https://github.com/esam-dev/eventapp-eliasortiz.git
cd eventapp-eliasortiz
npm install
```

Inicia el servidor de desarrollo:

```bash
npm start
```

Angular CLI mostrará en la terminal la dirección local para abrir la aplicación en el navegador. También puedes iniciar el servidor mediante Ionic CLI con `ionic serve`, si está instalado.

## Compilación

Para generar la compilación de producción:

```bash
npm run build
```

La salida se genera en el directorio `www`, de acuerdo con la configuración de Angular del proyecto.

## Configuración de la API

La URL base se define en los archivos de entorno de Angular:

- Desarrollo: `src/environments/environment.ts`
- Producción: `src/environments/environment.prod.ts`

Actualmente ambos archivos apuntan a `https://test.elforo.com.py`. Actualiza `apiBaseUrl` en el entorno correspondiente si necesitas utilizar otra instancia de la API.

## Rutas de la aplicación

| Ruta | Descripción |
| --- | --- |
| `/eventos` | Listado, búsqueda y filtro de eventos. |
| `/eventos/:id` | Detalle de un evento. |
| `/eventos/:id/inscripcion` | Formulario para inscribirse en un evento. |
| `/mis-inscripciones` | Consulta de inscripciones por documento. |

La ruta raíz redirige a `/eventos`.

## API utilizada

La aplicación consume los siguientes endpoints en la URL base configurada:

| Método | Endpoint | Uso |
| --- | --- | --- |
| `GET` | `/api/categorias` | Obtener las categorías disponibles. |
| `GET` | `/api/eventos` | Obtener eventos; admite los parámetros opcionales `buscar` y `categoriaId`. |
| `GET` | `/api/eventos/{id}` | Consultar el detalle de un evento. |
| `POST` | `/api/inscripciones` | Registrar una inscripción. |
| `GET` | `/api/inscripciones/{documento}` | Consultar las inscripciones asociadas a un documento. |

El registro de una inscripción envía un objeto JSON con esta estructura:

```json
{
  "eventoId": 1,
  "nombreCompleto": "Juan Pérez",
  "documento": "4567890",
  "email": "juan@example.com",
  "telefono": "0981123456"
}
```

## Estructura principal

```text
src/
├── app/
│   ├── models/       # Modelos de eventos, categorías e inscripciones
│   ├── pages/        # Pantallas de la aplicación
│   ├── services/     # Servicios para consumir la API
│   └── app.routes.ts # Configuración de rutas
├── assets/           # Recursos estáticos
└── environments/     # Configuración por entorno, incluida la API base
```

## Scripts disponibles

| Comando | Descripción |
| --- | --- |
| `npm start` | Iniciar el servidor de desarrollo. |
| `npm run build` | Compilar la aplicación. |
| `npm run watch` | Compilar en modo desarrollo observando cambios. |
| `npm test` | Ejecutar las pruebas configuradas. |

## Autor

Elias Ortiz
