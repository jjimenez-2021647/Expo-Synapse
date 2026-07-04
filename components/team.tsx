import { Crown, Code2, Mail, Star } from 'lucide-react'

const scrumMaster = {
  name: 'Josué Jiménez',
  role: 'Scrum Master · Full Stack',
  initials: 'JJ',
  photo: '/ScrumMaster_JosuéJiménez.jpeg',
  email: 'joshua.ja2007@gmail.com',
  note: 'Líder del equipo y quien conoce SynapseCode de punta a punta: coordinó el desarrollo, la arquitectura de microservicios y la visión completa del producto.',
}

const developers = [
  { name: 'Jefry Cruz', role: 'Desarrollador Full Stack', initials: 'JC', photo: '/jefryDeveloper.jpeg', email: 'Jefryyu67@gmail.com' },
  { name: 'Roberto Rodríguez', role: 'Desarrollador Full Stack', initials: 'RR', photo: '/RobertoDeveloper.jpeg', email: 'robertoandre0307@gmail.com' },
  { name: 'Rhandy Cana', role: 'Desarrollador Full Stack', initials: 'RC', photo: '/Rhandy_Developer.jpeg', email: 'rhandyestu@gmail.com' },
  { name: 'Angel Fiorentin', role: 'Desarrollador Full Stack', initials: 'AF', photo: '/FioreDeveloper.jpeg', email: 'fioreroquel@gmail.com' },
]

export function Team() {
  return (
    <section id="equipo" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-medium tracking-widest text-accent uppercase">
          El equipo
        </p>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          Las mentes detrás de SynapseCode
        </h2>
        <p className="mt-4 text-muted-foreground text-pretty">
          Un equipo de desarrolladores full stack que construyó cada capa de la
          plataforma, del editor colaborativo a los microservicios.
        </p>
      </div>

      {/* Scrum Master destacado */}
      <div className="mt-14">
        <article className="relative overflow-hidden rounded-3xl border border-accent/50 bg-surface/40 p-8 shadow-[0_0_60px_-24px_var(--neon-fuchsia)] backdrop-blur-md sm:p-10">
          <div className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-accent/10 blur-3xl" />
          <div className="pointer-events-none absolute -left-16 bottom-0 size-56 rounded-full bg-primary/10 blur-3xl" />

          <div className="relative flex flex-col items-center gap-7 text-center sm:flex-row sm:text-left">
            <div className="relative shrink-0">
              <span className="grid size-28 place-items-center overflow-hidden rounded-3xl border border-accent/50 bg-background font-display text-3xl font-bold text-gradient shadow-[0_0_30px_-8px_var(--neon-fuchsia)]">
                <img
                  src={scrumMaster.photo}
                  alt={scrumMaster.name}
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="absolute -right-2 -top-2 grid size-9 place-items-center rounded-full border border-accent/60 bg-background text-accent shadow-[0_0_20px_-4px_var(--neon-fuchsia)]">
                <Crown className="size-4" aria-hidden="true" />
              </span>
            </div>

            <div className="flex-1">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/50 bg-background/60 px-3 py-1 text-xs font-semibold text-accent">
                <Star className="size-3.5" aria-hidden="true" />
                Scrum Master
              </span>
              <h3 className="mt-3 font-display text-3xl font-bold tracking-tight">
                {scrumMaster.name}
              </h3>
              <a
                href={`mailto:${scrumMaster.email}`}
                className="mt-2 inline-flex max-w-full items-center gap-1.5 break-all text-sm font-medium text-accent transition-colors hover:text-primary"
              >
                <Mail className="size-3.5 shrink-0" aria-hidden="true" />
                {scrumMaster.email}
              </a>
              <p className="mt-1 text-sm font-medium text-primary">
                {scrumMaster.role}
              </p>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground text-pretty">
                {scrumMaster.note}
              </p>
            </div>
          </div>
        </article>
      </div>

      {/* Resto del equipo */}
      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {developers.map((dev) => (
          <article
            key={dev.name}
            className="flex flex-col items-center rounded-2xl border border-primary/20 bg-surface/40 p-6 text-center backdrop-blur-md transition-all hover:border-primary/60 hover:shadow-[0_0_28px_-10px_var(--neon-cyan)]"
          >
            <span className="grid size-16 place-items-center overflow-hidden rounded-2xl border border-primary/40 bg-background font-display text-xl font-bold text-primary shadow-[0_0_24px_-8px_var(--neon-cyan)]">
              <img
                src={dev.photo}
                alt={dev.name}
                className="h-full w-full object-cover"
              />
            </span>
            <h3 className="mt-4 font-display text-lg font-semibold">{dev.name}</h3>
            <a
              href={`mailto:${dev.email}`}
              className="mt-2 inline-flex max-w-full items-center justify-center gap-1.5 break-all text-xs font-medium text-primary transition-colors hover:text-accent"
            >
              <Mail className="size-3.5 shrink-0" aria-hidden="true" />
              {dev.email}
            </a>
            <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              <Code2 className="size-3.5 text-primary" aria-hidden="true" />
              {dev.role}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}
