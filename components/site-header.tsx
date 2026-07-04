import { Logo } from '@/components/logo'
import { LanguageToggle } from '@/components/language-toggle'
import { Button } from '@/components/ui/button'

const navItems = [
  { label: 'Producto', href: '#producto' },
  { label: 'Características', href: '#caracteristicas' },
  { label: 'Arquitectura', href: '#arquitectura' },
  { label: 'Planes', href: '#planes' },
  { label: 'Equipo', href: '#equipo' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 glass">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:h-16 sm:px-6">
        <Logo />
        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-7 md:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <LanguageToggle />
          <Button
            nativeButton={false}
            render={<a href="#equipo" />}
            variant="outline"
            className="hidden border-accent/50 bg-transparent text-sm text-foreground hover:bg-accent/10 hover:text-foreground sm:inline-flex"
          >
            Contáctanos
          </Button>
          <Button
            nativeButton={false}
            render={<a href="/conocenos" />}
            className="bg-primary text-sm text-primary-foreground shadow-[0_0_24px_-6px_var(--neon-cyan)] hover:bg-primary/90"
          >
            Conócenos más
          </Button>
        </div>
      </div>
    </header>
  )
}
