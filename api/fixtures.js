// api/fixtures.js — Gallagher Premiership fixtures from RugbyPass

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
    const finalDaysEl = root.querySelector('#current-final-days')
    if (!gameDaysEl) throw new Error('Could not find game data on RugbyPass')

    const gameDays = JSON.parse(gameDaysEl.text.trim())
    let finalDays = []
    try { finalDays = finalDaysEl ? JSON.parse(finalDaysEl.text.trim()) : [] } catch {}

    const fixtures = []

    // Convert epoch to UK date and time
    function toUK(epoch) {
      const d = new Date(epoch * 1000)
      const date = d.toLocaleDateString('en-CA', { timeZone: 'Europe/London' }) // YYYY-MM-DD
      const time = d.toLocaleTimeString('en-GB', { timeZone: 'Europe/London', hour: '2-digit', minute: '2-digit' })
      return { date, time }
    }

    // Upcoming games from regular season
    for (const day of gameDays) {
      for (const tournament of day.tournaments ?? []) {
        for (const game of tournament.games ?? []) {
          if (game.tournamentUri !== 'premiership') continue
          if (game.played || game.canceled || game.postponed) continue

          const { date, time } = game.epoch ? toUK(game.epoch) : { date: 'TBC', time: 'TBC' }

          fixtures.push({
            date,
            time,
            round:    game.round ?? '',
            homeTeam: game.homeTeam?.name ?? 'TBC',
            awayTeam: game.awayTeam?.name ?? 'TBC',
            venue:    game.venue ?? '',
          })
        }
      }
    }

    // Semi-finals and final from finalDays
    for (const day of finalDays) {
      const tournaments = day.tournaments ?? {}
      const premGames = tournaments.premiership?.games ?? []
      for (const game of premGames) {
        if (game.played || game.canceled) continue

        const { date, time } = game.epoch ? toUK(game.epoch) : { date: 'TBC', time: 'TBC' }

        fixtures.push({
          date,
          time,
          round:    game.round ?? '',
          homeTeam: game.homeTeam?.name ?? 'TBC',
          awayTeam: game.awayTeam?.name ?? 'TBC',
          venue:    game.venue ?? '',
        })
      }
    }

    // Sort by date
    fixtures.sort((a, b) => a.date.localeCompare(b.date))
    res.json(fixtures)

  } catch (err) {
    console.error('[api/fixtures]', err.message)
    res.status(500).json({ error: err.message })
  }
}
