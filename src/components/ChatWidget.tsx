import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { MessageCircle, Send, Sparkles, X } from 'lucide-react'
import { clinic, WHATSAPP_BOOKING } from '../data/site'

type Message = { role: 'user' | 'assistant'; content: string }

const MAX_LENGTH = 1000
const MAX_HISTORY = 20
const SUGGESTIONS = ['What services do you offer?', 'Which doctor treats braces?', 'What are your opening hours?']
const FAILED = `Sorry, I can't answer right now. Please call ${clinic.phone} or message us on WhatsApp.`
const DECLINED = `I can't help with that here, but our team can. Please call ${clinic.phone} or message us on WhatsApp.`
const BUSY = `I've had a lot of questions from you in a short time. Please try again shortly, or call ${clinic.phone}.`

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [streaming, setStreaming] = useState(false)
  const [notice, setNotice] = useState<string | null>(null)
  const launcherRef = useRef<HTMLButtonElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const logRef = useRef<HTMLDivElement>(null)
  const abortRef = useRef<AbortController | null>(null)
  const wasOpenRef = useRef(false)

  useEffect(() => () => abortRef.current?.abort(), [])

  useEffect(() => {
    if (open) inputRef.current?.focus()
    else if (wasOpenRef.current) launcherRef.current?.focus()
    wasOpenRef.current = open
  }, [open])

  useEffect(() => {
    const log = logRef.current
    if (log) log.scrollTop = log.scrollHeight
  }, [messages, notice])

  const close = () => setOpen(false)

  async function send(text: string) {
    const content = text.trim()
    if (!content || streaming) return
    // Failed turns stay out of the history, so an oversized chat drops its oldest exchange
    const history: Message[] = [...messages, { role: 'user', content }]
    const payload = history.length > MAX_HISTORY ? history.slice(history.length - MAX_HISTORY + 1) : history
    setMessages([...history, { role: 'assistant', content: '' }])
    setInput('')
    setNotice(null)
    setStreaming(true)

    const controller = new AbortController()
    abortRef.current = controller
    let reply = ''
    let outcome: string | null = FAILED

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: payload }),
        signal: controller.signal,
      })
      if (response.status === 429) outcome = BUSY
      if (response.ok && response.body) {
        const reader = response.body.pipeThrough(new TextDecoderStream()).getReader()
        let buffer = ''
        for (;;) {
          const { done, value } = await reader.read()
          if (done) break
          buffer += value
          const lines = buffer.split('\n')
          buffer = lines.pop() ?? ''
          for (const line of lines) {
            const event = JSON.parse(line) as { type: string; text?: string }
            if (event.type === 'text') {
              reply += event.text
              setMessages([...history, { role: 'assistant', content: reply }])
            } else if (event.type === 'done') outcome = null
            else if (event.type === 'refusal') outcome = DECLINED
          }
        }
      }
    } catch (error) {
      if (controller.signal.aborted) return
      console.error('Chat request failed', error)
    }

    // A reply cut off by a refusal or an error isn't shown as if it were complete
    if (outcome) {
      setMessages(history.slice(0, -1))
      setInput(outcome === BUSY || outcome === FAILED ? content : '')
      setNotice(outcome)
    } else {
      setMessages([...history, { role: 'assistant', content: reply }])
    }
    setStreaming(false)
    inputRef.current?.focus()
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    void send(input)
  }

  return (
    <>
      <AnimatePresence>
        {!open && (
          <motion.button
            ref={launcherRef}
            type="button"
            onClick={() => setOpen(true)}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="fixed right-4 bottom-4 z-40 flex min-h-13 items-center gap-2 rounded-full bg-navy px-5 font-medium text-ivory shadow-[0_12px_40px_rgb(11_31_58/0.3)] transition-colors hover:bg-navy-soft sm:right-6 sm:bottom-6"
          >
            <Sparkles aria-hidden="true" size={18} className="text-teal-light" />
            Ask our assistant
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Dental Syndicate AI assistant"
            onKeyDown={(e) => {
              if (e.key === 'Escape') close()
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-2 bottom-2 z-40 flex h-[min(38rem,calc(100dvh-1rem))] flex-col overflow-hidden rounded-4xl bg-white shadow-[0_24px_80px_rgb(11_31_58/0.3)] sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[25rem]"
          >
            <div className="flex items-center justify-between bg-navy py-3 pr-3 pl-5 text-ivory">
              <div>
                <p className="font-medium">Dental Syndicate Assistant</p>
                <p className="text-xs text-ivory/70">AI assistant, not a dentist</p>
              </div>
              <button type="button" aria-label="Close assistant" onClick={close} className="flex size-11 items-center justify-center rounded-full hover:bg-ivory/15">
                <X aria-hidden="true" size={20} />
              </button>
            </div>

            <div ref={logRef} role="log" aria-live="polite" aria-busy={streaming} tabIndex={0} className="flex-1 space-y-3 overflow-y-auto p-4">
              <p className="max-w-[88%] rounded-3xl rounded-bl-md bg-mist px-4 py-3 text-[0.95rem] leading-relaxed">
                Hello! I can answer questions about our services, doctors, hours and location. For advice about your own teeth, please book a consultation.
              </p>
              {messages.length === 0 && (
                <ul className="space-y-2">
                  {SUGGESTIONS.map((question) => (
                    <li key={question}>
                      <button type="button" onClick={() => void send(question)} className="min-h-10 rounded-full border border-navy/20 px-4 py-1.5 text-left text-sm transition-colors hover:border-navy">
                        {question}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              {messages.map((message, i) => (
                <p
                  key={i}
                  className={`max-w-[88%] rounded-3xl px-4 py-3 text-[0.95rem] leading-relaxed whitespace-pre-wrap ${
                    message.role === 'user' ? 'ml-auto rounded-br-md bg-blue text-white' : 'rounded-bl-md bg-mist'
                  }`}
                >
                  {message.content || (
                    <>
                      <span className="sr-only">The assistant is replying</span>
                      <span aria-hidden="true" className="animate-pulse">•••</span>
                    </>
                  )}
                </p>
              ))}
              {notice && <p className="rounded-2xl bg-sand px-4 py-3 text-sm leading-relaxed">{notice}</p>}
            </div>

            <div className="border-t border-line p-3">
              <div className="mb-2 flex gap-4 px-1 text-sm font-medium text-blue">
                <Link to="/appointment" onClick={close} className="underline-offset-4 hover:underline">Book Appointment</Link>
                <a href={WHATSAPP_BOOKING} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 underline-offset-4 hover:underline">
                  <MessageCircle aria-hidden="true" size={15} /> WhatsApp
                </a>
              </div>
              <form onSubmit={submit} className="flex items-end gap-2">
                <label htmlFor="chat-input" className="sr-only">Your question</label>
                <textarea
                  id="chat-input"
                  ref={inputRef}
                  rows={1}
                  maxLength={MAX_LENGTH}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault()
                      void send(input)
                    }
                  }}
                  placeholder="Ask a question"
                  className="max-h-28 min-h-12 flex-1 resize-none rounded-3xl border border-navy/25 px-4 py-3 text-base outline-none focus:border-blue"
                />
                <button type="submit" aria-label="Send question" disabled={streaming || !input.trim()} className="flex size-12 shrink-0 items-center justify-center rounded-full bg-blue text-white transition-colors hover:bg-navy disabled:opacity-50">
                  <Send aria-hidden="true" size={18} />
                </button>
              </form>
              <p className="mt-2 px-1 text-xs leading-snug text-ink">
                AI can make mistakes, so please confirm details with the clinic. Don't share personal health details. See our <Link to="/privacy" onClick={close} className="underline">Privacy Policy</Link>.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
