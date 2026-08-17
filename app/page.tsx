import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

import { AccentHeading, pageKickerClass, sectionKickerClass } from '@/components/accent-heading'
import { CapabilityMotionGrid } from '@/components/capability-motion-grid'
import { CloudMesh } from '@/components/canvas/CloudMesh'
import { CompanyMarquee } from '@/components/company-marquee'
import { Container, Section, space, stack } from '@/components/layout'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const paths = [
  { label: 'Experience', title: 'Leadership forged across the technology stack', copy: 'A journey through cloud, enterprise platforms, distributed systems, and transformation.', href: '/experience' },
  { label: 'Expertise', title: 'Strategy grounded in systems thinking', copy: 'Enterprise AI, cloud platforms, architecture, and operating-model change.', href: '/expertise' },
  { label: 'Advisory', title: 'Independent clarity for consequential decisions', copy: 'Focused guidance for executives navigating technology inflection points.', href: '/advisory' },
]

export default function HomePage() {
  return (
    <main>
      <SiteHeader />
      <section className="relative isolate overflow-hidden border-b border-border bg-[#F8FAFC]">
        <CloudMesh />
        <Container className={cn('relative z-10 flex min-h-[32rem] items-center sm:min-h-[36rem] lg:min-h-[40rem]', space.hero)}>
          <div className="max-w-5xl">
            <div className={cn('mb-8 flex items-center gap-3', pageKickerClass)}>
              <span className="block h-px w-10 bg-primary" />
              <span>Cloud · Data · AI · Executive leadership</span>
              <span className="block h-px w-10 bg-primary" />
            </div>
            <AccentHeading className="max-w-5xl text-balance text-5xl font-semibold leading-[0.98] tracking-[-0.045em] sm:text-7xl lg:text-7xl" text="Architecting the future of enterprise cloud & agentic AI." />
            <div className={cn(stack.intro, 'max-w-4xl border-l border-primary/60 pl-5 sm:pl-7')}>
              <p className="max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">Nag Kakarla — Director of Technology, Cloud &amp; AI (EMEA) at Microsoft. Building at the intersection of distributed systems, AI transformation, data, and executive strategy.</p>
            </div>
          </div>
        </Container>
      </section>

      <CompanyMarquee />
      <CapabilityMotionGrid />

      <Section>
        <div className={cn('grid lg:grid-cols-[0.7fr_1.3fr]', stack.grid, 'lg:gap-20')}>
          <div>
            <p className={cn(sectionKickerClass, 'text-primary')}>Navigate the work</p>
            <AccentHeading as="h2" className={cn(stack.kicker, 'text-balance text-4xl font-semibold tracking-[-0.035em] sm:text-5xl')} text="Technology leadership for inflection points." />
          </div>
          <div className="divide-y divide-border border-y border-border">
            {paths.map((item) => (
              <article key={item.label} className={cn('grid sm:grid-cols-[8rem_1fr] sm:gap-8', stack.list)}>
                <p className={cn(sectionKickerClass, 'tracking-[0.16em] text-primary')}>{item.label}</p>
                <div className="flex flex-col gap-3">
                  <h3 className="text-balance text-2xl font-medium tracking-tight">{item.title}</h3>
                  <p className="max-w-xl leading-relaxed text-muted-foreground">{item.copy}</p>
                  <Link href={item.href} className="inline-flex items-center gap-2 pt-1 text-sm font-medium text-foreground">Explore {item.label.toLowerCase()} <ArrowRight className="size-4" aria-hidden="true" /></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Section>
      <section className="border-t border-border">
        <Container className={cn(space.cta, 'flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between')}>
          <div>
            <p className={cn(sectionKickerClass, 'text-primary')}>Continue the conversation</p>
            <AccentHeading as="h2" className={cn(stack.kicker, 'text-balance text-3xl font-semibold tracking-tight')} text="Connect beyond the website." />
          </div>
          <Button nativeButton={false} render={<a href="https://linkedin.com/in/nagkraju" target="_blank" rel="noreferrer" />} size="lg">Connect with me on LinkedIn <ArrowRight data-icon="inline-end" /></Button>
        </Container>
      </section>
      <SiteFooter />
    </main>
  )
}
