import type { Metadata } from 'next'
import Image from 'next/image'

import { AccentHeading, pageKickerClass } from '@/components/accent-heading'
import { Container, Section, space, stack } from '@/components/layout'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { getPageContent, getTestimonials } from '@/lib/site-content'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Testimonials',
  description: 'Perspectives on Nag Kakarla’s leadership across cloud, enterprise architecture, AI transformation, and executive technology strategy.',
  alternates: { canonical: '/testimonials' },
}

export default async function TestimonialsPage() {
  const [content, testimonials] = await Promise.all([getPageContent('testimonials'), getTestimonials()])

  return (
    <main>
      <SiteHeader />
      <section className="border-b border-border">
        <Container className={space.pageHero}>
          <p className={pageKickerClass}>{content.eyebrow}</p>
          <AccentHeading className={cn(stack.kicker, 'max-w-5xl text-balance text-5xl font-semibold leading-[0.98] tracking-[-0.045em] sm:text-7xl')} text={content.title} />
          <p className={cn(stack.intro, 'max-w-3xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl')}>{content.intro}</p>
        </Container>
      </section>

      <Section aria-labelledby="testimonial-grid-heading">
        <h2 id="testimonial-grid-heading" className="sr-only">Testimonials about Nag Kakarla</h2>
        <div className={cn('grid md:grid-cols-2', stack.grid)}>
          {testimonials.map((testimonial) => (
            <article key={testimonial.id} className="flex min-h-80 flex-col justify-between gap-10 border border-border bg-card p-7 sm:p-9">
              <blockquote className="text-pretty text-xl font-medium leading-relaxed text-card-foreground sm:text-2xl">
                <span aria-hidden="true" className="mr-1 text-primary">“</span>
                {testimonial.quote}
                <span aria-hidden="true" className="ml-1 text-primary">”</span>
              </blockquote>
              <footer className="flex items-center gap-4 border-t border-border pt-6">
                {testimonial.photoUrl ? (
                  <Image src={testimonial.photoUrl} alt="" width={56} height={56} className="size-14 shrink-0 rounded-full object-cover" unoptimized />
                ) : (
                  <div className="grid size-14 shrink-0 place-items-center rounded-full bg-secondary font-mono text-sm font-semibold tracking-[0.08em] text-primary" aria-hidden="true">{testimonial.initials}</div>
                )}
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm leading-relaxed text-muted-foreground">{testimonial.role}{testimonial.organization ? ` · ${testimonial.organization}` : ''}</p>
                </div>
              </footer>
            </article>
          ))}
        </div>
      </Section>
      <SiteFooter />
    </main>
  )
}
