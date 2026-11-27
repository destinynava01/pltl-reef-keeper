// Shared building blocks with the aquarium look: tank-glass panels in the deep, teal buttons, and a round stamp

export function CenterCard({ title, children }) {
  return (
    <main className="lab-bg flex min-h-dvh items-center justify-center p-4 text-ink">
      <div className="paper pinned w-full max-w-md rounded-2xl p-8 text-center">
        <h1 className="gilded text-4xl">{title}</h1>
        {children}
      </div>
    </main>
  )
}

export function Label({ children, className = '' }) {
  return <p className={`text-xs font-bold uppercase tracking-[0.2em] text-muted ${className}`}>{children}</p>
}

const BUTTONS = {
  primary: 'bg-[linear-gradient(#5eead4,#14b8a6)] text-on-accent shadow-[0_0_18px_rgb(45_212_191/0.35)] hover:brightness-110',
  fire: 'bg-fire text-[#3b0712] shadow-[0_0_18px_rgb(251_113_133/0.35)] hover:brightness-110',
  outline: 'border border-line bg-panel text-ink hover:bg-hover',
}

export function Button({ variant = 'primary', className = '', ...props }) {
  return (
    <button
      className={`rounded-lg px-6 py-3 font-display text-lg font-bold tracking-wide transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 ${BUTTONS[variant]} ${className}`}
      {...props}
    />
  )
}

// A panel of tank glass
export function Paper({ children, className = '', pinned = true }) {
  return <section className={`paper rounded-2xl p-5 ${pinned ? 'pinned' : ''} ${className}`}>{children}</section>
}

// The round stamp ("TANK COMPLETE", "GAME OVER")
export function Stamp({ children, className = '' }) {
  return <span className={`stamp stamp-in ${className}`}>{children}</span>
}
