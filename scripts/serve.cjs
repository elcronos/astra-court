'use strict'

const fs = require('node:fs')
const http = require('node:http')
const path = require('node:path')

const site = path.resolve(__dirname, '../src/Astra-Court/site')
const mime = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
  '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp',
  '.mp4': 'video/mp4', '.glb': 'model/gltf-binary', '.json': 'application/json',
  '.pdf': 'application/pdf'
}

function byteRange(header, size) {
  const parts = /^bytes=(\d*)-(\d*)$/.exec(header)
  if (!parts || (!parts[1] && !parts[2])) return null
  const start = parts[1] ? Number(parts[1]) : Math.max(0, size - Number(parts[2]))
  const end = parts[1] && parts[2] ? Math.min(size - 1, Number(parts[2])) : size - 1
  return start <= end ? { start, end } : null
}

function createServer() {
  if (!fs.existsSync(path.join(site, 'app.js'))) throw new Error('Run npm run build first')
  const root = fs.realpathSync(site)
  function inside(file) {
    const target = fs.realpathSync(file)
    if (!target.startsWith(root + path.sep) && target !== root) throw new Error('Outside site')
    return target
  }

  return http.createServer((req, res) => {
    if (!['GET', 'HEAD'].includes(req.method)) return res.writeHead(405, { Allow: 'GET, HEAD' }).end()
    let file, size
    try {
      const raw = req.url.split('?')[0]
      const name = decodeURIComponent(raw)
      if (!name.startsWith('/') || name.includes('\\') || name.split('/').some(s => s.startsWith('.'))) {
        return res.writeHead(400).end()
      }
      file = inside(path.join(root, name))
      if (fs.statSync(file).isDirectory()) {
        if (!raw.endsWith('/')) return res.writeHead(301, {
          Location: '/' + raw.replace(/^\/+/, '') + '/' + req.url.slice(raw.length)
        }).end()
        file = inside(path.join(file, 'index.html'))
      }
      const stat = fs.statSync(file)
      if (!stat.isFile()) return res.writeHead(404).end()
      size = stat.size
    } catch {
      return res.writeHead(404).end()
    }
    const headers = {
      'Content-Type': mime[path.extname(file)] || 'application/octet-stream',
      'Accept-Ranges': 'bytes', 'Content-Length': size, 'Cache-Control': 'no-cache'
    }
    let range
    if (req.headers.range) {
      range = byteRange(req.headers.range, size)
      if (!range) return res.writeHead(416, { 'Content-Range': 'bytes */' + size }).end()
      headers['Content-Range'] = 'bytes ' + range.start + '-' + range.end + '/' + size
      headers['Content-Length'] = range.end - range.start + 1
    }
    res.writeHead(range ? 206 : 200, headers)
    if (req.method === 'HEAD') return res.end()
    const stream = fs.createReadStream(file, range)
    res.on('close', () => stream.destroy())
    stream.on('error', error => res.destroy(error))
    stream.pipe(res)
  })
}

module.exports = { createServer }
if (require.main === module) {
  const server = createServer()
  server.listen(Number(process.env.PORT || 54797), '127.0.0.1', () => {
    console.log('Astra Replay at http://127.0.0.1:' + server.address().port + '/')
  })
}
