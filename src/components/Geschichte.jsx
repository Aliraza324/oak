import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useReducedMotion } from 'motion/react'
import { Bild } from './Fenster.jsx'
import { chronik } from '../data/haus.js'

function DamalsHeute() {
  const [x, setX] = useState(50)
  const ref = useRef(null)
  const beruehrt = useRef(false)
  const sichtbar = useInView(ref, { once: true, amount: 0.6 })
  const ruhig = useReducedMotion()

  // Einmal hin und her, damit klar ist, dass man schieben kann.
  useEffect(() => {
    if (!sichtbar || ruhig) return
    const lauf = animate(50, [50, 88, 16, 50], {
      duration: 2.8,
      ease: 'easeInOut',
      onUpdate: (v) => !beruehrt.current && setX(v),
    })
    return () => lauf.stop()
  }, [sichtbar, ruhig])

  return (
    <figure>
      <div ref={ref} className="relative aspect-[302/186] touch-pan-y overflow-hidden border-[10px] border-balken select-none has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-gruen">
        <Bild name="heute" alt="Das Gasthaus heute, mit rotem Ziegeldach und Blumenkästen" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - x}% 0 0)` }}>
          <Bild name="damals" alt="Dasselbe Gebäude auf einer alten Schwarz-Weiß-Aufnahme" />
        </div>
        <span aria-hidden="true" className="absolute bottom-0 left-0 bg-balken px-3 py-1 font-bold text-white">Damals</span>
        <span aria-hidden="true" className="absolute right-0 bottom-0 bg-balken px-3 py-1 font-bold text-white">Heute</span>
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-1.5 -translate-x-1/2 bg-licht" style={{ left: `${x}%` }}>
          <span className="absolute top-1/2 left-1/2 grid size-12 -translate-1/2 place-items-center rounded-full bg-licht text-balken">
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="m8 5-6 7 6 7M16 5l6 7-6 7" />
            </svg>
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={x}
          aria-label="Zwischen damals und heute schieben"
          onPointerDown={() => (beruehrt.current = true)}
          onKeyDown={() => (beruehrt.current = true)}
          onChange={(e) => {
            beruehrt.current = true
            setX(Number(e.target.value))
          }}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <figcaption className="mt-3 text-stein">Dasselbe Haus, fast derselbe Standpunkt. Schieben Sie den Griff.</figcaption>
    </figure>
  )
}

export default function Geschichte() {
  return (
    <section id="geschichte" className="py-16 lg:py-28">
      <div className="wrap grid gap-x-16 gap-y-12 lg:grid-cols-[1.15fr_1fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="titel text-gruen">Erst Bäckerei, dann Wirtshaus</h2>
          <div className="mt-8 lg:mt-10">
            <DamalsHeute />
          </div>
        </div>
        <div>
          <ol>
            {chronik.map(([jahr, text]) => (
              <li key={jahr} className="relative grid grid-cols-[6rem_1fr] gap-x-4 py-5 sm:grid-cols-[8rem_1fr]">
                <motion.span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1.5 origin-left bg-balken"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 'some', margin: '0px 0px -8% 0px' }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                />
                <h3 className="text-4xl sm:text-5xl">{jahr}</h3>
                <p className="max-w-[44ch] sm:text-xl">{text}</p>
              </li>
            ))}
          </ol>
          <figure className="mt-4 grid grid-cols-[6.5rem_1fr] items-center gap-5 border-t-6 border-balken pt-6 sm:grid-cols-[11rem_1fr]">
            <div className="aspect-square overflow-hidden">
              <Bild name="tim-frede" alt="Tim Frede mit Schiebermütze in der Küche" sizes="11rem" pos="30% 30%" />
            </div>
            <figcaption>
              <strong className="block font-display text-3xl leading-none font-semibold sm:text-4xl">Tim Frede</strong>
              <span className="mt-2 block">führt den Eichenwald zusammen mit Waltraut Frede.</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
