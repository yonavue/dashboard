# Sidebar - Dashboard Administrativo

## Objetivo

Implementar un sidebar moderno, minimalista y completamente responsive para el proyecto.

El diseño debe estar inspirado en aplicaciones como:

- ChatGPT
- Linear
- Vercel
- Supabase

El sidebar debe integrarse con la arquitectura MVC actual del proyecto y utilizar los componentes de **shadcn/ui** como base visual.

---

# Objetivos de diseño

- Sidebar moderno
- Minimalista
- Responsive
- Colapsable
- Animaciones suaves
- Adaptado al tema oscuro del proyecto
- Navegación centralizada
- Escalable para nuevos módulos

---

# Tecnologías

- React
- TypeScript
- Tailwind CSS v4
- shadcn/ui
- React Router DOM
- Lucide React

---

# Estructura

```text
src/

├── components/
│
├── layout/
│   │
│   ├── Sidebar/
│   │   ├── Sidebar.tsx
│   │   ├── SidebarHeader.tsx
│   │   ├── SidebarContent.tsx
│   │   ├── SidebarItem.tsx
│   │   ├── SidebarFooter.tsx
│   │   └── SidebarToggle.tsx
│   │
│   ├── DashboardLayout.tsx
│   └── Header.tsx
│
├── hooks/
│   └── useSidebar.ts
│
└── routes/
    ├── routes.tsx
    └── navigation.ts
```

---

# Diseño General

```
┌──────────────────────────────┐
│ LOGO              ◀          │
├──────────────────────────────┤
│ 🔍 Buscar...                 │
├──────────────────────────────┤
│                              │
│ 👥 Contactos                 │
│ 📋 Registros                 │
│ ➕ Nuevo Registro            │
│ 📊 Estados                   │
│ ⚙ Administración             │
│                              │
├──────────────────────────────┤
│ 👤 Usuario                   │
│ Administrador                │
└──────────────────────────────┘
```

---

# Sidebar Colapsado

Cuando el usuario presiona el botón de ocultar:

```
┌──────┐
│ ◀    │
├──────┤
│ 👥   │
│ 📋   │
│ ➕   │
│ 📊   │
│ ⚙   │
├──────┤
│ 👤   │
└──────┘
```

Solo se muestran los iconos.

---

# Comportamiento

## Desktop

Sidebar expandido

```
280px
```

↓

Botón colapsar

↓

```
72px
```

---

## Tablet

Mantener el mismo comportamiento que Desktop.

---

## Mobile

El sidebar desaparece.

Debe abrirse mediante un **Sheet** de shadcn/ui.

```
☰

↓

┌──────────────────────┐
│ Sidebar              │
│                      │
│ Contactos            │
│ Registros            │
│ Estados              │
│ Administración       │
└──────────────────────┘
```

---

# Header

El header contendrá:

```
● Legendaryum

Administrador
```

El punto utilizará el color **Primary** del sistema.

---

# Footer

El footer mostrará:

```
👤 Usuario

Administrador

▼
```

Al hacer clic abrirá un DropdownMenu con:

- Perfil
- Configuración
- Cerrar sesión

---

# Navegación

Toda la navegación estará centralizada.

```
routes/
    navigation.ts
```

Ejemplo:

```ts
export const navigation = [

{
    title:"Principal",

    items:[

        {
            title:"Contactos",
            href:"/contactos",
            icon:Users
        },

        {
            title:"Registros",
            href:"/registros",
            icon:ClipboardList
        },

        {
            title:"Nuevo Registro",
            href:"/registros/nuevo",
            icon:PlusCircle
        },

        {
            title:"Estados",
            href:"/estados",
            icon:BarChart3
        }

    ]

},

{

    title:"Sistema",

    items:[

        {
            title:"Administración",
            href:"/administracion",
            icon:Settings
        }

    ]

}

]
```

---

# Layout

El DashboardLayout será responsable de renderizar toda la estructura.

```
┌───────────────────────────────────────────────────────────────┐
│ Sidebar │ Header                                              │
│         ├─────────────────────────────────────────────────────┤
│         │                                                     │
│         │                                                     │
│         │                   <Outlet />                        │
│         │                                                     │
│         │                                                     │
│         └─────────────────────────────────────────────────────┘
└───────────────────────────────────────────────────────────────┘
```

---

# Colores

Se utilizarán exclusivamente los tokens definidos en `index.css`.

## Fondo

```
bg-sidebar
```

## Texto

```
text-sidebar-foreground
```

## Hover

```
bg-sidebar-accent
```

## Item activo

```
bg-primary

text-primary-foreground
```

## Bordes

```
border-sidebar-border
```

No utilizar colores hardcodeados.

---

# Animaciones

Todas las transiciones deben ser suaves.

```
transition-all

duration-300

ease-in-out
```

Hover

```
hover:bg-sidebar-accent

hover:text-sidebar-foreground
```

Item activo

```
bg-primary

text-primary-foreground

shadow-md
```

---

# SidebarItem

Diseño normal

```
┌──────────────────────────┐

👥 Contactos

└──────────────────────────┘
```

Hover

```
┌──────────────────────────┐

██████████████████████████

👥 Contactos

██████████████████████████

└──────────────────────────┘
```

---

# Componentes de shadcn/ui

Se utilizarán únicamente componentes oficiales.

- Sidebar
- Button
- Sheet
- Tooltip
- DropdownMenu
- Avatar
- Separator
- ScrollArea
- Collapsible

---

# Arquitectura

El Sidebar pertenece a la capa visual.

```
components/
    layout/
        Sidebar/
```

No debe contener:

- llamadas API
- lógica de negocio
- validaciones
- estados del dominio

Su única responsabilidad es renderizar la navegación.

---

# Flujo

```
navigation.ts

↓

Sidebar

↓

DashboardLayout

↓

Outlet

↓

View
```

---

# Integración con React Router

Cada opción del menú navegará mediante `NavLink`.

Ejemplo:

```
Contactos

↓

/contactos
```

```
Registros

↓

/registros
```

```
Nuevo Registro

↓

/registros/nuevo
```

```
Estados

↓

/estados
```

```
Administración

↓

/administracion
```

---

# Accesibilidad

El Sidebar deberá incluir:

- navegación mediante teclado
- focus visible
- tooltips cuando esté colapsado
- atributos `aria-label`
- contraste adecuado
- soporte para lectores de pantalla

---

# Próximas mejoras

- Persistir el estado expandido/colapsado en Local Storage.
- Implementar permisos por rol para ocultar opciones del menú.
- Añadir buscador de navegación.
- Incorporar indicadores (Badges) para notificaciones.
- Agregar soporte para submenús colapsables.
- Integrar selector de tema (claro/oscuro) si el proyecto lo requiere.

---

# Resultado esperado

Un sidebar moderno, reutilizable y escalable con un comportamiento similar al de ChatGPT:

- Diseño limpio y minimalista.
- Colapsable con animaciones suaves.
- Responsive para escritorio, tablet y móvil.
- Integrado con React Router.
- Construido con shadcn/ui.
- Adaptado al sistema de diseño del proyecto mediante los tokens CSS existentes.
- Compatible con la arquitectura MVC utilizada en el proyecto.
- para inconos itilizar lucide-react ya esta instaldo