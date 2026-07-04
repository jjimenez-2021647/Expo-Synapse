import { ParticleField } from '@/components/particle-field'
import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { Features } from '@/components/features'
import { Architecture } from '@/components/architecture'
import { Plans } from '@/components/plans'
import { Flow } from '@/components/flow'
import { Team } from '@/components/team'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <div className="relative isolate min-h-screen overflow-hidden">
      <ParticleField />
      <div className="relative z-10">
        <SiteHeader />
        <main>
          <Hero />
          <Features />
          <Architecture />
          <Flow />
          <Plans />
          <Team />
        </main>
        <SiteFooter />
      </div>
    </div>
  )
}
