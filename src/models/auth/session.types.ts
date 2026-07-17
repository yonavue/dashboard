import type { AuthLoginResponse, AuthUser } from '@/models/auth/auth.types'

type SessionStatus = 'anonymous' | 'authenticated' | 'refreshing' | 'expired'

type SessionTerminationReason =
  | 'manual'
  | 'inactivity'
  | 'refresh_failed'
  | 'expired'

type SessionSnapshot = {
  user: AuthUser | null
  token: string | null
  refreshToken: string | null
  status: SessionStatus
  expiresAt: number | null
  refreshExpiresAt: number | null
  lastActivityAt: number | null
  inactivityDeadlineAt: number | null
  terminationReason: SessionTerminationReason | null
}

type SessionBootstrapResult = {
  session: SessionSnapshot
  authResult: AuthLoginResponse
}

type SessionRefreshResult = {
  token: string
  expiresAt: number
  refreshExpiresAt: number
}

type SessionServiceConfig = {
  accessTokenTtlMs: number
  refreshTokenTtlMs: number
  refreshWindowMs: number
  inactivityTimeoutMs: number
  refreshDelayMs: number
}

export type {
  SessionBootstrapResult,
  SessionRefreshResult,
  SessionServiceConfig,
  SessionSnapshot,
  SessionStatus,
  SessionTerminationReason,
}
