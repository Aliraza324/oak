# Zum Eichenwald

Landingpage-Konzept für die Gastwirtschaft Zum Eichenwald in Braunschweig-Mascherode.
React, Vite, Tailwind CSS 4 und Motion.

    npm install
    npm run dev
    npm run build

- `src/data/karte.js`: Speisekarte mit Preisen (Quelle: PDF-Karten 2026 des Hauses)
- `src/data/haus.js`: Kontakt, Räume, Chronik
- `src/lib/zeiten.js`: Küchenzeiten, steuert Status und buchbare Zeiten

## Anfragen verschicken

`api/anfrage.js` ist eine Vercel Function und verschickt über [Resend](https://resend.com).
Dafür in Vercel drei Umgebungsvariablen setzen: `RESEND_API_KEY`, `ANFRAGE_AN` (Empfänger)
und `ANFRAGE_VON` (verifizierter Absender). Ohne sie läuft die Seite als Demo und verschickt nichts.

## Vor dem echten Livegang

`noindex` steht an zwei Stellen: im `<head>` von `index.html` und als Header in `vercel.json`.
