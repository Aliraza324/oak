import { useState } from 'react'
import { Bild } from './Fenster.jsx'
import { Falle, Feld, Meldung } from './Formular.jsx'
import { emailOk, feld, useAnfrage } from '../lib/anfrage.js'
import { jetzt } from '../lib/zeiten.js'

const anlaesse = ['Hochzeit', 'Geburtstag', 'Firmenfeier', 'Anderer Anlass']
const orte = ['Saal', 'Jagdzimmer', 'Biergarten', 'Noch offen']
const speisen = ['Vorschlag vom Haus', 'Schnitzel', 'Haxe', 'Gans und Ente', 'Wild', 'Braunkohl', 'Fisch', 'Vegetarisch']

const knopf = (an) =>
  `min-h-12 border-2 px-4 font-bold transition-colors ${an ? 'border-licht bg-licht text-balken' : 'border-putz/40 hover:border-licht'}`

function Auswahl({ titel, liste, istAn, onWahl }) {
  return (
    <fieldset>
      <legend className="mb-3 text-xl font-bold">{titel}</legend>
      <div className="flex flex-wrap gap-2">
        {liste.map((x) => (
          <button key={x} type="button" aria-pressed={istAn(x)} onClick={() => onWahl(x)} className={knopf(istAn(x))}>
            {x}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

export default function Feiern() {
  const [anlass, setAnlass] = useState('')
  const [ort, setOrt] = useState('Saal')
  const [menue, setMenue] = useState([])
  const [datum, setDatum] = useState('')
  const [gaeste, setGaeste] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [telefon, setTelefon] = useState('')
  const [notiz, setNotiz] = useState('')
  const [geprueft, setGeprueft] = useState(false)
  const { status, senden } = useAnfrage()
  const [morgen] = useState(() => new Date(jetzt().datum.getTime() + 864e5).toISOString().slice(0, 10))

  const fehler = {
    anlass: !anlass && 'Bitte wählen Sie einen Anlass.',
    'f-datum': (!datum || datum < morgen) && 'Bitte wählen Sie ein Datum ab morgen.',
    'f-gaeste': !(Number.isInteger(Number(gaeste)) && Number(gaeste) >= 1) && 'Bitte geben Sie eine ungefähre Gästezahl ein.',
    'f-name': !name.trim() && 'Bitte tragen Sie Ihren Namen ein.',
    'f-email': !emailOk(email) && 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
  }
  const zeige = (id) => geprueft && fehler[id]

  function absenden(e) {
    e.preventDefault()
    setGeprueft(true)
    const erster = Object.keys(fehler).find((k) => fehler[k])
    if (erster) {
      const ziel = erster === 'anlass' ? document.querySelector('#f-anlass button') : document.getElementById(erster)
      ziel.focus()
      return
    }
    const tag = datum.split('-').reverse().join('.')
    senden({
      website: e.currentTarget.elements.website.value,
      email,
      betreff: `Feieranfrage: ${anlass}, ${tag}, ${gaeste} Gäste`,
      felder: [
        ['Anlass', anlass],
        ['Datum', tag],
        ['Gäste', gaeste],
        ['Ort', ort],
        ['Essen', menue.join(', ') || 'noch offen'],
        ['Name', name],
        ['E-Mail', email],
        ['Telefon', telefon || 'keine Angabe'],
        ['Wünsche', notiz || 'keine'],
      ],
    })
  }

  return (
    <section id="feiern" className="bg-balken py-16 text-putz lg:py-28">
      <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.35fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="titel text-licht">Feiern im Eichenwald</h2>
          <p className="mt-5 max-w-[42ch] text-xl">
            Hochzeit, runder Geburtstag oder Firmenfeier: Sagen Sie uns, was Sie vorhaben. Wir melden uns mit einem Vorschlag.
          </p>
          <div className="mt-8 aspect-[3/2] overflow-hidden">
            <Bild name="tafel" alt="Weiß eingedeckte Tafel mit einer Tasse aus dem Eichenwald" sizes="(min-width: 1024px) 40vw, 100vw" />
          </div>
        </div>

        <form noValidate onSubmit={absenden} className="min-w-0 space-y-9">
          <Falle />
          <div id="f-anlass">
            <Auswahl titel="Anlass" liste={anlaesse} istAn={(x) => x === anlass} onWahl={setAnlass} />
            {zeige('anlass') && (
              <p role="alert" className="mt-2 font-bold text-licht">
                {fehler.anlass}
              </p>
            )}
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <Feld id="f-datum" label="Datum" type="date" min={morgen} value={datum} onChange={(e) => setDatum(e.target.value)} fehler={zeige('f-datum')} />
            <Feld id="f-gaeste" label="Gäste, ungefähr" type="number" inputMode="numeric" min="1" placeholder="z. B. 40" value={gaeste} onChange={(e) => setGaeste(e.target.value)} fehler={zeige('f-gaeste')} />
          </div>
          <Auswahl titel="Ort" liste={orte} istAn={(x) => x === ort} onWahl={setOrt} />
          <Auswahl
            titel="Was soll auf den Tisch? Mehreres möglich"
            liste={speisen}
            istAn={(x) => menue.includes(x)}
            onWahl={(x) => setMenue((m) => (m.includes(x) ? m.filter((y) => y !== x) : [...m, x]))}
          />
          <div className="grid gap-5 sm:grid-cols-2">
            <Feld id="f-name" label="Name" autoComplete="name" className="sm:col-span-2" value={name} onChange={(e) => setName(e.target.value)} fehler={zeige('f-name')} />
            <Feld id="f-email" label="E-Mail" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} fehler={zeige('f-email')} />
            <Feld id="f-telefon" label="Telefon, freiwillig" type="tel" autoComplete="tel" value={telefon} onChange={(e) => setTelefon(e.target.value)} />
            <label className="font-bold sm:col-span-2">
              Weitere Wünsche
              <textarea rows="3" value={notiz} onChange={(e) => setNotiz(e.target.value)} placeholder="Uhrzeit, Sektempfang, Allergien, Kinder" className={`${feld} py-3 font-normal`} />
            </label>
          </div>
          <div>
            <button type="submit" disabled={status === 'sendet'} className="min-h-14 w-full bg-licht px-6 py-2 text-xl font-bold text-balken transition-colors hover:bg-white disabled:opacity-60 sm:w-auto">
              {status === 'sendet' ? 'Wird gesendet' : 'Feier anfragen'}
            </button>
            <Meldung status={status} className="bg-gruen" />
          </div>
        </form>
      </div>
    </section>
  )
}
