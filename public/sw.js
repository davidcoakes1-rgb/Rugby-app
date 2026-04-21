// ─────────────────────────────────────────────────────────────────────────────
// Service Worker for Gallagher Premiership Rugby PWA
//
// What is a service worker?
// It's a background JavaScript file the browser runs separately from the page.
// It can intercept network requests and serve cached responses, which is what
// makes the app load quickly and work offline.
// ─────────────────────────────────────────────────────────────────────────────

const CACHE_NAME = 'prem-rugby-v2'

// The "app shell" — the minimum files needed to display any page at all.
// Vite bundles our React code into /assets/ at build time; we cache those too
// via the fetch handler below, so we only list the root entry points here.
const APP_SHELL = [
  '/',
  '/index.html',
]

// ── INSTALL ──────────────────────────────────────────────────────────────────
// Runs once when the service worker is first registered.
// We pre-cache the app shell so the app loads even without a network.
self.addEventListener('install', (event) => {
  console.log('[SW] Installing…')
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => {
        console.log('[SW] Pre-caching app shell')
        return cache.addAll(APP_SHELL)
      })
      .then(() => self.skipWaiting()) // Activate immediately without waiting for old tabs to close
  )
})

// ── ACTIVATE ─────────────────────────────────────────────────────────────────
// Runs after install. We delete any old caches from previous app versions here.
self.addEventListener('activate', (event) => {
  console.log('[SW] Activating…')
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME) // Keep only current cache
            .map((key) => {
              console.log('[SW] Deleting old cache:', key)
              return caches.delete(key)
            })
        )
      )
      .then(() => self.clients.claim()) // Take control of all open tabs immediately
  )
})

// ── FETCH ─────────────────────────────────────────────────────────────────────
// Intercepts every network request from the app.
//
// Strategy used:
//   • Navigation requests (page loads) → network first, fall back to index.html
//     (this is what makes the app work offline)
//   • Same-origin static assets (JS, CSS, images) → cache first, then network
//     (speeds up repeat visits)
//   • External API calls (TheSportsDB, RSS, etc.) → network only
//     (we always want fresh data; never serve stale rugby scores!)
self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)

  // Ignore non-GET requests (can't cache POST, etc.)
  if (request.method !== 'GET') return

  // ── Navigation: user loading a page URL ────────────────────
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request).catch(() =>
        // If network fails, serve the cached index.html so React Router
        // can still handle the route client-side
        caches.match('/index.html')
      )
    )
    return
  }

  // ── API requests — always fetch fresh data ──────────────────
  if (url.origin === self.location.origin && url.pathname.startsWith('/api/')) {
    event.respondWith(fetch(request))
    return
  }

  // ── Same-origin static assets ───────────────────────────────
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached

        // Not cached yet — fetch from network and store for next time
        return fetch(request).then((response) => {
          if (response.ok) {
            const copy = response.clone()
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy))
          }
          return response
        })
      })
    )
    return
  }

  // External requests (APIs) — just pass through to network
})
