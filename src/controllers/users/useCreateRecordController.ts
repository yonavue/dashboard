import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'

import { recordsService } from '@/api'
import { createRecordSchema } from '@/models/users/create-record.schema'
import {
  RecordServiceError,
  type CreateRecordFormValues,
  type CreateRecordSuccess,
} from '@/models/users/create-record.types'
import { recordStatusValues } from '@/models/users/record.types'
import { buildRecordDetailPath, routes } from '@/routes/route-paths'

function useCreateRecordController() {
  const navigate = useNavigate()
  const [createdRecord, setCreatedRecord] = useState<CreateRecordSuccess | null>(null)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const form = useForm<CreateRecordFormValues>({
    resolver: zodResolver(createRecordSchema),
    defaultValues: {
      nombre: '',
      documento: '',
      correo: '',
      telefono: '',
      estado: 'activo',
      empresa: '',
      contactoResponsable: '',
      cargoContacto: '',
      direccion: '',
      observaciones: '',
    },
    mode: 'onBlur',
  })

  const onSubmit = form.handleSubmit(async (values) => {
    setSubmitError(null)

    try {
      const result = await recordsService.createRecord(values)
      setCreatedRecord(result)
      form.reset({
        ...form.formState.defaultValues,
        estado: 'activo',
      })
    } catch (error) {
      if (error instanceof RecordServiceError) {
        setSubmitError(error.message)
        return
      }

      setSubmitError('No fue posible crear el registro.')
    }
  })

  const goToRecords = () => {
    navigate(routes.records.root)
  }

  const goToCreatedRecordDetail = () => {
    if (!createdRecord) {
      return
    }

    navigate(buildRecordDetailPath(createdRecord.record.id))
  }

  return {
    ...form,
    onSubmit,
    createdRecord,
    submitError,
    statusOptions: recordStatusValues,
    goToRecords,
    goToCreatedRecordDetail,
  }
}

export { useCreateRecordController }
