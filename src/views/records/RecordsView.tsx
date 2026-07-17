import RecordsTableView from '@/views/users/RecordsTableView'

function RecordsView() {
  return (
    <main className="space-y-8 p-6">
      {/* <section className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">
          Registros
        </h1>
        <p className="max-w-3xl text-sm leading-6 text-muted-foreground sm:text-base">
          Vista principal del modulo de registros. La tabla con filtros locales
          vive como vista auxiliar en `src/views/users` y se integra aqui para
          mantener la separacion MVC del proyecto.
        </p>
      </section> */}

      <RecordsTableView />
    </main>
  )
}

export default RecordsView
