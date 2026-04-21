// TeamLogo.jsx — renders a team's badge image with a fallback.
//
// If the image URL doesn't load (or we don't have one), we display a
// coloured circle with the team's initials instead. This graceful fallback
// means the app never shows broken image icons.

import React, { useState } from 'react'

// Size presets — controls both the circle/image dimensions and text size
const SIZE_CLASSES = {
  sm:  { wrapper: 'w-8 h-8',   text: 'text-[10px]' },
  md:  { wrapper: 'w-12 h-12', text: 'text-xs'     },
  lg:  { wrapper: 'w-16 h-16', text: 'text-sm'     },
  xl:  { wrapper: 'w-24 h-24', text: 'text-xl'     },
}

export default function TeamLogo({ team, size = 'md' }) {
  const [failed, setFailed] = useState(false)
  const { wrapper, text } = SIZE_CLASSES[size] ?? SIZE_CLASSES.md

  // Show initials fallback if there's no logo URL or the image fails to load
  if (!team.logoUrl || failed) {
    return (
      <div
        className={`${wrapper} rounded-full flex items-center justify-center font-black ${text} flex-shrink-0`}
        style={{ backgroundColor: team.colors.primary, color: team.colors.secondary }}
        aria-label={team.name}
      >
        {team.shortName.slice(0, 2).toUpperCase()}
      </div>
    )
  }

  return (
    <div className={`${wrapper} rounded-full bg-white/90 flex items-center justify-center flex-shrink-0 p-1`}>
      <img
        src={team.logoUrl}
        alt={`${team.name} crest`}
        className="w-full h-full object-contain"
        onError={() => setFailed(true)}
        loading="lazy"
      />
    </div>
  )
}
