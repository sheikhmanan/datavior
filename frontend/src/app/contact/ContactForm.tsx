'use client'

import { useState, useRef, FormEvent } from 'react'

const BUDGET_OPTIONS = [
  { value: '', label: 'Select a range (optional)' },
  { value: '<5k', label: 'Under $5,000' },
  { value: '5k-15k', label: '$5,000 – $15,000' },
  { value: '15k-30k', label: '$15,000 – $30,000' },
  { value: '30k+', label: '$30,000+' },
  { value: 'ongoing', label: 'Ongoing / retainer' },
]

type FormState = 'idle' | 'submitting' | 'success' | 'error'

interface FormData {
  name: string
  email: string
  company: string
  budget: string
  message: string
}

const INITIAL: FormData = { name: '', email: '', company: '', budget: '', message: '' }

export default function ContactForm() {
  const [form, setForm] = useState<FormData>(INITIAL)
  const [state, setState] = useState<FormState>('idle')
  const [errorMsg, setErrorMsg] = useState('')
  const honeypotRef = useRef<HTMLInputElement>(null)

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    // Honeypot check (client side — server also validates)
    if (honeypotRef.current?.value) return

    setState('submitting')
    setErrorMsg('')

    try {
      // API_URL: set NEXT_PUBLIC_API_URL in Vercel env vars
      // e.g. https://api.datavior.com/contact.php
      // Falls back to relative path for local/Hostinger deploys
      const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? '/api/contact.php'
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      const data = await res.json()

      if (res.ok && data.status === 'ok') {
        setState('success')
        setForm(INITIAL)
      } else {
        setState('error')
        setErrorMsg(data.message || 'Something went wrong. Please try again or email me directly.')
      }
    } catch {
      setState('error')
      setErrorMsg('Network error. Please try again or email me directly at sheikhmanan@datavior.com.')
    }
  }

  if (state === 'success') {
    return (
      <div className="card flex flex-col items-center text-center py-12">
        <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-5" aria-hidden="true">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#DA0018" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </div>
        <h2 className="text-xl font-bold text-ink mb-3">Message received</h2>
        <p className="text-ink-muted text-sm max-w-xs leading-relaxed mb-6">
          I'll review your message and respond within one business day. If this is urgent, book a call directly.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href="https://calendly.com/sheikhmanan/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Book a Call
          </a>
          <button
            onClick={() => setState('idle')}
            className="btn-secondary"
          >
            Send Another
          </button>
        </div>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label="Contact form"
      className="card space-y-6"
    >
      <h2 className="text-lg font-bold text-ink">Send a Message</h2>

      {/* Honeypot — hidden from real users */}
      <input
        ref={honeypotRef}
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute opacity-0 w-0 h-0 pointer-events-none"
      />

      {/* Name */}
      <div>
        <label htmlFor="name" className="block text-sm font-bold text-ink mb-1.5">
          Name <span className="text-primary" aria-label="required">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          maxLength={100}
          autoComplete="name"
          value={form.name}
          onChange={handleChange}
          className="w-full h-11 px-4 border border-line rounded-card text-sm text-ink placeholder:text-ink-muted/60 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
          placeholder="Your name"
        />
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className="block text-sm font-bold text-ink mb-1.5">
          Email <span className="text-primary" aria-label="required">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          maxLength={200}
          autoComplete="email"
          value={form.email}
          onChange={handleChange}
          className="w-full h-11 px-4 border border-line rounded-card text-sm text-ink placeholder:text-ink-muted/60 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
          placeholder="you@company.com"
        />
      </div>

      {/* Company */}
      <div>
        <label htmlFor="company" className="block text-sm font-bold text-ink mb-1.5">
          Company <span className="text-xs font-normal text-ink-muted">(optional)</span>
        </label>
        <input
          id="company"
          name="company"
          type="text"
          maxLength={100}
          autoComplete="organization"
          value={form.company}
          onChange={handleChange}
          className="w-full h-11 px-4 border border-line rounded-card text-sm text-ink placeholder:text-ink-muted/60 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
          placeholder="Acme Corp"
        />
      </div>

      {/* Budget */}
      <div>
        <label htmlFor="budget" className="block text-sm font-bold text-ink mb-1.5">
          Budget Range <span className="text-xs font-normal text-ink-muted">(optional)</span>
        </label>
        <select
          id="budget"
          name="budget"
          value={form.budget}
          onChange={handleChange}
          className="w-full h-11 px-4 border border-line rounded-card text-sm text-ink focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors bg-white appearance-none cursor-pointer"
        >
          {BUDGET_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="block text-sm font-bold text-ink mb-1.5">
          What are you building? <span className="text-primary" aria-label="required">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          maxLength={2000}
          value={form.message}
          onChange={handleChange}
          className="w-full px-4 py-3 border border-line rounded-card text-sm text-ink placeholder:text-ink-muted/60 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-y"
          placeholder="Describe your project, the problem you're solving, and where you're stuck. The more specific, the better."
        />
        <div className="flex justify-end mt-1">
          <span className="text-xs text-ink-muted">{form.message.length}/2000</span>
        </div>
      </div>

      {/* Error */}
      {state === 'error' && (
        <div role="alert" className="p-4 bg-red-50 border border-red-200 rounded-card text-sm text-red-700">
          {errorMsg}
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={state === 'submitting'}
        className="btn-primary w-full disabled:opacity-60 disabled:cursor-not-allowed"
        aria-busy={state === 'submitting'}
      >
        {state === 'submitting' ? (
          <span className="flex items-center gap-2">
            <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/>
            </svg>
            Sending…
          </span>
        ) : (
          'Send Message'
        )}
      </button>

      <p className="text-xs text-ink-muted text-center">
        Or email directly:{' '}
        <a href="mailto:sheikhmanan@datavior.com" className="text-primary hover:underline font-bold">
          sheikhmanan@datavior.com
        </a>
      </p>
    </form>
  )
}
