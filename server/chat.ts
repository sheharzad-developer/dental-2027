import Anthropic from '@anthropic-ai/sdk'
import { SYSTEM_PROMPT } from './chatPrompt.js'

const MODEL = 'claude-opus-5-5'
const MAX_MESSAGES = 20
const MAX_MESSAGE_LENGTH = 1000
const RATE_LIMIT = 20
const RATE_WINDOW_MS = 10 * 60 * 1000

// Best effort: each serverless instance counts separately, so also set a spend limit in the Anthropic Console.
const requestLog = new Map<string, number[]>()

function isRateLimited(key: string, now: number) {
  const recent = (requestLog.get(key) ?? []).filter((time) => now - time < RATE_WINDOW_MS)
  if (recent.length >= RATE_LIMIT) {
    requestLog.set(key, recent)
    return true
  }
  requestLog.set(key, [...recent, now])
  return false
}

function parseMessages(body: unknown): Anthropic.MessageParam[] | null {
  const messages = (body as { messages?: unknown } | null)?.messages
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > MAX_MESSAGES) return null
  const parsed: Anthropic.MessageParam[] = []
  for (const [i, message] of messages.entries()) {
    const role = i % 2 === 0 ? 'user' : 'assistant'
    if (message?.role !== role || typeof message.content !== 'string') return null
    const content = message.content.trim()
    if (!content || (role === 'user' && content.length > MAX_MESSAGE_LENGTH)) return null
    parsed.push({ role, content })
  }
  return parsed.at(-1)?.role === 'user' ? parsed : null
}

const jsonError = (status: number, error: string) => Response.json({ error }, { status })

export async function handleChat(request: Request): Promise<Response> {
  const origin = request.headers.get('origin')
  if (origin && new URL(origin).host !== request.headers.get('host')) return jsonError(403, 'forbidden')

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? 'unknown'
  if (isRateLimited(ip, Date.now())) return jsonError(429, 'rate_limited')

  const messages = parseMessages(await request.json().catch(() => null))
  if (!messages) return jsonError(400, 'invalid_request')

  const stream = new Anthropic().beta.messages.stream({
    model: MODEL,
    max_tokens: 2048,
    output_config: { effort: 'low' },
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default',
    system: [{ type: 'text', text: SYSTEM_PROMPT, cache_control: { type: 'ephemeral' } }],
    messages,
  })

  const encoder = new TextEncoder()
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (event: object) => controller.enqueue(encoder.encode(`${JSON.stringify(event)}\n`))
      try {
        for await (const event of stream) {
          if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
            send({ type: 'text', text: event.delta.text })
          }
        }
        const message = await stream.finalMessage()
        send({ type: message.stop_reason === 'refusal' ? 'refusal' : 'done' })
      } catch (error) {
        if (error instanceof Anthropic.AuthenticationError) console.error('Invalid Anthropic API key')
        else if (error instanceof Anthropic.RateLimitError) console.error('Anthropic rate limit reached')
        else if (error instanceof Anthropic.APIError) console.error(`Anthropic API error ${error.status}: ${error.message}`)
        else console.error('Chat stream failed', error)
        send({ type: 'error' })
      } finally {
        controller.close()
      }
    },
    cancel() {
      stream.abort()
    },
  })

  return new Response(body, { headers: { 'Content-Type': 'application/x-ndjson; charset=utf-8', 'Cache-Control': 'no-store' } })
}
