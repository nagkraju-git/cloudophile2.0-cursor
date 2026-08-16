import { Clock3, Mail, ShieldCheck } from 'lucide-react'
import type { Metadata } from 'next'

import { AccentHeading, pageKickerClass } from '@/components/accent-heading'
import { ContactForm } from '@/components/contact-form'
import { Container, space, stack } from '@/components/layout'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { getPageContent } from '@/lib/site-content'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Start a conversation with Nag Kakarla about executive advisory, enterprise AI, cloud platforms, or technology leadership.',
  alternates: { canonical: '/contact' },
}

const expectations = [
  { icon: Clock3, title: 'A considered response', copy: 'Expect a personal reply, typically within two business days.' },
  { icon: ShieldCheck, title: 'Confidential by default', copy: 'Your context is used only to understand and respond to your inquiry.' },
  { icon: Mail, title: 'Direct conversation', copy: 'No sales sequence. No newsletter enrollment. Just a useful first exchange.' },
]

export default async function ContactPage() {
  const content = await getPageContent('contact')
  return (
    <main>
      <SiteHeader />
      <section className="border-b border-border">
        <Container className={cn(space.pageHero, 'grid lg:grid-cols-[0.85fr_1.15fr]', stack.grid, 'lg:gap-20')}>
          <div className="flex flex-col gap-10 lg:gap-12">
            <div>
              <p className={pageKickerClass}>{content.eyebrow}</p>
              <AccentHeading className={cn(stack.kicker, 'text-balance text-5xl font-semibold leading-none tracking-[-0.045em] sm:text-7xl')} text={content.title} />
              <p className={cn(stack.intro, 'max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground')}>{content.intro}</p>
            </div>
            <div className="divide-y divide-border border-y border-border">
              {expectations.map(({ icon: Icon, title, copy }) => (
                <div key={title} className="flex gap-4 py-5 sm:py-6">
                  <Icon className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <h2 className="font-medium">{title}</h2>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{copy}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <ContactForm />
        </Container>
      </section>
      <SiteFooter />
    </main>
  )
}
