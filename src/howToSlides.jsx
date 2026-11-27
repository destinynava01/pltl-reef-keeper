/* eslint-disable react-refresh/only-export-components -- static slide content with small local helpers */
// The "How to play" slides for Reef Keeper (shown before the game starts). The art uses the same pieces as the real
// game (the tank, the titration curve).
import Curve from './Curve'
import Tank from './Tank'
import { DEMO_CURVE, DEMO_SPECIES } from './demoTank'

function Panel({ children, className = '' }) {
  return <div className={`paper w-full max-w-sm rounded-xl p-4 text-left text-sm text-ink ${className}`}>{children}</div>
}

export const SLIDES = [
  {
    title: 'Every team keeps a tank',
    text: 'Your team runs an aquarium with its own fish, and they need the water at the right pH. Every question you get right adds a fish. The water takes the color of your latest sample\'s pH, like a universal indicator, and the fish sulk at the bottom when the pH is wrong for them.',
    art: <Panel className="!max-w-lg !p-2"><Tank species={DEMO_SPECIES} ph={6.5} fish={7} /></Panel>,
  },
  {
    title: 'One lead keeper at a time',
    text: 'Everyone\'s phone shows the question, so everyone can work it out (bring paper and a calculator). But one student is the lead keeper and sends the team\'s answer. The role moves to the next teammate after every step, so talk it through first. You can type numbers like 4.75 or 1.8e-5.',
    art: (
      <Panel>
        <p className="font-display text-lg font-bold text-accent">A weak acid sample</p>
        <p className="mt-1 text-muted">A 0.10 M solution of acetic acid (Ka = 1.8 × 10⁻⁵) is tested for the tank. What is its pH?</p>
        <p className="mt-3 rounded-lg border border-line bg-panel px-3 py-2 text-center text-lg font-bold">2.87</p>
      </Panel>
    ),
  },
  {
    title: 'The titration curve draws itself',
    text: 'In the titration round, your curve appears on the projector and draws in as you go: the start, the half-equivalence point (pH = pKa), the equivalence point, and past it. Then pick the indicator that changes color at the right pH.',
    art: <Panel className="!max-w-lg !p-2"><Curve curve={DEMO_CURVE} /></Panel>,
  },
  {
    title: 'The rounds',
    text: 'Test the water (strong acids and bases), Weak acids (Ka and ICE tables), Buffer the tank (Henderson–Hasselbalch, for your own fish), Titrate a sample (the curve, step by step), and Salts (acidic, basic or neutral; optional).',
    art: (
      <Panel>
        <ol className="space-y-1 text-base">
          <li>💧 <b>Test the water</b></li>
          <li>🧪 <b>Weak acids</b></li>
          <li>⚖️ <b>Buffer the tank</b></li>
          <li>📈 <b>Titrate a sample</b></li>
          <li>🧂 <b>Salts</b> <span className="text-muted">(optional)</span></li>
        </ol>
      </Panel>
    ),
  },
  {
    title: 'Points',
    text: 'Each step is worth 50 points; every wrong try costs a quarter. Stuck after three tries? You can see the answer and move on, for 0 points (and no fish). Every answer goes into your team\'s notes with the reason, so your phone ends up as a study sheet. Finish first for a bonus!',
    art: (
      <Panel>
        <p className="flex justify-between font-display text-lg font-bold"><span>🥇 Team 2</span><span className="text-spike">585</span></p>
        <p className="mt-1 flex justify-between font-display text-lg font-bold"><span>🥈 Team 1</span><span className="text-spike">540</span></p>
        <p className="mt-4 text-center"><span className="stamp text-xl">Tank complete</span></p>
      </Panel>
    ),
  },
]

// The guide's own look: tank glass in the deep
export const SKIN = {
  backdrop: 'bg-[#010a12]/85',
  panel: 'rounded-xl border border-line bg-card text-ink shadow-2xl',
  glow: true,
  label: 'font-display text-sm font-bold tracking-[0.15em]',
  skip: 'rounded-lg border border-line bg-panel px-3 py-1 text-sm font-bold text-muted hover:bg-hover',
  art: 'lab-bg rounded-xl',
  step: 'text-sm font-bold uppercase tracking-widest text-muted',
  title: 'font-display text-3xl font-bold leading-tight text-accent sm:text-4xl',
  text: 'text-lg leading-relaxed text-ink',
  footer: 'border-t border-line bg-panel',
  check: 'text-sm text-muted',
  back: 'rounded-lg border border-line bg-card px-4 py-2 font-display text-ink hover:bg-hover',
  next: 'rounded-lg bg-[linear-gradient(#5eead4,#14b8a6)] px-5 py-2 font-display text-lg font-bold text-on-accent hover:brightness-110',
  dotOff: '#1f5a80',
  launcher: 'rounded-lg border border-line bg-card px-4 py-2 font-display text-sm font-bold text-accent shadow-lg hover:bg-hover',
}
