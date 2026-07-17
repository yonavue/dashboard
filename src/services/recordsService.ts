import axios from 'axios'

import type { RecordDetail } from '@/models/users/record-detail.types'
import { recordDetailsMock } from '@/models/users/record-detail.types'
import { userRecordsMock } from '@/models/users/record.mock'
import {
  RecordServiceError,
  type CreateRecordFormValues,
  type CreateRecordSuccess,
  type RecordServiceErrorCode,
} from '@/models/users/create-record.types'
import type { RecordStatus, UserRecord } from '@/models/users/record.types'
import { serviceConfig } from '@/services/config'
import { http } from '@/services/http'

type UpdateRecordStatusResponse = {
  id: string
  estado: RecordStatus
}

type RecordsService = {
  listRecords(): Promise<UserRecord[]>
  getRecordDetail(recordId: string): Promise<RecordDetail | null>
  createRecord(data: CreateRecordFormValues): Promise<CreateRecordSuccess>
  updateRecordStatus(
    recordId: string,
    nextStatus: RecordStatus,
  ): Promise<UpdateRecordStatusResponse>
  subscribeToRecordsUpdates(listener: () => void): () => void
  getRecordsVersion(): number
}

let recordsVersion = 0
const recordsListeners = new Set<() => void>()

let recordsCache: UserRecord[] = userRecordsMock.map((record) => ({ ...record }))
let recordDetailsCache: RecordDetail[] = recordDetailsMock.map((record) => ({
  ...record,
}))

function emitRecordsUpdate() {
  recordsVersion += 1
  recordsListeners.forEach((listener) => {
    listener()
  })
}

function delay(ms: number) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms)
  })
}

function normalizeValue(value: string) {
  return value.trim().toLowerCase()
}

function buildNextRecordId() {
  return `rec-${String(recordsCache.length + 1).padStart(3, '0')}`
}

function buildNextRecordCode() {
  return `USR-${String(1000 + recordsCache.length + 1)}`
}

function cloneUserRecord(record: UserRecord) {
  return { ...record }
}

function cloneRecordDetail(record: RecordDetail) {
  return { ...record }
}

function inferErrorCode(
  status: number | undefined,
  code: string | undefined,
): RecordServiceErrorCode {
  if (code === 'DUPLICATE_EMAIL' || code === 'DUPLICATE_DOCUMENT' || code === 'NOT_FOUND') {
    return code
  }

  if (status === 404) {
    return 'NOT_FOUND'
  }

  return 'UNKNOWN'
}

function normalizeRecordServiceError(error: unknown, fallbackMessage: string) {
  if (error instanceof RecordServiceError) {
    return error
  }

  if (axios.isAxiosError<{ message?: string; code?: string }>(error)) {
    const status = error.response?.status
    const code = inferErrorCode(status, error.response?.data?.code)

    return new RecordServiceError(
      error.response?.data?.message ?? fallbackMessage,
      code,
      status ?? 500,
    )
  }

  return new RecordServiceError(fallbackMessage, 'UNKNOWN', 500)
}

function syncListCache(records: UserRecord[]) {
  recordsCache = records.map(cloneUserRecord)
}

function syncDetailCache(recordDetail: RecordDetail) {
  const nextDetail = cloneRecordDetail(recordDetail)
  const detailIndex = recordDetailsCache.findIndex((record) => record.id === nextDetail.id)

  if (detailIndex >= 0) {
    recordDetailsCache[detailIndex] = nextDetail
  } else {
    recordDetailsCache = [...recordDetailsCache, nextDetail]
  }

  const listRecord: UserRecord = {
    id: nextDetail.id,
    codigo: nextDetail.codigo,
    nombre: nextDetail.nombre,
    documento: nextDetail.documento,
    correo: nextDetail.correo,
    telefono: nextDetail.telefono,
    estado: nextDetail.estado,
  }

  const recordIndex = recordsCache.findIndex((record) => record.id === listRecord.id)

  if (recordIndex >= 0) {
    recordsCache[recordIndex] = listRecord
  } else {
    recordsCache = [...recordsCache, listRecord]
  }
}

const localRecordsService: RecordsService = {
  async listRecords() {
    await delay(120)

    return recordsCache.map(cloneUserRecord)
  },

  async getRecordDetail(recordId) {
    await delay(120)

    const recordDetail = recordDetailsCache.find((record) => record.id === recordId) ?? null

    return recordDetail ? cloneRecordDetail(recordDetail) : null
  },

  async createRecord(data) {
    await delay(550)

    const normalizedEmail = normalizeValue(data.correo)
    const normalizedDocument = normalizeValue(data.documento)

    const hasDuplicateEmail = recordsCache.some(
      (record) => normalizeValue(record.correo) === normalizedEmail,
    )

    if (hasDuplicateEmail) {
      throw new RecordServiceError(
        'Ya existe un registro con ese correo.',
        'DUPLICATE_EMAIL',
      )
    }

    const hasDuplicateDocument = recordsCache.some(
      (record) => normalizeValue(record.documento) === normalizedDocument,
    )

    if (hasDuplicateDocument) {
      throw new RecordServiceError(
        'Ya existe un registro con ese documento.',
        'DUPLICATE_DOCUMENT',
      )
    }

    const now = new Date().toISOString().slice(0, 10)
    const newRecord: RecordDetail = {
      id: buildNextRecordId(),
      codigo: buildNextRecordCode(),
      nombre: data.nombre.trim(),
      documento: data.documento.trim(),
      correo: data.correo.trim(),
      telefono: data.telefono.trim(),
      estado: data.estado,
      fechaCreacion: now,
      fechaActualizacion: now,
      fechaUltimoContacto: now,
      contactoResponsable: data.contactoResponsable.trim(),
      cargoContacto: data.cargoContacto.trim(),
      empresa: data.empresa.trim(),
      direccion: data.direccion.trim(),
      observaciones: data.observaciones.trim(),
    }

    syncDetailCache(newRecord)
    emitRecordsUpdate()

    return {
      message: 'Registro creado exitosamente.',
      record: cloneRecordDetail(newRecord),
    }
  },

  async updateRecordStatus(recordId, nextStatus) {
    await delay(300)

    const recordDetail = recordDetailsCache.find((item) => item.id === recordId)

    if (!recordDetail) {
      throw new RecordServiceError(
        'No fue posible encontrar el registro solicitado.',
        'NOT_FOUND',
        404,
      )
    }

    const updatedRecord: RecordDetail = {
      ...recordDetail,
      estado: nextStatus,
      fechaActualizacion: new Date().toISOString().slice(0, 10),
    }

    syncDetailCache(updatedRecord)
    emitRecordsUpdate()

    return {
      id: recordId,
      estado: nextStatus,
    }
  },

  subscribeToRecordsUpdates(listener) {
    recordsListeners.add(listener)

    return () => {
      recordsListeners.delete(listener)
    }
  },

  getRecordsVersion() {
    return recordsVersion
  },
}

const realRecordsService: RecordsService = {
  async listRecords() {
    try {
      const response = await http.get<UserRecord[]>(serviceConfig.apiPaths.records)
      syncListCache(response.data)

      return recordsCache.map(cloneUserRecord)
    } catch (error) {
      throw normalizeRecordServiceError(error, 'No fue posible cargar los registros.')
    }
  },

  async getRecordDetail(recordId) {
    try {
      const response = await http.get<RecordDetail>(
        `${serviceConfig.apiPaths.records}/${recordId}`,
      )

      syncDetailCache(response.data)

      return cloneRecordDetail(response.data)
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        return null
      }

      throw normalizeRecordServiceError(
        error,
        'No fue posible cargar el detalle del registro.',
      )
    }
  },

  async createRecord(data) {
    try {
      const response = await http.post<CreateRecordSuccess>(
        serviceConfig.apiPaths.records,
        data,
      )

      syncDetailCache(response.data.record)
      emitRecordsUpdate()

      return {
        message: response.data.message,
        record: cloneRecordDetail(response.data.record),
      }
    } catch (error) {
      throw normalizeRecordServiceError(error, 'No fue posible crear el registro.')
    }
  },

  async updateRecordStatus(recordId, nextStatus) {
    try {
      const response = await http.patch<UpdateRecordStatusResponse>(
        `${serviceConfig.apiPaths.records}/${recordId}/status`,
        { estado: nextStatus },
      )

      const recordIndex = recordsCache.findIndex((record) => record.id === recordId)

      if (recordIndex >= 0) {
        recordsCache[recordIndex] = {
          ...recordsCache[recordIndex],
          estado: response.data.estado,
        }
      }

      const detailIndex = recordDetailsCache.findIndex((record) => record.id === recordId)

      if (detailIndex >= 0) {
        recordDetailsCache[detailIndex] = {
          ...recordDetailsCache[detailIndex],
          estado: response.data.estado,
          fechaActualizacion: new Date().toISOString().slice(0, 10),
        }
      }

      emitRecordsUpdate()

      return response.data
    } catch (error) {
      throw normalizeRecordServiceError(
        error,
        'No fue posible actualizar el estado.',
      )
    }
  },

  subscribeToRecordsUpdates(listener) {
    recordsListeners.add(listener)

    return () => {
      recordsListeners.delete(listener)
    }
  },

  getRecordsVersion() {
    return recordsVersion
  },
}

const recordsService: RecordsService = serviceConfig.useLocalData
  ? localRecordsService
  : realRecordsService

export { recordsService }
