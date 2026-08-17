import type { ReactNode } from 'react'

import { accentLastTwoWords } from '@/lib/site-nav'
import { cn } from '@/lib/utils'

type HeadingTag = 'h1' | 'h2' | 'h3'

export function AccentHeading({
  as: Tag = 'h1',
  text,
  className,
  id,
  children,
}: {
  as?: HeadingTag
  text: string
  className?: string
  id?: string
  children?: ReactNode
}) {
  const accented = accentLastTwoWords(text)
  if (typeof accented === 'string') {
    return <Tag id={id} className={className}>{accented}{children}</Tag>
  }

  return (
    <Tag id={id} className={className}>
      {accented.head ? `${accented.head} ` : null}
      <span className="text-gradient">{accented.tail}</span>
      {children}
    </Tag>
  )
}

export const pageKickerClass = 'font-mono text-[0.875rem] uppercase tracking-[0.18em] text-primary'
export const sectionKickerClass = cn('font-mono text-[0.875rem] uppercase tracking-[0.18em]')
