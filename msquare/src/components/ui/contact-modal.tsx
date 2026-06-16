'use client'

import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Send, CheckCircle2, Loader2, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { contact } from '@/data/content'

type FormStatus = 'idle' | 'loading' | 'success'

const SERVICE_OPTIONS = [
  { value: '', label: 'Select a service area' },
  { value: 'performance-marketing', label: 'Performance Marketing & Lead Generation' },
  { value: 'seo-sem', label: 'SEO & SEM' },
  { value: 'social-media', label: 'Social Media Marketing' },
  { value: 'crm', label: 'CRM Solutions' },
  { value: 'workflow-automation', label: 'Workflow & Sales Automation' },
  { value: 'custom-software', label: 'Custom Software Development' },
  { value: 'web-app', label: 'Website / Web Application' },
  { value: 'mobile-app', label: 'Mobile App (iOS / Android)' },
  { value: 'full-ecosystem', label: 'Full Growth Ecosystem' },
]

const field =
  'w-full px-4 py-3 rounded-xl text-sm placeholder-text-muted focus:outline-none transition-all duration-150'
const fieldStyle = {
  background: 'rgba(12,12,15,0.8)',
  border: '1px solid rgba(255,255,255,0.08)',
  color: '#F2F2F7',
}
const fieldFocusStyle = {
  borderColor: 'rgba(249,115,22,0.4)',
  boxShadow: '0 0 0 3px rgba(249,115,22,0.08)',
}

interface ContactModalProps {
  open: boolean
  onClose: () => void
}

function StyledInput({ className, style, onFocus, onBlur, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  const [focused, setFocused] = useState(false)
  return (
    <input
      className={`${field} ${className ?? ''}`}
      style={{ ...fieldStyle, ...(focused ? fieldFocusStyle : {}), ...style }}
      onFocus={(e) => { setFocused(true); onFocus?.(e) }}
      onBlur={(e) => { setFocused(false); onBlur?.(e) }}
      {...props}
    />
  )
}

function StyledSelect({ className, style, ...props }: React.SelectHTMLAttributes<HTMLSelectElement>) {
  const [focused, setFocused] = useState(false)
  return (
    <select
      className={`${field} ${className ?? ''}`}
      style={{ ...fieldStyle, ...(focused ? fieldFocusStyle : {}), ...style }}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      {...props}
    />
  )
}

function StyledTextarea({ className, style, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const [focused, setFocused] = useState(false)
  return (
    <textarea
      className={`${field} resize-none ${className ?? ''}`}
      style={{ ...fieldStyle, ...(focused ? fieldFocusStyle : {}), ...style }}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      {...props}
    />
  )
}

export function ContactModal({ open, onClose }: ContactModalProps) {
  const [status, setStatus] = useState<FormStatus>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
      setTimeout(() => { setStatus('idle'); setErrorMsg('') }, 300)
    }
    return () => { document.body.style.overflow = '' }
  }, [open])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setErrorMsg('')
    setStatus('loading')
    const form = e.currentTarget
    const data = {
      name:    (form.elements.namedItem('name')    as HTMLInputElement)?.value ?? '',
      email:   (form.elements.namedItem('email')   as HTMLInputElement)?.value ?? '',
      company: (form.elements.namedItem('company') as HTMLInputElement)?.value ?? '',
      phone:   (form.elements.namedItem('phone')   as HTMLInputElement)?.value ?? '',
      service: (form.elements.namedItem('service') as HTMLSelectElement)?.value ?? '',
      message: (form.elements.namedItem('message') as HTMLTextAreaElement)?.value ?? '',
    }
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (res.ok) {
        setStatus('success')
      } else {
        const json = await res.json().catch(() => ({}))
        setErrorMsg(json.error ?? 'Something went wrong. Please try again.')
        setStatus('idle')
      }
    } catch {
      setErrorMsg('Network error. Please check your connection.')
      setStatus('idle')
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">

          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 backdrop-blur-xl"
            style={{ background: 'rgba(6,6,8,0.85)' }}
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Panel */}
          <motion.div
            key="panel"
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Start a project enquiry"
            className="relative w-full max-w-lg max-h-[90vh] flex flex-col overflow-hidden rounded-2xl"
            style={{
              background: '#13131A',
              border: '1px solid rgba(255,255,255,0.09)',
              boxShadow: '0 4px 32px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.05), inset 0 1px 0 rgba(255,255,255,0.06)',
            }}
          >
            {/* Premium accent bar */}
            <div className="h-px w-full flex-shrink-0"
              style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(249,115,22,0.7) 30%, rgba(59,130,246,0.7) 70%, transparent 100%)' }}
            />

            {/* Header */}
            <div className="flex items-start justify-between px-7 pt-6 pb-5 flex-shrink-0"
              style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
            >
              <div>
                <h2 className="font-display text-2xl font-bold tracking-tight" style={{ color: '#F2F2F7' }}>
                  Start a Project
                </h2>
                <p className="text-sm mt-1" style={{ color: 'rgba(242,242,247,0.45)' }}>
                  We respond within {contact.responseTime}. No sales scripts.
                </p>
              </div>
              <motion.button
                onClick={onClose}
                aria-label="Close form"
                className="p-2 rounded-lg ml-4 flex-shrink-0 transition-colors duration-150"
                style={{ color: 'rgba(242,242,247,0.4)' }}
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.06)' }}
                whileTap={{ scale: 0.92 }}
              >
                <X className="h-5 w-5" />
              </motion.button>
            </div>

            {/* Scrollable body */}
            <div className="overflow-y-auto flex-1 px-7 py-6">
              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 16, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col items-center text-center py-10 gap-5"
                  >
                    <motion.div
                      className="w-20 h-20 rounded-full flex items-center justify-center"
                      style={{
                        background: 'rgba(249,115,22,0.08)',
                        border: '1px solid rgba(249,115,22,0.2)',
                        boxShadow: '0 0 32px rgba(249,115,22,0.12)',
                      }}
                      initial={{ scale: 0.7 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.1 }}
                    >
                      <CheckCircle2 className="h-10 w-10 text-primary-orange" />
                    </motion.div>
                    <div>
                      <h3 className="font-display text-2xl font-bold mb-2" style={{ color: '#F2F2F7' }}>
                        Message Sent!
                      </h3>
                      <p className="text-sm leading-relaxed max-w-xs mx-auto" style={{ color: 'rgba(242,242,247,0.5)' }}>
                        We&apos;ll be in touch within 24 hours at{' '}
                        <span className="text-primary-orange">{contact.email}</span>.
                      </p>
                    </div>
                    <button
                      onClick={onClose}
                      className="mt-1 px-6 py-2.5 rounded-xl text-sm transition-all duration-150"
                      style={{
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(255,255,255,0.08)',
                        color: 'rgba(242,242,247,0.7)',
                      }}
                    >
                      Close
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: 'rgba(242,242,247,0.45)' }}>
                          Full Name <span className="text-primary-orange">*</span>
                        </label>
                        <StyledInput name="name" type="text" required placeholder="Jane Smith" />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: 'rgba(242,242,247,0.45)' }}>
                          Company
                        </label>
                        <StyledInput name="company" type="text" placeholder="Acme Corp" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: 'rgba(242,242,247,0.45)' }}>
                          Email <span className="text-primary-orange">*</span>
                        </label>
                        <StyledInput name="email" type="email" required placeholder="jane@company.com" />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: 'rgba(242,242,247,0.45)' }}>
                          Phone
                        </label>
                        <StyledInput name="phone" type="tel" placeholder="+91 98XXXXXXXX" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: 'rgba(242,242,247,0.45)' }}>
                        Service Area
                      </label>
                      <StyledSelect name="service">
                        {SERVICE_OPTIONS.map((o) => (
                          <option key={o.value} value={o.value} style={{ background: '#13131A' }}>{o.label}</option>
                        ))}
                      </StyledSelect>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: 'rgba(242,242,247,0.45)' }}>
                        How can we help? <span className="text-primary-orange">*</span>
                      </label>
                      <StyledTextarea
                        name="message"
                        required
                        rows={3}
                        placeholder="Tell us about your business, challenge, and goals..."
                      />
                    </div>

                    {errorMsg && (
                      <p role="alert" className="text-red-400 text-xs px-1">{errorMsg}</p>
                    )}

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full group"
                      disabled={status === 'loading'}
                    >
                      {status === 'loading' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin mr-2" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Enquiry
                          <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </>
                      )}
                    </Button>

                    <p className="text-center text-xs pb-1" style={{ color: 'rgba(242,242,247,0.3)' }}>
                      By submitting you agree to our{' '}
                      <a href="/privacy" className="hover:text-text-secondary underline underline-offset-2 transition-colors duration-150" target="_blank" rel="noopener noreferrer">
                        Privacy Policy
                      </a>
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
