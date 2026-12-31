// Küchenzeiten in Minuten seit Mitternacht. Index = Wochentag (0 = Sonntag).
const mittag = [11 * 60, 14 * 60]
const abend = [17 * 60, 21 * 60]
export const kueche = [
  [mittag, [17 * 60, 20 * 60]],
  [],
  [mittag, abend],
  [mittag, abend],
  [mittag, abend],
  [mittag, abend],
  [mittag, abend],
]

export const tage = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag']
const monate = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember']

export const uhr = (m) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`

/** Aktuelle Zeit in Braunschweig, egal wo der Gast gerade ist. */
export function jetzt() {
  const teile = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Berlin',
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      hourCycle: 'h23',
    })
      .formatToParts(new Date())
      .map((t) => [t.type, Number(t.value)]),
  )
  const datum = new Date(Date.UTC(teile.year, teile.month - 1, teile.day, 12))
  return { datum, tag: datum.getUTCDay(), minuten: teile.hour * 60 + teile.minute }
}

export function kuechenStatus({ tag, minuten }) {
  const offen = kueche[tag].find(([von, bis]) => minuten >= von && minuten < bis)
  if (offen) return { offen: true, text: `Küche geöffnet bis ${uhr(offen[1])} Uhr` }
  const spaeter = kueche[tag].find(([von]) => minuten < von)
  if (spaeter) return { offen: false, text: `Küche öffnet heute um ${uhr(spaeter[0])} Uhr` }
  let i = 1
  while (!kueche[(tag + i) % 7].length) i++
  const wann = i === 1 ? 'morgen' : `am ${tage[(tag + i) % 7]}`
  return { offen: false, text: `Küche öffnet ${wann} um ${uhr(kueche[(tag + i) % 7][0][0])} Uhr` }
}

/** Die nächsten 14 Tage mit buchbaren Zeiten im Halbstundentakt. */
export function naechsteTage({ datum, minuten }, anzahl = 14) {
  return Array.from({ length: anzahl }, (_, i) => {
    const d = new Date(datum.getTime() + i * 864e5)
    const wt = d.getUTCDay()
    const zeiten = kueche[wt].map(([von, bis]) => {
      const liste = []
      for (let m = von; m <= bis - 30; m += 30) if (i > 0 || m > minuten + 60) liste.push(m)
      return liste
    })
    return {
      id: d.toISOString().slice(0, 10),
      kurz: i === 0 ? 'Heute' : tage[wt].slice(0, 2),
      zahl: d.getUTCDate(),
      monat: monate[d.getUTCMonth()].slice(0, 3),
      lang: `${tage[wt]}, ${d.getUTCDate()}. ${monate[d.getUTCMonth()]}`,
      ruhetag: !kueche[wt].length,
      mittag: zeiten[0] ?? [],
      abend: zeiten[1] ?? [],
      frei: zeiten.some((z) => z.length),
    }
  })
}
