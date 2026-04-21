// PageHeader.jsx — the dark title bar at the top of each page.
//
// Keeps the look consistent across all pages without repeating HTML.
// pt-10 gives extra top padding so content isn't hidden behind
// the Android status bar when running in standalone (PWA) mode.

import React from 'react'

export default function PageHeader({ title, subtitle }) {
  return (
    <div className="bg-[#0d1229] border-b border-white/10 px-4 pt-10 pb-4">
      <h1 className="text-xl font-black text-white tracking-tight">{title}</h1>
      {subtitle && (
        <p className="text-white/40 text-xs mt-0.5">{subtitle}</p>
      )}
    </div>
  )
}
