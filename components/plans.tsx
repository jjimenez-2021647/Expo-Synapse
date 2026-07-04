import { Check } from 'lucide-react'

const plans = [
  {
    name: 'Free',
    tagline: 'Para empezar a colaborar',
    features: [
      'Salas activas limitadas',
      'Ejecuciones con límite diario',
      'Menor tiempo de ejecución',
      'Chat e IA básicos',
      'Historial reducido',
    ],
    accent: false,
  },
  {
    name: 'Pro',
    tagline: 'Para equipos que crean sin límites',
    features: [
      'Ejecución más amplia',
      'Más salas y usuarios por sala',
      'IA integrada completa',
      'Historial extendido',
      'Soporte prioritario',
    ],
    accent: true,
  },
  {
    name: 'ORG',
    tagline: 'Para instituciones y educación',
    features: [
      'Panel ORG y analíticas',
      'Profesores y gestión por carnet',
      'Calificaciones y entregas',
      'Restricciones en sala',
      'Administración avanzada',
    ],
    accent: false,
  },
]

export function Plans() {
  return (
    <section id="planes" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-medium tracking-widest text-accent uppercase">
          Planes
        </p>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          Un plan para cada tipo de creador
        </h2>
        <p className="mt-4 text-muted-foreground text-pretty">
          Desde exploración individual hasta gestión institucional completa,
          gestionado con Stripe.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
        {plans.map((plan) => (
          <article
            key={plan.name}
            className={`relative flex flex-col rounded-2xl border p-7 backdrop-blur-md transition-all ${
              plan.accent
                ? 'border-primary/70 bg-surface/70 shadow-[0_0_50px_-18px_var(--neon-cyan)]'
                : 'border-primary/35 bg-surface/45 shadow-[0_0_34px_-20px_var(--neon-cyan)] hover:border-primary/55 hover:shadow-[0_0_42px_-18px_var(--neon-cyan)]'
            }`}
          >
            {plan.accent && (
              <span className="absolute -top-3 left-7 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                Más popular
              </span>
            )}
            <h3 className="font-display text-2xl font-bold">
              <span className={plan.accent ? 'text-gradient' : 'text-foreground'}>
                {plan.name}
              </span>
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">{plan.tagline}</p>

            <ul className="mt-6 flex flex-col gap-3">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-sm">
                  <Check
                    className={`mt-0.5 size-4 shrink-0 ${
                      plan.accent ? 'text-primary' : 'text-success'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="text-muted-foreground">{feature}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
