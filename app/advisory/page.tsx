import { Check } from 'lucide-react'
import type { Metadata } from 'next'

import { AccentHeading, pageKickerClass, sectionKickerClass } from '@/components/accent-heading'
import { Container, Section, space, stack } from '@/components/layout'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { cn } from '@/lib/utils'

export const metadata: Metadata = { title: 'Executive Advisory', description: 'Independent executive advisory for consequential cloud, AI, platform, and technology transformation decisions.', alternates: { canonical: '/advisory' } }

const engagements = [
  { title: 'Executive working session', copy: 'A focused session to clarify a consequential decision, challenge assumptions, and establish the next set of actions.', items: ['Decision framing', 'Independent perspective', 'Executive-ready action brief'] },
  { title: 'Architecture and strategy review', copy: 'A structured review of AI, cloud, or platform direction against business outcomes, constraints, and operating reality.', items: ['Current-state assessment', 'Risk and opportunity analysis', 'Prioritized recommendations'] },
  { title: 'Ongoing leadership advisory', copy: 'A confidential thought partnership for executives leading complex technology transformation over time.', items: ['Regular advisory cadence', 'Critical milestone reviews', 'Stakeholder and narrative support'] },
  { title: 'Career coaching, mentoring & resume writing', copy: 'Practical, individualized support to sharpen your leadership story, career choices, and executive-ready resume.', items: ['Career direction', 'Leadership narrative', 'Resume review and rewrite'] },
  { title: 'Big Tech interview preparation', copy: 'Focused preparation for architecture, leadership, and behavioral interviews grounded in how Big Tech evaluates senior candidates.', items: ['Interview strategy', 'Architecture practice', 'Behavioral story coaching'] },
  { title: 'Speaking or leadership session', copy: 'Engaging keynotes and leadership sessions informed by many public speaking engagements, executive forums, and technology keynotes.', items: ['Keynotes and panels', 'Executive leadership sessions', 'Cloud and AI themes'] },
]

export default function AdvisoryPage() {
  return (
    <main>
      <SiteHeader />
      <section className="border-b border-border">
        <Container className={cn(space.pageHero, 'grid lg:grid-cols-[1.2fr_0.8fr] lg:items-end', stack.grid, 'lg:gap-20')}>
          <div>
            <p className={pageKickerClass}>Executive advisory</p>
            <AccentHeading className={cn(stack.kicker, 'text-balance text-5xl font-semibold leading-none tracking-[-0.045em] sm:text-7xl')} text="Make the next technology decision with conviction." />
          </div>
          <p className="border-l border-primary/60 pl-6 text-pretty text-lg leading-relaxed text-muted-foreground">Independent, experience-backed guidance for leadership teams navigating enterprise AI, cloud modernization, platform strategy, transformation, and career inflection points.</p>
        </Container>
      </section>
      <Section>
        <p className={cn(sectionKickerClass, 'text-muted-foreground')}>Ways to work together</p>
        <div className={cn('grid md:grid-cols-2 lg:grid-cols-3', stack.grid, 'mt-12 sm:mt-16 lg:mt-20')}>
          {engagements.map((engagement) => (
            <article key={engagement.title} className="flex flex-col gap-8 border border-border p-7 sm:p-9">
              <div className={cn('flex flex-col', stack.card)}>
                <h2 className="text-2xl font-semibold tracking-[-0.025em]">{engagement.title}</h2>
                <p className="leading-relaxed text-muted-foreground">{engagement.copy}</p>
              </div>
              <ul className="mt-auto flex flex-col gap-3 text-sm text-foreground/80">
                {engagement.items.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <Check className="size-4 text-primary" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>
      <SiteFooter />
    </main>
  )
}
