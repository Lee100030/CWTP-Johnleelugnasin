import fs from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const MAX_UPLOAD_BYTES = 250 * 1024 * 1024

function safeSegment(value, fallback) {
  const cleaned = String(value || '')
    .replace(/[^a-zA-Z0-9._-]/g, '_')
    .replace(/^\.+/, '')
  return cleaned || fallback
}

function localUploadPlugin() {
  return {
    name: 'local-upload',
    configureServer(server) {
      server.middlewares.use('/__local-upload', (req, res, next) => {
        if (req.method === 'DELETE') {
          const requestUrl = new URL(req.url || '', 'http://localhost')
          const storedPath = requestUrl.searchParams.get('path') || ''
          if (!storedPath.startsWith('local:')) {
            res.statusCode = 400
            res.end(JSON.stringify({ ok: false, error: 'Only local uploads can be deleted here.' }))
            return
          }

          const relative = storedPath.slice('local:'.length)
          const filePath = path.resolve('public/media', relative)
          const mediaRoot = path.resolve('public/media')
          if (!filePath.startsWith(mediaRoot)) {
            res.statusCode = 400
            res.end(JSON.stringify({ ok: false, error: 'Invalid local file path.' }))
            return
          }

          fs.promises
            .unlink(filePath)
            .catch(() => {})
            .finally(() => {
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({ ok: true }))
            })
          return
        }

        if (req.method !== 'POST') {
          next()
          return
        }

        const folder = safeSegment(req.headers['x-upload-folder'], 'uploads')
        const originalName = safeSegment(decodeURIComponent(String(req.headers['x-file-name'] || 'upload.bin')), 'upload.bin')
        const filename = `${Date.now()}-${originalName}`
        const directory = path.resolve('public/media', folder)
        const destination = path.join(directory, filename)
        const chunks = []
        let size = 0
        let aborted = false

        req.on('data', (chunk) => {
          size += chunk.length
          if (size > MAX_UPLOAD_BYTES) {
            aborted = true
            res.statusCode = 413
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ ok: false, error: 'That file is larger than 250 MB.' }))
            req.destroy()
            return
          }
          chunks.push(chunk)
        })

        req.on('end', async () => {
          if (aborted) return
          try {
            await fs.promises.mkdir(directory, { recursive: true })
            await fs.promises.writeFile(destination, Buffer.concat(chunks))
            res.setHeader('Content-Type', 'application/json')
            res.end(
              JSON.stringify({
                ok: true,
                url: `/media/${folder}/${filename}`,
                path: `local:${folder}/${filename}`,
              }),
            )
          } catch {
            res.statusCode = 500
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ ok: false, error: 'The local file could not be saved.' }))
          }
        })
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localUploadPlugin()],
})
