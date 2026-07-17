import { z } from 'zod'

import { recordStatusValues } from '@/models/users/record.types'

const createRecordSchema = z.object({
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
  estado: z.enum(recordStatusValues, {
    error: 'Selecciona un estado valido.',
  }),
  empresa: z
    .string()
    .trim()
    .min(1, 'La empresa es obligatoria.')
    .min(2, 'La empresa debe tener al menos 2 caracteres.'),
  contactoResponsable: z
    .string()
    .trim()
    .min(1, 'El contacto responsable es obligatorio.')
    .min(2, 'El contacto responsable debe tener al menos 2 caracteres.'),
  cargoContacto: z
    .string()
    .trim()
    .min(1, 'El cargo es obligatorio.')
    .min(2, 'El cargo debe tener al menos 2 caracteres.'),
  direccion: z
    .string()
    .trim()
    .min(1, 'La direccion es obligatoria.')
    .min(5, 'La direccion debe tener al menos 5 caracteres.'),
  observaciones: z
    .string()
    .trim()
    .min(1, 'Las observaciones son obligatorias.')
    .min(10, 'Las observaciones deben tener al menos 10 caracteres.'),
})

export { createRecordSchema }
