import process from 'node:process'

// Vercel Function: nimmt Tisch- und Feieranfragen an und schickt sie über Resend an das Haus.
// Ohne die drei Umgebungsvariablen läuft die Seite als Demo und verschickt nichts.
const antwort = (status, daten) => Response.json(daten, { status })
const zeile = (wert, max) => String(wert ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, max)

export async function POST(request) {
  let daten
  try {
    daten = await request.json()
  } catch {
    return antwort(400, { grund: 'ungueltig' })
  }
  // Unsichtbares Feld: Menschen lassen es leer, Bots füllen es aus.
  if (daten?.website) return antwort(200, { ok: true })

  const email = zeile(daten?.email, 200)
  const betreff = zeile(daten?.betreff, 200)
  const felder = Array.isArray(daten?.felder) ? daten.felder.slice(0, 15) : []
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !betreff || !felder.length || !felder.every(Array.isArray)) {
    return antwort(400, { grund: 'ungueltig' })
  }

  const { RESEND_API_KEY, ANFRAGE_AN, ANFRAGE_VON } = process.env
  if (!RESEND_API_KEY || !ANFRAGE_AN || !ANFRAGE_VON) return antwort(503, { grund: 'demo' })

  const text = felder.map(([name, wert]) => `${zeile(name, 60)}: ${String(wert ?? '').trim().slice(0, 2000)}`).join('\n')
  try {
    const mail = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: ANFRAGE_VON, to: [ANFRAGE_AN], reply_to: email, subject: betreff, text }),
    })
    if (!mail.ok) throw new Error(`Resend ${mail.status}`)
    return antwort(200, { ok: true })
  } catch (fehler) {
    console.error(fehler)
    return antwort(502, { grund: 'versand' })
  }
}
