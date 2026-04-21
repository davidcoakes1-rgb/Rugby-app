// main.jsx — the very first file React loads.
//
// It does two things:
//   1. Mounts the React app into the <div id="root"> in index.html
//   2. Registers the service worker for PWA / offline support

import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// ── Mount React ───────────────────────────────────────────────────────────────
// ReactDOM.createRoot finds the <div id="root"> and tells React to render
// our <App /> component inside it. Everything you see in the app flows from here.
ReactDOM.createRoot(document.getElementById('root')).render(
  // StrictMode runs extra checks in development to catch common mistakes.
  // It has no effect in the production build.
  <React.StrictMode>
    <App />
  </React.StrictMode>
)

// ── Register Service Worker ───────────────────────────────────────────────────
// 'serviceWorker' in navigator checks whether the browser supports PWA features.
// All modern Android Chrome versions do.
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/sw.js')
      .then((reg) => console.log('[App] Service Worker registered:', reg.scope))
      .catch((err) => console.warn('[App] Service Worker failed:', err))
  })
}
