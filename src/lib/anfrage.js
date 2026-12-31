import { useState } from 'react'

export const chip = (an) =>
  `min-h-11 rounded-full px-3 py-1 text-base font-medium leading-tight transition-colors duration-200 disabled:bg-transparent disabled:text-stein/70 ${
    an ? 'bg-gruen text-white' : 'bg-nebel text-wald enabled:hover:bg-rosa'
  }`
export const feld =
  'mt-1.5 w-full rounded-2xl border border-rand bg-white px-4 font-normal text-wald placeholder:text-stein aria-invalid:border-fehler aria-invalid:bg-rosa-hell'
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
