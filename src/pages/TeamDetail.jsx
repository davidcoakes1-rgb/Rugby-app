// TeamDetail.jsx — individual team page reached by tapping a team card.
//
// URL pattern: /teams/:teamId  (e.g. /teams/bath, /teams/saracens)
// useParams() reads the :teamId portion of the URL so we know which team to show.
// All data comes from our hardcoded teams.js — instant load, works offline.

import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { getTeamById }     from '../data/teams'
import TeamLogo            from '../components/TeamLogo'

// Maps short position codes to full names for the squad list
const POSITION_LABELS = {
  PR: 'Prop',       HK: 'Hooker',    LK: 'Lock',
  FL: 'Flanker',    N8: 'No. 8',     SH: 'Scrum-half',
  FH: 'Fly-half',   C:  'Centre',    W:  'Wing',
  FB: 'Full-back',
}

// Two sections in the squad list: Forwards then Backs
const POSITION_GROUPS = [
  { label: 'Forwards', positions: ['PR', 'HK', 'LK', 'FL', 'N8'] },
  { label: 'Backs',    positions: ['SH', 'FH', 'C', 'W', 'FB']   },
]

export default function TeamDetail() {
  const { teamId } = useParams()
  const team = getTeamById(teamId)

  if (!team) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <p className="text-white/40">Team not found</p>
        <Link to="/teams" className="text-purple-400 text-sm font-semibold">
          ← Back to Teams
        </Link>
      </div>
    )
  }

  return (
    <div className="page-enter">

      {/* ── Hero header with team colour gradient ────────────────── */}
      <div
        className="relative px-4 pt-12 pb-6 text-center"
        style={{
          background: `linear-gradient(180deg, ${team.colors.primary}55 0%, transparent 100%)`,
        }}
      >
        {/* Back navigation */}
        <Link
          to="/teams"
          className="absolute top-4 left-4 text-white/50 text-sm font-semibold
                     hover:text-white transition-colors"
        >
          ← Teams
        </Link>

        {/* Crest */}
        <div className="flex justify-center mb-3">
          <TeamLogo team={team} size="xl" />
        </div>

        <h1 className="text-2xl font-black">{team.name}</h1>
        <p className="text-white/50 text-sm mt-1">{team.city}</p>

        {/* Team colour swatches */}
        <div className="flex items-center justify-center gap-2 mt-3">
          <div
            className="w-6 h-6 rounded-full border-2 border-white/20"
            style={{ backgroundColor: team.colors.primary }}
            title="Primary colour"
          />
          <div
            className="w-6 h-6 rounded-full border-2 border-white/20"
            style={{ backgroundColor: team.colors.secondary }}
            title="Secondary colour"
          />
        </div>
      </div>

      {/* ── Content cards ─────────────────────────────────────────── */}
      <div className="p-4 space-y-4 pb-8">

        {/* Home Ground */}
        <InfoCard title="Home Ground">
          <p className="font-semibold">{team.stadium}</p>
          <p className="text-white/45 text-sm mt-1">
            Capacity: {team.capacity.toLocaleString('en-GB')}
          </p>
          <p className="text-white/45 text-sm">Founded: {team.founded}</p>
        </InfoCard>

        {/* About */}
        <InfoCard title="About the Club">
          <p className="text-white/65 text-sm leading-relaxed">{team.description}</p>
        </InfoCard>

        {/* Squad */}
        <InfoCard title="Key Players">
          {POSITION_GROUPS.map((group) => {
            const players = team.squad.filter((p) => group.positions.includes(p.position))
            if (players.length === 0) return null
            return (
              <div key={group.label} className="mb-4 last:mb-0">
                <p className="text-[11px] font-black text-purple-400 uppercase tracking-widest mb-2">
                  {group.label}
                </p>
                {players.map((player, i) => (
                  <div
                    key={i}
                    className="flex justify-between items-center py-2
                               border-b border-white/[0.06] last:border-0"
                  >
                    <span className="text-sm text-white/85">{player.name}</span>
                    <span className="text-xs text-white/35 font-medium">
                      {POSITION_LABELS[player.position] ?? player.position}
                    </span>
                  </div>
                ))}
              </div>
            )
          })}
        </InfoCard>

      </div>
    </div>
  )
}

// Small card wrapper with a left accent bar
function InfoCard({ title, children }) {
  return (
    <div className="card p-4">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-1 h-4 rounded-full bg-purple-500" />
        <h2 className="text-xs font-black text-white/55 uppercase tracking-widest">
          {title}
        </h2>
      </div>
      {children}
    </div>
  )
}
