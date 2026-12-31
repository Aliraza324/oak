import { motion } from 'motion/react'
import { Bild } from './Fenster.jsx'
import { preis } from '../data/karte.js'

const auswahl = [
  ['Braunkohl', 'mit Bregenwurst, Bauchfleisch und Salzkartoffeln', 19.5],
  ['Halbe Ente', 'mit Apfelrotkohl und Klößen', 33],
  ['Gänsekeule', 'mit Apfelrotkohl und einem Kloß', 28],
  ['Hirschbraten', 'mit Pfifferlingen, Preiselbeerfrucht und Kroketten', 33.5],
]

export default function Saison({ onGans, onKarte }) {
  return (
    <section id="saison" className="bg-balken text-putz">
      <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[2/1] lg:aspect-auto lg:h-[min(68svh,46vw)]">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.18 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <Bild name="gans" alt="Knusprig gebratene Gans mit Klößen und Rotkohl" pos="50% 58%" />
        </motion.div>
      </div>
      <div className="wrap grid gap-x-16 gap-y-9 py-14 lg:grid-cols-[1.15fr_1fr] lg:py-24">
        <h2 className="titel text-licht">Jetzt gibt es Gans, Wild und Braunkohl</h2>
        <ul className="lg:row-span-2">
          {auswahl.map(([name, text, p]) => (
            <li key={name} className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 border-t border-putz/25 py-4">
              <h3 className="text-3xl font-medium sm:text-4xl">{name}</h3>
              <span className="text-xl font-bold tabular-nums">{preis(p)}</span>
              <p className="col-span-2 text-putz/80 sm:col-span-1">{text}</p>
            </li>
          ))}
          <li className="border-t border-putz/25 pt-4">
            <a href="#karte" onClick={onKarte} className="inline-block py-2 text-xl font-bold underline decoration-licht decoration-3 underline-offset-6 hover:text-licht">
              Ganze Saisonkarte lesen
            </a>
          </li>
        </ul>
        <div className="self-end bg-licht p-5 text-balken sm:p-7 lg:max-w-xl">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <h3 className="text-3xl sm:text-4xl">Die ganze Gans</h3>
            <span className="text-xl font-bold">{preis(194)}</span>
          </div>
          <p className="mt-2">Für vier Personen, mit Apfelrotkohl und Klößen. Nur auf Vorbestellung.</p>
          <a href="#reservieren" onClick={onGans} className="mt-4 inline-flex min-h-12 items-center bg-balken px-5 py-2 font-bold text-white transition-colors hover:bg-gruen-tief">
            Gans zum Tisch anfragen
          </a>
        </div>
      </div>
    </section>
  )
}
