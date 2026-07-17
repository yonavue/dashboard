import { useEffect, useState, useSyncExternalStore } from 'react'

import { recordsService } from '@/api'
import { recordFilterValues } from '@/models/users/record.types'
import type { RecordFilterStatus, UserRecord } from '@/models/users/record.types'

type RecordsTableRequestState = {
  resolvedVersion: number | null
  records: UserRecord[]
  loadError: string | null
}

function normalizeValue(value: string) {
  return value.trim().toLowerCase()
}

function isRecordFilterStatus(value: string): value is RecordFilterStatus {
  return recordFilterValues.some((option) => option === value)
}

function useRecordsTableController() {
  const recordsVersion = useSyncExternalStore(
    recordsService.subscribeToRecordsUpdates,
    recordsService.getRecordsVersion,
    recordsService.getRecordsVersion,
  )
  const [requestState, setRequestState] = useState<RecordsTableRequestState>({
    resolvedVersion: null,
    records: [],
    loadError: null,
  })
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<RecordFilterStatus>('todos')

  useEffect(() => {
    let isActive = true

    const loadRecords = async () => {
      try {
        const nextRecords = await recordsService.listRecords()

        if (!isActive) {
          return
        }

        setRequestState({
          resolvedVersion: recordsVersion,
          records: nextRecords,
          loadError: null,
        })
      } catch (error) {
        if (!isActive) {
          return
        }

        const message =
          error instanceof Error
            ? error.message
            : 'No fue posible cargar los registros.'

        setRequestState({
          resolvedVersion: recordsVersion,
          records: [],
          loadError: message,
        })
      }
    }

    void loadRecords()

    return () => {
      isActive = false
    }
  }, [recordsVersion])

  const isLoading = requestState.resolvedVersion !== recordsVersion
  const records = isLoading ? [] : requestState.records
  const loadError = isLoading ? null : requestState.loadError

  const handleStatusFilterChange = (value: string) => {
    if (isRecordFilterStatus(value)) {
      setStatusFilter(value)
    }
  }

  const normalizedSearchTerm = normalizeValue(searchTerm)
  const filteredRecords = records.filter((record) => {
    const matchesSearch =
      normalizedSearchTerm.length === 0 ||
      normalizeValue(record.nombre).includes(normalizedSearchTerm) ||
      normalizeValue(record.codigo).includes(normalizedSearchTerm)

    const matchesStatus =
      statusFilter === 'todos' || record.estado === statusFilter

    return matchesSearch && matchesStatus
  })

  return {
    records: filteredRecords,
    isLoading,
    loadError,
    searchTerm,
    statusFilter,
    statusOptions: recordFilterValues,
    totalRecords: records.length,
    filteredCount: filteredRecords.length,
    setSearchTerm,
    handleStatusFilterChange,
  }
}

export { useRecordsTableController }
