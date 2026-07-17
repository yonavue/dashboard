import { z } from 'zod'

const loginSchema = z.object({
  username: z
    .string()
    .trim()
    .min(1, 'El usuario es obligatorio.')
    .min(3, 'El usuario debe tener al menos 3 caracteres.'),
  password: z
    .string()
    .min(1, 'La contrasena es obligatoria.')
    .min(6, 'La contrasena debe tener al menos 6 caracteres.'),
})

export { loginSchema }
