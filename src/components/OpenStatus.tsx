import { useEffect, useState } from 'react'
import { openStatus, type OpenState } from '../lib/hours'

// Live opening status in Lahore time. It renders nothing on the server and on the first client
// render, so the prerendered page always matches, then appears and refreshes every minute.
export function OpenStatus({ light = false, className = '' }: { light?: boolean; className?: string }) {
  const [status, setStatus] = useState<OpenState | null>(null)

  useEffect(() => {
    const update = () => setStatus(openStatus(new Date()))
    const first = setTimeout(update, 0)
    const timer = setInterval(update, 60_000)
    return () => {
      clearTimeout(first)
      clearInterval(timer)
    }
  }, [])

  if (!status) return null
  const tone = status.open
    ? light ? 'bg-teal-light/15 text-teal-light ring-teal-light/30' : 'bg-teal/10 text-teal ring-teal/25'
    : light ? 'bg-ivory/10 text-ivory/85 ring-ivory/20' : 'bg-navy/[0.06] text-navy ring-navy/15'
  return (
    <span className={`fade-up inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-medium ring-1 ${tone} ${className}`} style={{ animationDuration: '.6s' }}>
      <span aria-hidden="true" className="relative flex size-2">
        {status.open && <span className="absolute inset-0 animate-ping rounded-full bg-current opacity-60" />}
        <span className={`relative size-2 rounded-full ${status.open ? 'bg-current' : light ? 'bg-ivory/50' : 'bg-navy/40'}`} />
      </span>
      {status.text}
    </span>
  )
}
