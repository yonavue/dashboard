# Arquitectura MVC para `src`

## Estructura propuesta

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

## Responsabilidad por capa

### `models/`

Contiene la estructura de datos y reglas de negocio base.

Ejemplos:

- `models/users/user.types.ts`
- `models/users/user.schema.ts`
- `models/products/product.model.ts`

### `views/`

Contiene la interfaz visual.

Ejemplos:

- `views/auth/LoginView.tsx`
- `views/dashboard/DashboardView.tsx`
- `views/shared/EmptyState.tsx`

### `controllers/`

Coordina la logica entre `models`, `views` y servicios.

Ejemplos:

- `controllers/auth/useLoginController.ts`
- `controllers/users/useUsersController.ts`

## Flujo recomendado

1. La `view` renderiza la pantalla.
2. El `controller` maneja eventos, estado y casos de uso.
3. El `model` define tipos, validaciones y estructuras.
4. `services` y `api` resuelven acceso a datos externo.

## Ejemplo por modulo

```text
src/
  models/
    users/
      user.types.ts
      user.schema.ts

  views/
    users/
      UsersView.tsx
      UserFormView.tsx

  controllers/
    users/
      useUsersController.ts
      useUserFormController.ts
```

## Regla practica

- UI en `views`
- logica en `controllers`
- estructura y contratos en `models`
