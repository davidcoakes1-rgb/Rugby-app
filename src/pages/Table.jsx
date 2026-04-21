import React from 'react'
import { useTable }   from '../hooks/useTable'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorMessage   from '../components/ErrorMessage'
import PageHeader     from '../components/PageHeader'

export default function Table() {
  const { table, loading, error, refetch } = useTable()

  if (loading) return (
    <>
      <PageHeader title="League Table" subtitle="Current standings" />
      <LoadingSpinner message="Loading league table…" />
    </>
  )

  if (error) return (
    <>
      <PageHeader title="League Table" subtitle="Current standings" />
      <ErrorMessage message={`Couldn't load the table. ${error}`} onRetry={refetch} />
    </>
  )

  return (
    <div className="page-enter">
      <PageHeader title="League Table" subtitle="Gallagher Premiership standings" />

      <div className="p-3">
        <div className="grid table-grid px-2 mb-1.5 text-white/35 text-[10px] font-bold uppercase tracking-widest">
          <span>#</span>
          <span>Team</span>
          <span className="text-center">P</span>
          <span className="text-center">W</span>
          <span className="text-center">D</span>
          <span className="text-center">L</span>
          <span className="text-center">PD</span>
          <span className="text-center font-black text-white/50">Pts</span>
        </div>

        <div className="space-y-1">
          {table.map((team) => (
            <TableRow key={team.pos} team={team} />
          ))}
        </div>

        <p className="text-white/20 text-[10px] text-center mt-4">
          P Played · W Won · D Drawn · L Lost · PD Points Difference · Pts League Points
        </p>
      </div>
    </div>
  )
}

function TableRow({ team }) {
  const isFirst   = team.pos === 1
  const isTopFour = team.pos <= 4

  return (
    <div className={`grid table-grid items-center px-2 py-2.5 rounded-lg text-xs
      ${isFirst   ? 'bg-gold/10 border border-gold/25'
      : isTopFour ? 'bg-purple-900/25 border border-purple-700/15'
      :             'bg-white/[0.04]'}`}
    >
      <span className={`font-black text-sm ${isFirst ? 'text-gold' : 'text-white/40'}`}>
        {team.pos}
      </span>
      <span className={`truncate font-semibold text-xs ${isFirst ? 'text-white' : 'text-white/80'}`}>
        {team.team}
      </span>
      <span className="text-center text-white/60">{team.played}</span>
      <span className="text-center text-white/60">{team.won}</span>
      <span className="text-center text-white/60">{team.drawn}</span>
      <span className="text-center text-white/60">{team.lost}</span>
      <span className="text-center text-white/50 text-[11px]">{team.pointsDiff}</span>
      <span className={`text-center font-black text-sm ${isFirst ? 'text-gold' : 'text-white'}`}>
        {team.points}
      </span>
    </div>
  )
}
