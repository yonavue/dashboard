import { useMemo, useState } from 'react'

import { recordsService } from '@/api'
import type { RecordStatus } from '@/models/users/record.types'

type UseRecordStatusControllerParams = {
  recordId: string
  initialStatus: RecordStatus
}

function getNextStatus(status: RecordStatus): RecordStatus {
  return status === 'activo' ? 'inactivo' : 'activo'
}

function getStatusBadgeClassName(status: RecordStatus) {
  switch (status) {
    case 'activo':
      return 'table-badge-active'
    case 'pendiente':
      return 'table-badge-pending'
    case 'inactivo':
      return 'table-badge-inactive'
    default:
      return 'table-surface-soft table-text'
  }
}

function useRecordStatusController({
  recordId,
  initialStatus,
}: UseRecordStatusControllerParams) {
  const [status, setStatus] = useState<RecordStatus>(initialStatus)
  const [isUpdating, setIsUpdating] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const actionLabel = useMemo(
    () => (status === 'activo' ? 'Desactivar' : 'Activar'),
    [status],
  )

  const toggleStatus = async () => {
    const nextStatus = getNextStatus(status)

    setError(null)
    setIsUpdating(true)

    try {
      const response = await recordsService.updateRecordStatus(recordId, nextStatus)
      setStatus(response.estado)
    } catch (serviceError) {
      const message =
        serviceError instanceof Error
          ? serviceError.message
          : 'No fue posible actualizar el estado.'

      setError(message)
    } finally {
      setIsUpdating(false)
    }
  }

  return {
    status,
    error,
    isUpdating,
    actionLabel,
    badgeClassName: getStatusBadgeClassName(status),
    toggleStatus,
  }
}

export { useRecordStatusController }
