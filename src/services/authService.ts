import axios from 'axios'

import { authUsersMock } from '@/models/auth/auth.mock'
import type { AuthLoginResponse, LoginFormValues } from '@/models/auth/auth.types'
import { serviceConfig } from '@/services/config'
import { http } from '@/services/http'

type AuthService = {
  login(credentials: LoginFormValues): Promise<AuthLoginResponse>
}

function delay(ms: number) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms)
  })
}

function normalizeLoginError(error: unknown) {
  if (axios.isAxiosError<{ message?: string }>(error)) {
    return new Error(
      error.response?.data?.message ?? 'No fue posible iniciar sesion.',
    )
  }

  if (error instanceof Error) {
    return error
  }

  return new Error('No fue posible iniciar sesion.')
}

const localAuthService: AuthService = {
  async login(credentials) {
    await delay(450)

    const user = authUsersMock.find(
      (record) =>
        record.username === credentials.username.trim() &&
        record.password === credentials.password,
    )

    if (!user) {
      throw new Error('Usuario o contrasena invalidos.')
    }

    return {
      token: `mock-token-${user.id}-${Date.now()}`,
      user: {
        id: user.id,
        nombre: user.nombre,
        username: user.username,
        correo: user.correo,
        rol: user.rol,
      },
    }
  },
}

const realAuthService: AuthService = {
  async login(credentials) {
    try {
      const response = await http.post<AuthLoginResponse>(
        serviceConfig.apiPaths.authLogin,
        credentials,
      )

      return response.data
    } catch (error) {
      throw normalizeLoginError(error)
    }
  },
}

const authService: AuthService = serviceConfig.useLocalData
  ? localAuthService
  : realAuthService

export { authService }
