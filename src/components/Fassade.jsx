import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { Bild, Laeden } from './Fenster.jsx'
import { Rosette, Strebe } from './Schmuck.jsx'
import { jetzt, kuechenStatus } from '../lib/zeiten.js'
import { haus } from '../data/haus.js'

function Scheibe({ delay, className, ...bild }) {
  return (
    <div className={`relative overflow-hidden bg-balken-hell ${className}`}>
      <Bild eager {...bild} />
      <Laeden offen delay={delay} />
    </div>
  )
}

function Gefach({ form, className }) {
  return (
    <motion.div
      className={`bg-putz ${className}`}
      initial={{ clipPath: 'inset(100% 0 0 0)' }}
      animate={{ clipPath: 'inset(0% 0 0 0)' }}
      transition={{ duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <Strebe form={form} />
    </motion.div>
  )
}

export default function Fassade() {
  const [status, setStatus] = useState(() => kuechenStatus(jetzt()))
  useEffect(() => {
    const id = setInterval(() => setStatus(kuechenStatus(jetzt())), 30_000)
    return () => clearInterval(id)
  }, [])

  return (
    <section id="start" className="overflow-hidden">
      {/* Das Balkenwerk ist der dunkle Grund, die Gefache liegen als Felder darin. */}
      <motion.div
        className="grid grid-cols-6 gap-[10px] bg-balken pb-[10px] lg:h-[calc(100svh-5.2rem)] lg:max-h-[62rem] lg:min-h-[41rem] lg:grid-cols-12 lg:grid-rows-[1.5fr_auto_1fr] lg:gap-[13px] lg:pb-[13px]"
        initial={{ clipPath: 'inset(100% 0 0 0)' }}
        animate={{ clipPath: 'inset(0% 0 0 0)' }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <Gefach form="/" className="hidden lg:block" />
        <div className="col-span-6 flex flex-col justify-center bg-putz px-4 py-8 xs:px-6 sm:px-10 lg:py-4 xl:px-14">
          <h1 className="text-[clamp(3rem,1.2rem+9vw,6.5rem)] text-gruen lg:text-[clamp(3.6rem,min(6.2vw,10.4vh),7.5rem)]">
            Haxe, Schnitzel und Wolters vom Fass
          </h1>
          <p className="mt-4 max-w-[34ch] text-xl lg:mt-5 lg:text-[1.35rem]">
            Gutbürgerliche Küche im Fachwerkhaus in Mascherode. Seit 1951 in Familienbesitz.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#reservieren" className="flex h-13 items-center bg-gruen px-6 text-xl font-bold text-white transition-colors hover:bg-gruen-tief">
              Tisch anfragen
            </a>
            <a href="#karte" className="flex h-13 items-center border-3 border-balken px-6 text-xl font-bold transition-colors hover:bg-balken hover:text-white">
              Karte lesen
            </a>
          </div>
        </div>
        <Scheibe
          name="haxe"
          alt="Gegrillte Schweinehaxe auf Sauerkraut, serviert auf einem Holzbrett"
          sizes="(min-width: 1024px) 42vw, 100vw"
          delay={0.7}
          className="col-span-6 aspect-[3/2] lg:col-span-5 lg:aspect-auto"
        />

        <p className="col-span-full flex items-center justify-center gap-4 px-4 py-2 text-center font-display text-xl leading-tight font-medium text-[#e8cfa4] xs:text-2xl lg:justify-between lg:px-8 lg:py-1 lg:text-[clamp(1.4rem,2vw,2rem)]">
          <Rosette className="hidden h-8 shrink-0 sm:block" />
          <span>Anno 1883 wird August Kirchhoff hier ganz zum Gastwirt</span>
          <Rosette className="hidden h-8 shrink-0 lg:block" />
          <span className="hidden lg:inline">Familie Frede, Wirtsleute seit 1951</span>
          <Rosette className="hidden h-8 shrink-0 sm:block" />
        </p>

        <Scheibe
          name="zapfhahn"
          alt="Grüne Zapfsäule aus Keramik am Tresen"
          sizes="(min-width: 1024px) 25vw, 66vw"
          pos="55% 30%"
          delay={0.95}
          className="col-span-4 aspect-[4/3] lg:col-span-3 lg:aspect-auto"
        />
        <Gefach form="\" className="col-span-2 lg:order-1 lg:col-span-1" />
        <div className="col-span-6 flex flex-col justify-center gap-3 bg-putz px-4 py-6 xs:px-6 lg:col-span-4 lg:px-8 lg:py-3">
          <p className="flex items-center gap-3 text-xl font-bold">
            <span className={`size-4 shrink-0 rounded-full border-2 border-balken ${status.offen ? 'bg-licht' : 'bg-transparent'}`} />
            {status.text}
          </p>
          <p>
            {haus.strasse}
            <br />
            {haus.ort}
          </p>
          <p>4,4 von 5 Sternen aus 1.143 Google-Bewertungen</p>
        </div>
        <Gefach form="/" className="col-span-2 lg:order-2 lg:col-span-1" />
        <Scheibe
          name="pfifferlinge"
          alt="Gebratene Pfifferlinge mit Speck und Salat"
          sizes="(min-width: 1024px) 25vw, 66vw"
          delay={1.15}
          className="col-span-4 aspect-[4/3] lg:order-1 lg:col-span-3 lg:aspect-auto"
        />
      </motion.div>
    </section>
  )
}
