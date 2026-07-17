import { ArrowLeft, Building2, CalendarDays, Mail, Phone, UserRound } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { useRecordDetailController } from '@/controllers/users/useRecordDetailController'
import { recordStatusLabels } from '@/models/users/record-detail.types'
import RecordStatusToggleView from '@/views/users/RecordStatusToggleView'

function RecordDetailView() {
  const {
    recordDetail,
    isLoading,
    loadError,
    isNotFound,
    formattedDates,
    goBack,
  } = useRecordDetailController()

  if (isLoading) {
    return (
      <main className="space-y-6 p-6">
        <Button type="button" variant="outline" onClick={goBack}>
          <ArrowLeft />
          Volver a registros
        </Button>

        <section className="table-surface-soft rounded-3xl border p-8">
          <h1 className="table-title text-2xl font-semibold">Cargando registro</h1>
          <p className="table-muted mt-3 max-w-2xl text-sm leading-6">
            Estamos consultando la informacion del registro seleccionado.
          </p>
        </section>
      </main>
    )
  }

  if (loadError) {
    return (
      <main className="space-y-6 p-6">
        <Button type="button" variant="outline" onClick={goBack}>
          <ArrowLeft />
          Volver a registros
        </Button>

        <section className="table-surface-soft rounded-3xl border p-8">
          <h1 className="table-title text-2xl font-semibold">Error al cargar el registro</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-destructive">{loadError}</p>
        </section>
      </main>
    )
  }

  if (isNotFound || !recordDetail || !formattedDates) {
    return (
      <main className="space-y-6 p-6">
        <Button type="button" variant="outline" onClick={goBack}>
          <ArrowLeft />
          Volver a registros
        </Button>

        <section className="table-surface-soft rounded-3xl border p-8">
          <h1 className="table-title text-2xl font-semibold">Registro no encontrado</h1>
          <p className="table-muted mt-3 max-w-2xl text-sm leading-6">
            No fue posible encontrar el detalle solicitado. Verifica el identificador
            o vuelve al listado principal de registros.
          </p>
        </section>
      </main>
    )
  }

  return (
    <main className="space-y-8 p-6">
      <div className="flex flex-wrap items-center gap-3">
        <Button type="button" variant="outline" onClick={goBack}>
          <ArrowLeft />
          Volver a registros
        </Button>
        <RecordStatusToggleView
          recordId={recordDetail.id}
          initialStatus={recordDetail.estado}
        />
      </div>

      <section className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <article className="table-surface rounded-3xl border p-6 shadow-[0_0_0_1px_hsl(var(--table-border)/0.25)]">
          <div className="space-y-3">
            <span className="inline-flex rounded-full border border-[hsl(var(--table-border))] bg-[hsl(var(--table-accent-soft))] px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[hsl(var(--table-accent))]">
              Detalle del registro
            </span>
            <h1 className="table-title text-3xl font-semibold tracking-tight">
              {recordDetail.nombre}
            </h1>
            <p className="table-muted text-sm leading-6">
              Codigo {recordDetail.codigo}. Vista principal del flujo de detalle con
              informacion completa del registro, contacto y observaciones.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <DetailCard
              icon={<Mail className="size-4" />}
              label="Correo"
              value={recordDetail.correo}
            />
            <DetailCard
              icon={<Phone className="size-4" />}
              label="Telefono"
              value={recordDetail.telefono}
            />
            <DetailCard
              icon={<UserRound className="size-4" />}
              label="Contacto responsable"
              value={`${recordDetail.contactoResponsable} · ${recordDetail.cargoContacto}`}
            />
            <DetailCard
              icon={<Building2 className="size-4" />}
              label="Empresa"
              value={`${recordDetail.empresa} · ${recordDetail.direccion}`}
            />
          </div>

          <section className="table-surface-soft mt-6 rounded-3xl border p-5">
            <p className="table-muted text-sm font-medium uppercase tracking-[0.16em]">
              Observaciones
            </p>
            <p className="table-text mt-3 text-sm leading-7">{recordDetail.observaciones}</p>
          </section>
        </article>

        <aside className="space-y-4">
          <section className="table-surface-soft rounded-3xl border p-5">
            <p className="table-muted text-sm font-medium uppercase tracking-[0.16em]">
              Fechas relevantes
            </p>
            <div className="mt-4 space-y-4">
              <DetailRow
                label="Creado"
                value={formattedDates.createdAt}
                icon={<CalendarDays className="size-4" />}
              />
              <DetailRow
                label="Actualizado"
                value={formattedDates.updatedAt}
                icon={<CalendarDays className="size-4" />}
              />
              <DetailRow
                label="Ultimo contacto"
                value={formattedDates.lastContactAt}
                icon={<CalendarDays className="size-4" />}
              />
            </div>
          </section>

          <section className="table-surface-soft rounded-3xl border p-5">
            <p className="table-muted text-sm font-medium uppercase tracking-[0.16em]">
              Resumen rapido
            </p>
            <div className="mt-4 space-y-3 text-sm">
              <DetailText label="ID" value={recordDetail.id} />
              <DetailText label="Codigo" value={recordDetail.codigo} />
              <DetailText label="Documento" value={recordDetail.documento} />
              <DetailText label="Estado" value={recordStatusLabels[recordDetail.estado]} />
            </div>
          </section>
        </aside>
      </section>
    </main>
  )
}

type DetailCardProps = {
  icon: React.ReactNode
  label: string
  value: string
}

function DetailCard({ icon, label, value }: DetailCardProps) {
  return (
    <div className="table-surface-soft rounded-3xl border p-5">
      <div className="table-accent flex items-center gap-2 text-sm font-medium">
        {icon}
        {label}
      </div>
      <p className="table-text mt-3 text-sm leading-6">{value}</p>
    </div>
  )
}

type DetailRowProps = {
  icon: React.ReactNode
  label: string
  value: string
}

function DetailRow({ icon, label, value }: DetailRowProps) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-[hsl(var(--table-border))] bg-[hsl(var(--table-header))] p-4">
      <div className="table-accent mt-0.5">{icon}</div>
      <div>
        <p className="table-muted text-xs font-medium uppercase tracking-[0.16em]">
          {label}
        </p>
        <p className="table-text mt-1 text-sm leading-6">{value}</p>
      </div>
    </div>
  )
}

type DetailTextProps = {
  label: string
  value: string
}

function DetailText({ label, value }: DetailTextProps) {
  return (
    <div>
      <p className="table-muted text-xs font-medium uppercase tracking-[0.16em]">
        {label}
      </p>
      <p className="table-text mt-1 leading-6">{value}</p>
    </div>
  )
}

export default RecordDetailView
