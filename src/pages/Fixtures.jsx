import React from 'react'
import { useFixtures }  from '../hooks/useFixtures'
import LoadingSpinner   from '../components/LoadingSpinner'
import ErrorMessage     from '../components/ErrorMessage'
import PageHeader       from '../components/PageHeader'

function groupByDate(fixtures) {
  return fixtures.reduce((acc, match) => {
    const key = match.date ?? 'TBC'
    if (!acc[key]) acc[key] = []
    acc[key].push(match)
    return acc
  }, {})
}

function niceDate(dateStr) {
  if (!dateStr || dateStr === 'TBC') return 'TBC'
  const d = new Date(dateStr + 'T12:00:00')
  return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })
}

export default function Fixtures() {
  const { fixtures, loading, error, refetch } = useFixtures()

  if (loading) return (
    <>
      <PageHeader title="Fixtures" subtitle="Upcoming matches" />
      <LoadingSpinner message="Loading fixtures…" />
    </>
  )

  if (error) return (
    <>
      <PageHeader title="Fixtures" subtitle="Upcoming matches" />
      <ErrorMessage message={`Couldn't load fixtures. ${error}`} onRetry={refetch} />
    </>
  )

  const grouped = groupByDate(fixtures)
  const dates   = Object.keys(grouped).sort()

  return (
    <div className="page-enter">
      <PageHeader title="Fixtures" subtitle={`${fixtures.length} upcoming matches`} />

      <div className="p-4 space-y-6">
        {dates.length === 0 ? (
          <p className="text-white/30 text-center py-12">No upcoming fixtures found</p>
        ) : (
          dates.map((date) => (
            <section key={date}>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-1 h-4 rounded-full bg-purple-500" />
                <h3 className="text-xs font-bold text-white/50 uppercase tracking-widest">
                  {niceDate(date)}
                </h3>
              </div>
              <div className="space-y-2">
                {grouped[date].map((match, i) => (
                  <FixtureCard key={i} match={match} />
                ))}
              </div>
            </section>
          ))
        )}
      </div>
    </div>
  )
}

function FixtureCard({ match }) {
  return (
    <div className="card p-4">
      <div className="flex items-center gap-2">
        <p className="flex-1 text-sm font-semibold text-right leading-tight">{match.homeTeam}</p>
        <div className="flex-shrink-0 text-center px-2">
          <p className="text-purple-400 font-bold text-sm">{match.time ?? 'TBC'}</p>
          <p className="text-white/30 text-[10px] leading-none mt-0.5">KO</p>
        </div>
        <p className="flex-1 text-sm font-semibold text-left leading-tight">{match.awayTeam}</p>
      </div>
    </div>
  )
}
