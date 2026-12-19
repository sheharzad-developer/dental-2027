import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Loader2, MessageCircle, Send } from 'lucide-react'
import { clinic, services, whatsappUrl } from '../data/site'
import { emptyForm, slotsForDate, toLocalDateString, validate, type BookingErrors, type BookingFields } from '../lib/booking'

const CONSULTATION = 'General Consultation'

const inputClass =
  'mt-2 min-h-13 w-full rounded-2xl border border-ivory/25 bg-ivory/[0.06] px-4 py-3 text-ivory transition-colors outline-none placeholder:text-ivory/45 focus:border-teal-light focus:bg-ivory/[0.1] disabled:opacity-50 aria-invalid:border-[#ffb4a8] [&>option]:text-navy'

function Field({ id, label, optional, error, children }: { id: string; label: string; optional?: boolean; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium">
        {label} {optional && <span className="font-normal text-ivory/60">(optional)</span>}
      </label>
      {children}
      {error && <p id={`${id}-error`} className="mt-2 text-sm text-[#ffc9c0]">{error}</p>}
    </div>
  )
}

type Status = 'idle' | 'loading' | 'success' | 'failed'

export default function BookingForm() {
  const [params] = useSearchParams()
  const [fields, setFields] = useState<BookingFields>(emptyForm)
  const [errors, setErrors] = useState<BookingErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [today, setToday] = useState<string>()
  const formRef = useRef<HTMLFormElement>(null)
  const resultRef = useRef<HTMLDivElement>(null)

  // Set after hydration: prerendered HTML can't know today's date or the query string
  useEffect(() => {
    setToday(toLocalDateString(new Date()))
    const service = params.get('service')
    if (service && services.some((s) => s.name === service)) {
      setFields((f) => ({ ...f, service }))
    }
  }, [params])

  useEffect(() => {
    if (status === 'success' || status === 'failed') resultRef.current?.focus()
  }, [status])

  const slots = useMemo(() => slotsForDate(fields.date), [fields.date])

  const set = (name: keyof BookingFields, value: string) => {
    setFields((f) => {
      const next = { ...f, [name]: value }
      if (name === 'date' && !slotsForDate(value).includes(f.time)) next.time = ''
      return next
    })
    setErrors((e) => ({ ...e, [name]: undefined }))
  }

  const describe = (name: keyof BookingFields) => ({
    id: name,
    name,
    value: fields[name],
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  })

  async function submit(e: FormEvent) {
    e.preventDefault()
    const found = validate(fields, new Date())
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`#${first}`)?.focus()
      return
    }
    setStatus('loading')
    try {
      const response = await fetch('/api/appointment', { method: 'POST', body: new URLSearchParams(fields) })
      const data = await response.json()
      setStatus(response.ok && data.success ? 'success' : 'failed')
    } catch {
      setStatus('failed')
    }
  }

  const whatsappMessage = `Hello! I would like to book an appointment at Dental Syndicate.
Name: ${fields.name}
Phone: ${fields.phone}
Email: ${fields.email}
Service: ${fields.service}
Preferred date: ${fields.date}
Preferred time: ${fields.time}${fields.message ? `\nMessage: ${fields.message}` : ''}`

  return (
    <div className="rounded-4xl border border-ivory/15 bg-navy-soft/60 p-5 sm:p-8">
      <AnimatePresence mode="wait" initial={false}>
        {status === 'success' ? (
          <motion.div key="success" ref={resultRef} tabIndex={-1} role="status" className="py-10 outline-none" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            <CheckCircle2 aria-hidden="true" size={44} className="text-teal-light" />
            <h3 className="mt-6 text-4xl">Request received.</h3>
            <p className="mt-4 leading-relaxed text-ivory/80">
              Thank you, {fields.name.split(' ')[0]}. Your preferred time is not confirmed yet: our team will contact you on {fields.phone} to confirm it.
            </p>
            <button
              type="button"
              className="mt-8 font-medium underline underline-offset-4"
              onClick={() => {
                setFields(emptyForm)
                setStatus('idle')
              }}
            >
              Request another appointment
            </button>
          </motion.div>
        ) : (
          <motion.form key="form" ref={formRef} noValidate onSubmit={submit} className="space-y-5" exit={{ opacity: 0 }}>
            <Field id="name" label="Patient name" error={errors.name}>
              <input {...describe('name')} type="text" autoComplete="name" required className={inputClass} onChange={(e) => set('name', e.target.value)} />
            </Field>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="phone" label="Phone number" error={errors.phone}>
                <input {...describe('phone')} type="tel" autoComplete="tel" inputMode="tel" required placeholder="+92 3XX XXXXXXX" className={inputClass} onChange={(e) => set('phone', e.target.value)} />
              </Field>
              <Field id="email" label="Email" error={errors.email}>
                <input {...describe('email')} type="email" autoComplete="email" inputMode="email" required className={inputClass} onChange={(e) => set('email', e.target.value)} />
              </Field>
            </div>
            <Field id="service" label="Dental service" error={errors.service}>
              <select {...describe('service')} required className={inputClass} onChange={(e) => set('service', e.target.value)}>
                <option value="">Choose a service</option>
                <option value={CONSULTATION}>{CONSULTATION}</option>
                {services.map((s) => <option key={s.id} value={s.name}>{s.name}</option>)}
              </select>
            </Field>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="date" label="Preferred date" error={errors.date}>
                <input {...describe('date')} type="date" min={today} required className={`${inputClass} [color-scheme:dark]`} onChange={(e) => set('date', e.target.value)} />
              </Field>
              <Field id="time" label="Preferred time" error={errors.time}>
                <select {...describe('time')} required disabled={slots.length === 0} className={inputClass} onChange={(e) => set('time', e.target.value)}>
                  <option value="">{fields.date ? (slots.length ? 'Choose a time' : 'Closed on this day') : 'Choose a date first'}</option>
                  {slots.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </Field>
            </div>
            <Field id="message" label="Additional message" optional>
              <textarea {...describe('message')} rows={3} className={inputClass} onChange={(e) => set('message', e.target.value)} />
            </Field>

            {status === 'failed' && (
              <div ref={resultRef} tabIndex={-1} role="alert" className="rounded-2xl bg-ivory p-5 text-navy outline-none">
                <p className="font-medium">We couldn't send your request online.</p>
                <p className="mt-1 text-sm text-ink">Your details are still here. Send them on WhatsApp or call {clinic.phone}.</p>
                <a
                  href={whatsappUrl(whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 font-medium text-blue underline underline-offset-4"
                >
                  <MessageCircle aria-hidden="true" size={18} /> Send on WhatsApp
                </a>
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'loading'}
              className="flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-ivory px-6 font-medium text-navy transition-colors hover:bg-white disabled:opacity-75"
            >
              {status === 'loading' ? (
                <><Loader2 aria-hidden="true" size={18} className="animate-spin" /> Sending your request…</>
              ) : (
                <>Request Appointment <Send aria-hidden="true" size={17} /></>
              )}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
