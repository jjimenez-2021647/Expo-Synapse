import { Mail, Send } from 'lucide-react'

const contacts = [
  { name: 'Josue', email: 'joshua.ja2007@gmail.com' },
  { name: 'Jefry', email: 'Jefryyu67@gmail.com' },
  { name: 'Roberto', email: 'robertoandre0307@gmail.com' },
  { name: 'Rhandy', email: 'rhandyestu@gmail.com' },
  { name: 'Angel', email: 'fioreroquel@gmail.com' },
]

export function Contact() {
  return (
    <section id="contacto" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
      <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-surface/45 p-6 shadow-[0_0_48px_-22px_var(--neon-cyan)] backdrop-blur-md sm:p-8 lg:p-10">
        <div className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 size-72 rounded-full bg-accent/10 blur-3xl" />

        <div className="relative z-10 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              <Send className="size-3.5" aria-hidden="true" />
              Contactanos
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Hablemos de SynapseCode
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">
              Si queres conocer mas del proyecto, colaborar o pedir informacion
              directa, podes escribirle al equipo por cualquiera de estos correos.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {contacts.map((contact) => (
              <a
                key={contact.email}
                href={`mailto:${contact.email}`}
                className="group rounded-2xl border border-primary/20 bg-background/35 p-4 transition-all hover:border-primary/60 hover:bg-primary/10 hover:shadow-[0_0_28px_-12px_var(--neon-cyan)]"
              >
                <div className="flex items-start gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-primary/35 bg-primary/10 text-primary">
                    <Mail className="size-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-semibold text-white">
                      {contact.name}
                    </h3>
                    <p className="mt-1 break-all text-sm text-muted-foreground transition-colors group-hover:text-primary">
                      {contact.email}
                    </p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
