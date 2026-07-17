import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { contactSchema, contactStatusValues } from '../../models/users/contact.schema'
import type { ContactFormValues } from '../../models/users/contact.types'

function useContactFormController() {
  const [lastSubmittedContact, setLastSubmittedContact] =
    useState<ContactFormValues | null>(null)

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      nombre: '',
      documento: '',
      correo: '',
      telefono: '',
      estado: 'activo',
    },
    mode: 'onBlur',
  })

  const onSubmit = form.handleSubmit((values) => {
    setLastSubmittedContact(values)
  })

  return {
    ...form,
    onSubmit,
    lastSubmittedContact,
    statusOptions: contactStatusValues,
  }
}

export { useContactFormController }
