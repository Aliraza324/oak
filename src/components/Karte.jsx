import { Fragment, useMemo, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { Bild } from './Bild.jsx'
import { karte, pdfs, preis } from '../data/karte.js'

const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss')

function Gericht({ g }) {
  return (
    <li className="border-t border-linie py-4">
      <div className="flex items-baseline justify-between gap-6">
        <h4 className="text-lg">{g.name}</h4>
        {g.preise[0][0] === '' && <span className="font-semibold whitespace-nowrap tabular-nums">{preis(g.preise[0][1])}</span>}
      </div>
      {g.text && <p className="mt-1 max-w-[56ch] text-stein">{g.text}</p>}
      {(g.veg || g.auchVeg) && <p className="mt-1 text-base font-medium text-gruen">{g.veg ? 'Vegetarisch' : 'Auch vegetarisch'}</p>}
      {g.preise.map(
        ([sorte, p, plus]) =>
          sorte && (
            <p key={sorte} className="mt-1.5 flex justify-between gap-6">
              <span className="text-stein">{sorte}</span>
              <span className="font-semibold whitespace-nowrap tabular-nums">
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
    <section id="karte" className="abschnitt pt-0!">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <h2 className="titel">Die ganze Karte</h2>
          <div className="flex w-full flex-wrap items-center gap-2 md:w-auto">
            <label className="relative min-w-0 grow basis-48 md:w-76">
              <span className="sr-only">Karte durchsuchen</span>
              <input
                type="search"
                value={suche}
                onChange={(e) => setSuche(e.target.value)}
                placeholder="Gericht suchen, z. B. Lachs"
                className="h-13 w-full rounded-full border border-rand bg-white px-5 placeholder:text-stein"
              />
            </label>
            <button
              type="button"
              aria-pressed={nurVeg}
              onClick={() => setNurVeg(!nurVeg)}
              className={`h-13 rounded-full px-6 font-semibold transition-colors duration-200 ${nurVeg ? 'bg-gruen text-white' : 'bg-honig hover:bg-white'}`}
            >
              Vegetarisch
            </button>
          </div>
        </div>
      </div>

      <div ref={oben} className="mt-8 scroll-mt-20 lg:mt-12" />
      <div className="sticky top-[5.25rem] z-20 lg:top-[6.25rem]">
        <div role="group" aria-label="Kategorien" className="leiste-aus wrap flex overflow-x-auto rounded-[1.7rem] bg-white p-1.5 shadow-[0_10px_30px_-16px_rgb(15_42_31/0.35)] xl:justify-between">
          {karte.map((k) => {
            const an = !gefiltert && k.id === aktiv
            return (
              <button
                key={k.id}
                type="button"
                aria-pressed={an}
                onClick={(e) => waehle(e, k.id)}
                className={`relative min-h-11 shrink-0 rounded-full px-4 text-base font-medium whitespace-nowrap transition-colors duration-200 xl:px-2.5 xl:text-[0.95rem] ${an ? 'text-white' : 'hover:text-gruen'}`}
              >
                {an && <motion.span layoutId="kategorie" className="absolute inset-0 rounded-full bg-gruen" transition={{ type: 'spring', stiffness: 400, damping: 36 }} />}
                <span className="relative">{k.titel}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="wrap mt-3 min-h-[28rem] lg:mt-4">
        <p className="sr-only" aria-live="polite">
          {gefiltert ? `${treffer} Gerichte gefunden` : kategorie.titel}
        </p>
        <div className="gap-4 md:columns-2">
          {/* Das Foto steht nach der ersten Gruppe, so füllen sich beide Spalten gleichmäßig. */}
          {gruppen.map(([titel, liste], i) => (
            <Fragment key={titel}>
                <div className="mb-3 break-inside-avoid rounded-karte bg-white px-5 pt-7 pb-3 sm:px-8 lg:mb-4">
                  <h3 className="mb-2 text-3xl">{titel}</h3>
                  <ul>
                    {liste.map((g) => (
                      <Gericht key={g.name} g={g} />
                    ))}
                  </ul>
                </div>
              {!gefiltert && i === 0 && (
                <div className={`mb-3 break-inside-avoid overflow-hidden rounded-karte lg:mb-4 ${kategorie.quer ? 'aspect-[1290/908]' : 'aspect-[3/2]'}`}>
                  <Bild name={kategorie.bild} alt={kategorie.alt} sizes="(min-width: 768px) 50vw, 100vw" />
                </div>
              )}
            </Fragment>
          ))}
        </div>
        {gefiltert && treffer === 0 && (
          <div className="rounded-karte bg-white p-8">
            <p className="font-display text-2xl font-semibold">Dazu steht nichts auf der Karte.</p>
            <button
              type="button"
              className="verweis mt-2 py-2"
              onClick={() => {
                setSuche('')
                setNurVeg(false)
              }}
            >
              Suche zurücksetzen
            </button>
          </div>
        )}
        <p className="mt-6 flex flex-wrap items-center gap-x-5">
          <span className="text-stein">Gedruckte Karten als PDF:</span>
          {pdfs.map(([t, h]) => (
            <a key={h} href={h} target="_blank" rel="noreferrer" className="verweis py-1.5">
              {t}
            </a>
          ))}
        </p>
      </div>
    </section>
  )
}
