// season.js — match data for the Gallagher Premiership.
//
// ─────────────────────────────────────────────────────────────────────────────
//  HOW TO UPDATE THIS FILE (takes about 5 minutes, once a week)
//
//  1. Go to https://www.premiershiprugby.com/premiership/league-table/
//     and update the TABLE array below.
//
//  2. Go to https://www.premiershiprugby.com/premiership/results/
//     and add new results to the top of the RESULTS array.
//
//  3. Go to https://www.premiershiprugby.com/premiership/fixtures/
//     and update the FIXTURES array with upcoming matches.
//
//  4. Update the LAST_UPDATED date at the bottom.
//
//  Save the file — the app updates instantly in your browser.
// ─────────────────────────────────────────────────────────────────────────────
//
//  ⚠️  The data below is PLACEHOLDER data to show you how the app looks.
//      Replace it with real current data from the links above.
// ─────────────────────────────────────────────────────────────────────────────

// ── League Table ─────────────────────────────────────────────────────────────
// Copy from: premiershiprugby.com/premiership/league-table/
// Fields: pos, team, played, won, drawn, lost, pointsDiff, points

export const TABLE = [
  { pos: 1,  team: 'Bath Rugby',           played: 18, won: 14, drawn: 0, lost: 4,  pointsDiff: '+178', points: 67 },
  { pos: 2,  team: 'Northampton Saints',   played: 18, won: 13, drawn: 1, lost: 4,  pointsDiff: '+134', points: 63 },
  { pos: 3,  team: 'Harlequins',           played: 18, won: 12, drawn: 0, lost: 6,  pointsDiff: '+98',  points: 58 },
  { pos: 4,  team: 'Sale Sharks',          played: 18, won: 11, drawn: 1, lost: 6,  pointsDiff: '+62',  points: 55 },
  { pos: 5,  team: 'Leicester Tigers',     played: 18, won: 10, drawn: 0, lost: 8,  pointsDiff: '+41',  points: 48 },
  { pos: 6,  team: 'Saracens',             played: 18, won: 9,  drawn: 1, lost: 8,  pointsDiff: '+29',  points: 45 },
  { pos: 7,  team: 'Gloucester Rugby',     played: 18, won: 8,  drawn: 0, lost: 10, pointsDiff: '-22',  points: 40 },
  { pos: 8,  team: 'Exeter Chiefs',        played: 18, won: 7,  drawn: 0, lost: 11, pointsDiff: '-55',  points: 37 },
  { pos: 9,  team: 'Bristol Bears',        played: 18, won: 5,  drawn: 1, lost: 12, pointsDiff: '-98',  points: 28 },
  { pos: 10, team: 'Newcastle Falcons',    played: 18, won: 3,  drawn: 0, lost: 15, pointsDiff: '-167', points: 17 },
]

// ── Recent Results ────────────────────────────────────────────────────────────
// Copy from: premiershiprugby.com/premiership/results/
// Most recent match goes FIRST in the list.
// Fields: date (YYYY-MM-DD), homeTeam, homeScore, awayTeam, awayScore, venue

export const RESULTS = [
  { date: '2026-04-12', homeTeam: 'Bath Rugby',        homeScore: 34, awayTeam: 'Saracens',           awayScore: 22, venue: 'The Recreation Ground' },
  { date: '2026-04-12', homeTeam: 'Sale Sharks',       homeScore: 28, awayTeam: 'Gloucester Rugby',   awayScore: 18, venue: 'AJ Bell Stadium'        },
  { date: '2026-04-11', homeTeam: 'Harlequins',        homeScore: 41, awayTeam: 'Newcastle Falcons',  awayScore: 14, venue: 'Twickenham Stoop'        },
  { date: '2026-04-11', homeTeam: 'Northampton Saints',homeScore: 22, awayTeam: 'Exeter Chiefs',      awayScore: 19, venue: "Franklin's Gardens"      },
  { date: '2026-04-05', homeTeam: 'Leicester Tigers',  homeScore: 31, awayTeam: 'Bristol Bears',      awayScore: 24, venue: 'Mattioli Woods Welford Road' },
  { date: '2026-04-05', homeTeam: 'Saracens',          homeScore: 27, awayTeam: 'Sale Sharks',        awayScore: 30, venue: 'StoneX Stadium'           },
]

// ── Upcoming Fixtures ─────────────────────────────────────────────────────────
// Copy from: premiershiprugby.com/premiership/fixtures/
// Nearest match goes FIRST in the list.
// Fields: date (YYYY-MM-DD), time (HH:MM), homeTeam, awayTeam, venue

export const FIXTURES = [
  { date: '2026-04-19', time: '15:00', homeTeam: 'Saracens',           awayTeam: 'Bath Rugby',          venue: 'StoneX Stadium'              },
  { date: '2026-04-19', time: '15:00', homeTeam: 'Exeter Chiefs',      awayTeam: 'Harlequins',          venue: 'Sandy Park'                  },
  { date: '2026-04-19', time: '17:30', homeTeam: 'Bristol Bears',      awayTeam: 'Northampton Saints',  venue: 'Ashton Gate'                 },
  { date: '2026-04-19', time: '17:30', homeTeam: 'Gloucester Rugby',   awayTeam: 'Leicester Tigers',    venue: 'Kingsholm Stadium'           },
  { date: '2026-04-26', time: '15:00', homeTeam: 'Newcastle Falcons',  awayTeam: 'Sale Sharks',         venue: 'Kingston Park'               },
  { date: '2026-04-26', time: '15:00', homeTeam: 'Bath Rugby',         awayTeam: 'Harlequins',          venue: 'The Recreation Ground'       },
  { date: '2026-05-03', time: '15:00', homeTeam: 'Northampton Saints', awayTeam: 'Saracens',            venue: "Franklin's Gardens"          },
]

// ── Last updated ──────────────────────────────────────────────────────────────
// Change this date whenever you update the data above.
export const LAST_UPDATED = '13 Apr 2026'
