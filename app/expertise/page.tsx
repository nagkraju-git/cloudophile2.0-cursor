import type { Metadata } from 'next'

import { AccentHeading, pageKickerClass, sectionKickerClass } from '@/components/accent-heading'
import { Container, Section, space, stack } from '@/components/layout'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { getPageContent } from '@/lib/site-content'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Expertise',
  description: 'Enterprise cloud, agentic AI, platform modernization, and executive technology leadership expertise from Nag Kakarla.',
  alternates: { canonical: '/expertise' },
}

const capabilities = [
  {
    eyebrow: '01 / Enterprise AI',
    title: 'Agentic systems that survive contact with the enterprise',
    description: 'Move from compelling demonstrations to governed, observable systems that work across real data, workflows, and operating constraints.',
    outcomes: ['Agent and copilot strategy', 'Responsible AI operating models', 'Production architecture and evaluation'],
  },
  {
    eyebrow: '02 / Cloud platforms',
    title: 'Modernization built around business leverage',
    description: 'Create a platform strategy that balances developer velocity, resilience, security, and cost without trading away operational control.',
    outcomes: ['Multi-cloud and hybrid architecture', 'Platform engineering strategy', 'Migration and modernization roadmaps'],
  },
  {
    eyebrow: '03 / Distributed systems',
    title: 'Architecture for scale, failure, and change',
    description: 'Design systems that remain understandable and dependable as traffic, teams, regions, and regulatory expectations grow.',
    outcomes: ['Resilience and reliability reviews', 'Data and integration architecture', 'Technical due diligence'],
  },
  {
    eyebrow: '04 / Transformation',
    title: 'Aligning technology, operating model, and leadership',
    description: 'Turn broad transformation ambition into explicit decisions, sequenced investments, and measurable business outcomes.',
    outcomes: ['Executive decision frameworks', 'Technology portfolio strategy', 'Organization and capability design'],
  },
]

export default async function ExpertisePage() {
  const content = await getPageContent('expertise')
  return (
    <main>
      <SiteHeader />
      <section className="border-b border-border">
        <Container className={space.pageHero}>
          <p className={pageKickerClass}>{content.eyebrow}</p>
          <AccentHeading className={cn(stack.kicker, 'max-w-5xl text-balance text-5xl font-semibold leading-none tracking-[-0.045em] sm:text-7xl')} text={content.title} />
          <p className={cn(stack.intro, 'max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground')}>{content.intro}</p>
        </Container>
      </section>

      <Section>
        <div className="divide-y divide-border border-y border-border">
          {capabilities.map((capability) => (
            <article key={capability.eyebrow} className={cn('grid lg:grid-cols-[0.7fr_1.3fr]', stack.list, 'lg:gap-20')}>
              <p className={cn(sectionKickerClass, 'tracking-[0.16em] text-primary')}>{capability.eyebrow}</p>
              <div className={cn('grid md:grid-cols-[1.15fr_0.85fr]', stack.grid)}>
                <div className={cn('flex flex-col', stack.card)}>
                  <AccentHeading as="h2" className="text-balance text-3xl font-semibold tracking-[-0.03em]" text={capability.title} />
                  <p className="text-pretty leading-relaxed text-muted-foreground">{capability.description}</p>
                </div>
                <ul className="flex flex-col gap-3 border-l border-border pl-5 text-sm text-foreground/80 sm:pl-6">
                  {capability.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </Section>
      <SiteFooter />
    </main>
  )
}
