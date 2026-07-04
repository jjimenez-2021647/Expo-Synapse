import { Logo } from '@/components/logo'

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-surface/40">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-10 text-center sm:px-6">
        <Logo />
        <p className="max-w-md text-sm text-muted-foreground text-pretty">
          Programa. Colabora. Ejecuta. Crea sin límites.
        </p>
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} SynapseCode · Construido por el equipo
          full stack liderado por Josué Jiménez.
        </p>
      </div>
    </footer>
  )
}
