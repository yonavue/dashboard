import type { AuthLoginResponse } from '@/models/auth/auth.types'
import type {
  SessionBootstrapResult,
  SessionRefreshResult,
  SessionServiceConfig,
  SessionSnapshot,
} from '@/models/auth/session.types'

const sessionServiceConfig: SessionServiceConfig = {
  accessTokenTtlMs: 5 * 60 * 1000,
  refreshTokenTtlMs: 30 * 60 * 1000,
  refreshWindowMs: 60 * 1000,
  inactivityTimeoutMs: 10 * 60 * 1000,
  refreshDelayMs: 350,
}

type SessionMemoryState = {
  token: string | null
  refreshToken: string | null
}

let memorySessionState: SessionMemoryState = {
  token: null,
  refreshToken: null,
}

let pendingRefreshRequest: Promise<SessionRefreshResult> | null = null

function delay(ms: number) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms)
  })
}

function buildRefreshToken(userId: string) {
  return `mock-refresh-${userId}-${crypto.randomUUID()}`
}

function buildAccessToken(userId: string) {
  return `mock-token-${userId}-${Date.now()}`
}

function getTimestamp() {
  return Date.now()
}

function persistMemoryTokens(token: string, refreshToken: string) {
  memorySessionState = {
    token,
    refreshToken,
  }
}

function buildSessionSnapshot(authResult: AuthLoginResponse): SessionSnapshot {
  const now = getTimestamp()
  const refreshToken = buildRefreshToken(authResult.user.id)

  persistMemoryTokens(authResult.token, refreshToken)

  return {
    user: authResult.user,
    token: authResult.token,
    refreshToken,
    status: 'authenticated',
    expiresAt: now + sessionServiceConfig.accessTokenTtlMs,
    refreshExpiresAt: now + sessionServiceConfig.refreshTokenTtlMs,
    lastActivityAt: now,
    inactivityDeadlineAt: now + sessionServiceConfig.inactivityTimeoutMs,
    terminationReason: null,
  }
}

function bootstrapSession(authResult: AuthLoginResponse): SessionBootstrapResult {
  const session = buildSessionSnapshot(authResult)

  return {
    session,
    authResult: {
      token: session.token ?? authResult.token,
      user: authResult.user,
    },
  }
}

function clearMemorySession() {
  memorySessionState = {
    token: null,
    refreshToken: null,
  }
  pendingRefreshRequest = null
}

function getAccessToken() {
  return memorySessionState.token
}

function shouldRefreshSession(session: SessionSnapshot, now = getTimestamp()) {
  if (
    session.status !== 'authenticated' ||
    !session.token ||
    !session.expiresAt ||
    !session.refreshToken ||
    !session.refreshExpiresAt
  ) {
    return false
  }

  if (session.refreshExpiresAt <= now) {
    return false
  }

  return session.expiresAt - now <= sessionServiceConfig.refreshWindowMs
}

function isSessionActive(session: SessionSnapshot) {
  return session.status === 'authenticated' || session.status === 'refreshing'
}

function isInactivityExpired(session: SessionSnapshot, now = getTimestamp()) {
  if (!session.inactivityDeadlineAt) {
    return false
  }

  return session.inactivityDeadlineAt <= now
}

function isInactivityDeadlineExpired(
  inactivityDeadlineAt: number | null,
  now = getTimestamp(),
) {
  if (!inactivityDeadlineAt) {
    return false
  }

  return inactivityDeadlineAt <= now
}

function touchSessionActivity(session: SessionSnapshot, now = getTimestamp()) {
  if (!isSessionActive(session)) {
    return {
      lastActivityAt: session.lastActivityAt,
      inactivityDeadlineAt: session.inactivityDeadlineAt,
    }
  }

  return {
    lastActivityAt: now,
    inactivityDeadlineAt: now + sessionServiceConfig.inactivityTimeoutMs,
  }
}

async function refreshSession(session: SessionSnapshot): Promise<SessionRefreshResult> {
  if (!session.user || !session.refreshToken || !session.refreshExpiresAt) {
    throw new Error('La sesion no tiene refresh token disponible.')
  }

  const currentUser = session.user
  const currentRefreshToken = session.refreshToken

  if (session.refreshExpiresAt <= getTimestamp()) {
    throw new Error('La sesion ya no puede renovarse.')
  }

  if (pendingRefreshRequest) {
    return pendingRefreshRequest
  }

  pendingRefreshRequest = (async () => {
    await delay(sessionServiceConfig.refreshDelayMs)

    const nextToken = buildAccessToken(currentUser.id)
    const expiresAt = getTimestamp() + sessionServiceConfig.accessTokenTtlMs
    const refreshExpiresAt = getTimestamp() + sessionServiceConfig.refreshTokenTtlMs

    persistMemoryTokens(nextToken, currentRefreshToken)

    return {
      token: nextToken,
      expiresAt,
      refreshExpiresAt,
    }
  })()

  try {
    return await pendingRefreshRequest
  } finally {
    pendingRefreshRequest = null
  }
}

export {
  bootstrapSession,
  clearMemorySession,
  getAccessToken,
  isInactivityDeadlineExpired,
  isInactivityExpired,
  isSessionActive,
  refreshSession,
  sessionServiceConfig,
  shouldRefreshSession,
  touchSessionActivity,
}
