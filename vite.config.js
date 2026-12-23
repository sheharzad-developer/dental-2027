import { Readable } from 'node:stream'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const proxy = { '/api': 'http://localhost:8000' }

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
export default defineConfig(({ mode, isSsrBuild }) => {
  Object.assign(process.env, loadEnv(mode, process.cwd(), 'ANTHROPIC'))
  return {
    plugins: [react(), tailwindcss(), chatApi()],
    server: { proxy },
    preview: { proxy },
    // Libraries go in their own files, which rarely change, so browsers keep them cached
    // across content updates. Only for the browser build, not the prerender one.
    build: isSsrBuild
      ? {}
      : {
          rolldownOptions: {
            output: {
              codeSplitting: {
                groups: [
                  { name: 'react', test: /node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler|cookie|set-cookie-parser)[\\/]/ },
                  { name: 'motion', test: /node_modules[\\/](framer-motion|motion-dom|motion-utils)[\\/]/ },
                ],
              },
            },
          },
        },
  }
})
