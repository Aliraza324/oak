import Logo from './Logo.jsx'
import { Auf } from './Bild.jsx'
import { haus } from '../data/haus.js'
import { jetzt, kueche, tage, uhr } from '../lib/zeiten.js'

const link = 'inline-block py-1.5 font-medium underline decoration-honig decoration-2 underline-offset-5 hover:text-honig'

export default function Anfahrt() {
  const heute = jetzt().tag
  return (
    <>
      <section id="anfahrt" className="abschnitt pt-0!">
        <div className="wrap grid gap-3 lg:grid-cols-[1.35fr_1fr] lg:gap-4">
          <Auf className="flex flex-col justify-between gap-14 rounded-karte bg-gruen p-6 text-white max-xs:p-5 sm:p-9 lg:p-12">
            <div>
              <h2 className="titel">Salzdahlumer Straße 313</h2>
              <p className="mt-5 text-xl">{haus.ort}</p>
            </div>
            <div className="flex gap-2 xs:gap-2.5">
              <a href={haus.route} target="_blank" rel="noreferrer" className="knopf knopf-honig max-xs:grow max-xs:justify-center max-xs:px-2 max-xs:text-[0.95rem] whitespace-nowrap">
                Route planen
              </a>
              <a href={haus.telLink} className="inline-flex min-h-13 items-center rounded-full px-6 max-xs:grow max-xs:justify-center max-xs:px-2 max-xs:text-[0.95rem] whitespace-nowrap font-semibold ring-1 ring-white/60 transition-colors duration-200 hover:bg-white hover:text-wald">
                {haus.telefon}
              </a>
            </div>
          </Auf>
          <Auf className="rounded-karte bg-white p-6 sm:p-9">
            <h3 className="text-3xl">Küchenzeiten</h3>
            <dl className="mt-5">
              {[1, 2, 3, 4, 5, 6, 0].map((t) => (
                <div key={t} className={`flex flex-wrap justify-between gap-x-4 rounded-full px-4 py-2 max-xs:rounded-2xl ${t === heute ? 'bg-honig font-semibold' : ''}`}>
                  <dt>
                    {tage[t]}
                    {t === heute && <span className="sr-only"> (heute)</span>}
                  </dt>
                  <dd className="tabular-nums">{kueche[t].length ? kueche[t].map(([a, b]) => `${uhr(a)}–${uhr(b)}`).join(' und ') : 'Ruhetag'}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 px-4 text-stein">An Feiertagen fragen Sie bitte telefonisch nach.</p>
          </Auf>
        </div>
      </section>

      <footer className="panel mb-2 bg-wald px-5 pt-14 pb-8 text-white sm:px-10 lg:mb-3 lg:px-14 lg:pt-20">
        <ul className="flex flex-wrap gap-x-8 gap-y-1 text-lg">
          <li><a className={link} href={`mailto:${haus.email}`}>{haus.email}</a></li>
          <li><a className={link} href={haus.instagram} target="_blank" rel="noreferrer">Instagram</a></li>
          <li><a className={link} href={haus.facebook} target="_blank" rel="noreferrer">Facebook</a></li>
          <li><a className={link} href={`${haus.original}#impressum`} target="_blank" rel="noreferrer">Impressum</a></li>
          <li><a className={link} href={`${haus.original}Datenschutz.html`} target="_blank" rel="noreferrer">Datenschutz</a></li>
        </ul>
        <Logo className="mt-14 h-auto w-full lg:mt-20" />
        <p className="mt-10 text-base text-white/75">
          Designkonzept, nicht die offizielle Website. Logo, Fotos und Speisekarte gehören dem Gasthaus Zum Eichenwald.
        </p>
      </footer>
    </>
  )
}
