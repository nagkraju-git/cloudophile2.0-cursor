import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react'

import { sectionKickerClass } from '@/components/accent-heading'
import { cn } from '@/lib/utils'

export const containerClass = 'mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8'

export const space = {
  hero: 'pt-32 pb-20 sm:pt-40 sm:pb-28 lg:pt-48 lg:pb-36',
  pageHero: 'pt-24 pb-16 sm:pt-32 sm:pb-24 lg:pt-40 lg:pb-32',
  content: 'py-20 sm:py-28 lg:py-32',
  compact: 'py-12 sm:py-16 lg:py-20',
  cta: 'py-16 sm:py-20 lg:py-24',
  footer: 'pt-16 pb-12 sm:pt-20 sm:pb-14 lg:pt-24 lg:pb-16',
} as const

export const stack = {
  header: 'mb-12 sm:mb-16 lg:mb-20',
  kicker: 'mt-5 sm:mt-6',
  intro: 'mt-8 sm:mt-10',
  grid: 'gap-6 sm:gap-8 lg:gap-10',
  card: 'gap-5 sm:gap-6',
  list: 'py-8 sm:py-10 lg:py-12',
} as const

type SpaceKey = keyof typeof space

type LayoutProps<T extends ElementType> = {
  as?: T
  className?: string
  children: ReactNode
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'className' | 'children'>

export function Container<T extends ElementType = 'div'>({
  as,
  className,
  children,
  ...props
}: LayoutProps<T>) {
  const Tag = (as || 'div') as ElementType
  return <Tag className={cn(containerClass, className)} {...props}>{children}</Tag>
}

export function Section<T extends ElementType = 'section'>({
  as,
  space: spaceKey = 'content',
  className,
  children,
  ...props
}: LayoutProps<T> & { space?: SpaceKey }) {
  const Tag = (as || 'section') as ElementType
  return (
    <Tag className={cn(space[spaceKey], className)} {...props}>
      <Container>{children}</Container>
    </Tag>
  )
}

export function SectionHeader({
  kicker,
  title,
  kickerClassName,
  className,
  children,
}: {
  kicker?: string
  title?: ReactNode
  kickerClassName?: string
  className?: string
  children?: ReactNode
}) {
  return (
    <div className={cn(stack.header, 'max-w-2xl', className)}>
      {kicker ? <p className={cn(sectionKickerClass, 'text-primary', kickerClassName)}>{kicker}</p> : null}
      {title}
      {children}
    </div>
  )
}
