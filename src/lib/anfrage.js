import { useState } from 'react'

export const chip = (an) =>
  `min-h-12 px-2 font-bold transition-colors disabled:text-white/45 disabled:hover:bg-transparent ${
    an ? 'bg-licht text-balken' : 'bg-gruen-tief text-white enabled:hover:bg-balken'
  }`
export const feld = 'mt-1.5 w-full bg-white px-4 text-balken placeholder:text-stein'
export const emailOk = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.trim())

/** status: leer | sendet | ok | demo | fehler */
export function useAnfrage() {
  const [status, setStatus] = useState('leer')
  async function senden(daten) {
    setStatus('sendet')
    try {
      const r = await fetch('/api/anfrage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(daten),
        signal: AbortSignal.timeout(15000),
      })
      const a = await r.json()
      setStatus(a.ok === true ? 'ok' : a.grund === 'demo' ? 'demo' : 'fehler')
    } catch {
      setStatus('fehler')
    }
  }
  return { status, senden }
}
