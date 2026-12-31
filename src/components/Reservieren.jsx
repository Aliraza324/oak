import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Auf } from './Bild.jsx'
import Logo from './Logo.jsx'
import { haus, raeume } from '../data/haus.js'
import { chip, emailOk, feld, useAnfrage } from '../lib/anfrage.js'
import { Falle, Feld, Meldung } from './Formular.jsx'
import { jetzt, naechsteTage, uhr } from '../lib/zeiten.js'

const extrasListe = [
  ['gans', 'Ganze Gans für 4 Personen'],
  ['haxe', 'Schweinehaxe, dauert sonst ca. 35 Minuten'],
]

const plaetze = raeume.filter((r) => !r.feier)

/** Wert auf der Tischkarte, der beim Ändern weiterrollt. */
function Rolle({ children, className = '' }) {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={children} className="block" initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '-100%' }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}>
          {children}
        </motion.span>
      </AnimatePresence>
    </span>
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
  const [email, setEmail] = useState('')
  const [geprueft, setGeprueft] = useState(false)
  const { status, senden } = useAnfrage()

  // Passt die Wunschzeit nicht zum Tag, gilt die nächstgelegene freie Zeit.
  const alle = [...tag.mittag, ...tag.abend]
  const zeit = alle.reduce((a, b) => (Math.abs(b - wunschzeit) < Math.abs(a - wunschzeit) ? b : a))

  const personenText = personen === 1 ? '1 Person' : `${personen} Personen`
  const fehlerName = !name.trim() && 'Bitte tragen Sie Ihren Namen ein.'
  const fehlerEmail = !emailOk(email) && 'Bitte geben Sie eine gültige E-Mail-Adresse ein.'

  function absenden(e) {
    e.preventDefault()
    setGeprueft(true)
    if (fehlerName || fehlerEmail) {
      document.getElementById(fehlerName ? 'r-name' : 'r-email').focus()
      return
    }
    senden({
      website: e.currentTarget.elements.website.value,
      email,
      betreff: `Tischanfrage ${tag.lang}, ${uhr(zeit)} Uhr, ${personenText}`,
      felder: [
        ['Tag', tag.lang],
        ['Uhrzeit', `${uhr(zeit)} Uhr`],
        ['Gäste', personenText],
        ['Platzwunsch', raum || 'egal'],
        ['Vorbestellung', extrasListe.filter(([id]) => extras[id]).map(([, t]) => t.split(', dauert')[0]).join(', ') || 'keine'],
        ['Name', name],
        ['E-Mail', email],
        ['Telefon', telefon || 'keine Angabe'],
        ['Nachricht', notiz || 'keine'],
      ],
    })
  }

  return (
    <section id="reservieren" className="panel abschnitt mt-2 bg-wald text-white lg:mt-3">
      <div className="wrap max-sm:w-[calc(100%-1.5rem)]">
        <div className="grid gap-x-16 gap-y-5 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <h2 className="titel">Ihr Tisch im Eichenwald</h2>
          <p className="max-w-[48ch] text-lg">
            Ihre Anfrage geht direkt an uns. Fest reserviert ist, sobald wir bestätigen. Für heute rufen Sie bitte an:{' '}
            <a href={haus.telLink} className="font-semibold whitespace-nowrap underline decoration-honig decoration-2 underline-offset-4 hover:text-honig">
              {haus.telefon}
            </a>
          </p>
        </div>

        <form noValidate onSubmit={absenden} className="mt-9 grid gap-3 lg:mt-14 lg:grid-cols-[1.7fr_1fr] lg:gap-4">
          <Falle />
          <div className="min-w-0 space-y-8 rounded-karte bg-white p-5 text-wald sm:p-9 lg:p-11">
            <div className="flex items-center justify-between gap-4">
              <span id="r-pers" className="font-display text-xl font-semibold tracking-tight">
                Personen
              </span>
              <div role="group" aria-labelledby="r-pers" className="flex items-center">
                <button type="button" aria-label="Eine Person weniger" disabled={personen <= 1} onClick={() => setPersonen(personen - 1)} className={`${chip(false)} w-11 text-xl`}>
                  −
                </button>
                <output aria-live="polite" className="w-16 text-center font-display text-4xl font-semibold tabular-nums">
                  {personen}
                </output>
                <button type="button" aria-label="Eine Person mehr" disabled={personen >= 20} onClick={() => setPersonen(personen + 1)} className={`${chip(false)} w-11 text-xl`}>
                  +
                </button>
              </div>
            </div>
            <p className="-mt-5">
              Größere Runde oder Feier?{' '}
              <a href="#feiern" className="verweis inline-block py-1">
                Zur Feieranfrage
              </a>
            </p>

            <fieldset>
              <legend className="mb-3 font-display text-xl font-semibold tracking-tight">Tag</legend>
              <div className="grid grid-cols-4 gap-1.5 xs:grid-cols-5 sm:grid-cols-7">
                {tage.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    disabled={!t.frei}
                    aria-pressed={t.id === tagId}
                    aria-label={t.ruhetag ? `${t.lang}, Ruhetag` : t.lang}
                    onClick={() => setTagId(t.id)}
                    className={`${chip(t.id === tagId)} rounded-2xl! px-1! py-2!`}
                  >
                    <span className="block text-sm">{t.kurz}</span>
                    <span className="block font-display text-2xl leading-tight font-semibold">{t.zahl}</span>
                    <span className="block text-sm">{t.ruhetag ? 'Ruhetag' : t.monat}</span>
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-3 font-display text-xl font-semibold tracking-tight">Uhrzeit</legend>
              <div className="space-y-3">
                {[
                  ['Mittags', tag.mittag],
                  ['Abends', tag.abend],
                ].map(
                  ([titel, zeiten]) =>
                    zeiten.length > 0 && (
                      <div key={titel} className="sm:flex sm:items-start sm:gap-4">
                        <span className="mb-1.5 block w-20 shrink-0 sm:mb-0 text-base sm:pt-2.5">{titel}</span>
                        <div className="grid grow grid-cols-4 gap-1.5 sm:grid-cols-[repeat(auto-fill,minmax(4rem,1fr))]">
                          {zeiten.map((m) => (
                            <button key={m} type="button" aria-pressed={m === zeit} onClick={() => setZeit(m)} className={`${chip(m === zeit)} px-1! tabular-nums`}>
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
              <legend className="mb-3 font-display text-xl font-semibold tracking-tight">Platzwunsch</legend>
              <div className="flex flex-wrap gap-1.5">
                {['', ...plaetze.map((r) => r.id)].map((r) => (
                  <button key={r || 'egal'} type="button" aria-pressed={raum === r} onClick={() => setRaum(r)} className={`${chip(raum === r)} px-5!`}>
                    {r || 'Egal'}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-1 font-display text-xl font-semibold tracking-tight">Gleich vorbestellen</legend>
              {extrasListe.map(([id, t]) => (
                <label key={id} className="flex min-h-11 cursor-pointer items-center gap-3">
                  <input
                    type="checkbox"
                    checked={!!extras[id]}
                    onChange={(e) => setExtras({ ...extras, [id]: e.target.checked })}
                    className="size-5 shrink-0 accent-gruen"
                  />
                  {t}
                </label>
              ))}
            </fieldset>

            <div className="grid gap-5 sm:grid-cols-2">
              <Feld id="r-name" label="Name" autoComplete="name" className="sm:col-span-2" value={name} onChange={(e) => setName(e.target.value)} fehler={geprueft && fehlerName} />
              <Feld id="r-email" label="E-Mail" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} fehler={geprueft && fehlerEmail} />
              <Feld id="r-telefon" label="Telefon, freiwillig" type="tel" autoComplete="tel" value={telefon} onChange={(e) => setTelefon(e.target.value)} />
              <label className="font-medium sm:col-span-2">
                Nachricht
                <textarea
                  rows="3"
                  value={notiz}
                  onChange={(e) => setNotiz(e.target.value)}
                  placeholder="Kinderstuhl, Geburtstag, Allergien"
                  className={`${feld} py-3`}
                />
              </label>
            </div>
          </div>

          <div className="lg:sticky lg:top-28 lg:self-start">
            <Auf className="relative rounded-karte bg-honig px-6 py-8 text-wald sm:px-9">
              <Logo className="h-auto w-44" />
              <p className="mt-8">Reservierungswunsch für</p>
              <p className="font-display text-3xl leading-tight font-semibold tracking-tight break-words">{name.trim() || 'Ihren Namen'}</p>
              {/* Abrisskante */}
              <div aria-hidden="true" className="-mx-6 my-7 flex items-center sm:-mx-9">
                <span className="h-7 w-3.5 rounded-r-full bg-wald" />
                <span className="grow border-t-2 border-dashed border-wald/40" />
                <span className="h-7 w-3.5 rounded-l-full bg-wald" />
              </div>
              <Rolle className="text-xl font-medium">{tag.lang}</Rolle>
              <Rolle className="font-display text-[clamp(4.5rem,8vw,7rem)] leading-none font-semibold tracking-[-0.05em] tabular-nums">{uhr(zeit)}</Rolle>
              <Rolle className="mt-1 text-xl font-medium">{personenText}</Rolle>
              <p className="mt-4 min-h-6">
                {[raum, extras.gans && 'ganze Gans', extras.haxe && 'Haxe'].filter(Boolean).join(', ') || 'Platz nach Verfügbarkeit'}
              </p>
            </Auf>
            <button type="submit" disabled={status === 'sendet'} className="knopf mt-3 min-h-16 w-full text-xl lg:mt-4">
              {status === 'sendet' ? 'Wird gesendet' : 'Tisch anfragen'}
            </button>
            <Meldung status={status} aufDunkel />
          </div>
        </form>
      </div>
    </section>
  )
}
