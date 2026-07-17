const recordStatusValues = ['activo', 'pendiente', 'inactivo'] as const
const recordFilterValues = ['todos', ...recordStatusValues] as const

type RecordStatus = (typeof recordStatusValues)[number]
type RecordFilterStatus = (typeof recordFilterValues)[number]

type UserRecord = {
  id: string
  codigo: string
  nombre: string
  documento: string
  correo: string
  telefono: string
  estado: RecordStatus
}

export { recordFilterValues, recordStatusValues }
export type { RecordFilterStatus, RecordStatus, UserRecord }
