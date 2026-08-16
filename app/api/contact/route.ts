import { TableClient } from '@azure/data-tables'
import { NextResponse } from 'next/server'
import { z } from 'zod'

import { clientIp, contactMailConfig, consumeRateLimit, sendContactEmail } from '@/lib/contact-mail'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const topics = ['executive-advisory', 'ai-strategy', 'cloud-platform', 'speaking', 'career-coaching', 'big-tech-interview', 'resume-writing', 'other'] as const

const contactSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(160),
  company: z.string().trim().max(120).optional().default(''),
  phone: z.string().trim().max(40).regex(/^[+()\-\s\d.]*$/).optional().default(''),
  topic: z.enum(topics),
  message: z.string().trim().min(20).max(3000),
  website: z.string().max(200).optional().default(''),
  startedAt: z.number().optional(),
})

type Topic = z.infer<typeof contactSchema>['topic']
const topicLabels: Record<Topic, string> = {
  'executive-advisory': 'Executive advisory',
  'ai-strategy': 'Enterprise AI strategy',
  'cloud-platform': 'Cloud or platform strategy',
  speaking: 'Speaking or leadership session',
  'career-coaching': 'Career coaching',
  'big-tech-interview': 'Big Tech Interview preparation',
  'resume-writing': 'Resume writing',
  other: 'Another conversation',
}

function escapeHtml(value: string) {
  return value.replace(/[&<>'"]/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[character] ?? character)
}

function json(message: string, status: number, extra?: Record<string, unknown>) {
  const headers: HeadersInit = {}
  if (status === 429 && typeof extra?.retryAfter === 'number') {
    headers['Retry-After'] = String(extra.retryAfter)
  }
  return NextResponse.json({ message, ...extra }, { status, headers })
}

async function getInquiryTable() {
  const connectionString = process.env.AZURE_STORAGE_CONNECTION_STRING
  if (!connectionString) return null
  const client = TableClient.fromConnectionString(connectionString, process.env.AZURE_CONTACT_TABLE || 'ContactInquiries')
  await client.createTable().catch((error: { statusCode?: number }) => { if (error.statusCode !== 409) throw error })
  return client
}

export async function POST(request: Request) {
  const ip = clientIp(request)
  const limit = consumeRateLimit(ip)
  if (!limit.ok) {
    return json('Please wait a few minutes before sending another message.', 429, { code: 'RATE_LIMIT', retryAfter: limit.retryAfter })
  }

  let payload: unknown
  try {
    payload = await request.json()
  } catch {
    return json('Please submit a valid message.', 400, { code: 'VALIDATION' })
  }

  const parsed = contactSchema.safeParse(payload)
  if (!parsed.success) {
    return json('Please check the form and try again.', 400, { code: 'VALIDATION' })
  }

  if (parsed.data.website) {
    return json('Message sent successfully! I’ll get back to you soon.', 200, { code: 'OK' })
  }
  if (parsed.data.startedAt && Date.now() - parsed.data.startedAt < 900) {
    return json('Message sent successfully! I’ll get back to you soon.', 200, { code: 'OK' })
  }

  const { apiKey, to, from } = contactMailConfig()
  if (!apiKey || to.length === 0) {
    console.error('Contact mail is not configured', { hasApiKey: Boolean(apiKey), recipients: to.length })
    return json('Message delivery is not configured yet. Please try again later.', 503, { code: 'CONFIG' })
  }

  const { name, email, company, phone, topic, message } = parsed.data
  const id = crypto.randomUUID()
  const createdAt = new Date().toISOString()
  const entity = { partitionKey: createdAt.slice(0, 7), rowKey: id, createdAt, name, email, company, phone, topic, topicLabel: topicLabels[topic], message, emailDelivery: 'pending' }

  let table: Awaited<ReturnType<typeof getInquiryTable>> = null
  try {
    table = await getInquiryTable()
    if (table) await table.createEntity(entity)
  } catch (error) {
    console.error('Contact inquiry table write failed', error)
    table = null
  }

  const safe = {
    name: escapeHtml(name),
    email: escapeHtml(email),
    company: escapeHtml(company),
    phone: escapeHtml(phone),
    topic: escapeHtml(topicLabels[topic]),
    message: escapeHtml(message).replace(/\n/g, '<br />'),
  }

  try {
    const sent = await sendContactEmail({
      apiKey,
      from,
      to,
      replyTo: email,
      subject: `Cloudophile inquiry: ${topicLabels[topic]} — ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nContact#: ${phone || 'Not provided'}\nCompany: ${company || 'Not provided'}\nTopic: ${topicLabels[topic]}\n\n${message}`,
      html: `<h2>New Cloudophile inquiry</h2><p><strong>Name:</strong> ${safe.name}</p><p><strong>Email:</strong> ${safe.email}</p><p><strong>Contact#:</strong> ${safe.phone || 'Not provided'}</p><p><strong>Company:</strong> ${safe.company || 'Not provided'}</p><p><strong>Topic:</strong> ${safe.topic}</p><hr /><p>${safe.message}</p>`,
    })
    if (table) {
      await table.updateEntity({ partitionKey: entity.partitionKey, rowKey: id, emailDelivery: 'sent', emailDeliveredAt: new Date().toISOString(), emailFrom: sent.from, emailId: sent.id }, 'Merge').catch(() => undefined)
    }
    return json('Message sent successfully! I’ll get back to you soon.', 200, { code: 'OK' })
  } catch (error) {
    const detail = error instanceof Error ? error.message : 'unknown'
    console.error('Contact email delivery failed', detail)
    if (table) {
      await table.updateEntity({ partitionKey: entity.partitionKey, rowKey: id, emailDelivery: 'failed', emailFailedAt: new Date().toISOString(), emailError: detail.slice(0, 500) }, 'Merge').catch(() => undefined)
    }
    return json('Email delivery failed. Please try again later.', 500, { code: 'DELIVERY' })
  }
}
