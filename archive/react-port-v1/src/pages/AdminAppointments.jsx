import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import useSeo from '../lib/useSeo'
import pageCss from '../styles/pages/admin.css?inline'

const thisMonth = new Date().toISOString().slice(0, 7)

export default function AdminAppointments() {
  useSeo({ title: 'Admin - Appointments | Behzad Dental Clinic' })

  const [appointments, setAppointments] = useState(null)
  const [loadError, setLoadError] = useState(false)
  const [email, setEmail] = useState('')
  const [sending, setSending] = useState(false)
  const [result, setResult] = useState(null)

  useEffect(() => {
    fetch('/api/appointments')
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        return response.json()
      })
      .then(setAppointments)
      .catch(() => setLoadError(true))
  }, [])

  async function handleSend(e) {
    e.preventDefault()
    setSending(true)
    setResult(null)
    try {
      const body = new FormData()
      body.append('email', email)
      const response = await fetch('/admin/send-appointment-list', { method: 'POST', body })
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
    <>
      <style>{pageCss}</style>
      <div className="admin-container">
        <div className="admin-header">
          <h1>📋 Appointment Management</h1>
          <p>View and manage all appointments from Calendly</p>
        </div>

        <div className="admin-actions">
          <div className="email-section">
            <h3>📧 Send Appointment List</h3>
            <form id="emailForm" className="email-form" onSubmit={handleSend}>
              <div className="form-group">
                <label htmlFor="email">Email Address:</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  placeholder="Enter email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <button type="submit" className="btn-send-email" disabled={sending}>
                {sending ? 'Sending...' : 'Send List via Email'}
              </button>
            </form>
            {result && (
              <div
                id="emailResult"
                className={`result-message ${result.success ? 'success' : 'error'}`}
                style={{ display: 'block' }}
              >
                {result.message}
              </div>
            )}
          </div>
        </div>

        <div className="appointments-summary">
          <div className="summary-card">
            <h3>Total Appointments</h3>
            <span className="count">{list.length}</span>
          </div>
          <div className="summary-card">
            <h3>This Month</h3>
            <span className="count">{list.filter((a) => a.created_at?.startsWith(thisMonth)).length}</span>
          </div>
        </div>

        <div className="appointments-table-container">
          <h3>All Appointments</h3>
          {loadError && <p>Could not load appointments. Is the backend running?</p>}
          {list.length > 0 && (
            <div className="table-responsive">
              <table className="appointments-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Service</th>
                    <th>Date &amp; Time</th>
                    <th>Status</th>
                    <th>Created</th>
                  </tr>
                </thead>
                <tbody>
                  {list.map((appointment, i) => (
                    <tr key={appointment.id || i}>
                      <td>#{appointment.id || i + 1}</td>
                      <td className="name-cell">{appointment.name || 'N/A'}</td>
                      <td className="email-cell">{appointment.email || 'N/A'}</td>
                      <td>{appointment.phone || 'N/A'}</td>
                      <td className="service-cell">{appointment.service || 'Consultation'}</td>
                      <td className="datetime-cell">
                        {appointment.date ? (
                          <>
                            <div className="date">{appointment.date.slice(0, 10)}</div>
                            <div className="time">{appointment.time ? appointment.time.slice(11, 16) : 'N/A'}</div>
                          </>
                        ) : (
                          'N/A'
                        )}
                      </td>
                      <td>
                        <span className={`status-badge status-${appointment.status || 'scheduled'}`}>
                          {appointment.status || 'Scheduled'}
                        </span>
                      </td>
                      <td className="created-cell">
                        {appointment.created_at ? appointment.created_at.slice(0, 10) : 'N/A'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {appointments && list.length === 0 && (
            <div className="no-appointments">
              <div className="no-appointments-icon">📅</div>
              <h3>No Appointments Found</h3>
              <p>No appointments have been booked through Calendly yet.</p>
              <Link to="/appointment" className="btn-primary">
                Book First Appointment
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
