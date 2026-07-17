import ContactFormView from '@/views/users/ContactFormView'

function ContactsView() {
  return (
    <main className="space-y-8 p-6">
      {/* <section className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">
          Contactos
        </h1>
        <p className="max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
          Modulo principal para gestionar contactos. El formulario vive como una
          vista auxiliar en `src/views/users` y se renderiza aqui para respetar
          la separacion MVC del proyecto.
        </p>
      </section> */}

      <ContactFormView />
    </main>
  )
}

export default ContactsView
