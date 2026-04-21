// api/results.js — Gallagher Premiership results from RugbyPass

import { parse } from 'node-html-parser'

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=60')

  const headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Accept': 'text/html,application/xhtml+xml',
    'Accept-Language': 'en-GB,en;q=0.9',
  }

  try {
    const r = await fetch('https://www.rugbypass.com/premiership/fixtures-results/', { headers })
    if (!r.ok) throw new Error(`RugbyPass returned HTTP ${r.status}`)

    const html = await r.text()
    const root = parse(html)

    const gameDaysEl = root.querySelector('#current-game-days')
    if (!gameDaysEl) throw new Error('Could not find game data on RugbyPass')

    const gameDays = JSON.parse(gameDaysEl.text.trim())
    const results = []

    for (const day of gameDays) {
      for (const tournament of day.tournaments ?? []) {
        if (tournament.title?.toLowerCase().includes('premiership') !== true &&
            !tournament.games?.some(g => g.tournamentUri === 'premiership')) continue

        for (const game of tournament.games ?? []) {
          if (game.tournamentUri !== 'premiership') continue
          if (!game.played) continue

          const dateId = game.dateId ?? ''
          const date = dateId.length === 8
            ? `${dateId.slice(0, 4)}-${dateId.slice(4, 6)}-${dateId.slice(6, 8)}`
            : ''

          results.push({
            date,
            round:     game.round ?? '',
            homeTeam:  game.homeTeam?.name ?? '—',
            awayTeam:  game.awayTeam?.name ?? '—',
            homeScore: game.homeScore ?? 0,
            awayScore: game.awayScore ?? 0,
            venue:     game.venue ?? '',
          })
        }
      }
    }

    // Most recent results first
    results.reverse()
    res.json(results)

  } catch (err) {
    console.error('[api/results]', err.message)
    res.status(500).json({ error: err.message })
  }
}
