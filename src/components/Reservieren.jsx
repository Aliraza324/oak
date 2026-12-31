import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import Logo from './Logo.jsx'
import { haus, raeume } from '../data/haus.js'
import { jetzt, naechsteTage, uhr } from '../lib/zeiten.js'

const extrasListe = [
  ['gans', 'Ganze Gans für 4 Personen'],
  ['haxe', 'Schweinehaxe, dauert sonst ca. 35 Minuten'],
]

const chip = (an) =>
  `min-h-12 px-2 font-bold transition-colors disabled:text-white/45 disabled:hover:bg-transparent ${
    an ? 'bg-licht text-balken' : 'bg-gruen-tief text-white enabled:hover:bg-balken'
  }`
const feld = 'mt-1.5 w-full bg-white px-4 text-balken placeholder:text-stein'

function Wechsel({ children, className = '' }) {
  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.span
        key={children}
        className={`block ${className}`}
        initial={{ y: '45%', opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: '-45%', opacity: 0 }}
        transition={{ duration: 0.25 }}
      >
        {children}
      </motion.span>
    </AnimatePresence>
  )
}

export default function Reservieren({ raum, setRaum, extras, setExtras }) {
  const tage = useMemo(() => naechsteTage(jetzt()), [])
  const [personen, setPersonen] = useState(2)
  const [tagId, setTagId] = useState(() => tage.slice(1).find((t) => t.frei).id)
  const tag = tage.find((t) => t.id === tagId)
  const [wunschzeit, setZeit] = useState(18 * 60)
  const [name, setName] = useState('')
  const [telefon, setTelefon] = useState('')
  const [notiz, setNotiz] = useState('')
  const [fehler, setFehler] = useState(false)
  const [gesendet, setGesendet] = useState(false)
  const [kopiert, setKopiert] = useState('')

  // Passt die Wunschzeit nicht zum Tag, gilt die nächstgelegene freie Zeit.
  const alle = [...tag.mittag, ...tag.abend]
  const zeit = alle.reduce((a, b) => (Math.abs(b - wunschzeit) < Math.abs(a - wunschzeit) ? b : a))

  const personenText = personen === 1 ? '1 Person' : `${personen} Personen`
  const text = [
    'Guten Tag,',
    '',
    'ich möchte gern einen Tisch anfragen:',
    '',
    `Tag: ${tag.lang}`,
    `Uhrzeit: ${uhr(zeit)} Uhr`,
    `Gäste: ${personenText}`,
    raum ? `Platzwunsch: ${raum}` : null,
    ...extrasListe.filter(([id]) => extras[id]).map(([, t]) => `Vorbestellung: ${t.split(', dauert')[0]}`),
    `Name: ${name.trim()}`,
    telefon.trim() ? `Telefon: ${telefon.trim()}` : null,
    notiz.trim() ? `Nachricht: ${notiz.trim()}` : null,
    '',
    'Bitte bestätigen Sie mir kurz, ob es passt.',
    'Vielen Dank!',
  ]
    .filter((zeile) => zeile !== null)
    .join('\n')

  function senden(e) {
    e.preventDefault()
    if (!name.trim()) {
      setFehler(true)
      document.getElementById('r-name').focus()
      return
    }
    const betreff = `Tischanfrage ${tag.lang}, ${uhr(zeit)} Uhr, ${personenText}`
    window.location.assign(`mailto:${haus.email}?subject=${encodeURIComponent(betreff)}&body=${encodeURIComponent(text.replace(/\n/g, '\r\n'))}`)
    setGesendet(true)
  }

  async function kopieren() {
    try {
      await navigator.clipboard.writeText(text)
      setKopiert('Text kopiert')
    } catch {
      setKopiert('Kopieren nicht möglich, bitte anrufen')
    }
  }

  return (
    <section id="reservieren" className="overflow-x-clip bg-gruen py-16 text-white lg:py-28">
      <div className="wrap">
        <div className="grid gap-x-16 gap-y-5 lg:grid-cols-[1.35fr_1fr] lg:items-end">
          <h2 className="titel">Ihr Tisch im Eichenwald</h2>
          <p className="max-w-[44ch] text-xl">
            Stellen Sie die Anfrage hier zusammen, sie geht als E-Mail an uns. Fest reserviert ist, sobald wir bestätigen. Für heute rufen Sie bitte an:{' '}
            <a href={haus.telLink} className="font-bold whitespace-nowrap underline decoration-licht decoration-2 underline-offset-4">
              {haus.telefon}
            </a>
          </p>
        </div>

        <form noValidate onSubmit={senden} className="mt-10 grid gap-x-16 gap-y-12 lg:mt-14 lg:grid-cols-[1.35fr_1fr]">
          <div className="min-w-0 space-y-9">
            <div className="flex items-center justify-between gap-4">
              <span id="r-pers" className="text-xl font-bold">
                Personen
              </span>
              <div role="group" aria-labelledby="r-pers" className="flex items-center">
                <button type="button" aria-label="Eine Person weniger" disabled={personen <= 1} onClick={() => setPersonen(personen - 1)} className={`${chip(false)} w-12 text-2xl`}>
                  −
                </button>
                <output aria-live="polite" className="w-20 text-center font-display text-5xl leading-none font-semibold">
                  {personen}
                </output>
                <button type="button" aria-label="Eine Person mehr" disabled={personen >= 80} onClick={() => setPersonen(personen + 1)} className={`${chip(false)} w-12 text-2xl`}>
                  +
                </button>
              </div>
            </div>

            <fieldset>
              <legend className="mb-3 text-xl font-bold">Tag</legend>
              <div className="grid grid-cols-4 gap-1.5 xs:grid-cols-5 sm:grid-cols-7 sm:gap-2">
                {tage.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    disabled={!t.frei}
                    aria-pressed={t.id === tagId}
                    aria-label={t.ruhetag ? `${t.lang}, Ruhetag` : t.lang}
                    onClick={() => setTagId(t.id)}
                    className={`${chip(t.id === tagId)} py-2 leading-tight`}
                  >
                    <span className="block text-base font-medium">{t.kurz}</span>
                    <span className="block font-display text-3xl leading-none font-semibold">{t.zahl}</span>
                    <span className="block text-base font-medium">{t.ruhetag ? 'Ruhetag' : t.monat}</span>
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-3 text-xl font-bold">Uhrzeit</legend>
              <div className="space-y-3">
                {[
                  ['Mittags', tag.mittag],
                  ['Abends', tag.abend],
                ].map(
                  ([titel, zeiten]) =>
                    zeiten.length > 0 && (
                      <div key={titel} className="sm:flex sm:items-start sm:gap-4">
                        <span className="mb-1.5 block w-20 shrink-0 sm:mb-0 sm:pt-3">{titel}</span>
                        <div className="grid grow grid-cols-4 gap-1.5 sm:grid-cols-[repeat(auto-fill,minmax(4.5rem,1fr))] sm:gap-2">
                          {zeiten.map((m) => (
                            <button key={m} type="button" aria-pressed={m === zeit} onClick={() => setZeit(m)} className={`${chip(m === zeit)} tabular-nums`}>
                              {uhr(m)}
                            </button>
                          ))}
                        </div>
                      </div>
                    ),
                )}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-3 text-xl font-bold">Platzwunsch</legend>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {['', ...raeume.map((r) => r.id)].map((r) => (
                  <button key={r || 'egal'} type="button" aria-pressed={raum === r} onClick={() => setRaum(r)} className={`${chip(raum === r)} px-4!`}>
                    {r || 'Egal'}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-2 text-xl font-bold">Gleich vorbestellen</legend>
              {extrasListe.map(([id, t]) => (
                <label key={id} className="flex min-h-12 cursor-pointer items-center gap-3">
                  <input
                    type="checkbox"
                    checked={!!extras[id]}
                    onChange={(e) => setExtras({ ...extras, [id]: e.target.checked })}
                    className="size-6 shrink-0 accent-licht"
                  />
                  {t}
                </label>
              ))}
            </fieldset>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="font-bold">
                Name
                <input
                  id="r-name"
                  autoComplete="name"
                  value={name}
                  aria-invalid={fehler}
                  aria-describedby={fehler ? 'r-fehler' : undefined}
                  onChange={(e) => {
                    setName(e.target.value)
                    setFehler(false)
                  }}
                  className={`${feld} h-13 font-normal`}
                />
                {fehler && (
                  <span id="r-fehler" role="alert" className="mt-1.5 block text-licht">
                    Bitte tragen Sie Ihren Namen ein.
                  </span>
                )}
              </label>
              <label className="font-bold">
                Telefon für Rückfragen
                <input type="tel" autoComplete="tel" value={telefon} onChange={(e) => setTelefon(e.target.value)} className={`${feld} h-13 font-normal`} />
              </label>
              <label className="font-bold sm:col-span-2">
                Nachricht
                <textarea
                  rows="3"
                  value={notiz}
                  onChange={(e) => setNotiz(e.target.value)}
                  placeholder="Kinderstuhl, Geburtstag, Allergien"
                  className={`${feld} py-3 font-normal`}
                />
              </label>
            </div>
          </div>

          {/* Tischaufsteller, Rahmen wie auf der gedruckten Karte des Hauses */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="[perspective:1100px]">
              <motion.div
                className="origin-bottom bg-white p-4 text-balken shadow-[0_26px_30px_-14px_rgb(0_0_0/0.45)] sm:p-6"
                initial={{ rotateX: -72 }}
                whileInView={{ rotateX: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ type: 'spring', stiffness: 70, damping: 11 }}
              >
                <div className="relative mt-5 rounded-[2rem] border-3 border-gruen px-4 pt-14 pb-8 text-center xs:px-6">
                  <Logo className="absolute -top-8 left-1/2 h-auto w-44 -translate-x-1/2 bg-white px-3 text-gruen xs:w-52" />
                  <p className="text-xl">Reservierungswunsch für</p>
                  <p className="mt-1 font-display text-4xl leading-none font-semibold break-words text-gruen xs:text-5xl">{name.trim() || 'Ihren Namen'}</p>
                  <div className="mt-6 text-xl font-bold">
                    <Wechsel>{tag.lang}</Wechsel>
                    <Wechsel className="font-display text-7xl leading-none font-semibold">{uhr(zeit)}</Wechsel>
                    <Wechsel className="mt-1">{personenText}</Wechsel>
                  </div>
                  <p className="mt-4 min-h-6 text-stein">
                    {[raum, extras.gans && 'ganze Gans', extras.haxe && 'Haxe'].filter(Boolean).join(', ') || 'Platz nach Verfügbarkeit'}
                  </p>
                </div>
              </motion.div>
            </div>
            <button type="submit" className="mt-8 min-h-14 w-full bg-licht px-5 py-2 text-xl font-bold text-balken transition-colors hover:bg-white">
              Anfrage per E-Mail senden
            </button>
            <div aria-live="polite">
              {gesendet && (
                <div className="mt-4 bg-gruen-tief p-5">
                  <p className="font-bold">Fast geschafft: Bitte schicken Sie die E-Mail in Ihrem Mailprogramm noch ab.</p>
                  <p className="mt-2">
                    Es hat sich nichts geöffnet? Kopieren Sie den Text und senden Sie ihn an {haus.email}.
                  </p>
                  <button type="button" onClick={kopieren} className="mt-2 min-h-11 font-bold underline decoration-licht decoration-2 underline-offset-4">
                    {kopiert || 'Text kopieren'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </form>
      </div>
    </section>
  )
}
