const authUserRoles = ['admin', 'analista'] as const

type AuthUserRole = (typeof authUserRoles)[number]

type RoleDefinition = {
  label: string
  shortLabel: string
  description: string
}

const roleDefinitions: Record<AuthUserRole, RoleDefinition> = {
  admin: {
    label: 'Administrador',
    shortLabel: 'Admin',
    description:
      'Puede operar el modulo completo y administrar acciones criticas.',
  },
  analista: {
    label: 'Analista',
    shortLabel: 'Analista',
    description:
      'Puede consultar informacion y operar acciones permitidas por negocio.',
  },
}

export { authUserRoles, roleDefinitions }
export type { AuthUserRole, RoleDefinition }
