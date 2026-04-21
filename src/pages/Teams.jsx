// Teams.jsx — 2-column grid of all 10 Premiership clubs.
//
// Tapping a card navigates to that team's detail page (/teams/:id).
// Data comes entirely from our hardcoded teams.js — no API call needed.

import React from 'react'
import { Link }     from 'react-router-dom'
import { TEAMS }    from '../data/teams'
import TeamLogo     from '../components/TeamLogo'
import PageHeader   from '../components/PageHeader'

export default function Teams() {
  return (
    <div className="page-enter">
      <PageHeader title="Teams" subtitle="Gallagher Premiership 2024–25 clubs" />

      <div className="p-4">
        <div className="grid grid-cols-2 gap-3">
          {TEAMS.map((team) => (
            <TeamCard key={team.id} team={team} />
          ))}
        </div>
      </div>
    </div>
  )
}

function TeamCard({ team }) {
  return (
    <Link
      to={`/teams/${team.id}`}
      className="card p-5 flex flex-col items-center gap-3
                 hover:border-purple-500/40 transition-colors
                 active:scale-[0.97] active:opacity-80"
    >
      <TeamLogo team={team} size="lg" />
      <p className="text-xs font-bold text-center leading-tight text-white/90">
        {team.name}
      </p>
    </Link>
  )
}
