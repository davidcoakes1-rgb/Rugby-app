import React from 'react'
import { Link }        from 'react-router-dom'
import { useTable }    from '../hooks/useTable'
import { useResults }  from '../hooks/useResults'
import { useFixtures } from '../hooks/useFixtures'
import { useNews }     from '../hooks/useNews'
import { formatDate }  from '../utils/api'

function niceDate(dateStr) {
  if (!dateStr) return 'TBC'
  const d = new Date(dateStr + 'T12:00:00')
  return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })
}

export default function Home() {
  const { table }    = useTable()
  const { results }  = useResults()
  const { fixtures } = useFixtures()
  const { articles } = useNews()

  const nextFixture  = fixtures[0] ?? null
  const latestResult = results[0]  ?? null
  const leader       = table[0]    ?? null
  const headline     = articles[0] ?? null

  return (
    <div className="page-enter">
      <div className="bg-[#0d1229] border-b border-white/10 px-4 pt-10 pb-5">
        <div className="flex items-center gap-2.5">
          <span className="text-3xl">🏉</span>
          <div>
            <h1 className="text-xl font-black text-white leading-tight">Premiership Rugby</h1>
            <p className="text-white/40 text-xs">Gallagher Premiership 2025–26</p>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-3">

        <DashCard title="Next Fixture" to="/fixtures" accentColor="bg-purple-500">
          {nextFixture ? (
            <>
              <div className="flex items-center justify-between gap-2">
                <p className="flex-1 text-sm font-semibold text-right leading-tight">{nextFixture.homeTeam}</p>
                <span className="text-white/30 text-xs font-bold flex-shrink-0">vs</span>
                <p className="flex-1 text-sm font-semibold text-left leading-tight">{nextFixture.awayTeam}</p>
              </div>
              <p className="text-white/40 text-xs text-center mt-2">
                {niceDate(nextFixture.date)}{nextFixture.time ? ` · ${nextFixture.time}` : ''}
              </p>
            </>
          ) : (
            <p className="text-white/30 text-sm text-center">Loading…</p>
          )}
        </DashCard>

        <DashCard title="Latest Result" to="/results" accentColor="bg-gold">
          {latestResult ? (
            <>
              <div className="flex items-center justify-between gap-2">
                <div className="flex-1 text-center">
                  <p className="text-xs text-white/60 leading-tight mb-1">{latestResult.homeTeam}</p>
                  <p className="text-3xl font-black text-gold leading-none">{latestResult.homeScore}</p>
                </div>
                <span className="text-white/20 text-xl font-bold">–</span>
                <div className="flex-1 text-center">
                  <p className="text-xs text-white/60 leading-tight mb-1">{latestResult.awayTeam}</p>
                  <p className="text-3xl font-black text-gold leading-none">{latestResult.awayScore}</p>
                </div>
              </div>
              <p className="text-white/30 text-xs text-center mt-2">{niceDate(latestResult.date)}</p>
            </>
          ) : (
            <p className="text-white/30 text-sm text-center">Loading…</p>
          )}
        </DashCard>

        <DashCard title="League Leader" to="/table" accentColor="bg-gold">
          {leader ? (
            <div className="flex items-center gap-4">
              <span className="text-4xl font-black text-gold leading-none">1</span>
              <div>
                <p className="font-bold text-base">{leader.team}</p>
                <p className="text-white/40 text-xs mt-0.5">{leader.played} played · {leader.points} pts</p>
              </div>
            </div>
          ) : (
            <p className="text-white/30 text-sm">Loading…</p>
          )}
        </DashCard>

        <DashCard title="Latest News" to="/news" accentColor="bg-purple-500">
          {headline ? (
            <>
              <p className="text-sm font-semibold leading-snug line-clamp-2">{headline.title}</p>
              <p className="text-white/30 text-xs mt-2">{formatDate(headline.pubDate)}</p>
            </>
          ) : (
            <p className="text-white/30 text-sm">Loading…</p>
          )}
        </DashCard>

      </div>
    </div>
  )
}

function DashCard({ title, to, accentColor, children }) {
  return (
    <div className="card p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className={`w-1 h-4 rounded-full ${accentColor}`} />
          <h2 className="text-xs font-bold text-white/60 uppercase tracking-widest">{title}</h2>
        </div>
        <Link to={to} className="text-xs text-purple-400 font-semibold">View all →</Link>
      </div>
      {children}
    </div>
  )
}
