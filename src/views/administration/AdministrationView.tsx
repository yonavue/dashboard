import AdminModuleView from '@/views/dashboard/AdminModuleView'

function AdministrationView() {
  return (
    <main className="space-y-8 p-6">
      <section className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">
          Administracion
        </h1>
        <p className="max-w-3xl text-sm leading-6 text-muted-foreground sm:text-base">
          Pantalla principal de administracion. Este espacio integra un modulo
          reutilizable de permisos para mostrar u ocultar acciones de negocio
          segun el rol autenticado o el rol seleccionado para vista previa.
        </p>
      </section>

      <AdminModuleView />
    </main>
  )
}

export default AdministrationView
