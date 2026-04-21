import React from 'react'
import { useResults }  from '../hooks/useResults'
import LoadingSpinner  from '../components/LoadingSpinner'
import ErrorMessage    from '../components/ErrorMessage'
import PageHeader      from '../components/PageHeader'

function niceDate(dateStr) {
  if (!dateStr) return ''
  const d = new Date(dateStr + 'T12:00:00')
  return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })
}

export default function Results() {
  const { results, loading, error, refetch } = useResults()

  if (loading) return (
    <>
      <PageHeader title="Results" subtitle="Recent results" />
      <LoadingSpinner message="Loading results…" />
    </>
  )

  if (error) return (
    <>
      <PageHeader title="Results" subtitle="Recent results" />
      <ErrorMessage message={`Couldn't load results. ${error}`} onRetry={refetch} />
    </>
  )

  return (
    <div className="page-enter">
      <PageHeader title="Results" subtitle="Recent Gallagher Premiership results" />

      <div className="p-4 space-y-2">
        {results.length === 0 ? (
          <p className="text-white/30 text-center py-12">No results available</p>
        ) : (
          results.map((match, i) => <ResultCard key={i} match={match} />)
        )}
      </div>
    </div>
  )
}

function ResultCard({ match }) {
  const homeWon = match.homeScore > match.awayScore
  const awayWon = match.awayScore > match.homeScore

  return (
    <div className="card p-4">
      <p className="text-white/35 text-[11px] mb-3">{niceDate(match.date)}</p>
      <div className="flex items-center gap-2">
        <p className={`flex-1 text-sm font-semibold text-right leading-tight ${homeWon ? 'text-white' : 'text-white/50'}`}>
          {match.homeTeam}
        </p>
        <div className="flex items-center gap-1 flex-shrink-0 px-1">
          <span className={`text-2xl font-black w-8 text-right ${homeWon ? 'text-gold' : 'text-white/60'}`}>
            {match.homeScore}
          </span>
          <span className="text-white/25 text-sm">–</span>
          <span className={`text-2xl font-black w-8 text-left ${awayWon ? 'text-gold' : 'text-white/60'}`}>
            {match.awayScore}
          </span>
        </div>
        <p className={`flex-1 text-sm font-semibold text-left leading-tight ${awayWon ? 'text-white' : 'text-white/50'}`}>
          {match.awayTeam}
        </p>
      </div>
    </div>
  )
}
