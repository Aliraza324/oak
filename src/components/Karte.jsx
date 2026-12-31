import { useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Bild } from './Fenster.jsx'
import { karte, pdfs, preis } from '../data/karte.js'

const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss')

function Gericht({ g }) {
  return (
    <li className="break-inside-avoid border-t border-balken/20 py-3.5">
      <div className="flex items-baseline justify-between gap-4">
        <h4 className="text-xl leading-tight font-bold">{g.name}</h4>
        {g.preise[0][0] === '' && <span className="font-bold whitespace-nowrap tabular-nums">{preis(g.preise[0][1])}</span>}
      </div>
      {g.text && <p className="mt-0.5 max-w-[46ch] text-stein">{g.text}</p>}
      {(g.veg || g.auchVeg) && <p className="mt-0.5 font-medium text-gruen">{g.veg ? 'Vegetarisch' : 'Auch vegetarisch'}</p>}
      {g.preise.map(
        ([sorte, p, plus]) =>
          sorte && (
            <p key={sorte} className="mt-0.5 flex justify-between gap-4">
              <span className="text-stein">{sorte}</span>
              <span className="font-bold whitespace-nowrap tabular-nums">
                {plus && '+ '}
                {preis(p)}
              </span>
            </p>
          ),
      )}
    </li>
  )
}

export default function Karte({ aktiv, setAktiv }) {
  const [suche, setSuche] = useState('')
  const [nurVeg, setNurVeg] = useState(false)
  const oben = useRef(null)
  const gefiltert = suche.trim() !== '' || nurVeg
  const kategorie = karte.find((k) => k.id === aktiv)

  const gruppen = useMemo(() => {
    if (!gefiltert) return kategorie.gruppen
    const q = norm(suche.trim())
    return karte
      .flatMap((k) => k.gruppen)
      .map(([titel, liste]) => [
        titel,
        liste.filter(
          (g) =>
            (!nurVeg || g.veg || g.auchVeg) &&
            norm([g.name, g.text, titel, ...g.preise.map((p) => p[0])].join(' ')).includes(q),
        ),
      ])
      .filter(([, liste]) => liste.length)
  }, [gefiltert, kategorie, suche, nurVeg])

  const treffer = gruppen.reduce((n, [, l]) => n + l.length, 0)

  function waehle(e, id) {
    setAktiv(id)
    setSuche('')
    setNurVeg(false)
    e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'center' })
    if (oben.current.getBoundingClientRect().top < 0) oben.current.scrollIntoView()
  }

  return (
    <section id="karte" className="py-16 lg:py-28">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <h2 className="titel text-gruen">Die ganze Karte</h2>
          <div className="flex w-full flex-wrap items-center gap-3 md:w-auto">
            <label className="relative min-w-0 grow basis-48 md:w-72">
              <span className="sr-only">Karte durchsuchen</span>
              <input
                type="search"
                value={suche}
                onChange={(e) => setSuche(e.target.value)}
                placeholder="Gericht suchen, z. B. Lachs"
                className="h-12 w-full border-3 border-balken bg-white px-4 placeholder:text-stein"
              />
            </label>
            <button
              type="button"
              aria-pressed={nurVeg}
              onClick={() => setNurVeg(!nurVeg)}
              className={`h-12 border-3 px-4 font-bold transition-colors ${nurVeg ? 'border-gruen bg-gruen text-white' : 'border-balken hover:bg-balken hover:text-white'}`}
            >
              Vegetarisch
            </button>
          </div>
        </div>
      </div>

      <div ref={oben} className="mt-8 scroll-mt-20 lg:mt-14" />
      <div className="lg:wrap lg:grid lg:grid-cols-[19rem_1fr] lg:gap-16">
        <div className="sticky top-[4.6rem] z-20 border-y-3 border-balken bg-putz lg:top-28 lg:self-start lg:border-0">
          <div role="group" aria-label="Kategorien" className="leiste-aus flex overflow-x-auto px-4 xs:px-6 sm:px-8 lg:flex-col lg:overflow-visible lg:px-0">
            {karte.map((k) => {
              const an = !gefiltert && k.id === aktiv
              return (
                <button
                  key={k.id}
                  type="button"
                  aria-pressed={an}
                  onClick={(e) => waehle(e, k.id)}
                  className={`relative shrink-0 px-4 py-3 text-left font-bold whitespace-nowrap transition-colors lg:py-2 lg:text-xl ${an ? 'text-white' : 'hover:text-gruen'}`}
                >
                  {an && <motion.span layoutId="kategorie" className="absolute inset-0 bg-gruen" transition={{ type: 'spring', stiffness: 420, damping: 38 }} />}
                  <span className="relative">{k.titel}</span>
                </button>
              )
            })}
          </div>
          <div className={`relative mt-6 hidden aspect-[4/3] overflow-hidden ${kategorie.quer ? '' : '[@media(min-height:760px)]:lg:block'}`}>
            <AnimatePresence initial={false}>
              <motion.div
                key={kategorie.bild}
                className="absolute inset-0"
                initial={{ clipPath: 'inset(0 0 100% 0)' }}
                animate={{ clipPath: 'inset(0 0 0% 0)' }}
                exit={{ opacity: 0.99 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <Bild name={kategorie.bild} alt={kategorie.alt} sizes="19rem" />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="wrap mt-8 min-h-[28rem] lg:mt-0 lg:px-0">
          <p className="sr-only" aria-live="polite">
            {gefiltert ? `${treffer} Gerichte gefunden` : kategorie.titel}
          </p>
          <motion.div
            key={gefiltert ? 'suche' : aktiv}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="gap-x-14 xl:columns-2"
          >
            {!gefiltert && kategorie.quer && (
              <div className="mb-8 break-inside-avoid border-[10px] border-balken">
                <Bild name={kategorie.bild} alt={kategorie.alt} sizes="(min-width: 1280px) 30rem, 100vw" />
              </div>
            )}
            {gruppen.map(([titel, liste]) => (
              <div key={titel} className="mb-10">
                <h3 className="mb-3 break-after-avoid text-4xl text-gruen">{titel}</h3>
                <ul>
                  {liste.map((g) => (
                    <Gericht key={g.name} g={g} />
                  ))}
                </ul>
              </div>
            ))}
          </motion.div>
          {gefiltert && treffer === 0 && (
            <div className="border-t border-balken/20 py-6">
              <p className="text-xl font-bold">Dazu steht nichts auf der Karte.</p>
              <button
                type="button"
                className="mt-2 py-2 font-bold text-gruen underline underline-offset-4"
                onClick={() => {
                  setSuche('')
                  setNurVeg(false)
                }}
              >
                Suche zurücksetzen
              </button>
            </div>
          )}
          <p className="flex flex-wrap items-center gap-x-5 border-t-3 border-balken pt-4">
            <span className="text-stein">Gedruckte Karten als PDF:</span>
            {pdfs.map(([t, h]) => (
              <a key={h} href={h} target="_blank" rel="noreferrer" className="py-1.5 font-bold underline decoration-gruen decoration-2 underline-offset-4 hover:text-gruen">
                {t}
              </a>
            ))}
          </p>
        </div>
      </div>
    </section>
  )
}
