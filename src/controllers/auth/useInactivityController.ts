import { useEffect, useRef } from 'react'

import { useSessionController } from '@/controllers/auth/useSessionController'
import { isInactivityDeadlineExpired } from '@/services/sessionService'

type UseInactivityControllerOptions = {
  enabled?: boolean
}

function useInactivityController(options: UseInactivityControllerOptions = {}) {
  const { enabled = true } = options
  const {
    isAuthenticated,
    inactivityDeadlineAt,
    registerActivity,
    logout,
    status,
  } = useSessionController()
  const lastTrackedActivityRef = useRef(0)

  useEffect(() => {
    if (!enabled || !isAuthenticated || status === 'refreshing') {
      return
    }

    const handleActivity = () => {
      const nextTimestamp = Date.now()

      if (nextTimestamp - lastTrackedActivityRef.current < 1000) {
        return
      }

      lastTrackedActivityRef.current = nextTimestamp
      registerActivity()
    }

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        handleActivity()
      }
    }

    window.addEventListener('pointerdown', handleActivity, { passive: true })
    window.addEventListener('keydown', handleActivity)
    window.addEventListener('scroll', handleActivity, { passive: true })
    window.addEventListener('touchstart', handleActivity, { passive: true })
    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      window.removeEventListener('pointerdown', handleActivity)
      window.removeEventListener('keydown', handleActivity)
      window.removeEventListener('scroll', handleActivity)
      window.removeEventListener('touchstart', handleActivity)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [enabled, isAuthenticated, registerActivity, status])

  useEffect(() => {
    if (!enabled || !isAuthenticated || !inactivityDeadlineAt) {
      return
    }

    if (isInactivityDeadlineExpired(inactivityDeadlineAt, Date.now())) {
      logout('inactivity')
      return
    }

    const timeoutId = window.setTimeout(() => {
      logout('inactivity')
    }, Math.max(inactivityDeadlineAt - Date.now(), 0))

    return () => {
      window.clearTimeout(timeoutId)
    }
  }, [enabled, inactivityDeadlineAt, isAuthenticated, logout])
}

export { useInactivityController }
