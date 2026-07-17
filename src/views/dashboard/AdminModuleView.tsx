import type { ReactNode } from 'react'
import { Eye, PencilLine, Plus, RefreshCcw, ShieldCheck } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { usePermissionsController } from '@/controllers/auth/usePermissionsController'
import type { PermissionAction } from '@/models/auth/permissions.types'

function getPermissionIcon(action: PermissionAction): ReactNode {
  switch (action) {
    case 'create':
      return <Plus className="size-4" />
    case 'edit':
      return <PencilLine className="size-4" />
    case 'changeStatus':
      return <RefreshCcw className="size-4" />
    case 'viewDetail':
      return <Eye className="size-4" />
    default:
      return <ShieldCheck className="size-4" />
  }
}

function AdminModuleView() {
  const {
    currentRoleDefinition,
    selectedRole,
    selectedRoleDefinition,
    roles,
    actionItems,
    grantedActions,
    totalActions,
    isPreviewingCurrentRole,
    selectRole,
  } = usePermissionsController()

  return (
    <section className="space-y-6 rounded-[32px] border border-border bg-card/70 p-6 shadow-xs backdrop-blur-sm">
      <header className="space-y-3">
        <span className="inline-flex w-fit rounded-full bg-primary/15 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          Modulo de permisos
        </span>
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            Acciones visibles por rol
          </h2>
          <p className="max-w-3xl text-sm leading-6 text-muted-foreground sm:text-base">
            Este modulo interno centraliza permisos reutilizables para crear, editar,
            cambiar estado y ver detalle. La vista permite previsualizar que acciones
            quedan habilitadas segun el rol seleccionado.
          </p>
        </div>
      </header>

      <section className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <article className="rounded-3xl border border-border bg-background/70 p-5">
          <p className="text-sm font-medium uppercase tracking-[0.16em] text-muted-foreground">
            Rol autenticado
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <Badge variant="secondary" className="px-3 py-1 uppercase tracking-[0.12em]">
              {currentRoleDefinition.label}
            </Badge>
            <p className="text-sm leading-6 text-muted-foreground">
              {currentRoleDefinition.description}
            </p>
          </div>
        </article>

        <article className="rounded-3xl border border-border bg-background/70 p-5">
          <p className="text-sm font-medium uppercase tracking-[0.16em] text-muted-foreground">
            Resumen de vista previa
          </p>
          <div className="mt-3 flex items-end justify-between gap-4">
            <div>
              <p className="text-3xl font-semibold tracking-tight text-foreground">
                {grantedActions}/{totalActions}
              </p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                acciones visibles para {selectedRoleDefinition.shortLabel.toLowerCase()}.
              </p>
            </div>
            <Badge
              variant={isPreviewingCurrentRole ? 'default' : 'secondary'}
              className="px-3 py-1 uppercase tracking-[0.12em]"
            >
              {isPreviewingCurrentRole ? 'Rol actual' : 'Vista previa'}
            </Badge>
          </div>
        </article>
      </section>

      <section className="space-y-4">
        <div className="space-y-1">
          <p className="text-sm font-medium uppercase tracking-[0.16em] text-muted-foreground">
            Seleccion de rol
          </p>
          <p className="text-sm leading-6 text-muted-foreground">
            Cambia el rol para comparar permisos sin duplicar reglas en la UI.
          </p>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {roles.map((roleItem) => {
            const isActive = roleItem.role === selectedRole

            return (
              <button
                key={roleItem.role}
                type="button"
                onClick={() => selectRole(roleItem.role)}
                className={`rounded-3xl border p-5 text-left transition ${
                  isActive
                    ? 'border-primary bg-primary/10 shadow-[0_0_0_1px_hsl(var(--primary)/0.18)]'
                    : 'border-border bg-background/70 hover:border-primary/30 hover:bg-background'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-base font-semibold text-foreground">
                      {roleItem.label}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {roleItem.description}
                    </p>
                  </div>
                  <Badge variant={isActive ? 'default' : 'secondary'}>
                    {roleItem.grantedActions} acciones
                  </Badge>
                </div>
              </button>
            )
          })}
        </div>
      </section>

      <section className="space-y-4">
        <div className="space-y-1">
          <p className="text-sm font-medium uppercase tracking-[0.16em] text-muted-foreground">
            Acciones del rol seleccionado
          </p>
          <p className="text-sm leading-6 text-muted-foreground">
            Acciones evaluadas mediante la utilidad central de permisos.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {actionItems.map((actionItem) => (
            <article
              key={actionItem.action}
              className="rounded-3xl border border-border bg-background/70 p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-3">
                  <span className="inline-flex rounded-2xl bg-primary/10 p-2 text-primary">
                    {getPermissionIcon(actionItem.action)}
                  </span>
                  <div>
                    <p className="text-base font-semibold text-foreground">
                      {actionItem.label}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {actionItem.description}
                    </p>
                  </div>
                </div>

                <Badge
                  variant={actionItem.allowed ? 'default' : 'secondary'}
                  className="uppercase tracking-[0.12em]"
                >
                  {actionItem.allowed ? 'Visible' : 'Oculto'}
                </Badge>
              </div>

              <div className="mt-5">
                <Button
                  type="button"
                  variant={actionItem.allowed ? 'default' : 'outline'}
                  disabled={!actionItem.allowed}
                  className="w-full rounded-2xl"
                >
                  {actionItem.allowed
                    ? `Accion disponible: ${actionItem.label}`
                    : `Accion restringida: ${actionItem.label}`}
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </section>
  )
}

export default AdminModuleView
