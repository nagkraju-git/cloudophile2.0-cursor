import { Resend } from 'resend'

export const TEST_FROM = 'Cloudophile <onboarding@resend.dev>'

export function cleanEnv(value?: string | null) {
  return value?.trim().replace(/^['"]|['"]$/g, '') || ''
}

export function firstEnv(...keys: string[]) {
  for (const key of keys) {
    const value = cleanEnv(process.env[key])
    if (value) return value
  }
  return ''
}

export function parseRecipients(value: string) {
  return value.split(/[,;]/).map((entry) => {
    const trimmed = entry.trim()
    const angled = trimmed.match(/<([^>]+)>/)
    return (angled?.[1] || trimmed).trim()
  }).filter((email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
}

export function formatFrom(value: string) {
  const trimmed = value.trim()
  if (!trimmed) return TEST_FROM
  if (trimmed.includes('<') && trimmed.includes('>')) return trimmed
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return `Cloudophile <${trimmed}>`
  return TEST_FROM
}

export function contactMailConfig() {
  const apiKey = firstEnv('RESEND_API_KEY')
  const to = parseRecipients(firstEnv('CONTACT_EMAIL_TO', 'CONTACT_TO_EMAIL'))
  const from = formatFrom(firstEnv('CONTACT_EMAIL_FROM', 'CONTACT_FROM_EMAIL') || TEST_FROM)
  return { apiKey, to, from, usingTestFrom: from.toLowerCase().includes('resend.dev') }
}

const rateBuckets = new Map<string, { count: number; resetAt: number }>()

export function clientIp(request: Request) {
  const forwarded = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
  return forwarded || request.headers.get('x-real-ip') || request.headers.get('cf-connecting-ip') || 'unknown'
}

export function consumeRateLimit(ip: string, limit = 5, windowMs = 15 * 60 * 1000) {
  const now = Date.now()
  const current = rateBuckets.get(ip)
  if (!current || current.resetAt <= now) {
    rateBuckets.set(ip, { count: 1, resetAt: now + windowMs })
    return { ok: true, remaining: limit - 1, retryAfter: Math.ceil(windowMs / 1000) }
  }
  if (current.count >= limit) {
    return { ok: false, remaining: 0, retryAfter: Math.max(1, Math.ceil((current.resetAt - now) / 1000)) }
  }
  current.count += 1
  return { ok: true, remaining: limit - current.count, retryAfter: Math.ceil((current.resetAt - now) / 1000) }
}

export async function sendContactEmail(input: {
  apiKey: string
  from: string
  to: string[]
  replyTo: string
  subject: string
  text: string
  html: string
}) {
  const resend = new Resend(input.apiKey)
  const fromCandidates = Array.from(new Set([input.from, TEST_FROM]))
  let lastMessage = 'Resend rejected the message.'

  for (const from of fromCandidates) {
    const { data, error } = await resend.emails.send({
      from,
      to: input.to,
      replyTo: input.replyTo,
      subject: input.subject,
      text: input.text,
      html: input.html,
    })

    if (!error) return { id: data?.id || 'sent', from }

    lastMessage = error.message || lastMessage
    console.error('Resend send failed', { from, name: error.name, message: error.message })

    const retryable = /domain|verify|not allowed|testing emails|from/i.test(error.message || '')
    if (!retryable || from === TEST_FROM) break
  }

  throw new Error(lastMessage)
}
