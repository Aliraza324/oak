import { Auf, Bild } from './Bild.jsx'
import { preis } from '../data/karte.js'

const auswahl = [
  ['Braunkohl', 'mit Bregenwurst, Bauchfleisch und Salzkartoffeln', 19.5],
  ['Halbe Ente', 'mit Apfelrotkohl und Klößen', 33],
  ['Gänsekeule', 'mit Apfelrotkohl und einem Kloß', 28],
  ['Hirschbraten', 'mit Pfifferlingen, Preiselbeerfrucht und Kroketten', 33.5],
]

export default function Saison({ onGans, onKarte }) {
  return (
    <section id="saison" className="abschnitt">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <h2 className="titel max-w-[15ch]">Jetzt gibt es Gans, Wild und Braunkohl</h2>
          <a href="#karte" onClick={onKarte} className="verweis py-1 text-lg">
            Ganze Saisonkarte lesen
          </a>
        </div>
        <div className="mt-9 grid gap-3 lg:mt-14 lg:grid-cols-[1.55fr_1fr] lg:gap-4">
          <Auf className="flex flex-col overflow-hidden rounded-karte bg-wald text-white">
            <div className="aspect-[1920/1076] overflow-hidden">
              <Bild name="gans" alt="Knusprig gebratene Gans mit Klößen und Rotkohl" sizes="(min-width: 1024px) 60vw, 100vw" />
            </div>
            <div className="flex grow flex-wrap items-center justify-between gap-5 p-6 lg:p-8">
              <div>
                <h3 className="text-3xl lg:text-4xl">
                  Die ganze Gans <span className="whitespace-nowrap text-rosa">{preis(194)}</span>
                </h3>
                <p className="mt-2 max-w-[44ch] text-white/80">Für vier Personen, mit Apfelrotkohl und Klößen. Nur auf Vorbestellung.</p>
              </div>
              <a href="#reservieren" onClick={onGans} className="knopf knopf-rosa">
                Gans zum Tisch anfragen
              </a>
            </div>
          </Auf>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 lg:gap-4">
            {auswahl.map(([name, text, p], i) => (
              <Auf as="li" key={name} delay={i * 0.06} className="flex flex-col justify-between gap-5 rounded-karte bg-white p-6">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-2xl lg:text-[1.75rem]">{name}</h3>
                  <span className="rounded-full bg-rosa-hell px-3 py-1 text-base font-semibold whitespace-nowrap tabular-nums">{preis(p)}</span>
                </div>
                <p className="text-stein">{text}</p>
              </Auf>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
