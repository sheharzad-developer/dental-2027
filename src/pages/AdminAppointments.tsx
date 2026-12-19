import { useEffect, useState, type FormEvent } from 'react'
import { Container } from '../components/ui'

type AppointmentRecord = {
  id?: number
  name?: string
  email?: string
  phone?: string
  service?: string
  date?: string
  time?: string
  status?: string
  created_at?: string
}

const thisMonth = new Date().toISOString().slice(0, 7)

export default function AdminAppointments() {
  const [appointments, setAppointments] = useState<AppointmentRecord[] | null>(null)
  const [loadError, setLoadError] = useState(false)
  const [email, setEmail] = useState('')
  const [sending, setSending] = useState(false)
  const [result, setResult] = useState<{ success: boolean; message: string } | null>(null)

  useEffect(() => {
    fetch('/api/appointments')
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        return response.json()
      })
      .then(setAppointments)
      .catch(() => setLoadError(true))
  }, [])

  async function handleSend(e: FormEvent) {
    e.preventDefault()
    setSending(true)
    setResult(null)
    try {
      const response = await fetch('/api/admin/send-appointment-list', { method: 'POST', body: new URLSearchParams({ email }) })
      const data = await response.json()
      setResult(data)
      if (data.success) setEmail('')
    } catch {
      setResult({ success: false, message: 'Error sending email. Please try again.' })
    } finally {
      setSending(false)
    }
  }

  const list = appointments ?? []

  return (
    <Container className="pt-32 pb-24">
      <h1 className="text-5xl">Appointments</h1>
      <p className="mt-3 text-ink">
        {list.length} total, {list.filter((a) => a.created_at?.startsWith(thisMonth)).length} this month
      </p>

      <form onSubmit={handleSend} className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label htmlFor="admin-email" className="text-sm font-medium">Send the list by email</label>
          <input
            id="admin-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-2 min-h-12 w-full rounded-2xl border border-navy/25 bg-white px-4"
          />
        </div>
        <button type="submit" disabled={sending} className="min-h-12 rounded-full bg-navy px-6 text-ivory disabled:opacity-70">
          {sending ? 'Sending…' : 'Send'}
        </button>
      </form>
      {result && <p role="status" className={`mt-3 ${result.success ? 'text-teal' : 'text-[#b3261e]'}`}>{result.message}</p>}

      {loadError && <p role="alert" className="mt-10">Could not load appointments. Is the backend running?</p>}
      {appointments && list.length === 0 && <p className="mt-10">No appointments found.</p>}
      {list.length > 0 && (
        <div className="mt-10 overflow-x-auto rounded-3xl bg-white">
          <table className="w-full min-w-[800px] text-left text-sm">
            <thead>
              <tr className="border-b border-line">
                {['ID', 'Name', 'Email', 'Phone', 'Service', 'Date & time', 'Status', 'Created'].map((h) => (
                  <th key={h} scope="col" className="p-4 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {list.map((a, i) => (
                <tr key={a.id ?? i} className="border-b border-line last:border-0">
                  <td className="p-4">#{a.id ?? i + 1}</td>
                  <td className="p-4">{a.name || 'N/A'}</td>
                  <td className="p-4">{a.email || 'N/A'}</td>
                  <td className="p-4">{a.phone || 'N/A'}</td>
                  <td className="p-4">{a.service || 'Consultation'}</td>
                  <td className="p-4">{a.date ? `${a.date.slice(0, 10)} ${a.time?.slice(11, 16) ?? ''}` : 'N/A'}</td>
                  <td className="p-4">{a.status || 'Scheduled'}</td>
                  <td className="p-4">{a.created_at?.slice(0, 10) ?? 'N/A'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Container>
  )
}
