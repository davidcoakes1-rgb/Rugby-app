// LoadingSpinner.jsx — shown while any page is fetching data.
//
// The spinning animation is pure CSS (Tailwind's "animate-spin" class).
// We pass an optional message so each page can show context-specific text.

import React from 'react'

export default function LoadingSpinner({ message = 'Loading…' }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      {/* The ring is a circle with a transparent bottom-right quarter,
          which spins to create the loading effect */}
      <div className="w-10 h-10 border-4 border-purple-800/40 border-t-purple-400 rounded-full animate-spin" />
      <p className="text-white/40 text-sm">{message}</p>
    </div>
  )
}
