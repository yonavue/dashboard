import type { ReactNode } from 'react'
// import { KeyRound, ShieldCheck } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useLoginController } from '@/controllers/auth/useLoginController'

function LoginView() {
  const {
    register,
    onSubmit,
    // authResult,
    submitError,
    formState: { errors, isSubmitting, isValid },
  } = useLoginController()

  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-12">
      <section className="w-full max-w-xl space-y-6">
        <header className="space-y-3 text-center">
          <span className="inline-flex rounded-full bg-primary/15 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Acceso
          </span>
          <div className="space-y-2">
            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Iniciar sesion
            </h1>
            <p className="text-sm leading-7 text-muted-foreground sm:text-base">
              Ingresa tus credenciales para continuar dentro del sistema.
            </p>
          </div>
        </header>

        {/* <article className="rounded-[32px] border border-border bg-card/70 p-8 shadow-xs backdrop-blur-sm">
          <div className="space-y-4">
            <span className="inline-flex rounded-full bg-primary/15 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Login mockeado
            </span>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Acceso al sistema
            </h1>
            <p className="max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
              Vista principal de autenticacion con formulario controlado por
              `react-hook-form`, validacion con `zod` y consumo de un servicio
              local que simula `POST /api/auth/login`.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <InfoCard
              icon={<ShieldCheck className="size-4" />}
              title="Validacion local"
              description="Verifica usuario y contrasena contra un mock tipado antes de devolver el token falso."
            />
            <InfoCard
              icon={<KeyRound className="size-4" />}
              title="Credenciales de prueba"
              description="Usa `admin / admin123` o `analista / analista123` para probar el flujo."
            />
          </div>
        </article> */}

        <div className="space-y-6">
          <form
            onSubmit={onSubmit}
            className="grid gap-4 rounded-[32px] border border-border bg-card/70 p-8 shadow-xs backdrop-blur-sm"
          >
            <FieldBlock label="Usuario" error={errors.username?.message}>
              <Input
                className="h-11 rounded-2xl bg-background"
                placeholder="Ingresa tu usuario"
                {...register('username')}
              />
            </FieldBlock>

            <FieldBlock label="Contrasena" error={errors.password?.message}>
              <Input
                type="password"
                className="h-11 rounded-2xl bg-background"
                placeholder="Ingresa tu contrasena"
                {...register('password')}
              />
            </FieldBlock>

            {submitError ? (
              <div className="rounded-2xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                {submitError}
              </div>
            ) : null}

            <Button type="submit" className="mt-2 h-11 rounded-2xl" disabled={isSubmitting}>
              {isSubmitting ? 'Validando acceso...' : 'Iniciar sesion'}
            </Button>

            <p className="text-sm text-muted-foreground">
              Estado del formulario: {isValid ? 'valido' : 'pendiente de validar'}
            </p>
          </form>
{/* 
          <section className="rounded-[32px] border border-border bg-card/70 p-8 shadow-xs backdrop-blur-sm">
            <h2 className="text-lg font-medium text-foreground">
              Resultado del endpoint mockeado
            </h2>
            {authResult ? (
              <pre className="mt-4 overflow-x-auto rounded-2xl bg-background p-4 text-sm leading-6 text-emerald-400">
                {JSON.stringify(authResult, null, 2)}
              </pre>
            ) : (
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Cuando el usuario se autentique correctamente, aqui se mostrara
                el token falso junto con los datos del usuario devueltos por el
                servicio local.
              </p>
            )}
          </section> */}
        </div>
      </section>
    </main>
  )
}

type FieldBlockProps = {
  label: string
  error?: string
  children: ReactNode
}

function FieldBlock({ label, error, children }: FieldBlockProps) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-medium text-foreground">{label}</span>
      {children}
      {error ? <span className="text-sm text-destructive">{error}</span> : null}
    </label>
  )
}

// type InfoCardProps = {
//   icon: ReactNode
//   title: string
//   description: string
// }

// function InfoCard({ icon, title, description }: InfoCardProps) {
//   return (
//     <div className="rounded-3xl border border-border bg-background/70 p-5">
//       <div className="flex items-center gap-2 text-sm font-medium text-primary">
//         {icon}
//         {title}
//       </div>
//       <p className="mt-3 text-sm leading-6 text-muted-foreground">{description}</p>
//     </div>
//   )
// }

export default LoginView
