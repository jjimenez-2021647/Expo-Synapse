import {
  Layout,
  KeyRound,
  Boxes,
  MessagesSquare,
  History,
  Cpu,
  CreditCard,
  PhoneCall,
  MessageCircleHeart,
  GitBranch,
} from 'lucide-react'

const services = [
  {
    icon: Layout,
    name: 'SynapseCode-Frontend',
    stack: 'React · Vite · Tailwind · Zustand · Socket.IO',
    description:
      'La experiencia visible del producto: landing, autenticación, dashboard de salas, editor colaborativo, perfil, planes, panel ORG, calificaciones, panel admin y vista de arquitectura.',
  },
  {
    icon: KeyRound,
    name: 'AuthService',
    stack: 'PostgreSQL · Sequelize · JWT · Cloudinary',
    description:
      'Registro, login, verificación de correo, recuperación de contraseña, perfiles, roles, bloqueo/desbloqueo, apelaciones, planes internos y gestión de usuarios desde admin.',
  },
  {
    icon: Boxes,
    name: 'ServiceRoom',
    stack: 'Salas · Archivos · Socket.IO Hub',
    description:
      'El corazón colaborativo: salas públicas/privadas, participantes, archivos, carpetas, reportes y el hub que sincroniza código, cursores, consola, chat, previews, IA y llamadas.',
    highlight: true,
  },
  {
    icon: MessagesSquare,
    name: 'ServiceChat',
    stack: 'Chat · Groq / IA',
    description:
      'Chats por sala y archivo, mensajes del sistema, edición/eliminación, explicaciones de código con IA por streaming, descargas Markdown y propuestas de código aprobables.',
  },
  {
    icon: History,
    name: 'ServiceCodeSessions',
    stack: 'Versionado · Consola',
    description:
      'Historial técnico del código: sesiones y versiones por archivo o sala, recuperación de versiones y consola interactiva compartida con input/output en vivo.',
  },
  {
    icon: Cpu,
    name: 'ServiceExecutionCode',
    stack: 'Judge0 · Multi-lenguaje',
    description:
      'Ejecución real síncrona y asíncrona, historial, auditoría, rate limits por plan, tiempos máximos de ejecución y soporte especial para proyectos Java multiarchivo.',
  },
  {
    icon: CreditCard,
    name: 'ServicePlans',
    stack: 'Stripe · Académico',
    description:
      'Planes Free, Pro y ORG con límites, checkout, cancelación ORG y capa académica: profesores, carnets, permisos, restricciones y calificaciones.',
  },
  {
    icon: PhoneCall,
    name: 'ServiceCalls',
    stack: 'Jitsi Meet',
    description:
      'Sesiones de llamada por sala con nombres seguros de reunión, validación de acceso contra ServiceRoom, bloqueo por profesor y control de anfitrión.',
  },
  {
    icon: MessageCircleHeart,
    name: 'ServiceFeedback',
    stack: 'Comunidad · Votación',
    description:
      'Comentarios de calificación, sugerencias de mejora, votación comunitaria, resumen de producto y gestión de estados por parte del admin.',
  },
  {
    icon: GitBranch,
    name: 'ServiceGit',
    stack: 'Git · GitHub · GitLab',
    description:
      'Repositorios por usuario o sala, árbol de archivos, estado, escritura/eliminación de archivos, remotos, comandos Git, historial y estadísticas.',
  },
]

export function Architecture() {
  return (
    <section
      id="arquitectura"
      className="border-y border-border/60 bg-surface/30"
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium tracking-widest text-primary uppercase">
            Arquitectura de microservicios
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            10 servicios especializados, una experiencia
          </h2>
          <p className="mt-4 text-muted-foreground text-pretty">
            Contando el frontend como una pieza de entrega independiente,
            SynapseCode se presenta como 10 servicios conectados que cubren
            producto, colaboración, administración, IA, ejecución y educación.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <article
                key={service.name}
                className={`rounded-2xl border p-6 transition-colors ${
                  service.highlight
                    ? 'border-accent/50 bg-background/70 shadow-[0_0_40px_-16px_var(--neon-fuchsia)]'
                    : 'border-border bg-background/50 hover:border-primary/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl border border-primary/40 bg-surface text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-mono text-sm font-semibold text-foreground">
                    {service.name}
                  </h3>
                </div>
                <p className="mt-3 text-xs font-medium tracking-wide text-accent">
                  {service.stack}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
