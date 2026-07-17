import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'

import { authService } from '@/api'
import { loginSchema } from '@/models/auth/login.schema'
import type { AuthLoginResponse, LoginFormValues } from '@/models/auth/auth.types'
import { routes } from '@/routes/route-paths'
import { useSessionController } from '@/controllers/auth/useSessionController'

function useLoginController() {
  const navigate = useNavigate()
  const { startSession } = useSessionController()
  const [authResult, setAuthResult] = useState<AuthLoginResponse | null>(null)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: '',
      password: '',
    },
    mode: 'onBlur',
  })

  const onSubmit = form.handleSubmit(async (values) => {
    setSubmitError(null)

    try {
      const result = await authService.login(values)
      startSession(result)
      setAuthResult(result)
      form.reset()
      navigate(routes.records.root, { replace: true })
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'No fue posible iniciar sesion.'

      setAuthResult(null)
      setSubmitError(message)
    }
  })

  return {
    ...form,
    onSubmit,
    authResult,
    submitError,
  }
}

export { useLoginController }
