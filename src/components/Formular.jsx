import { feld } from '../lib/anfrage.js'
import { haus } from '../data/haus.js'

export function Feld({ id, label, fehler, className = '', ...input }) {
  return (
    <label className={`font-medium ${className}`}>
      {label}
      <input id={id} aria-invalid={!!fehler} aria-describedby={fehler ? `${id}-fehler` : undefined} className={`${feld} h-13`} {...input} />
      {fehler && (
        <span id={`${id}-fehler`} role="alert" className="mt-1.5 block text-base text-fehler">
          {fehler}
        </span>
      )}
    </label>
  )
}

/** Für Bots sichtbar, für Menschen nicht. */
export function Falle() {
  return (
    <div className="hidden" aria-hidden="true">
      <input name="website" tabIndex={-1} autoComplete="off" />
    </div>
  )
}

const texte = {
  ok: ['Ihre Anfrage ist bei uns.', 'Wir melden uns mit einer Bestätigung. Erst dann ist der Termin fest.'],
  demo: ['So sieht es nach dem Absenden aus.', 'Diese Seite ist eine Demo und hat nichts verschickt. Auf der fertigen Website geht die Anfrage direkt an den Eichenwald.'],
  fehler: ['Die Anfrage konnte nicht gesendet werden.', 'Ihre Angaben sind noch da. Versuchen Sie es erneut oder rufen Sie an:'],
}

export function Meldung({ status, aufDunkel = false }) {
  const t = texte[status]
  return (
    <div aria-live="polite">
      {t && (
        <div className={`mt-4 rounded-3xl p-6 text-white ${aufDunkel ? 'bg-wald-hell' : 'bg-wald'}`}>
          <p className="font-display text-xl font-semibold">{t[0]}</p>
          <p className="mt-1">
            {t[1]}{' '}
            {status === 'fehler' && (
              <a href={haus.telLink} className="font-semibold whitespace-nowrap underline decoration-honig decoration-2 underline-offset-4">
                {haus.telefon}
              </a>
            )}
          </p>
        </div>
      )}
    </div>
  )
}
