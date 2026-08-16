import { ArrowRight } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'

import { AccentHeading, pageKickerClass, sectionKickerClass } from '@/components/accent-heading'
import { Container, Section, space, stack } from '@/components/layout'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { Button } from '@/components/ui/button'
import { getPageContent } from '@/lib/site-content'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Experience',
  description: 'Nag Kakarla’s technology leadership journey across Microsoft, AWS, Amazon, Fidelity, Intuit, and Cisco.',
  alternates: { canonical: '/experience' },
}

const roles = [
  { period: 'Now', company: 'Microsoft', role: 'Director of Technology, Cloud & AI — EMEA', copy: 'Partnering with enterprise leaders to shape cloud, AI, and platform strategies that move from ambition to production.' },
  { period: 'Previously', company: 'AWS & Amazon', role: 'Cloud and technology leadership', copy: 'Led complex architecture and transformation conversations where scale, resilience, and business outcomes had to move together.' },
  { period: 'Foundation', company: 'Fidelity · Intuit · Cisco', role: 'Enterprise platforms and distributed systems', copy: 'Built deep operating experience across financial services, software platforms, infrastructure, and globally distributed systems.' },
]

const principles = [
  ['Start with the decision', 'Make the business and operating decision explicit before choosing technology.'],
  ['Design for reality', 'Architecture must account for people, controls, failure modes, and change—not only the ideal state.'],
  ['Create durable leverage', 'Invest in platforms and capabilities that compound beyond a single program or migration.'],
]

export default async function ExperiencePage() {
  const content = await getPageContent('experience')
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
        <p className={cn(sectionKickerClass, 'text-muted-foreground')}>Techno-leadership journey</p>
        <div className="mt-12 divide-y divide-border border-y border-border sm:mt-16 lg:mt-20">
          {roles.map((item) => (
            <article key={item.company} className={cn('grid md:grid-cols-[8rem_14rem_1fr]', stack.list, stack.grid)}>
              <p className={cn(sectionKickerClass, 'tracking-[0.16em] text-primary')}>{item.period}</p>
              <div>
                <h2 className="text-2xl font-semibold tracking-tight">{item.company}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{item.role}</p>
              </div>
              <p className="max-w-2xl leading-relaxed text-muted-foreground">{item.copy}</p>
            </article>
          ))}
        </div>
      </Section>

      <section className="border-y border-border bg-card">
        <Container className={space.content}>
          <p className={cn(sectionKickerClass, 'text-primary')}>Operating principles</p>
          <div className={cn('grid md:grid-cols-3', stack.grid, 'mt-12 sm:mt-16 lg:mt-20')}>
            {principles.map(([title, copy]) => (
              <article key={title} className="border border-border bg-background p-7 sm:p-8">
                <h2 className="text-xl font-semibold">{title}</h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">{copy}</p>
              </article>
            ))}
          </div>
          <Button className="mt-12 sm:mt-16" nativeButton={false} render={<Link href="/expertise" />} size="lg">Explore expertise <ArrowRight data-icon="inline-end" /></Button>
        </Container>
      </section>
      <SiteFooter />
    </main>
  )
}
