// api/rss.js — Vercel serverless function
//
// Proxies the BBC Sport Rugby Union RSS feed.
// This replaces the Vite dev proxy we had before — now it works
// the same way in both development and production.

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=60')

  try {
    const response = await fetch('https://feeds.bbci.co.uk/sport/rugby-union/rss.xml', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; RugbyPWA/1.0)',
        'Accept': 'application/rss+xml, application/xml, text/xml',
      },
    })

    if (!response.ok) throw new Error(`BBC RSS returned HTTP ${response.status}`)

    const text = await response.text()
    res.setHeader('Content-Type', 'application/rss+xml; charset=utf-8')
    res.end(text)

  } catch (err) {
    console.error('[api/rss]', err.message)
    res.status(500).json({ error: err.message })
  }
}
