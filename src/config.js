// Change these to rebrand the game.
export const SITE_NAME = 'Reef Keeper'
export const SITE_TAGLINE = 'Titration Station: keep the tank in balance, one fish at a time.'
export const HUB_URL = 'https://pltl-game-hub.vercel.app'

export const MIN_TEAMS = 1
export const MAX_TEAMS = 8
// Team colors (the same order the server uses)
export const TEAM_COLORS = ['#22d3ee', '#f472b6', '#a3e635', '#fbbf24', '#a78bfa', '#fb923c', '#34d399', '#60a5fa']
export const DURATIONS = [null, 20, 30, 45] // minutes (null: no clock)

// The rounds, in play order (the same ids the server uses)
export const ROUNDS = [
  { id: 'water', title: 'Test the water', emoji: '💧', what: 'Strong acids and bases: pH, pOH, [H₃O⁺] and [OH⁻]', steps: 3 },
  { id: 'weak', title: 'Weak acids', emoji: '🧪', what: 'pH from Ka (ICE tables), percent ionization, Ka from a measured pH', steps: 3 },
  { id: 'buffer', title: 'Buffer the tank', emoji: '⚖️', what: 'Henderson–Hasselbalch: a buffer\'s pH, the ratio for a target pH, and adding acid', steps: 3 },
  { id: 'titration', title: 'Titrate a sample', emoji: '📈', what: 'Equivalence volume, half-equivalence and equivalence pH, the indicator (the curve draws in)', steps: 4 },
  { id: 'salts', title: 'Salts', emoji: '🧂', what: 'Acidic, basic or neutral salts, and Ka × Kb = Kw', steps: 3, optional: true },
]
export const roundOf = (id) => ROUNDS.find((r) => r.id === id)

// mm:ss left on the clock
export function clockText(ms) {
  const s = Math.max(0, Math.ceil(ms / 1000))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

// Answers as one line of text (the peek's list of tries). cur is the step the phones see.
export function describeAnswer(cur, a = {}) {
  if (!cur) return ''
  if (cur.kind === 'number') return `${a.number ?? ''}${cur.unit ? ` ${cur.unit}` : ''}`
  return (cur.fields ?? []).map((f) => `${cur.fields.length > 1 ? `${f.label}: ` : ''}${f.choices.find((c) => c.id === a.picks?.[f.key])?.text ?? '?'}`).join(' · ')
}

// The fish in a team's tank: one per step answered right (not the ones whose answer was shown)
export const fishOf = (c) => (c?.solved ?? []).filter((s) => !s.revealed).length

// Leader scenarios (the /scenarios and /review pages): this game's id, and the pages' background
export const SCENARIO_GAME = 'reef'
export const PAGE_BG = 'lab-bg'
