/** Fächerrosette, wie sie in niedersächsische Schwellbalken geschnitzt wurde. */
export function Rosette({ className = '' }) {
  return (
    <svg viewBox="0 0 60 32" className={className} fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
      <path d="M3 30a27 27 0 0 1 54 0Z" />
      <path d="M22 30a8 8 0 0 1 16 0" />
      {[30, 60, 90, 120, 150].map((w) => {
        const r = (w * Math.PI) / 180
        return <path key={w} d={`M${30 + 8 * Math.cos(r)} ${30 - 8 * Math.sin(r)}L${30 + 27 * Math.cos(r)} ${30 - 27 * Math.sin(r)}`} />
      })}
    </svg>
  )
}

/** Diagonale Streben in einem Gefach. */
export function Strebe({ form = '/', className = '' }) {
  const wege = { '/': 'M0 100 100 0', '\\': 'M0 0 100 100', x: 'M0 100 100 0M0 0 100 100', k: 'M100 0 0 50 100 100' }
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" className={`block h-full w-full ${className}`}>
      <path d={wege[form]} vectorEffect="non-scaling-stroke" stroke="var(--color-balken)" strokeWidth="13" fill="none" />
    </svg>
  )
}
