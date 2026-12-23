import { schedule } from '../data/site'

export type BookingFields = {
  name: string
  phone: string
  email: string
  service: string
  date: string
  time: string
  message: string
}
export type BookingErrors = Partial<Record<keyof BookingFields, string>>

export const emptyForm: BookingFields = { name: '', phone: '', email: '', service: '', date: '', time: '', message: '' }

const pad = (n: number) => String(n).padStart(2, '0')
export const toLocalDateString = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

const parseLocalDate = (value: string) => {
  const [y, m, d] = value.split('-').map(Number)
  return new Date(y, m - 1, d)
}

// "2026-12-21" -> "Monday, 21 December 2026"
export function formatLongDate(value: string): string {
  return value ? parseLocalDate(value).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : ''
}

// Opening hours come from schedule in src/data/site.ts.
// Last bookable half-hour starts 30 minutes before closing. Sunday is closed.
const OPENING_HOUR = schedule.openHour
const CLOSING_HOUR = schedule.closeHour

export function slotsForDate(value: string): string[] {
  if (!value) return []
  const day = parseLocalDate(value).getDay()
  if (!schedule.openDays.includes(day)) return []
  const slots: string[] = []
  for (let hour = OPENING_HOUR; hour < CLOSING_HOUR; hour++) {
    const h12 = hour > 12 ? hour - 12 : hour
    const period = hour < 12 ? 'AM' : 'PM'
    slots.push(`${h12}:00 ${period}`, `${h12}:30 ${period}`)
  }
  return slots
}

export function validate(fields: BookingFields, now: Date = new Date()): BookingErrors {
  const errors: BookingErrors = {}
  if (fields.name.trim().length < 2) errors.name = 'Please enter the patient’s full name.'
  const digits = fields.phone.replace(/[\s\-()]/g, '')
  if (!/^\+?\d{10,15}$/.test(digits)) errors.phone = 'Please enter a valid phone number, including the area code.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) errors.email = 'Please enter a valid email address.'
  if (!fields.service) errors.service = 'Please choose a service.'
  if (!fields.date) errors.date = 'Please choose a date.'
  else if (fields.date < toLocalDateString(now)) errors.date = 'Please choose today or a later date.'
  else if (slotsForDate(fields.date).length === 0) errors.date = 'We’re closed on Sundays. For an emergency, please call us.'
  if (!errors.date && !fields.time) errors.time = 'Please choose a time.'
  return errors
}
