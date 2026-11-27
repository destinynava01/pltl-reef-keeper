// A team's aquarium: one fish per right answer (in the team's species color), swimming back and forth. The water takes
// the color of the latest sample's pH, like a universal indicator, and the fish sulk near the bottom when the pH is wrong
// for them. Pure SVG and CSS, so it's light enough for every card on the projector.
import { phColor } from './phColor'

// A repeatable spread of fish (the same fish stay in the same lanes between updates)
const lane = (i) => {
  const h = Math.sin(i * 91.7 + 13.3) * 10000
  const f = h - Math.floor(h)
  return { y: 46 + ((i * 37) % 9) * 15 + f * 6, dur: 9 + (i % 5) * 2.2 + f * 3, delay: -(f * 12 + i * 1.7), dist: 230 + (i % 4) * 25, bob: 2 + (i % 3) }
}

function Fish({ color, scale = 1 }) {
  return (
    <g transform={`scale(${scale})`}>
      <path d="M-14 0 L-24 -8 L-22 0 L-24 8 Z" fill={color} opacity="0.85" />
      <ellipse cx="0" cy="0" rx="14" ry="8" fill={color} />
      <path d="M-2 -7 Q 4 -13 8 -6" fill={color} opacity="0.8" />
      <ellipse cx="2" cy="1" rx="9" ry="4" fill="#fff" opacity="0.18" />
      <circle cx="8" cy="-2" r="2.2" fill="#0b1a2a" />
      <circle cx="8.7" cy="-2.6" r="0.7" fill="#fff" />
    </g>
  )
}

// compact: a shorter tank for the projector's team cards (a strip of water at the top is cropped)
export default function Tank({ species, ph = null, fish = 0, className = '', label = true, compact = false }) {
  const color = phColor(ph)
  const ok = ph === null || (ph >= species.lo - 0.5 && ph <= species.hi + 0.5)
  const shown = Math.min(fish, 24)
  const scale = 0.85 * (species.size ?? 1)
  return (
    <div className={`relative ${className}`}>
      <svg viewBox={compact ? "0 34 400 186" : "0 0 400 220"} className="block h-auto w-full" role="img" aria-label={`${species.name} tank: ${fish} fish${ph !== null ? `, water at pH ${ph.toFixed(1)}` : ''}`}>
        <defs>
          <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.22" />
            <stop offset="0.25" stopColor="#ffffff" stopOpacity="0.04" />
            <stop offset="1" stopColor="#000814" stopOpacity="0.45" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="400" height="220" rx="14" fill="#06263d" />
        {/* The water, tinted by the sample's pH */}
        <rect x="0" y="14" width="400" height="206" fill={color} opacity="0.55" style={{ transition: 'fill 1.2s ease' }} />
        <rect x="0" y="14" width="400" height="206" fill="url(#glass)" />
        <path d="M0 14 Q 50 8 100 14 T 200 14 T 300 14 T 400 14" fill="none" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="2" />
        {/* Sand, rocks and plants */}
        <path d="M0 200 Q 80 188 160 198 T 320 194 T 400 198 L400 220 L0 220 Z" fill="#e9c99a" opacity="0.9" />
        <ellipse cx="300" cy="200" rx="30" ry="12" fill="#6c757d" />
        <ellipse cx="80" cy="203" rx="18" ry="8" fill="#868e96" />
        {[30, 52, 340, 360, 372].map((x, i) => (
          <path key={x} className="sway" style={{ animationDelay: `${-i * 0.7}s`, transformOrigin: `${x}px 200px` }}
            d={`M${x} 200 Q ${x - 8} ${170 - i * 6} ${x + 2} ${140 - i * 10} Q ${x + 10} ${120 - i * 6} ${x + 4} ${100 - i * 8}`}
            fill="none" stroke={i % 2 ? '#2f9e44' : '#37b24d'} strokeWidth="5" strokeLinecap="round" />
        ))}
        {/* Bubbles */}
        {[60, 250, 318].map((x, i) => (
          <circle key={x} className="bubble" cx={x} cy="200" r={3 + i} fill="none" stroke="#fff" strokeOpacity="0.6" style={{ animationDelay: `${-i * 1.3}s` }} />
        ))}
        {/* The fish */}
        {Array.from({ length: shown }, (_, i) => {
          const l = lane(i)
          return (
            <g key={i} transform={`translate(${30 + (i % 3) * 20} ${ok ? l.y : 170 + (i % 3) * 8})`}>
              <g className="swim" style={{ '--dist': `${l.dist}px`, animationDuration: `${ok ? l.dur : l.dur * 2.5}s`, animationDelay: `${l.delay}s` }}>
                <g className="bob" style={{ '--bob': `${l.bob}px`, animationDelay: `${l.delay / 3}s` }}>
                  <Fish color={species.color} scale={scale} />
                </g>
              </g>
            </g>
          )
        })}
        {fish === 0 && <text x="200" y="112" textAnchor="middle" fill="#ffffff" opacity="0.7" fontSize="15" fontWeight="700">Every right answer adds a fish</text>}
        <rect x="1" y="1" width="398" height="218" rx="14" fill="none" stroke="#9cc3d9" strokeOpacity="0.5" strokeWidth="2" />
      </svg>
      {label && (
        <div className="pointer-events-none absolute left-2 top-2 flex flex-wrap gap-1 text-xs font-bold">
          <span className="rounded-md bg-black/45 px-2 py-0.5 text-white">🐟 {fish} {species.name.toLowerCase()}</span>
          {ph !== null && <span className="rounded-md px-2 py-0.5 text-white" style={{ background: `${color}cc` }}>pH {ph.toFixed(2)}</span>}
          {!ok && <span className="rounded-md bg-black/60 px-2 py-0.5 text-warn">😟 they like {species.lo.toFixed(1)}–{species.hi.toFixed(1)}</span>}
        </div>
      )}
    </div>
  )
}
