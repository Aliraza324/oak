import { useState } from 'react'
import { motion } from 'motion/react'
import { Bild } from './Bild.jsx'
import { raeume } from '../data/haus.js'

export default function Raeume({ onRaum }) {
  const [wahl, setWahl] = useState('Jagdzimmer')
  return (
    <section id="raeume" className="abschnitt pt-0!">
      <div className="wrap">
        <h2 className="titel">Wo möchten Sie sitzen?</h2>
        {/* Fünf Felder: das gewählte wächst, die anderen bleiben als schmale Streifen stehen. */}
        <ul className="mt-9 flex flex-col gap-3 lg:mt-14 lg:h-[38rem] lg:flex-row">
          {raeume.map((r) => {
            const an = r.id === wahl
            return (
              <li
                key={r.id}
                className={`relative min-w-0 overflow-hidden rounded-karte text-white transition-[flex-grow,height] duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none lg:h-auto lg:basis-0 ${
                  an ? 'h-[27rem] lg:grow-[7]' : 'h-18 lg:grow'
                } ${r.bild ? 'bg-wald' : 'bg-gruen'}`}
              >
                {r.bild && (
                  <>
                    <Bild
                      name={r.bild}
                      alt={r.alt}
                      sizes="(min-width: 1024px) 60vw, 100vw"
                      className={`absolute inset-0 transition-opacity duration-500 ${an ? '' : 'opacity-45'} ${r.farbig ? 'saturate-[.7]' : ''}`}
                    />
                    <div className={`absolute inset-0 ${r.fotoFolgt ? 'bg-wald/75' : `bg-linear-to-t from-wald to-transparent ${an ? 'via-wald/30 via-50%' : 'via-wald/50'}`}`} />
                  </>
                )}
                <button
                  type="button"
                  aria-expanded={an}
                  onClick={() => setWahl(r.id)}
                  className={`absolute inset-0 z-10 w-full text-left -outline-offset-6 ${an ? 'pointer-events-none' : ''}`}
                >
                  <span
                    className={`absolute font-titel text-2xl font-semibold tracking-tight whitespace-nowrap transition-opacity duration-300 max-lg:top-1/2 max-lg:left-6 max-lg:-translate-y-1/2 lg:bottom-7 lg:left-1/2 lg:-translate-x-1/2 lg:rotate-180 lg:[writing-mode:vertical-rl] ${an ? 'opacity-0' : ''}`}
                  >
                    {r.id}
                  </span>
                </button>
                {an && (
                  <motion.div
                    className="absolute inset-x-0 bottom-0 z-20 p-6 lg:w-[34rem] lg:p-10"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                  >
                    {(r.fotoFolgt || !r.bild) && <p className="mb-3 inline-block rounded-full bg-white/20 px-3 py-1 text-base">Foto folgt</p>}
                    <h3 className="font-titel text-4xl lg:text-6xl">{r.id}</h3>
                    <p className="mt-3 max-w-[42ch] text-lg text-white/90">{r.text}</p>
                    <a href={r.feier ? '#feiern' : '#reservieren'} onClick={() => !r.feier && onRaum(r.id)} className="knopf knopf-honig mt-5">
                      {r.feier ? 'Feier im Saal anfragen' : `${r.id} anfragen`}
                    </a>
                  </motion.div>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
