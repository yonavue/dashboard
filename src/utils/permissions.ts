import type {
  PermissionAction,
  PermissionActionDefinition,
  PermissionActionItem,
  PermissionsMatrix,
  RolePermissions,
} from '@/models/auth/permissions.types'
import type { AuthUserRole } from '@/models/auth/roles.model'

const permissionActionDefinitions: PermissionActionDefinition[] = [
  {
    action: 'create',
    label: 'Crear',
    description: 'Permite registrar nuevos elementos operativos dentro del sistema.',
  },
  {
    action: 'edit',
    label: 'Editar',
    description: 'Permite modificar informacion existente y ajustar datos clave.',
  },
  {
    action: 'changeStatus',
    label: 'Cambiar estado',
    description: 'Permite activar, desactivar o mover el estado del recurso.',
  },
  {
    action: 'viewDetail',
    label: 'Ver detalle',
    description: 'Permite abrir la vista de detalle y consultar contexto completo.',
  },
] as const

const permissionsMatrix: PermissionsMatrix = {
  admin: {
    create: true,
    edit: true,
    changeStatus: true,
    viewDetail: true,
  },
  analista: {
    create: false,
    edit: true,
    changeStatus: false,
    viewDetail: true,
  },
}

function getRolePermissions(role: AuthUserRole): RolePermissions {
  return permissionsMatrix[role]
}

function canRolePerformAction(role: AuthUserRole, action: PermissionAction) {
  return getRolePermissions(role)[action]
}

function buildPermissionActionItems(role: AuthUserRole): PermissionActionItem[] {
  return permissionActionDefinitions.map((definition) => ({
    ...definition,
    allowed: canRolePerformAction(role, definition.action),
  }))
}

function countGrantedPermissions(role: AuthUserRole) {
  return buildPermissionActionItems(role).filter((item) => item.allowed).length
}

export {
  buildPermissionActionItems,
  canRolePerformAction,
  countGrantedPermissions,
  getRolePermissions,
  permissionActionDefinitions,
  permissionsMatrix,
}
