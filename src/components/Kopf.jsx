import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import Logo from './Logo.jsx'
import { haus } from '../data/haus.js'

const links = [
  ['Saison', '#saison'],
  ['Speisekarte', '#karte'],
  ['Räume', '#raeume'],
  ['Feiern', '#feiern'],
  ['Geschichte', '#geschichte'],
  ['Anfahrt', '#anfahrt'],
]

export default function Kopf() {
  const [auf, setAuf] = useState(false)
  return (
    <header
      className="sticky top-0 z-50 border-b-[10px] border-balken bg-putz"
      onKeyDown={(e) => e.key === 'Escape' && setAuf(false)}
    >
      <div className="wrap flex h-16 items-center justify-between gap-3 lg:h-[4.5rem]">
        <a href="#start" className="shrink-0 text-gruen" aria-label="Zum Eichenwald, zum Seitenanfang">
          <Logo className="h-9 w-auto xs:h-11 lg:h-13" />
        </a>
        <nav aria-label="Hauptnavigation" className="hidden gap-7 lg:flex">
          {links.map(([t, h]) => (
            <a key={h} href={h} className="font-medium decoration-gruen decoration-3 underline-offset-8 hover:underline">
              {t}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={haus.telLink} className="mr-3 hidden font-medium whitespace-nowrap hover:underline xl:block">
            {haus.telefon}
          </a>
          <a
            href="#reservieren"
            className="flex h-11 items-center bg-gruen px-3 font-bold whitespace-nowrap text-white transition-colors hover:bg-gruen-tief xs:px-5"
          >
            <span className="xs:hidden">Tisch</span>
            <span className="hidden xs:inline">Tisch anfragen</span>
          </a>
          <button
            type="button"
            className="grid size-11 place-items-center lg:hidden"
            aria-expanded={auf}
            aria-controls="mobil"
            aria-label={auf ? 'Menü schließen' : 'Menü öffnen'}
            onClick={() => setAuf(!auf)}
          >
            <svg viewBox="0 0 24 24" className="size-7" stroke="currentColor" strokeWidth="3" aria-hidden="true">
              <motion.path d="M2 7h20" animate={auf ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }} />
              <motion.path d="M2 17h20" animate={auf ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }} />
            </svg>
          </button>
        </div>
      </div>
      <AnimatePresence>
        {auf && (
          <motion.nav
            id="mobil"
            aria-label="Mobile Navigation"
            className="absolute inset-x-0 top-full mt-[10px] max-h-[calc(100svh-5rem)] overflow-auto bg-gruen text-white lg:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul className="wrap py-4">
              {links.map(([t, h]) => (
                <li key={h} className="border-b border-white/25">
                  <a href={h} onClick={() => setAuf(false)} className="block py-3 font-display text-4xl font-semibold">
                    {t}
                  </a>
                </li>
              ))}
              <li>
                <a href={haus.telLink} className="block py-5 text-xl font-bold">
                  Anrufen: {haus.telefon}
                </a>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
