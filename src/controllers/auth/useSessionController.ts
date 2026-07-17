import { useCallback, useEffect } from 'react'
import { useShallow } from 'zustand/react/shallow'

import { useAuthSessionStore } from '@/controllers/auth/useAuthSessionStore'
import type { AuthLoginResponse } from '@/models/auth/auth.types'
import type { SessionTerminationReason } from '@/models/auth/session.types'
import {
  bootstrapSession,
  clearMemorySession,
  isSessionActive,
  refreshSession as refreshSessionRequest,
  sessionServiceConfig,
  shouldRefreshSession,
  touchSessionActivity,
} from '@/services/sessionService'

type UseSessionControllerOptions = {
  autoRefresh?: boolean
}

function useSessionController(options: UseSessionControllerOptions = {}) {
  const { autoRefresh = false } = options
  const session = useAuthSessionStore(useShallow((state) => ({
    user: state.user,
    token: state.token,
    refreshToken: state.refreshToken,
    status: state.status,
    expiresAt: state.expiresAt,
    refreshExpiresAt: state.refreshExpiresAt,
    lastActivityAt: state.lastActivityAt,
    inactivityDeadlineAt: state.inactivityDeadlineAt,
    terminationReason: state.terminationReason,
  })))
  const setSession = useAuthSessionStore((state) => state.setSession)
  const updateSession = useAuthSessionStore((state) => state.updateSession)
  const clearSession = useAuthSessionStore((state) => state.clearSession)

  const logout = useCallback(
    (reason: SessionTerminationReason = 'manual') => {
      clearMemorySession()
      clearSession(reason)
    },
    [clearSession],
  )

  const startSession = useCallback(
    (authResult: AuthLoginResponse) => {
      const { session: nextSession } = bootstrapSession(authResult)
      setSession(nextSession)
    },
    [setSession],
  )

  const refreshSession = useCallback(async () => {
    if (!isSessionActive(session) || session.status === 'refreshing') {
      return
    }

    updateSession({
      status: 'refreshing',
      terminationReason: null,
    })

    try {
      const refreshedSession = await refreshSessionRequest(session)

      updateSession({
        token: refreshedSession.token,
        status: 'authenticated',
        expiresAt: refreshedSession.expiresAt,
        refreshExpiresAt: refreshedSession.refreshExpiresAt,
        terminationReason: null,
      })
    } catch {
      logout('refresh_failed')
    }
  }, [logout, session, updateSession])

  const registerActivity = useCallback(() => {
    if (!isSessionActive(session)) {
      return
    }

    updateSession(touchSessionActivity(session))
  }, [session, updateSession])

  useEffect(() => {
    if (
      !autoRefresh ||
      !isSessionActive(session) ||
      session.status === 'refreshing'
    ) {
      return
    }

    if (!session.expiresAt || !session.refreshExpiresAt) {
      return
    }

    const now = Date.now()

    if (session.refreshExpiresAt <= now) {
      logout('expired')
      return
    }

    if (shouldRefreshSession(session, now)) {
      void refreshSession()
      return
    }

    const refreshAt = Math.max(
      session.expiresAt - sessionServiceConfig.refreshWindowMs,
      now,
    )
    const timeoutId = window.setTimeout(() => {
      void refreshSession()
    }, refreshAt - now)

    return () => {
      window.clearTimeout(timeoutId)
    }
  }, [autoRefresh, logout, refreshSession, session])

  return {
    ...session,
    isAuthenticated: isSessionActive(session),
    startSession,
    refreshSession,
    registerActivity,
    logout,
  }
}

export { useSessionController }
