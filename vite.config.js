import { Readable } from 'node:stream'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const proxy = {
  '/api': 'http://localhost:8000',
  '/admin/send-appointment-list': 'http://localhost:8000',
  // Same path as the React page, so only form submissions go to Flask
  '/appointment': {
    target: 'http://localhost:8000',
    bypass: (req) => (req.method === 'POST' ? undefined : req.url),
  },
}

// Runs the Vercel chat function inside the dev server
const chatApi = () => ({
  name: 'chat-api',
  configureServer(server) {
    server.middlewares.use('/api/chat', async (req, res) => {
      const chunks = []
      for await (const chunk of req) chunks.push(chunk)
      const { handleChat } = await server.ssrLoadModule('/server/chat.ts')
      const response = await handleChat(
        new Request(`http://${req.headers.host}/api/chat`, {
          method: req.method,
          headers: req.headers,
          body: req.method === 'POST' ? Buffer.concat(chunks) : undefined,
        }),
      )
      res.writeHead(response.status, Object.fromEntries(response.headers))
      if (response.body) Readable.fromWeb(response.body).pipe(res)
      else res.end()
    })
  },
})

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  Object.assign(process.env, loadEnv(mode, process.cwd(), 'ANTHROPIC'))
  return {
    plugins: [react(), tailwindcss(), chatApi()],
    server: { proxy },
    preview: { proxy },
  }
})
