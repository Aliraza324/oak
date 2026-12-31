import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { Bild } from './Bild.jsx'
import { jetzt, kuechenStatus } from '../lib/zeiten.js'
import { haus } from '../data/haus.js'

const zeilen = ['Haxe,', 'Schnitzel', 'und Bier', 'vom Fass']

export default function Auftakt() {
  const [status, setStatus] = useState(() => kuechenStatus(jetzt()))
  const ref = useRef(null)
  const ruhig = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const zoom = useTransform(scrollYProgress, [0, 1], [1, ruhig ? 1 : 1.16])
  const tief = useTransform(scrollYProgress, [0, 1], ['0%', ruhig ? '0%' : '10%'])

  useEffect(() => {
    const id = setInterval(() => setStatus(kuechenStatus(jetzt())), 30_000)
    return () => clearInterval(id)
  }, [])

  return (
    <section id="start" ref={ref} className="pt-2 lg:pt-3">
      <div className="panel relative flex flex-col justify-end overflow-hidden bg-wald text-white lg:min-h-[max(38rem,min(calc(100svh-1.5rem),62rem))]">
        <motion.div style={{ scale: zoom, y: tief }} className="absolute inset-x-0 top-0 h-[min(90vw,31rem)] origin-[60%_60%] lg:inset-y-0 lg:left-auto lg:h-full lg:w-[75%]">
          <motion.div className="h-full" initial={{ opacity: 0, scale: 1.12 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}>
            <Bild eager name="haxe" alt="Gegrillte Schweinehaxe auf Sauerkraut, serviert auf einem Holzbrett" pos="58% 60%" sizes="(min-width: 1024px) 90vw, 170vw" />
          </motion.div>
          <div className="absolute inset-0 bg-linear-to-t from-wald via-transparent via-45% to-transparent lg:bg-linear-to-r lg:from-wald lg:via-wald/40 lg:via-28% lg:to-transparent lg:to-60%" />
        </motion.div>

        <div className="relative flex grow flex-col justify-end px-5 pt-[min(74vw,25rem)] pb-5 sm:px-10 lg:px-14 lg:pt-28 lg:pb-8 xl:px-20">
          <h1 aria-label="Haxe, Schnitzel und Bier vom Fass" className="text-[clamp(3rem,15.5vw,7rem)] leading-[0.9] lg:my-auto lg:text-[clamp(4.5rem,min(8vw,13vh),8.5rem)]">
            {zeilen.map((z, i) => (
              <span key={z} aria-hidden="true" className="block overflow-hidden pb-[0.14em] not-first:-mt-[0.14em]">
                <motion.span className="block" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.15 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}>
                  {z}
                </motion.span>
              </span>
            ))}
          </h1>
          <div className="mt-5 flex flex-col gap-6 lg:mt-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="max-w-[42ch] text-lg text-white/90 lg:text-xl">Gutbürgerliche Küche im Fachwerkhaus in Mascherode. Seit 1951 in Familienbesitz.</p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <a href="#reservieren" className="knopf knopf-rosa">
                  Tisch anfragen
                </a>
                <a href="#karte" className="inline-flex min-h-13 items-center rounded-full bg-wald/50 px-6 font-semibold ring-1 ring-white/50 backdrop-blur-md transition-colors duration-200 hover:bg-white hover:text-wald">
                  Karte lesen
                </a>
              </div>
            </div>
            <div className="rounded-karte bg-wald/75 p-5 text-base leading-snug backdrop-blur-xl lg:w-[23rem] lg:p-6">
              <p className="flex items-center gap-2.5 text-lg font-semibold">
                <span aria-hidden="true" className={`size-3 shrink-0 rounded-full ${status.offen ? 'bg-rosa' : 'ring-2 ring-rosa'}`} />
                {status.text}
              </p>
              <p className="mt-3 text-white/85">
                {haus.strasse}, {haus.ort}
              </p>
              <p className="mt-1.5 text-white/85">4,4 von 5 Sternen aus 1.143 Google-Bewertungen</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
