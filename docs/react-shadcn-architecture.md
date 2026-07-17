# Arquitectura React + shadcn/ui Vigente

## Objetivo

Documentar la arquitectura real que se esta usando actualmente en el proyecto.

Hoy la base ya no se esta organizando con `feature-first` como idea principal.
La estructura vigente mezcla:

- `MVC` para la organizacion del negocio
- `shadcn/ui` como capa visual y primitives compartidos
- Tailwind CSS v4 para tokens, tema y utilidades
- Vite + React + TypeScript como base de ejecucion

Este documento reemplaza la propuesta inicial y deja como referencia la forma
en que el proyecto esta siendo construido hasta este momento.

## Stack actual

- React
- TypeScript
- Vite
- Tailwind CSS v4
- `shadcn/ui`
- `class-variance-authority`
- `clsx`
- `tailwind-merge`
- `lucide-react`
- `react-hook-form`
- `zod`

## Arquitectura vigente

### Patron principal

La arquitectura funcional vigente es:

- `views/` para UI
- `controllers/` para logica
- `models/` para contratos, mocks, schemas y tipos
- `components/ui/` para primitives de `shadcn/ui`
- `lib/` para utilidades compartidas
- `routes/` para rutas centralizadas

En otras palabras:

- la organizacion de negocio es `MVC`
- la capa de diseño es `shadcn/ui`

## Estructura actual real

```text
src/
  app/
    App.tsx
    main.tsx

  components/
    ui/
      badge.tsx
      button.tsx
      input.tsx
      table.tsx

  controllers/
    users/
      useContactFormController.ts
      useRecordsTableController.ts

  lib/
    utils.ts

  models/
    users/
      contact.schema.ts
      contact.types.ts
      record.mock.ts
      record.types.ts

  routes/
    routes.ts

  views/
    users/
      ContactFormView.tsx
      RecordsTableView.tsx

  architecture-mvc.md
  index.css
  main.tsx
```

## Responsabilidad por carpeta

### `app/`

Contiene el arranque de la aplicacion.

- `main.tsx`: bootstrap principal
- `App.tsx`: punto de montaje temporal de la vista activa

Estado actual:

- `App.tsx` esta renderizando directamente `RecordsTableView`
- todavia no hay router montado de forma completa

### `views/`

Contiene la interfaz visual de cada modulo.

Estado actual:

- `views/users/ContactFormView.tsx`
- `views/users/RecordsTableView.tsx`

Regla:

- aqui solo se renderiza UI
- no debe vivir logica de filtros, validaciones complejas o transformaciones

### `controllers/`

Contiene la logica de estado y comportamiento de cada pantalla.

Estado actual:

- `controllers/users/useContactFormController.ts`
- `controllers/users/useRecordsTableController.ts`

Regla:

- aqui vive el uso de `useState`, `useMemo`, `react-hook-form` y handlers
- la vista solo consume lo que retorna el controller

### `models/`

Contiene contratos de datos, schemas, mocks y tipos del dominio.

Estado actual:

- `contact.schema.ts`
- `contact.types.ts`
- `record.mock.ts`
- `record.types.ts`

Regla:

- schemas con `zod`
- tipos derivados
- mocks locales desacoplados de la vista

### `components/ui/`

Contiene los primitives de `shadcn/ui` adaptados al proyecto.

Estado actual:

- `button.tsx`
- `input.tsx`
- `badge.tsx`
- `table.tsx`

Regla:

- no meter logica de negocio
- solo primitives, variantes y composición visual base

### `lib/`

Contiene utilidades base compartidas.

Estado actual:

- `utils.ts` con `cn()`

### `routes/`

Contiene la definicion centralizada de rutas del proyecto.

Estado actual:

- `routes.ts`

Nota:

- ya existe la base de rutas, pero todavia no esta integrada al render principal

## Convenciones actuales de `shadcn/ui`

### 1. Rol de `shadcn/ui`

`shadcn/ui` se usa como base de diseño, no como arquitectura de negocio.

Uso actual recomendado:

- `components/ui/*` para primitives
- `views/*` para pantallas
- `controllers/*` para comportamiento
- `models/*` para contratos y datos

### 2. Utilidad `cn`

La utilidad vigente esta en:

- `src/lib/utils.ts`

Implementacion actual:

```ts
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

### 3. Primitives ya integrados

Actualmente el proyecto ya usa primitives `shadcn/ui` reales dentro de la
interfaz:

- `Button`
- `Input`
- `Badge`
- `Table`

La vista donde esto ya esta aplicado es:

- `views/users/RecordsTableView.tsx`

## Tema visual actual

El proyecto ya tiene un tema oscuro personalizado en:

- `src/index.css`

Estado actual del tema:

- tokens base para `background`, `card`, `primary`, `accent`, `border`, etc.
- tokens personalizados para tablas
- clases reutilizables para:
  - `table-surface`
  - `table-surface-soft`
  - `table-header-surface`
  - `table-row-hover`
  - `table-title`
  - `table-text`
  - `table-muted`
  - `table-badge-active`
  - `table-badge-pending`
  - `table-badge-inactive`

## Flujo actual de desarrollo

Para una nueva pantalla, el flujo vigente recomendado es:

1. definir tipos, schemas o mocks en `models/<modulo>`
2. crear la logica en `controllers/<modulo>`
3. construir la vista en `views/<modulo>`
4. reutilizar primitives desde `components/ui`
5. montar temporalmente la vista desde `app/App.tsx`

## Ejemplo actual real

### Formulario de contacto

```text
models/users/
  contact.schema.ts
  contact.types.ts

controllers/users/
  useContactFormController.ts

views/users/
  ContactFormView.tsx
```

### Tabla de registros

```text
models/users/
  record.types.ts
  record.mock.ts

controllers/users/
  useRecordsTableController.ts

views/users/
  RecordsTableView.tsx
```

## Reglas vigentes del proyecto

- No usar `src/features/*` como capa principal para nuevas tareas actuales.
- Mantener la UI dentro de `views/`.
- Mantener la logica dentro de `controllers/`.
- Mantener mocks, tipos y schemas dentro de `models/`.
- Usar `components/ui/` solo para piezas visuales base.
- Mantener `shadcn/ui` como capa de diseño, no como organizacion funcional.
- Mantener TypeScript limpio.

## Diferencia contra la propuesta inicial

La propuesta inicial de este documento estaba orientada a:

- `feature-first`
- `pages/`
- `layouts/`
- `providers/`
- `router/`

Pero el estado actual del repo no esta siguiendo ese modelo todavia.

Lo que realmente esta en uso hoy es:

- `MVC` para negocio
- `shadcn/ui` para interfaz
- `routes.ts` como base de rutas futuras
- `App.tsx` montando vistas de forma directa mientras se construyen modulos

## Siguientes pasos recomendados

1. integrar `routes.ts` con `react-router-dom`
2. crear un layout base con sidebar
3. mover la seleccion de vistas desde `App.tsx` hacia rutas reales
4. construir las demas vistas pendientes respetando `MVC`
5. ampliar `components/ui/` con `select`, `dialog`, `sheet` y `card`
