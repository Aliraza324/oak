import { useState } from 'react'
import { MotionConfig } from 'motion/react'
import Kopf from './components/Kopf.jsx'
import Fassade from './components/Fassade.jsx'
import Saison from './components/Saison.jsx'
import Karte from './components/Karte.jsx'
import Raeume from './components/Raeume.jsx'
import Feiern from './components/Feiern.jsx'
import Reservieren from './components/Reservieren.jsx'
import Geschichte from './components/Geschichte.jsx'
import Anfahrt from './components/Anfahrt.jsx'

export default function App() {
  const [kategorie, setKategorie] = useState('schnitzel')
  const [raum, setRaum] = useState('')
  const [extras, setExtras] = useState({})

  return (
    <MotionConfig reducedMotion="user">
      <Kopf />
      <main>
        <Fassade />
        <Saison onGans={() => setExtras((e) => ({ ...e, gans: true }))} onKarte={() => setKategorie('saison')} />
        <Karte aktiv={kategorie} setAktiv={setKategorie} />
        <Raeume onRaum={setRaum} />
        <Feiern />
        <Reservieren raum={raum} setRaum={setRaum} extras={extras} setExtras={setExtras} />
        <Geschichte />
      </main>
      <Anfahrt />
    </MotionConfig>
  )
}
