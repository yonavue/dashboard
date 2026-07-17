# Plan de Tareas y Prompts IA con Arquitectura MVC

## Objetivo

Este documento separa las tareas funcionales del proyecto y define un prompt
listo para IA por cada una, adaptado a la arquitectura MVC definida en
`src/architecture-mvc.md`.

La idea es que cualquier IA que trabaje sobre este proyecto respete la
ingenieria de archivos acordada y no mezcle patrones como `feature-first`,
`atomic design` o estructuras ad hoc fuera de MVC.

## Arquitectura obligatoria

Tomar siempre como base esta estructura:

```text
src/
  app/
    App.tsx
    main.tsx

  models/
    auth/
    users/
    products/

  views/
    auth/
    users/
    dashboard/
    shared/

  controllers/
    auth/
    users/
    dashboard/

  services/
  api/
  utils/
  types/
  constants/
  assets/
```

## Reglas de ingenieria del proyecto

- Toda UI nueva debe vivir en `views/`.
- Toda logica de estado, eventos, orquestacion y hooks debe vivir en
  `controllers/`.
- Todos los contratos, schemas, adapters y estructuras base deben vivir en
  `models/`.
- Los accesos a API, mocks y clientes HTTP deben vivir en `services/` o `api/`.
- No crear nuevas carpetas en `src/features/` para estas tareas.
- Reutilizar `react-hook-form`, `zod`, `axios` y `zustand` cuando aporte valor.
- Mantener los nombres de archivos claros y consistentes con el modulo.
- Cada tarea debe dejar la UI funcional y conectada con su controller y model.
- Si una tarea necesita mocks, deben quedar desacoplados de la vista.

## Prompt base global

Usar este contexto como prefijo antes de ejecutar cualquiera de los prompts de
abajo:

```text
Trabaja sobre el proyecto ubicado en d:\project-react.

Debes respetar estrictamente la arquitectura MVC definida en
d:\project-react\src\architecture-mvc.md.

Reglas:
- La UI va en src/views
- La logica va en src/controllers
- Los modelos, tipos, schemas y contratos van en src/models
- Los servicios y mocks van en src/services o src/api
- No uses arquitectura feature-first para esta tarea
- Reutiliza React Hook Form, Zod, Axios y Zustand cuando aplique
- Mantén TypeScript sin errores
- Ejecuta build/lint al final si hiciste cambios de codigo

Entrega:
- implementacion completa
- archivos creados/actualizados
- breve resumen tecnico
```

## Orden sugerido de ejecucion

1. Consumo de login mockeado
2. Gestion de sesion con expiracion
3. Capa de servicios local/real
4. Listado desde mock de API
5. Tabla con filtros locales
6. Formulario de registro de contacto
7. Crear registro con mock de API
8. Vista detalle de un registro
9. Actualizar estado con mock de API
10. Modulo administrativo con permisos

## Distribucion de vistas del proyecto

No todas las vistas del proyecto son vistas principales de navegacion. Para
mantener claridad en la arquitectura MVC, separamos las vistas en dos grupos:

### 1. Vistas principales de ruta

Son pantallas que viven directamente en el router y representan una pagina o
seccion completa del sistema.

- `src/views/auth/LoginView.tsx`
- `src/views/contacts/ContactsView.tsx`
- `src/views/records/RecordsView.tsx`
- `src/views/records/CreateRecordView.tsx`
- `src/views/records/RecordDetailView.tsx`
- `src/views/statuses/StatusesView.tsx`
- `src/views/administration/AdministrationView.tsx`

### 2. Vistas funcionales o auxiliares

Son vistas que resuelven una funcionalidad concreta y normalmente se integran
dentro de una vista principal, layout, tab, panel o modulo.

- `src/views/users/ContactFormView.tsx`
- `src/views/users/RecordsTableView.tsx`
- `src/views/users/RecordsListView.tsx`
- `src/views/users/RecordStatusToggleView.tsx`
- `src/views/dashboard/AdminModuleView.tsx`

### 3. Mapa por modulo

#### Auth

- Vista principal:
  - `src/views/auth/LoginView.tsx`

#### Contactos

- Vista principal:
  - `src/views/contacts/ContactsView.tsx`
- Vista funcional:
  - `src/views/users/ContactFormView.tsx`

#### Registros

- Vistas principales:
  - `src/views/records/RecordsView.tsx`
  - `src/views/records/CreateRecordView.tsx`
  - `src/views/records/RecordDetailView.tsx`
- Vistas funcionales:
  - `src/views/users/RecordsTableView.tsx`
  - `src/views/users/RecordsListView.tsx`
  - `src/views/users/RecordStatusToggleView.tsx`

#### Estados

- Vista principal:
  - `src/views/statuses/StatusesView.tsx`

#### Administracion

- Vista principal:
  - `src/views/administration/AdministrationView.tsx`
- Vista funcional o modulo interno:
  - `src/views/dashboard/AdminModuleView.tsx`

### 4. Regla de interpretacion

- Si la vista se registra directamente en `app-router.tsx`, se considera vista
  principal.
- Si la vista implementa una capacidad puntual reutilizable dentro de otra
  pantalla, se considera vista funcional o auxiliar.
- Una tarea puede pedir una vista auxiliar aunque todavia no exista su ruta
  final en el router.
- El objetivo no es tener solo vistas "grandes", sino separar correctamente
  pantalla principal y componente de flujo visual dentro de MVC.

## Tarea 1. Formulario de registro de contacto

### Objetivo

Crear un formulario con nombre, documento, correo, telefono y estado.
Validar campos obligatorios, formato de correo y longitud minima del documento.

### Archivos esperados

- `src/models/users/contact.schema.ts`
- `src/models/users/contact.types.ts`
- `src/controllers/users/useContactFormController.ts`
- `src/views/users/ContactFormView.tsx`

### Tipo de vista en esta tarea

- Vista de la tarea: `src/views/users/ContactFormView.tsx`
- Clasificacion: vista funcional o auxiliar
- Vista principal relacionada: `src/views/contacts/ContactsView.tsx`
- Uso esperado: formulario embebido dentro del modulo de contactos

### Prompt para IA

```text
Implementa un formulario de registro de contacto en d:\project-react usando la
arquitectura MVC de d:\project-react\src\architecture-mvc.md.

Requerimientos:
- Crear campos: nombre, documento, correo, telefono y estado
- Validar requeridos con React Hook Form + Zod
- Validar formato de correo
- Validar longitud minima de documento
- La vista debe vivir en src/views/users/ContactFormView.tsx
- La logica del formulario debe vivir en src/controllers/users/useContactFormController.ts
- El schema y tipos deben vivir en src/models/users
- No usar feature-first
- Dejar la UI funcional y lista para integrarse luego con servicios

Al final:
- resume archivos creados o modificados
- ejecuta build o lint si cambiaste codigo
```

## Tarea 2. Tabla de registros con filtros locales

### Objetivo

Mostrar una lista fija de registros en una tabla. Agregar busqueda por
nombre/codigo y filtro por estado: activo, pendiente e inactivo.

### Archivos esperados

- `src/models/users/record.types.ts`
- `src/models/users/record.mock.ts`
- `src/controllers/users/useRecordsTableController.ts`
- `src/views/users/RecordsTableView.tsx`

### Tipo de vista en esta tarea

- Vista de la tarea: `src/views/users/RecordsTableView.tsx`
- Clasificacion: vista funcional o auxiliar
- Vista principal relacionada: `src/views/records/RecordsView.tsx`
- Uso esperado: tabla embebida dentro de la pantalla principal de registros

### Prompt para IA

```text
Implementa una tabla de registros con filtros locales en d:\project-react
siguiendo la arquitectura MVC definida en d:\project-react\src\architecture-mvc.md.

Requerimientos:
- Mostrar una tabla con datos mock locales
- Permitir busqueda por nombre o codigo
- Permitir filtro por estado: activo, pendiente e inactivo
- La UI debe ir en src/views/users/RecordsTableView.tsx
- La logica de filtrado y transformacion debe ir en src/controllers/users/useRecordsTableController.ts
- Los tipos y mocks deben vivir en src/models/users
- No mezclar logica de filtros dentro de la vista

Al final:
- indica archivos creados o modificados
- valida que el proyecto compile
```

## Tarea 3. Vista detalle de un registro

### Objetivo

Al hacer clic en una fila de la tabla, mostrar una pantalla o panel con el
detalle completo del registro seleccionado, incluyendo fechas, contacto y
observaciones.

### Archivos esperados

- `src/models/users/record-detail.types.ts`
- `src/controllers/users/useRecordDetailController.ts`
- `src/views/users/RecordDetailView.tsx`

### Tipo de vista en esta tarea

- Vista de la tarea: `src/views/users/RecordDetailView.tsx`
- Clasificacion: vista principal
- Vista principal esperada del modulo: detalle de registros
- Uso esperado: pantalla completa de detalle asociada al flujo `/registros/:id`

### Prompt para IA

```text
Implementa la vista detalle de un registro en d:\project-react usando MVC.

Requerimientos:
- Al seleccionar un registro desde la tabla, mostrar un detalle completo
- Incluir fechas, contacto y observaciones
- La vista debe ir en src/views/users/RecordDetailView.tsx
- La logica de seleccion y carga del detalle debe ir en src/controllers/users/useRecordDetailController.ts
- Los tipos del detalle deben vivir en src/models/users
- Si hace falta mock, definirlo en modelos o servicios, no dentro de la vista

Ademas:
- mantén separada la UI de la logica
- deja el codigo tipado
- resume archivos modificados y valida build/lint
```

## Tarea 4. Consumo de endpoint mockeado para login

### Objetivo

Crear un servicio `authService` que simule el consumo de un endpoint
`/api/auth/login`. Debe validar usuario y contrasena usando un archivo mock
local y devolver un token falso junto con los datos del usuario.

### Archivos esperados

- `src/models/auth/auth.types.ts`
- `src/models/auth/login.schema.ts`
- `src/models/auth/auth.mock.ts`
- `src/services/authService.ts`
- `src/controllers/auth/useLoginController.ts`
- `src/views/auth/LoginView.tsx`

### Tipo de vista en esta tarea

- Vista de la tarea: `src/views/auth/LoginView.tsx`
- Clasificacion: vista principal
- Vista principal relacionada: `src/views/auth/LoginView.tsx`
- Uso esperado: pantalla de acceso del sistema

### Prompt para IA

```text
Implementa el login con endpoint mockeado en d:\project-react respetando la
arquitectura MVC de d:\project-react\src\architecture-mvc.md.

Requerimientos:
- Crear authService que simule POST /api/auth/login
- Validar usuario y contrasena contra un mock local
- Devolver token falso y datos del usuario
- Crear schema de login con Zod
- Crear formulario de login con React Hook Form
- La vista debe ir en src/views/auth/LoginView.tsx
- La logica debe ir en src/controllers/auth/useLoginController.ts
- Los tipos, schema y mock deben ir en src/models/auth
- El servicio debe ir en src/services/authService.ts

Entrega:
- implementacion funcional
- resumen de archivos
- validacion final con build/lint
```

## Tarea 5. Listado desde mock de API

### Objetivo

Crear una funcion `getRecords()` que consuma datos desde un mock JSON simulando
un endpoint `/api/records`. La pantalla debe mostrar loading, error y estado
vacio.

### Archivos esperados

- `src/models/users/record.types.ts`
- `src/models/users/records.mock.ts`
- `src/services/recordsService.ts`
- `src/controllers/users/useRecordsController.ts`
- `src/views/users/RecordsListView.tsx`

### Tipo de vista en esta tarea

- Vista de la tarea: `src/views/users/RecordsListView.tsx`
- Clasificacion: vista funcional o auxiliar
- Vista principal relacionada: `src/views/records/RecordsView.tsx`
- Uso esperado: listado reutilizable dentro del modulo principal de registros

### Prompt para IA

```text
Implementa un listado de registros desde mock de API en d:\project-react
siguiendo MVC.

Requerimientos:
- Crear getRecords() simulando consumo de /api/records
- Leer datos desde un mock JSON local
- Mostrar estados de loading, error y vacio
- La vista debe ir en src/views/users/RecordsListView.tsx
- La logica de carga debe ir en src/controllers/users/useRecordsController.ts
- Los tipos y mocks deben vivir en src/models/users
- El servicio debe vivir en src/services/recordsService.ts
- No poner la logica async dentro de la vista

Al final:
- resume archivos creados o editados
- ejecuta validacion tecnica final
```

## Tarea 6. Crear registro con mock de API

### Objetivo

Implementar una funcion `createRecord(data)` que simule un `POST /api/records`.
Debe validar duplicados por correo o documento usando datos mock y devolver
errores parecidos a una API real.

### Archivos esperados

- `src/models/users/create-record.schema.ts`
- `src/models/users/create-record.types.ts`
- `src/services/recordsService.ts`
- `src/controllers/users/useCreateRecordController.ts`
- `src/views/users/CreateRecordView.tsx`

### Tipo de vista en esta tarea

- Vista de la tarea: `src/views/users/CreateRecordView.tsx`
- Clasificacion: vista principal
- Vista principal esperada del modulo: creacion de registros
- Uso esperado: pantalla completa asociada al flujo `/registros/nuevo`

### Prompt para IA

```text
Implementa la creacion de registros con mock de API en d:\project-react usando
la arquitectura MVC definida en src/architecture-mvc.md.

Requerimientos:
- Crear createRecord(data) simulando POST /api/records
- Validar duplicados por correo o documento
- Devolver errores similares a una API real
- Usar React Hook Form y Zod en el formulario
- La vista debe vivir en src/views/users/CreateRecordView.tsx
- La logica debe vivir en src/controllers/users/useCreateRecordController.ts
- Tipos y schemas en src/models/users
- Reutilizar recordsService.ts si ya existe

Al final:
- explica que archivos tocaste
- valida compilacion y lint
```

## Tarea 7. Actualizar estado con mock de API

### Objetivo

Crear una accion para activar/desactivar un registro usando un servicio mock que
simule `PUT /api/records/:id/status`. La UI debe actualizarse sin recargar la
pagina.

### Archivos esperados

- `src/services/recordsService.ts`
- `src/controllers/users/useRecordStatusController.ts`
- `src/views/users/RecordStatusToggleView.tsx`

### Tipo de vista en esta tarea

- Vista de la tarea: `src/views/users/RecordStatusToggleView.tsx`
- Clasificacion: vista funcional o auxiliar
- Vista principal relacionada: `src/views/records/RecordsView.tsx`
- Uso esperado: accion o bloque embebido dentro del listado o detalle de registros

### Prompt para IA

```text
Implementa la actualizacion de estado de un registro en d:\project-react usando
MVC.

Requerimientos:
- Simular PUT /api/records/:id/status
- Permitir activar o desactivar un registro
- Reflejar el cambio en la UI sin recargar
- La vista debe ir en src/views/users/RecordStatusToggleView.tsx
- La logica debe ir en src/controllers/users/useRecordStatusController.ts
- El servicio debe reutilizar src/services/recordsService.ts
- Mantener tipado y separacion de responsabilidades

Entrega:
- implementacion funcional
- resumen de archivos
- validacion final del proyecto
```

## Tarea 8. Capa de servicios con modo local/real

### Objetivo

Disenar una capa `api/` que permita cambiar entre datos locales y API real
usando una variable de entorno, por ejemplo `VITE_USE_LOCAL_DATA=true/false`.

### Archivos esperados

- `src/services/http.ts`
- `src/services/config.ts`
- `src/services/authService.ts`
- `src/services/recordsService.ts`
- `src/api/index.ts`

### Tipo de vista en esta tarea

- Esta tarea no crea una vista nueva
- Clasificacion: tarea de infraestructura de servicios
- Vistas principales impactadas: `src/views/auth/LoginView.tsx` y vistas del modulo de registros

### Prompt para IA

```text
Diseña una capa de servicios local/real en d:\project-react respetando MVC.

Requerimientos:
- Permitir alternar entre mocks locales y API real con VITE_USE_LOCAL_DATA
- Centralizar la configuracion en servicios o api
- Mantener authService y recordsService desacoplados de la vista
- No romper la estructura MVC existente
- Ubicar configuracion y cliente HTTP en src/services o src/api
- Preparar la base para crecer sin duplicar logica

Al final:
- documenta brevemente la estrategia usada
- resume archivos creados o editados
- valida compilacion
```

## Tarea 9. Gestion de sesion con expiracion

### Objetivo

Implementar manejo de sesion con token en memoria, refresh simulado y cierre
automatico despues de cierto tiempo de inactividad.

### Archivos esperados

- `src/models/auth/session.types.ts`
- `src/services/sessionService.ts`
- `src/controllers/auth/useSessionController.ts`
- `src/controllers/auth/useInactivityController.ts`

### Tipo de vista en esta tarea

- Esta tarea no crea una vista nueva
- Clasificacion: tarea transversal de sesion
- Vistas principales impactadas: `src/views/auth/LoginView.tsx` y las vistas protegidas del dashboard

### Prompt para IA

```text
Implementa la gestion de sesion con expiracion en d:\project-react usando MVC.

Requerimientos:
- Guardar token en memoria
- Simular refresh de sesion
- Cerrar sesion automaticamente por inactividad
- Mantener la logica en src/controllers/auth
- Mantener los contratos en src/models/auth
- Mantener el servicio en src/services/sessionService.ts
- Si usas Zustand para sesion, que quede encapsulado sin contaminar la vista

Entrega:
- codigo funcional
- resumen de archivos
- validacion final de TypeScript/build
```

## Tarea 10. Modulo administrativo con permisos

### Objetivo

Crear una pantalla donde distintos roles puedan ver u ocultar acciones como
crear, editar, cambiar estado o ver detalles. Los permisos deben estar
centralizados en una utilidad reutilizable.

### Archivos esperados

- `src/models/auth/permissions.types.ts`
- `src/models/auth/roles.model.ts`
- `src/controllers/auth/usePermissionsController.ts`
- `src/views/dashboard/AdminModuleView.tsx`
- `src/utils/permissions.ts`

### Tipo de vista en esta tarea

- Vista de la tarea: `src/views/dashboard/AdminModuleView.tsx`
- Clasificacion: vista funcional o auxiliar
- Vista principal relacionada: `src/views/administration/AdministrationView.tsx`
- Uso esperado: modulo interno reutilizable dentro de la pantalla de administracion

### Prompt para IA

```text
Implementa un modulo administrativo con permisos en d:\project-react siguiendo
la arquitectura MVC de d:\project-react\src\architecture-mvc.md.

Requerimientos:
- Soportar distintos roles
- Mostrar u ocultar acciones: crear, editar, cambiar estado y ver detalle
- Centralizar permisos en una utilidad reutilizable
- La vista debe ir en src/views/dashboard/AdminModuleView.tsx
- La logica debe ir en src/controllers/auth/usePermissionsController.ts
- Los roles y tipos deben ir en src/models/auth
- La utilidad reutilizable debe vivir en src/utils/permissions.ts

Al final:
- resume implementacion y archivos
- valida build/lint
```

## Recomendacion de uso

Antes de ejecutar cada prompt:

1. Confirmar que la IA lea `src/architecture-mvc.md`.
2. Pedir explicitamente que no cree `src/features/*` para estas tareas.
3. Pedir que liste los archivos a crear antes de editar.
4. Pedir validacion final con `build`, `lint` y diagnosticos TypeScript.

## Nota sobre el estado actual del proyecto

Actualmente el proyecto ya tiene paquetes y algunos archivos que no siguen
totalmente MVC. Para estas tareas, tomar este documento y
`src/architecture-mvc.md` como la fuente de verdad para la organizacion futura.
