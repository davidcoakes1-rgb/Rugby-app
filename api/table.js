import { parse } from 'node-html-parser'

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Cache-Control', 's-maxage=900, stale-while-revalidate=300')

  try {
    const response = await fetch(
      'https://www.bbc.co.uk/sport/rugby-union/english-premiership/table',
      {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          'Accept': 'text/html,application/xhtml+xml',
          'Accept-Language': 'en-GB,en;q=0.9',
        },
      }
    )

    if (!response.ok) throw new Error(`BBC returned HTTP ${response.status}`)

    const html = await response.text()
    const root = parse(html)
    const rows = root.querySelectorAll('tbody tr')

    if (rows.length === 0) {
      return res.json({ error: 'No table rows found — BBC may have changed their HTML structure.' })
    }

    // BBC nests spans inside spans (desktop/mobile + full/short name).
    // Drill into the deepest first span to get a single clean value.
    const getCellText = (cell) => {
      let el = cell
      while (el.querySelector('span')) {
        el = el.querySelector('span')
      }
      return el.text.trim()
    }

    // BBC column order (each numeric column has a duplicate span, so indices skip):
    // [0]=Pos  [1]=Team  [2,3]=P  [4,5]=W  [6,7]=D  [8,9]=L
    // [10]=PF  [11]=PA  [12]=PD  [13]=BonusPts  [14,15]=TotalPts
    const table = Array.from(rows).map((row, i) => {
      const cells = row.querySelectorAll('td')
      const t = Array.from(cells).map(getCellText)
      if (t.length < 4) return null

      // Team cell has a div with value="Team Name" — use that for clean names
      const teamDiv = cells[1]?.querySelector('div[value]')
      const team = teamDiv?.getAttribute('value') ?? t[1] ?? '—'

      return {
        pos:        i + 1,
        team,
        played:     parseInt(t[2])  || 0,
        won:        parseInt(t[4])  || 0,
        drawn:      parseInt(t[6])  || 0,
        lost:       parseInt(t[8])  || 0,
        pointsDiff: t[12] ?? '—',
        points:     parseInt(t[14]) || 0,
      }
    }).filter(Boolean)

    res.json(table)

  } catch (err) {
    console.error('[api/table]', err.message)
    res.status(500).json({ error: err.message })
  }
}
