import { ArrowUpRight } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'

import { AccentHeading, pageKickerClass, sectionKickerClass } from '@/components/accent-heading'
import { Container, Section, space, stack } from '@/components/layout'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { getPageContent } from '@/lib/site-content'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Articles',
  description: 'Writing and perspectives on enterprise AI, cloud architecture, distributed systems, and technology leadership.',
  alternates: { canonical: '/articles' },
}

const articles = [
  {
    category: 'Agentic AI',
    title: 'The enterprise agent is an operating model, not a chatbot',
    summary: 'Why durable agent adoption depends as much on ownership, controls, and workflow design as it does on model capability.',
    readTime: '8 min read',
  },
  {
    category: 'Cloud strategy',
    title: 'Modernization is a sequence of decisions, not a destination',
    summary: 'A practical framework for separating platform ambition from migration reality and creating measurable progress.',
    readTime: '6 min read',
  },
  {
    category: 'Architecture',
    title: 'Designing for the failure modes your diagram leaves out',
    summary: 'How executive and engineering teams can reason more clearly about resilience across distributed systems.',
    readTime: '10 min read',
  },
  {
    category: 'Leadership',
    title: 'The questions technology leaders should ask before scaling AI',
    summary: 'A decision guide for moving beyond pilots without accumulating governance, data, and architecture debt.',
    readTime: '7 min read',
  },
]

export default async function ArticlesPage() {
  const content = await getPageContent('articles')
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
        <div className={cn('grid md:grid-cols-2', stack.grid)}>
          {articles.map((article) => (
            <article key={article.title} className="group flex min-h-80 flex-col justify-between gap-10 border border-border p-7 transition-colors hover:bg-card sm:p-10">
              <div className={cn('flex items-center justify-between gap-4', sectionKickerClass, 'tracking-[0.16em] text-muted-foreground')}>
                <span className="text-primary">{article.category}</span>
                <span>{article.readTime}</span>
              </div>
              <div className={cn('flex flex-col', stack.card)}>
                <AccentHeading as="h2" className="text-balance text-2xl font-semibold tracking-[-0.025em] sm:text-3xl" text={article.title} />
                <p className="text-pretty leading-relaxed text-muted-foreground">{article.summary}</p>
                <Link href="/contact" className="inline-flex items-center gap-2 pt-1 text-sm font-medium text-foreground">
                  Discuss this topic <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-12 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:mt-16">
          Full essays are being prepared for publication. In the meantime, connect to discuss any of these themes with Nag.
        </p>
      </Section>
      <SiteFooter />
    </main>
  )
}
