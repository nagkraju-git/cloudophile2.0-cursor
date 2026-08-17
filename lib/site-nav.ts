export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Experience', href: '/experience' },
  { label: 'Expertise', href: '/expertise' },
  { label: 'Testimonials', href: '/testimonials' },
  { label: 'Articles', href: '/articles' },
  { label: 'Advisory', href: '/advisory' },
  { label: 'Contact', href: '/contact' },
] as const

export type NavHref = (typeof navLinks)[number]['href']

export function getNextPage(pathname: string) {
  const index = navLinks.findIndex((link) => link.href === pathname)
  const currentIndex = index === -1 ? 0 : index
  const next = navLinks[(currentIndex + 1) % navLinks.length]
  return {
    href: next.href,
    label: `Explore ${next.label.toLowerCase()}`,
  }
}

export function accentLastTwoWords(text: string) {
  const words = text.trim().split(/\s+/)
  if (words.length < 2) return text
  const head = words.slice(0, -2).join(' ')
  const tail = words.slice(-2).join(' ')
  return { head, tail }
}
