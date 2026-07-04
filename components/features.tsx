import {
  Users,
  Play,
  Bot,
  Video,
  GraduationCap,
  ShieldCheck,
  MessageSquare,
  GitBranch,
} from 'lucide-react'

const features = [
  {
    icon: Users,
    title: 'Colaboración en tiempo real',
    description:
      'Edita código junto a tu equipo sin salir del flujo. Cursores remotos, usuarios conectados y cambios sincronizados al instante.',
    tone: 'cyan',
  },
  {
    icon: Video,
    title: 'Llamadas integradas',
    description:
      'Comunícate con tu equipo sin salir de la sala mediante llamadas con Jitsi Meet, controladas por anfitriones y profesores.',
    tone: 'fuchsia',
  },
  {
    icon: Play,
    title: 'Ejecuta y prueba',
    description:
      'Soporte para múltiples lenguajes con Judge0, incluyendo proyectos Java multiarchivo, consola interactiva y auditoría.',
    tone: 'cyan',
  },
  {
    icon: GraduationCap,
    title: 'Modo ORG',
    description:
      'Herramientas para profesores y estudiantes: carnets institucionales, calificaciones por actividad, restricciones en sala, permisos y analíticas.',
    tone: 'fuchsia',
  },
  {
    icon: Bot,
    title: 'IA que te ayuda',
    description:
      'Explicaciones, sugerencias y propuestas de código con IA integrada vía Groq, con explicación por streaming y exportación.',
    tone: 'cyan',
  },
  {
    icon: ShieldCheck,
    title: 'Admin y moderación',
    description:
      'Panel administrativo para usuarios, admins, salas, reportes, baneos, bloqueos, desbloqueos, apelaciones y seguimiento del feedback.',
    tone: 'fuchsia',
  },
  {
    icon: MessageSquare,
    title: 'Chat y feedback',
    description:
      'Chat por sala en tiempo real, historial, mensajes del sistema y un canal comunitario de sugerencias con votación.',
    tone: 'cyan',
  },
  {
    icon: GitBranch,
    title: 'Versiones y Git',
    description:
      'Historial técnico del código, versiones por archivo, repositorios por sala o usuario, comandos Git, remotos y estadísticas.',
    tone: 'fuchsia',
  },
]

export function Features() {
  return (
    <section
      id="caracteristicas"
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 md:py-28"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-medium tracking-widest text-accent uppercase sm:text-sm">
          Todo en un solo lugar
        </p>
        <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-balance sm:text-3xl md:text-4xl">
          Una plataforma completa, no solo un editor
        </h2>
        <p className="mt-4 text-muted-foreground text-pretty">
          Colaboración, enseñanza, ejecución, IA, comunicación, gestión
          institucional, moderación administrativa, feedback comunitario,
          arquitectura visible y control de versiones, organizados en 10
          servicios especializados.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => {
          const Icon = feature.icon
          const isCyan = feature.tone === 'cyan'
          return (
            <article
              key={feature.title}
              className="group rounded-2xl border border-primary/20 bg-surface/40 p-6 backdrop-blur-md transition-all hover:border-primary/60 hover:shadow-[0_0_28px_-10px_var(--neon-cyan)]"
            >
              <span
                className={`grid size-11 place-items-center rounded-xl border ${
                  isCyan
                    ? 'border-primary/40 text-primary shadow-[0_0_20px_-6px_var(--neon-cyan)]'
                    : 'border-accent/40 text-accent shadow-[0_0_20px_-6px_var(--neon-fuchsia)]'
                } bg-background/60`}
              >
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </article>
          )
        })}
      </div>
    </section>
  )
}
