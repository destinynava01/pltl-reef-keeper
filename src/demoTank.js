// A sample tank and titration curve for the landing page and the how-to slides (0.100 M acetic acid, 25.0 mL, with
// 0.100 M NaOH: the same numbers the server's engine makes).
export const DEMO_SPECIES = { name: 'Neon tetras', lo: 6.0, hi: 7.0, color: '#38bdf8', size: 0.8 }

const KA = 1.8e-5
const x0 = (-KA + Math.sqrt(KA * KA + 4 * KA * 0.1)) / 2
function ph(v) {
  const nA = 2.5, nB = 0.1 * v, vol = 25 + v
  const start = -Math.log10(x0)
  const kb = 1e-14 / KA
  const eq = 14 + Math.log10((-kb + Math.sqrt(kb * kb + 4 * kb * (nA / 50))) / 2)
  if (v === 0) return start
  if (nB < nA - 1e-9) return Math.max(start, -Math.log10(KA) + Math.log10(nB / (nA - nB)))
  if (Math.abs(nB - nA) < 1e-9) return eq
  return Math.max(eq, 14 + Math.log10((nB - nA) / vol))
}
const points = Array.from({ length: 41 }, (_, i) => [(i / 20) * 25, ph((i / 20) * 25)])
export const DEMO_CURVE = {
  kind: 'acid', sample: 'acetic acid (HC₂H₃O₂)', titrant: 'NaOH', veq: 25, span: 50, points,
  marks: [{ v: 12.5, ph: ph(12.5), label: '½ eq' }, { v: 25, ph: ph(25), label: 'eq' }],
}
