// Local API server — started automatically by Vite when you run `npm run dev`
// Runs on port 3001. Vite proxies /api/* requests here.

import http from 'http'

// Add Express-style helpers to Node's native response object
function patchRes(res) {
  res.status = (code) => { res.statusCode = code; return res }
  res.json   = (data) => {
    if (!res.headersSent) {
      res.setHeader('Content-Type', 'application/json')
      res.end(JSON.stringify(data))
    }
  }
  res.send = (data) => {
    if (!res.headersSent) {
      res.end(data)
    }
  }
}

// Import all API handlers
const { default: tableHandler }    = await import('./api/table.js')
const { default: fixturesHandler } = await import('./api/fixtures.js')
const { default: resultsHandler }  = await import('./api/results.js')
const { default: rssHandler }      = await import('./api/rss.js')

const routes = {
  '/api/table':    tableHandler,
  '/api/fixtures': fixturesHandler,
  '/api/results':  resultsHandler,
  '/api/rss':      rssHandler,
}

const server = http.createServer(async (req, res) => {
  patchRes(res)
  const path    = (req.url ?? '/').split('?')[0]
  const handler = routes[path]

  if (handler) {
    try {
      await handler(req, res)
    } catch (err) {
      console.error('[API]', err.message)
      if (!res.headersSent) { res.statusCode = 500; res.json({ error: err.message }) }
    }
  } else {
    res.statusCode = 404
    res.json({ error: 'Not found' })
  }
})

server.on('error', err => {
  if (err.code === 'EADDRINUSE') {
    console.error('[API] Port 3001 already in use — kill any leftover processes and retry.')
    process.exit(1)
  }
})

server.listen(3001, () => console.log('[API] Running at http://localhost:3001'))
