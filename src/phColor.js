// Universal-indicator colors, pH 0 to 14
const STOPS = ['#c92a2a', '#e03131', '#f03e3e', '#f76707', '#fd7e14', '#fab005', '#a9e34b', '#40c057', '#20c997', '#15aabf', '#339af0', '#4c6ef5', '#7048e8', '#9c36b5', '#862e9c']
export function phColor(ph) {
  if (ph === null || ph === undefined) return '#1c7ed6'
  const x = Math.max(0, Math.min(14, ph))
  return STOPS[Math.round(x)]
}
