'use client'

import { FormEvent, useEffect, useState } from 'react'
import { CheckCircle2, Loader2, Send } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'

type Status = { type: 'idle' | 'submitting' | 'error' | 'success'; message?: string }

export function ContactForm() {
  const [topic, setTopic] = useState('')
  const [startedAt, setStartedAt] = useState(0)
  const [status, setStatus] = useState<Status>({ type: 'idle' })

  useEffect(() => {
    setStartedAt(Date.now())
  }, [])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (event.nativeEvent instanceof SubmitEvent && event.nativeEvent.submitter === null) return
    const form = event.currentTarget
    const formData = new FormData(form)
    setStatus({ type: 'submitting' })

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.get('name'),
          email: formData.get('email'),
          company: formData.get('company'),
          phone: formData.get('phone'),
          topic,
          message: formData.get('message'),
          website: formData.get('website'),
          startedAt,
        }),
      })
      const result = await response.json() as { message?: string }
      if (response.status === 429) throw new Error(result.message || 'Please wait a few minutes before sending another message.')
      if (!response.ok) throw new Error(result.message || 'Your message could not be sent.')
      form.reset()
      setTopic('')
      setStartedAt(Date.now())
      setStatus({ type: 'success', message: result.message || 'Message sent successfully! I’ll get back to you soon.' })
    } catch (error) {
      setStatus({ type: 'error', message: error instanceof Error ? error.message : 'Your message could not be sent.' })
    }
  }

  const isSubmitting = status.type === 'submitting'

  return (
    <form onSubmit={handleSubmit} className="relative border border-border bg-card p-6 sm:p-8" aria-busy={isSubmitting}>
      <FieldGroup>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="name">Name <span aria-hidden="true" className="text-primary">*</span><span className="sr-only">required</span></FieldLabel>
            <Input id="name" name="name" autoComplete="name" required minLength={2} maxLength={80} className="h-11" disabled={isSubmitting} />
          </Field>
          <Field>
            <FieldLabel htmlFor="email">Work email <span aria-hidden="true" className="text-primary">*</span><span className="sr-only">required</span></FieldLabel>
            <Input id="email" name="email" type="email" autoComplete="email" required maxLength={160} className="h-11" disabled={isSubmitting} />
          </Field>
          <Field>
            <FieldLabel htmlFor="company">Company</FieldLabel>
            <Input id="company" name="company" autoComplete="organization" maxLength={120} className="h-11" disabled={isSubmitting} />
          </Field>
          <Field>
            <FieldLabel htmlFor="phone">Contact#</FieldLabel>
            <Input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={40} className="h-11" disabled={isSubmitting} />
          </Field>
        </div>
        <Field data-invalid={!topic && status.type === 'error'}>
          <FieldLabel htmlFor="topic">What would you like to discuss?</FieldLabel>
          <Select value={topic || null} onValueChange={(value) => setTopic(value ?? '')} required disabled={isSubmitting}>
            <SelectTrigger id="topic" className="h-11 w-full" aria-invalid={!topic && status.type === 'error'}><SelectValue placeholder="Select a topic" /></SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="executive-advisory">Executive advisory</SelectItem>
                <SelectItem value="ai-strategy">Enterprise AI strategy</SelectItem>
                <SelectItem value="cloud-platform">Cloud or platform strategy</SelectItem>
                <SelectItem value="speaking">Speaking or leadership session</SelectItem>
                <SelectItem value="career-coaching">Career coaching</SelectItem>
                <SelectItem value="big-tech-interview">Big Tech Interview preparation</SelectItem>
                <SelectItem value="resume-writing">Resume writing</SelectItem>
                <SelectItem value="other">Another conversation</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </Field>
        <Field>
          <FieldLabel htmlFor="message">How can I help? <span aria-hidden="true" className="text-primary">*</span><span className="sr-only">required</span></FieldLabel>
          <Textarea id="message" name="message" required minLength={20} maxLength={3000} rows={7} placeholder="Share the decision, challenge, or opportunity you are working through." disabled={isSubmitting} />
        </Field>
        <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
          <label htmlFor="website">Website</label>
          <input id="website" name="website" tabIndex={-1} autoComplete="off" />
        </div>
        <FieldDescription>By submitting, you agree that your details may be used to respond to this inquiry. No mailing lists, no automated follow-ups.</FieldDescription>
        {status.type === 'error' && <FieldError>{status.message}</FieldError>}
        {status.type === 'success' && (
          <div role="status" className="flex items-start gap-3 border border-primary/40 bg-primary/5 p-4 text-sm text-foreground">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            <p>{status.message}</p>
          </div>
        )}
        <Button type="submit" size="lg" disabled={isSubmitting || !topic}>
          {isSubmitting ? 'Sending…' : 'Send message'}
          {isSubmitting ? <Loader2 data-icon="inline-end" className="animate-spin" /> : <Send data-icon="inline-end" />}
        </Button>
      </FieldGroup>
    </form>
  )
}
