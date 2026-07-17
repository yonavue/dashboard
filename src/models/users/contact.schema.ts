import { z } from 'zod'

const contactStatusValues = ['activo', 'pendiente', 'inactivo'] as const

const contactSchema = z.object({
  nombre: z
    .string()
    .trim()
    .min(1, 'El nombre es obligatorio.')
    .min(2, 'El nombre debe tener al menos 2 caracteres.'),
  documento: z
    .string()
    .trim()
    .min(1, 'El documento es obligatorio.')
    .min(6, 'El documento debe tener al menos 6 caracteres.'),
  correo: z
    .string()
    .trim()
    .min(1, 'El correo es obligatorio.')
    .email('Ingresa un correo valido.'),
  telefono: z
    .string()
    .trim()
    .min(1, 'El telefono es obligatorio.')
    .min(7, 'El telefono debe tener al menos 7 caracteres.'),
  estado: z.enum(contactStatusValues, {
    error: 'Selecciona un estado valido.',
  }),
})

export { contactSchema, contactStatusValues }
