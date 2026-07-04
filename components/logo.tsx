import { Code2 } from 'lucide-react'

export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <span className="grid size-9 place-items-center rounded-xl border border-primary/50 bg-surface/80 shadow-[0_0_22px_-4px_var(--neon-cyan)] backdrop-blur">
        <Code2 className="size-5 text-primary" aria-hidden="true" />
      </span>
      <span className="font-sans text-xl font-bold tracking-tight">
        <span className="text-primary">Synapse</span>
        <span className="text-gradient">Code</span>
      </span>
    </span>
  )
}
