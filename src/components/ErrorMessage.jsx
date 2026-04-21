// ErrorMessage.jsx — shown when an API call fails.
//
// Rather than letting the app crash or showing a blank screen,
// we display a friendly message and offer a "Try Again" button.
// The onRetry prop is a function passed from the page that re-triggers the fetch.

import React from 'react'

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4 px-8 text-center">
      <span className="text-5xl" role="img" aria-label="warning">⚠️</span>
      <p className="text-white/60 text-sm leading-relaxed">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-2 px-6 py-2.5 bg-purple-800 hover:bg-purple-700 active:scale-95
                     rounded-xl text-sm font-semibold transition-all"
        >
          Try Again
        </button>
      )}
    </div>
  )
}
