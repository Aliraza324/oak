import Logo from './Logo.jsx'
import { haus } from '../data/haus.js'
import { jetzt, kueche, tage, uhr } from '../lib/zeiten.js'

const link = 'inline-block py-1.5 underline decoration-licht decoration-2 underline-offset-4 hover:text-licht'

export default function Anfahrt() {
  const heute = jetzt().tag
  return (
    <>
      <section id="anfahrt" className="border-t-[13px] border-balken bg-white py-16 lg:py-28">
        <div className="wrap grid gap-x-16 gap-y-12 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <h2 className="titel text-gruen">Salzdahlumer Straße 313</h2>
            <p className="mt-4 text-2xl">{haus.ort}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={haus.route} target="_blank" rel="noreferrer" className="flex h-13 items-center bg-gruen px-6 text-xl font-bold text-white transition-colors hover:bg-gruen-tief">
                Route planen
              </a>
              <a href={haus.telLink} className="flex h-13 items-center border-3 border-balken px-6 text-xl font-bold transition-colors hover:bg-balken hover:text-white">
                {haus.telefon}
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-4xl">Küchenzeiten</h3>
            <dl className="mt-4">
              {[1, 2, 3, 4, 5, 6, 0].map((t) => (
                <div key={t} className={`flex flex-wrap justify-between gap-x-4 border-t border-balken/25 px-3 py-2.5 ${t === heute ? 'bg-licht font-bold' : ''}`}>
                  <dt>
                    {tage[t]}
                    {t === heute && <span className="sr-only"> (heute)</span>}
                  </dt>
                  <dd className="tabular-nums">
                    {kueche[t].length ? kueche[t].map(([a, b]) => `${uhr(a)}–${uhr(b)}`).join(' und ') : 'Ruhetag'}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 px-3 text-stein">An Feiertagen fragen Sie bitte telefonisch nach.</p>
          </div>
        </div>
      </section>

      <footer className="bg-balken py-12 text-putz lg:py-16">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
            <Logo className="h-auto w-full max-w-xs text-putz sm:max-w-md" />
            <ul className="flex flex-wrap gap-x-7 font-bold">
              <li><a className={link} href={`mailto:${haus.email}`}>{haus.email}</a></li>
              <li><a className={link} href={haus.instagram} target="_blank" rel="noreferrer">Instagram</a></li>
              <li><a className={link} href={haus.facebook} target="_blank" rel="noreferrer">Facebook</a></li>
              <li><a className={link} href={`${haus.original}#impressum`} target="_blank" rel="noreferrer">Impressum</a></li>
              <li><a className={link} href={`${haus.original}Datenschutz.html`} target="_blank" rel="noreferrer">Datenschutz</a></li>
            </ul>
          </div>
          <p className="mt-10 border-t border-putz/25 pt-5 text-putz/80">
            Designkonzept, nicht die offizielle Website. Logo, Fotos und Speisekarte gehören dem Gasthaus Zum Eichenwald.
          </p>
        </div>
      </footer>
    </>
  )
}
