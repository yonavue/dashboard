import type { AuthUserRole } from '@/models/auth/roles.model'

const permissionActions = [
  'create',
  'edit',
  'changeStatus',
  'viewDetail',
] as const

type PermissionAction = (typeof permissionActions)[number]

type RolePermissions = Record<PermissionAction, boolean>
type PermissionsMatrix = Record<AuthUserRole, RolePermissions>

type PermissionActionDefinition = {
  action: PermissionAction
  label: string
  description: string
}

type PermissionActionItem = PermissionActionDefinition & {
  allowed: boolean
}

export { permissionActions }
export type {
  PermissionAction,
  PermissionActionDefinition,
  PermissionActionItem,
  PermissionsMatrix,
  RolePermissions,
}
