/* Platzhalter für Räume, von denen es noch kein Foto gibt. */
function Kegel({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cy="2" rx="17" ry="5" fill="#00502f" />
      <path d="M-10 0C-20-26-13-42-7-54-4-60-5-64-7-70a8.500 8.500 0 1 1 14 0C5-64 4-60 7-54 13-42 20-26 10 0Z" fill="#f6f8f4" />
      <path d="M-6-58H6M-6-63H6" stroke="#ffc83d" strokeWidth="3" />
    </g>
  )
}

export function KegelbahnBild() {
  // Neun Kegel in Rautenform, hintere zuerst.
  const kegel = [[300, 160], [255, 190], [345, 190], [210, 220], [300, 220], [390, 220], [255, 250], [345, 250], [300, 280]]
  return (
    <svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
      <path fill="#017a46" d="M0 0h600v400H0z" />
      <path fill="#d9a55f" d="M150 90h300l130 310H20z" />
      <path d="M210 90 132 400M270 90 244 400M330 90l26 310M390 90l78 310" stroke="#b98544" strokeWidth="3" />
      {kegel.map(([x, y]) => (
        <Kegel key={`${x}-${y}`} x={x} y={y} />
      ))}
      <circle cx="400" cy="345" r="34" fill="#241b15" />
      <path d="M392 330h.1M408 330h.1M400 343h.1" stroke="#f6f8f4" strokeWidth="7" strokeLinecap="round" />
    </svg>
  )
}

export function SaalBild() {
  return (
    <svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
      <path fill="#f6f8f4" d="M0 0h600v400H0z" />
      <path fill="#d9a55f" d="M0 320h600v80H0z" />
      <path d="M0 150 300 12l300 138M0 150h600M300 12v138M150 81v69M450 81v69M300 150 150 81M300 150l150-69M70 150v170M530 150v170M70 215l65-65M530 215l-65-65M0 320h600" fill="none" stroke="#241b15" strokeWidth="13" />
      <path d="M300 150v50" stroke="#241b15" strokeWidth="4" />
      <path d="M262 222a38 26 0 0 1 76 0Z" fill="#017a46" />
      <circle cx="300" cy="226" r="9" fill="#ffc83d" />
      {[130, 200, 270, 340, 410, 450].map((x) => (
        <path key={x} d={`M${x} 345v-72h30v72`} fill="none" stroke="#017a46" strokeWidth="8" />
      ))}
      <path fill="#fff" stroke="#241b15" strokeWidth="5" d="M105 300h390l14 62H91z" />
      {[150, 220, 290, 360, 430].map((x) => (
        <path key={x} d={`m${x} 300 10-26 10 26Z`} fill="#ffc83d" />
      ))}
    </svg>
  )
}
