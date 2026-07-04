import { Button } from '@/components/ui/button'
import { Sparkles, ArrowRight, Users, Bot, Play } from 'lucide-react'

const stats = [
  { value: '10', label: 'Servicios conectados' },
  { value: 'Tiempo real', label: 'Sincronización total' },
  { value: 'IA + Admin', label: 'Producto completo' },
]

export function Hero() {
  return (
    <section
      id="producto"
      className="relative overflow-hidden border-b border-border/60"
    >
      <div className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,rgba(30,41,59,0.35)_1px,transparent_1px),linear-gradient(to_bottom,rgba(30,41,59,0.35)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      <div className="relative mx-auto flex max-w-6xl flex-col items-center px-4 py-16 text-center sm:px-6 sm:py-24 md:py-32">
        <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-surface/60 px-3 py-1.5 text-xs text-primary text-balance sm:px-4 sm:text-sm">
          <Sparkles className="size-3.5 shrink-0 sm:size-4" aria-hidden="true" />
          Plataforma de programación colaborativa premium
        </span>

        <h1 className="mt-6 font-sans text-4xl font-bold tracking-tight text-balance sm:mt-8 sm:text-6xl md:text-7xl">
          <span className="text-primary">Synapse</span>
          <span className="text-gradient">Code</span>
        </h1>

        <p className="mt-4 max-w-2xl text-base text-muted-foreground text-pretty sm:mt-5 sm:text-xl">
          Programa. Colabora. Ejecuta. Crea sin límites. Una plataforma web
          con 10 servicios conectados para programar, aprender, administrar,
          evaluar y colaborar en tiempo real directamente desde el navegador.
        </p>

        <div className="mt-8 flex w-full flex-col items-stretch gap-3 sm:mt-9 sm:w-auto sm:flex-row sm:items-center">
          <Button
            nativeButton={false}
            render={<a href="#caracteristicas" />}
            size="lg"
            className="w-full justify-center bg-primary text-primary-foreground shadow-[0_0_30px_-6px_var(--neon-cyan)] hover:bg-primary/90 sm:w-auto"
          >
            Explorar la plataforma
            <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
          <Button
            nativeButton={false}
            render={<a href="#arquitectura" />}
            size="lg"
            variant="outline"
            className="w-full justify-center border-accent/50 bg-transparent text-foreground hover:bg-accent/10 hover:text-foreground sm:w-auto"
          >
            Ver arquitectura
          </Button>
        </div>

        <div className="mt-12 grid w-full max-w-3xl grid-cols-1 gap-4 sm:mt-16 sm:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-border bg-surface/60 p-5 glass"
            >
              <p className="font-display text-2xl font-bold text-gradient">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-muted-foreground sm:mt-10">
          <span className="inline-flex items-center gap-2">
            <Users className="size-4 text-primary" aria-hidden="true" />
            Colaboración en vivo
          </span>
          <span className="inline-flex items-center gap-2">
            <Play className="size-4 text-primary" aria-hidden="true" />
            Ejecución con Judge0
          </span>
          <span className="inline-flex items-center gap-2">
            <Bot className="size-4 text-accent" aria-hidden="true" />
            Asistencia con IA
          </span>
        </div>
      </div>
    </section>
  )
}
