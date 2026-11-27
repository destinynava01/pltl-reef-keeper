import { phColor } from './phColor'

// The team's titration curve: pH against mL of titrant. It draws in as the team works through the titration round
// (the start, then to half-equivalence, then equivalence, then past it), with the marks they've found.
const W = 400, L = 34, R = 10, T = 12, B = 28

// compact: a short strip for the projector's team cards (fewer labels, no caption)
export default function Curve({ curve, compact = false, className = '' }) {
  if (!curve) return null
  const H = compact ? 120 : 210
  const x = (v) => L + (v / curve.span) * (W - L - R)
  const y = (ph) => T + (1 - ph / 14) * (H - T - B)
  const pts = curve.points
  const line = pts.map(([v, ph]) => `${x(v).toFixed(1)},${y(ph).toFixed(1)}`).join(' ')
  const ticks = [0, 0.5, 1, 1.5, 2].map((f) => f * (curve.span / 2))
  return (
    <figure className={className}>
      <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full rounded-lg bg-[#041b2d]" role="img" aria-label={`Titration curve of ${curve.sample} with ${curve.titrant}`}>
        {/* pH bands, faintly in indicator colors */}
        {Array.from({ length: 14 }, (_, i) => (
          <rect key={i} x={L} y={y(i + 1)} width={W - L - R} height={y(i) - y(i + 1)} fill={phColor(i + 0.5)} opacity="0.07" />
        ))}
        {(compact ? [0, 7, 14] : [0, 2, 4, 6, 7, 8, 10, 12, 14]).map((ph) => (
          <g key={ph}>
            <line x1={L} x2={W - R} y1={y(ph)} y2={y(ph)} stroke="#9cc3d9" strokeOpacity={ph === 7 ? 0.35 : 0.12} strokeDasharray={ph === 7 ? '4 4' : ''} />
            <text x={L - 6} y={y(ph) + 4} textAnchor="end" fontSize="11" fill="#9cc3d9">{ph}</text>
          </g>
        ))}
        {ticks.map((v) => <text key={v} x={x(v)} y={H - 10} textAnchor="middle" fontSize="11" fill="#9cc3d9">{Math.round(v * 10) / 10}</text>)}
        <text x={W - R} y={H - 1} textAnchor="end" fontSize="10" fill="#9cc3d9">mL {curve.titrant}</text>
        <text x={9} y={(H - B + T) / 2} fontSize="10" fill="#9cc3d9" textAnchor="middle" transform={`rotate(-90 9 ${(H - B + T) / 2})`}>pH</text>
        {curve.veq !== null && (
          <g>
            <line x1={x(curve.veq)} x2={x(curve.veq)} y1={T} y2={H - B} stroke="#fde68a" strokeOpacity="0.7" strokeDasharray="5 4" />
            <text x={x(curve.veq) + 4} y={T + 10} fontSize="11" fill="#fde68a">{curve.veq.toFixed(1)} mL</text>
          </g>
        )}
        {pts.length > 1 && <polyline points={line} fill="none" stroke="#2dd4bf" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" className="draw" />}
        {pts.length === 1 && <circle cx={x(pts[0][0])} cy={y(pts[0][1])} r="4" fill="#2dd4bf" />}
        {curve.marks.map((m) => (
          <g key={m.label}>
            <circle cx={x(m.v)} cy={y(m.ph)} r="5.5" fill="#fde68a" stroke="#041b2d" strokeWidth="2" />
            <text x={x(m.v) + 8} y={y(m.ph) + (curve.kind === 'acid' ? 14 : -8)} fontSize="11" fontWeight="700" fill="#fde68a">{m.label} · pH {m.ph.toFixed(2)}</text>
          </g>
        ))}
        {pts.length === 0 && <text x={(W + L) / 2} y={H / 2} textAnchor="middle" fontSize="13" fill="#9cc3d9">The curve draws in as you titrate</text>}
      </svg>
      {!compact && <figcaption className="mt-1 text-xs text-muted">{curve.sample} titrated with {curve.titrant}</figcaption>}
    </figure>
  )
}
