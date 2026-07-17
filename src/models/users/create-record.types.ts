import type { z } from 'zod'

import { createRecordSchema } from '@/models/users/create-record.schema'
import type { RecordDetail } from '@/models/users/record-detail.types'

type CreateRecordFormValues = z.infer<typeof createRecordSchema>
type CreateRecordFieldName = keyof CreateRecordFormValues

type CreateRecordSuccess = {
  message: string
  record: RecordDetail
}

type RecordServiceErrorCode =
  | 'DUPLICATE_EMAIL'
  | 'DUPLICATE_DOCUMENT'
  | 'NOT_FOUND'
  | 'UNKNOWN'

class RecordServiceError extends Error {
  readonly code: RecordServiceErrorCode
  readonly status: number

  constructor(message: string, code: RecordServiceErrorCode, status = 409) {
    super(message)
    this.name = 'RecordServiceError'
    this.code = code
    this.status = status
  }
}

const createRecordFieldNames = {
  nombre: 'nombre',
  documento: 'documento',
  correo: 'correo',
  telefono: 'telefono',
  estado: 'estado',
  empresa: 'empresa',
  contactoResponsable: 'contactoResponsable',
  cargoContacto: 'cargoContacto',
  direccion: 'direccion',
  observaciones: 'observaciones',
} as const satisfies Record<CreateRecordFieldName, CreateRecordFieldName>

export { createRecordFieldNames, RecordServiceError }
export type {
  CreateRecordFieldName,
  CreateRecordFormValues,
  CreateRecordSuccess,
  RecordServiceErrorCode,
}
