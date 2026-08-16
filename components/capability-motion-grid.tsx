import { BrainCircuit, Database, Network } from 'lucide-react'

import { AccentHeading, sectionKickerClass } from '@/components/accent-heading'
import { CloudophileCloudIcon } from '@/components/cloudophile-cloud-icon'
import { Section, stack } from '@/components/layout'
import { cn } from '@/lib/utils'

const capabilities = [
  { label: 'Cloud', copy: 'Platforms that scale with the enterprise.', icon: CloudophileCloudIcon, kind: 'cloud' },
  { label: 'Data', copy: 'Trusted signals flowing into decisions.', icon: Database, kind: 'data' },
  { label: 'AI', copy: 'Agentic systems with accountable control.', icon: BrainCircuit, kind: 'ai' },
  { label: 'Architecture', copy: 'Connected systems with clear boundaries.', icon: Network, kind: 'architecture' },
]

export function CapabilityMotionGrid() {
  return (
    <Section aria-labelledby="systems-title">
      <div className={cn(stack.header, 'max-w-2xl')}>
        <p className={cn(sectionKickerClass, 'text-primary')}>Systems in motion</p>
        <AccentHeading as="h2" id="systems-title" text="From infrastructure to intelligence." className={cn(stack.kicker, 'text-balance text-3xl font-semibold tracking-[-0.035em] sm:text-5xl')} />
      </div>
      <div className={cn('grid sm:grid-cols-2 lg:grid-cols-4', stack.grid)}>
        {capabilities.map(({ label, copy, icon: Icon, kind }) => (
          <article key={label} className="motion-card group overflow-hidden border border-border bg-card">
            <div className={`motion-visual motion-${kind}`} aria-hidden="true">
              <Icon className="motion-icon" strokeWidth={kind === 'cloud' ? 1.7 : 1.5} />
              <span className="motion-orbit motion-orbit-one" />
              <span className="motion-orbit motion-orbit-two" />
              <span className="motion-pulse" />
            </div>
            <div className={cn('flex flex-col border-t border-border p-6', stack.card)}>
              <h3 className="text-xl font-medium tracking-tight">{label}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{copy}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
