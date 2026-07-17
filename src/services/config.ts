function normalizeBaseUrl(value: string | undefined, fallback: string) {
  const normalizedValue = value?.trim()

  if (!normalizedValue) {
    return fallback
  }

  return normalizedValue.endsWith('/')
    ? normalizedValue.slice(0, -1)
    : normalizedValue
}

function parseBooleanEnv(value: string | undefined, fallback: boolean) {
  if (!value) {
    return fallback
  }

  const normalizedValue = value.trim().toLowerCase()

  if (['true', '1', 'yes', 'on'].includes(normalizedValue)) {
    return true
  }

  if (['false', '0', 'no', 'off'].includes(normalizedValue)) {
    return false
  }

  return fallback
}

const apiPaths = {
  authLogin: '/auth/login',
  records: '/records',
} as const

const serviceConfig = {
  useLocalData: parseBooleanEnv(import.meta.env.VITE_USE_LOCAL_DATA, true),
  apiBaseUrl: normalizeBaseUrl(import.meta.env.VITE_API_BASE_URL, '/api'),
  apiPaths,
} as const

export { serviceConfig }
