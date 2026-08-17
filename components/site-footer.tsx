'use client'

import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { Container, space } from '@/components/layout'
import { Button } from '@/components/ui/button'
import { getNextPage, navLinks } from '@/lib/site-nav'
import { cn } from '@/lib/utils'

export function SiteFooter() {
  const pathname = usePathname()
  const nextPage = getNextPage(pathname)

  return (
    <footer className="border-t border-border">
      <Container className={cn(space.footer, 'flex flex-col gap-10 lg:gap-12')}>
        <div className="flex flex-col gap-8 border-b border-border pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Link href="/" className="inline-flex" aria-label="Cloudophile home">
              <Image src="/brands/cloudophile3.png" alt="Cloudophile" width={112} height={14} sizes="112px" className="h-auto w-28 object-contain" />
            </Link>
            <p className="mt-3 text-xs text-muted-foreground">Enterprise Cloud, Data, AI, and technology leadership.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button nativeButton={false} render={<Link href="/contact" />}>Start a conversation <ArrowRight data-icon="inline-end" /></Button>
            <Button nativeButton={false} render={<Link href={nextPage.href} />} variant="outline">{nextPage.label} <ArrowRight data-icon="inline-end" /></Button>
          </div>
        </div>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <nav className="flex flex-wrap gap-x-5 gap-y-3 text-sm text-muted-foreground" aria-label="Footer navigation">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-foreground">{link.label}</Link>
            ))}
          </nav>
          <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} Nag Kakarla</p>
        </div>
      </Container>
    </footer>
  )
}
