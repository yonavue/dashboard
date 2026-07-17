import { Navigate, Outlet } from 'react-router-dom'

import { useInactivityController } from '@/controllers/auth/useInactivityController'
import { useSessionController } from '@/controllers/auth/useSessionController'
import { routes } from '@/routes/route-paths'

function GuestOnlyRoute() {
  const { isAuthenticated } = useSessionController()

  if (isAuthenticated) {
    return <Navigate to={routes.records.root} replace />
  }

  return <Outlet />
}

function ProtectedRoute() {
  const { isAuthenticated } = useSessionController({ autoRefresh: true })

  useInactivityController({
    enabled: isAuthenticated,
  })

  if (!isAuthenticated) {
    return <Navigate to={routes.auth.login} replace />
  }

  return <Outlet />
}

export { GuestOnlyRoute, ProtectedRoute }
