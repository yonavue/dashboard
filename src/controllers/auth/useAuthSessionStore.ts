import { create } from 'zustand'

import type {
  SessionSnapshot,
  SessionTerminationReason,
} from '@/models/auth/session.types'

type AuthSessionState = SessionSnapshot & {
  setSession: (payload: SessionSnapshot) => void
  updateSession: (payload: Partial<SessionSnapshot>) => void
  clearSession: (reason?: SessionTerminationReason) => void
}

const initialSessionState: SessionSnapshot = {
  token: null,
  refreshToken: null,
  user: null,
  status: 'anonymous',
  expiresAt: null,
  refreshExpiresAt: null,
  lastActivityAt: null,
  inactivityDeadlineAt: null,
  terminationReason: null,
}

const useAuthSessionStore = create<AuthSessionState>()((set) => ({
  ...initialSessionState,
  setSession: (payload) => {
    set({
      ...payload,
      terminationReason: null,
    })
  },
  updateSession: (payload) => {
    set((state) => ({
      ...state,
      ...payload,
    }))
  },
  clearSession: (reason = 'manual') => {
    set({
      ...initialSessionState,
      status: reason === 'expired' ? 'expired' : 'anonymous',
      terminationReason: reason,
    })
  },
}))

function getUserInitials(name?: string | null) {
  if (!name) {
    return 'US'
  }

  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}

export { getUserInitials, useAuthSessionStore }
