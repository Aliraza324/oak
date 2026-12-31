import { Buffer } from 'node:buffer'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { POST } from './api/anfrage.js'

// Lokal gibt es keine Vercel Functions, darum hängt /api/anfrage hier am Vite-Server.
function lokaleApi() {
  const einhaengen = (server) => {
    server.middlewares.use('/api/anfrage', async (req, res) => {
      const teile = []
      for await (const teil of req) teile.push(teil)
      const antwort = await POST(new Request('http://localhost/api/anfrage', { method: 'POST', body: Buffer.concat(teile) }))
      res.statusCode = antwort.status
      res.setHeader('Content-Type', 'application/json')
      res.end(await antwort.text())
    })
  }
  return { name: 'lokale-api', configureServer: einhaengen, configurePreviewServer: einhaengen }
}

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react(), tailwindcss(), lokaleApi()],
})
