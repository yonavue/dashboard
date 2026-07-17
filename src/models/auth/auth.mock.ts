import type { AuthMockUser } from '@/models/auth/auth.types'

const authUsersMock: AuthMockUser[] = [
  {
    id: 'auth-001',
    nombre: 'Administrador Principal',
    username: 'admin',
    correo: 'admin@legendaryum.com',
    rol: 'admin',
    password: 'admin123',
  },
  {
    id: 'auth-002',
    nombre: 'Analista Operativo',
    username: 'analista',
    correo: 'analista@legendaryum.com',
    rol: 'analista',
    password: 'analista123',
  },
]

export { authUsersMock }
