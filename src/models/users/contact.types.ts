import type { z } from 'zod'
import { contactSchema, contactStatusValues } from './contact.schema'

type ContactFormValues = z.infer<typeof contactSchema>
type ContactStatus = (typeof contactStatusValues)[number]
type ContactFieldName = keyof ContactFormValues

const contactFieldNames = {
  nombre: 'nombre',
  documento: 'documento',
  correo: 'correo',
  telefono: 'telefono',
  estado: 'estado',
} as const satisfies Record<ContactFieldName, ContactFieldName>

export { contactFieldNames }
export type { ContactFieldName, ContactFormValues, ContactStatus }
