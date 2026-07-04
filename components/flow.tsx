const steps = [
  { n: '01', title: 'Regístrate y verifica', text: 'Crea tu cuenta y confirma tu correo con flujos de seguridad.' },
  { n: '02', title: 'Entra al dashboard', text: 'Crea una sala pública o privada, o únete por código.' },
  { n: '03', title: 'Abre el editor', text: 'Trabaja con archivos y carpetas, colaborando en tiempo real.' },
  { n: '04', title: 'Ejecuta y conversa', text: 'Corre tu código con Judge0, chatea y pide ayuda a la IA.' },
  { n: '05', title: 'Llama y versiona', text: 'Inicia llamadas, guarda versiones y revisa el historial.' },
  { n: '06', title: 'ORG, admin y crecimiento', text: 'Gestiona carnets, calificaciones, restricciones, reportes, feedback, bloqueos, baneos y la vista de arquitectura para presentar el sistema.' },
]

export function Flow() {
  return (
    <section className="border-y border-border/60 bg-surface/30">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium tracking-widest text-primary uppercase">
            Flujo principal
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            De la idea a la ejecución, sin fricción
          </h2>
        </div>

        <ol className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step) => (
            <li
              key={step.n}
              className="rounded-2xl border border-border bg-background/50 p-6"
            >
              <span className="font-mono text-3xl font-bold text-gradient">
                {step.n}
              </span>
              <h3 className="mt-3 font-display text-lg font-semibold">
                {step.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
