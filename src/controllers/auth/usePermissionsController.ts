import { useMemo, useState } from 'react'

import { useSessionController } from '@/controllers/auth/useSessionController'
import type { AuthUserRole } from '@/models/auth/roles.model'
import { authUserRoles, roleDefinitions } from '@/models/auth/roles.model'
import {
  buildPermissionActionItems,
  countGrantedPermissions,
} from '@/utils/permissions'

function usePermissionsController() {
  const { user } = useSessionController()
  const currentRole = user?.rol ?? authUserRoles[0]
  const [selectedRole, setSelectedRole] = useState<AuthUserRole>(currentRole)

  const selectedRoleDefinition = roleDefinitions[selectedRole]
  const currentRoleDefinition = roleDefinitions[currentRole]

  const actionItems = useMemo(
    () => buildPermissionActionItems(selectedRole),
    [selectedRole],
  )

  const roles = useMemo(
    () =>
      authUserRoles.map((role) => ({
        role,
        ...roleDefinitions[role],
        grantedActions: countGrantedPermissions(role),
      })),
    [],
  )

  return {
    currentRole,
    currentRoleDefinition,
    selectedRole,
    selectedRoleDefinition,
    roles,
    actionItems,
    grantedActions: actionItems.filter((item) => item.allowed).length,
    totalActions: actionItems.length,
    isPreviewingCurrentRole: currentRole === selectedRole,
    selectRole: setSelectedRole,
  }
}

export { usePermissionsController }
