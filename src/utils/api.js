// api.js — all fetch functions and shared helpers in one place.
//
// Keeping API calls centralised means:
//   • One place to update if a URL changes
//   • Easy to add caching or retries later
//   • Pages stay clean — they just call these functions

// ── TheSportsDB ───────────────────────────────────────────────────────────────
// Free tier uses API key "3". No account needed.
// Docs: https://www.thesportsdb.com/api.php
const SPORTSDB = 'https://www.thesportsdb.com/api/v1/json/3'
const LEAGUE_ID = '4414'   // Gallagher Premiership
const SEASON    = '2024-2025'

// Fetch the current league standings table
export async function fetchTable() {
  const res = await fetch(`${SPORTSDB}/lookuptable.php?l=${LEAGUE_ID}&s=${SEASON}`)
  if (!res.ok) throw new Error(`Table: HTTP ${res.status}`)
  const data = await res.json()
  return data.table ?? []
}

// Fetch recent past results for the league (returns ~15 most recent)
export async function fetchResults() {
  const res = await fetch(`${SPORTSDB}/eventspastleague.php?id=${LEAGUE_ID}`)
  if (!res.ok) throw new Error(`Results: HTTP ${res.status}`)
  const data = await res.json()
  // Sort newest first
  return (data.events ?? []).sort(
    (a, b) => new Date(b.dateEvent) - new Date(a.dateEvent)
  )
}

// Fetch next ~15 upcoming fixtures for the league
export async function fetchNextFixtures() {
  const res = await fetch(`${SPORTSDB}/eventsnextleague.php?id=${LEAGUE_ID}`)
  if (!res.ok) throw new Error(`Fixtures: HTTP ${res.status}`)
  const data = await res.json()
  return (data.events ?? []).sort(
    (a, b) => new Date(a.dateEvent) - new Date(b.dateEvent)
  )
}

// Fetch ALL events for the current season (used for full fixtures list)
export async function fetchSeasonEvents() {
  const res = await fetch(`${SPORTSDB}/eventsseason.php?id=${LEAGUE_ID}&s=${SEASON}`)
  if (!res.ok) throw new Error(`Season events: HTTP ${res.status}`)
  const data = await res.json()
  return data.events ?? []
}

// ── News — BBC Sport RSS ──────────────────────────────────────────────────────
// We fetch the BBC Sport Rugby Union RSS feed via allorigins.win, which is a
// free CORS proxy that lets our browser-based app read feeds from other websites.
// Then we parse the XML ourselves using DOMParser — a tool built into every browser.

// ── News — BBC Sport RSS ──────────────────────────────────────────────────────
// In development: Vite proxies /api/rss → BBC server-side (no CORS issue)
// In production:  Netlify/Vercel proxy config does the same (see netlify.toml / vercel.json)
const RSS_PROXY_PATH = '/api/rss'

function parseRSS(xmlText) {
  const parser = new DOMParser()
  const doc    = parser.parseFromString(xmlText, 'text/xml')
  if (doc.querySelector('parsererror')) throw new Error('Invalid XML received')

  return Array.from(doc.querySelectorAll('item')).slice(0, 20).map((item) => ({
    title:       item.querySelector('title')?.textContent       ?? '',
    link:        item.querySelector('link')?.textContent        ?? '',
    pubDate:     item.querySelector('pubDate')?.textContent     ?? '',
    description: item.querySelector('description')?.textContent ?? '',
    enclosure: {
      link: item.querySelector('enclosure')?.getAttribute('url')
         ?? item.querySelector('thumbnail')?.getAttribute('url')
         ?? null,
    },
  }))
}

export async function fetchNews() {
  const res = await fetch(RSS_PROXY_PATH)
  if (!res.ok) throw new Error(`News fetch failed: HTTP ${res.status}`)
  const text = await res.text()
  return parseRSS(text)
}

// ── Date / time helpers ───────────────────────────────────────────────────────

// Returns a short date string like "Sat 14 Sep"
export function formatDate(dateStr) {
  if (!dateStr) return 'TBC'
  const d = new Date(dateStr)
  if (isNaN(d.getTime())) return dateStr
  return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })
}

// Returns "HH:MM" or "TBC" for midnight placeholder times
export function formatTime(timeStr) {
  if (!timeStr || timeStr === '00:00:00') return 'TBC'
  return timeStr.slice(0, 5)
}

// Returns true if a date string is today or in the future
export function isFuture(dateStr) {
  if (!dateStr) return false
  const d = new Date(dateStr)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return d >= today
}
