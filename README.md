# Reef Keeper

**Titration Station** for General Chemistry 2: acids, bases, buffers and titrations. Every team keeps an aquarium with
its own fish, which need the water at the right pH. Every right answer adds a fish to the team's tank, the water takes
the color of the latest sample's pH (like a universal indicator), and the titration curve draws itself as the team
works through it.

## Rounds (the leader picks; every team gets its own numbers)

1. **Test the water:** strong acids and bases: pH, pOH, [H₃O⁺] and [OH⁻] (including Ca(OH)₂'s two OH⁻).
2. **Weak acids:** pH from Ka (ICE tables), percent ionization, and Ka from a measured pH.
3. **Buffer the tank:** Henderson–Hasselbalch with a buffer that suits the team's fish (carbonate, phosphate or Tris):
   the buffer's pH, the base/acid ratio for the fish's pH, and what adding acid does.
4. **Titrate a sample:** a weak acid with NaOH or a weak base with HCl: the equivalence volume, the pH at
   half-equivalence (pKa) and at equivalence, and the right indicator. The curve draws in on the projector.
5. **Salts** (optional): acidic, basic or neutral salts, and Ka × Kb = Kw.

Numbers are typed as decimals or powers of ten (`4.75`, `1.8e-5`, `1.8 x 10^-5`) and checked with a tolerance (pH
±0.03, other values a few percent), so rounding and the "x is small" approximation both pass. Common slips get their own
feedback: the pOH instead of the pH, an upside-down buffer ratio, a weak acid treated as strong, pH 7 at a weak-acid
equivalence point.

One student per team is the **lead keeper** and sends each answer; the role rotates every step. Wrong tries cost a
quarter of a step's 50 points; after three, the team can see the answer (0 points, no fish). Every game opens with the
how-to slides. Leaders can write scenarios (`/scenarios`) that reviewers approve (`/review`), and report a problem from
the peek or the results.

## Pages

| Path | Who | What |
|---|---|---|
| `/` | Leader | Lobby (teams, rounds, clock, scenarios), then the projector with every team's tank and curve, then the results |
| `/join` | Students | Join with the code, work each step, answer when you're the lead keeper |
| `/scenarios` | Leaders | Reword a step or write a question, with a live preview |
| `/review` | Reviewers | Approve leader scenarios, and see a fresh example of every built-in step |

## Backend

The backend lives in the `supabase-backend` repository: the tables `rk_*`, the functions `rk-game` and `rk-play`, and
the rules in `_shared/reefKeeper.ts` (tests in `_shared/reefKeeper_test.ts`, including textbook values for an acetic
acid titration).

## Setup

Copy `.env.example` to `.env.local` with the shared Supabase project's URL and publishable key, then `npm install` and
`npm run dev`. On Vercel, set the same two variables.
