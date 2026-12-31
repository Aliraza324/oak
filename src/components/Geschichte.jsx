import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Auf, Bild } from './Bild.jsx'
import { chronik } from '../data/haus.js'

function DamalsHeute() {
  const [x, setX] = useState(50)
  return (
    <figure>
      <div className="relative aspect-[302/186] touch-pan-y overflow-hidden rounded-karte select-none has-focus-visible:outline-3 has-focus-visible:outline-offset-4 has-focus-visible:outline-gruen">
        <Bild name="heute" alt="Das Gasthaus heute, mit rotem Ziegeldach und Blumenkästen" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - x}% 0 0)` }}>
          <Bild name="damals" alt="Dasselbe Gebäude auf einer alten Schwarz-Weiß-Aufnahme" />
        </div>
        <span aria-hidden="true" className="absolute bottom-4 left-4 rounded-full bg-white px-4 py-1 text-base font-semibold">Damals</span>
        <span aria-hidden="true" className="absolute right-4 bottom-4 rounded-full bg-white px-4 py-1 text-base font-semibold">Heute</span>
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-rosa" style={{ left: `${x}%` }}>
          <span className="absolute top-1/2 left-1/2 grid size-14 -translate-1/2 place-items-center rounded-full bg-rosa">
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m8 6-6 6 6 6M16 6l6 6-6 6" />
            </svg>
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={x}
          aria-label="Zwischen damals und heute schieben"
          onChange={(e) => setX(Number(e.target.value))}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <figcaption className="mt-3 text-base text-stein">Dasselbe Haus, fast derselbe Standpunkt. Schieben Sie den Griff.</figcaption>
    </figure>
  )
}

export default function Geschichte() {
  const [jahr, setJahr] = useState(chronik[0][0])
  return (
    <section id="geschichte" className="abschnitt">
      <div className="wrap">
        <div className="grid items-end gap-x-10 gap-y-5 lg:grid-cols-[1.6fr_1fr]">
          <h2 className="titel">Erst Bäckerei, dann Wirtshaus</h2>
          <p className="max-w-[44ch] text-lg">Anno 1883 wird August Kirchhoff hier ganz zum Gastwirt. Familie Frede, Wirtsleute seit 1951.</p>
        </div>
        <div className="mt-9 grid gap-3 lg:mt-14 lg:grid-cols-[minmax(0,60rem)_minmax(15rem,1fr)] lg:gap-4">
          <Auf>
            <DamalsHeute />
          </Auf>
          <Auf as="figure" delay={0.1} className="relative overflow-hidden rounded-karte bg-wald text-white max-lg:h-[26rem] lg:mb-10">
            <Bild name="tim-frede" alt="Tim Frede mit Schiebermütze in der Küche" sizes="(min-width: 1024px) 26rem, 100vw" pos="35% 20%" className="absolute inset-0" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-wald via-wald/80 to-transparent p-6 pt-20">
              <strong className="block font-display text-3xl leading-tight font-semibold tracking-tight">Tim Frede</strong>
              <span className="text-white/90">führt den Eichenwald zusammen mit Waltraut Frede.</span>
            </figcaption>
          </Auf>
        </div>

        {/* Links steht das Jahr groß fest und wechselt mit dem Eintrag, der gerade gelesen wird. */}
        <div className="mt-16 grid gap-x-10 lg:mt-28 lg:grid-cols-2">
          <div aria-hidden="true" className="hidden lg:block">
            <div className="sticky top-[34vh] font-display text-[clamp(8rem,17vw,16rem)] leading-none font-semibold tracking-[-0.06em] text-gruen tabular-nums">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={jahr}
                  className="block"
                  initial={{ opacity: 0, y: '22%' }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: '-22%' }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  {jahr.slice(0, 4)}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>
          <ol>
            {chronik.map(([j, text]) => (
              <motion.li
                key={j}
                onViewportEnter={() => setJahr(j)}
                viewport={{ margin: '-48% 0px -48% 0px' }}
                className={`border-t border-rand/50 py-7 transition-opacity duration-300 lg:py-12 ${j === jahr ? '' : 'lg:opacity-70'}`}
              >
                <h3 className="text-4xl text-gruen lg:text-2xl lg:text-wald">{j}</h3>
                <p className="mt-2 max-w-[40ch] text-lg lg:text-2xl lg:leading-snug">{text}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
