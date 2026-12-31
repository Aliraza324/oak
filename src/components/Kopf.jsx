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
    <header className="fixed inset-x-0 top-4 z-50 px-4 lg:top-6" onKeyDown={(e) => e.key === 'Escape' && setAuf(false)}>
      <div className="mx-auto max-w-[76rem] overflow-hidden rounded-[1.9rem] bg-white/96 shadow-[0_10px_40px_-12px_rgb(15_42_31/0.35)] backdrop-blur-xl">
        <div className="flex h-15 items-center justify-between gap-1 pr-1.5 pl-4 xs:gap-2 xs:pl-5 lg:pl-7">
          <a href="#start" className="shrink-0 text-gruen" aria-label="Zum Eichenwald, zum Seitenanfang">
            <Logo className="h-7 w-auto min-[22rem]:h-8 xs:h-9" />
          </a>
          <nav aria-label="Hauptnavigation" className="hidden lg:flex">
            {links.map(([t, h]) => (
              <a key={h} href={h} className="rounded-full px-3.5 py-2 text-base font-medium transition-colors duration-200 hover:bg-nebel">
                {t}
              </a>
            ))}
          </nav>
          <div className="flex shrink-0 items-center gap-1">
            <a href={haus.telLink} className="mr-3 hidden text-base font-medium whitespace-nowrap hover:text-gruen xl:block">
              {haus.telefon}
            </a>
            <button
              type="button"
              className="grid size-11 shrink-0 place-items-center rounded-full lg:hidden"
              aria-expanded={auf}
              aria-controls="mobil"
              aria-label={auf ? 'Menü schließen' : 'Menü öffnen'}
              onClick={() => setAuf(!auf)}
            >
              <svg viewBox="0 0 24 24" className="size-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <motion.path d="M4 8h16" animate={auf ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }} />
                <motion.path d="M4 16h16" animate={auf ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }} />
              </svg>
            </button>
            <a href="#reservieren" onClick={() => setAuf(false)} className="knopf min-h-12 shrink-0 px-4.5 xs:px-5 whitespace-nowrap">
              <span className="xs:hidden">Tisch</span>
              <span className="hidden xs:inline">Tisch anfragen</span>
            </a>
          </div>
        </div>
        <AnimatePresence initial={false}>
          {auf && (
            <motion.nav
              id="mobil"
              aria-label="Mobile Navigation"
              className="overflow-hidden lg:hidden"
              initial={{ height: 0 }}
              animate={{ height: 'auto' }}
              exit={{ height: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <ul className="max-h-[calc(100svh-7rem)] overflow-auto px-5 pt-1 pb-5">
                {links.map(([t, h]) => (
                  <li key={h}>
                    <a href={h} onClick={() => setAuf(false)} className="block py-1.5 font-display text-[1.9rem] leading-tight font-semibold tracking-tight">
                      {t}
                    </a>
                  </li>
                ))}
                <li>
                  <a href={haus.telLink} className="mt-3 block border-t border-linie pt-4 font-semibold text-gruen">
                    Anrufen: {haus.telefon}
                  </a>
                </li>
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
