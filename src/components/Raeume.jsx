import { useState } from 'react'
import { Bild, Laeden } from './Fenster.jsx'
import { KegelbahnBild, SaalBild } from './Zeichnung.jsx'
import { raeume } from '../data/haus.js'

export default function Raeume({ onRaum }) {
  const [wahl, setWahl] = useState(1)
  const [gezeigt, setGezeigt] = useState(1)
  const raum = raeume[wahl]

  return (
    <section id="raeume" className="bg-licht py-16 lg:py-28">
      <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <h2 className="titel lg:col-span-2">Wo möchten Sie sitzen?</h2>
        {/* Bei jeder Wahl schließen die Läden, das Bild wechselt, die Läden gehen auf. */}
        <div className="relative aspect-[3/2] overflow-hidden border-[10px] border-balken bg-white lg:order-2 lg:border-[13px]">
          {raeume.map((r, i) => (
            <div key={r.id} className={`absolute inset-0 ${i === gezeigt ? '' : 'invisible'}`}>
              {r.bild && <Bild name={r.bild} alt={r.alt} sizes="(min-width: 1024px) 50vw, 100vw" />}
              {r.zeichnung === 'saal' && <SaalBild />}
              {r.zeichnung === 'kegelbahn' && <KegelbahnBild />}
              {r.zeichnung && <span className="absolute bottom-0 left-0 bg-balken px-3 py-1 font-bold text-white">Zeichnung, Foto folgt</span>}
            </div>
          ))}
          <Laeden offen={wahl === gezeigt} dauer={wahl === gezeigt ? 0.8 : 0.3} onFertig={() => setGezeigt(wahl)} />
        </div>
        <div className="lg:order-1">
          <ul>
            {raeume.map((r, i) => (
              <li key={r.id} className="border-t-3 border-balken last:border-b-3">
                <button
                  type="button"
                  aria-expanded={i === wahl}
                  onClick={() => setWahl(i)}
                  className="flex w-full items-center justify-between py-2.5 text-left font-display text-4xl leading-none font-semibold lg:py-3 lg:text-5xl"
                >
                  {r.id}
                  <span aria-hidden="true" className={`size-4 rounded-full border-3 border-balken ${i === wahl ? 'bg-balken' : ''}`} />
                </button>
                {i === wahl && (
                  <div className="pb-5">
                    <p className="max-w-[42ch] text-xl">{raum.text}</p>
                    <a
                      href={raum.feier ? '#feiern' : '#reservieren'}
                      onClick={() => !raum.feier && onRaum(raum.id)}
                      className="mt-4 inline-flex h-12 items-center bg-balken px-5 font-bold text-white transition-colors hover:bg-gruen-tief"
                    >
                      {raum.feier ? 'Feier im Saal anfragen' : `${raum.id} anfragen`}
                    </a>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
