import type { z } from 'zod'

import type { AuthUserRole } from './roles.model'
import { loginSchema } from './login.schema'

type LoginFormValues = z.infer<typeof loginSchema>

type AuthUser = {
  id: string
  nombre: string
  username: string
  correo: string
  rol: AuthUserRole
}

type AuthLoginResponse = {
  token: string
  user: AuthUser
}

type AuthMockUser = AuthUser & {
  password: string
}

export type { AuthLoginResponse, AuthMockUser, AuthUser, AuthUserRole, LoginFormValues }
