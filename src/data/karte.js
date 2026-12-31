// Quelle: Speisen-, Getränke-, Saison- und Kinderkarte 2026 (PDF) von zum-eichenwald.com
// g(Name, Beschreibung, Preis | [[Variante, Preis], ...], Extras)
const g = (name, text, preis, extra = {}) => ({
  name,
  text,
  preise: Array.isArray(preis) ? preis : [['', preis]],
  ...extra,
})
const veg = { veg: true }
const auchVeg = { auchVeg: true }

export const karte = [
  {
    id: 'saison',
    titel: 'Saison',
    bild: 'pfifferlinge',
    alt: 'Gebratene Pfifferlinge mit Speck und Salat auf einem Holzbrett',
    gruppen: [
      ['Braunkohl', [
        g('Braunkohl mit frischer Bregenwurst', 'dazu Bauchfleisch und Salzkartoffeln', 19.5),
        g('Braunkohl mit geräucherter Bregenwurst', 'dazu Kasseler und Salzkartoffeln', 19.5),
        g('Braunkohl mit Krakauer', 'dazu Kasseler und Salzkartoffeln', 19.5),
        g('Braunkohl satt', 'mit allen gewünschten Beilagen', 29),
      ]],
      ['Ente und Gans', [
        g('Halbe Ente', 'mit Apfelrotkohl und Klößen', 33),
        g('Entenkeule', 'mit Apfelrotkohl und Klößen', [['eine Keule', 18], ['zwei Keulen', 31]]),
        g('Gänsebrust', 'mit Apfelrotkohl und Klößen', 46.5),
        g('Gänsekeule', 'mit Apfelrotkohl und Klößen', [['eine Keule', 28], ['zwei Keulen', 56]]),
        g('Ganze Gans für 4 Personen', 'mit Apfelrotkohl und Klößen, nur auf Vorbestellung', 194),
      ]],
      ['Wild', [
        g('Hirschbraten aus der Keule', 'mit Pfifferlingen, Apfelrotkohl, Preiselbeerfrucht und Kroketten', 33.5),
        g('Wildschweinbraten aus der Keule', 'mit Pfifferlingen, Rosenkohl, Preiselbeerfrucht und Kroketten', 31.5),
        g('Wildpfanne „Köhler Liesel“', 'Hirsch- und Wildschweinbraten mit Pfifferlingen, Rotkohl, Rosenkohl, Preiselbeerfrucht und Kroketten', 35),
        g('Wildgulasch', 'mit Pfifferlingen, Champignons, Apfelrotkohl, Preiselbeerfrucht und Klößen', 31.5),
      ]],
    ],
  },
  {
    id: 'schnitzel',
    titel: 'Schnitzel und Haxe',
    bild: 'haxe',
    alt: 'Gegrillte Schweinehaxe auf Sauerkraut',
    gruppen: [
      ['Vom Schwein oder vegetarisch', [
        g('Schnitzel Wiener Art', 'mit Pfannengemüse und Bratkartoffeln', 24, auchVeg),
        g('Jägerschnitzel', 'mit Champignon-Rahmsauce und Pommes frites', 24, auchVeg),
        g('Zwiebelschnitzel', 'mit geschmorten Zwiebelstreifen und Bratkartoffeln', 25, auchVeg),
        g('Paprikaschnitzel', 'mit hausgemachter Paprikasauce und Pommes frites', 25, auchVeg),
        g('Schnitzelpfanne', 'vier kleine Schnitzel mit Jägersauce, Paprikasauce, Pfeffersauce und einem Spiegelei, dazu Pommes frites', 24, auchVeg),
      ]],
      ['Vom Schwein', [
        g('Gegrillte Schweinehaxe, ca. 1,5 kg', 'dazu Sauerkraut und Salzkartoffeln, Zubereitung ca. 35 Minuten', 25),
        g('Cordon bleu', 'gefüllt mit Schinken und Käse, dazu Pfannengemüse und Pommes frites', 30),
        g('Schweinelendchen', 'in Champignon-Rahmsauce, dazu Kroketten und Salat', 30),
      ]],
    ],
  },
  {
    id: 'grill',
    titel: 'Grill und Steaks',
    bild: 'speisekarte',
    alt: 'Ledereinband der Speisekarte mit geprägtem Schriftzug',
    gruppen: [
      ['Grillspezialitäten', [
        g('Filetpfanne nach Art des Hauses', 'Rinderfilet, Schweinefilet und Hähnchenbrust mit Pfannengemüse, Bratkartoffeln und Champignon-Rahmsauce, in der Pfanne serviert', 35),
        g('Schweinefiletspieß „Tessin“', 'vier Medaillons mit Käse überbacken, dazu Preiselbeeren, Kroketten und Salat', 33),
        g('Hähnchenbrustfiletsteak', 'mit gebackenem Pfirsich, dazu Reis und Currysauce', 27),
        g('Grillteller „Eichenwald“', 'Rinderfiletsteak, Schweinenackensteak, Nürnberger Würstchen, dazu Krautsalat, hausgemachte Kräuterbutter und Pommes frites', 35),
        g('Mascheroder „Mosaik“', 'Rinderfiletmedaillon und zwei Medaillons vom Schweinefilet, dazu Champignons, Butterbohnen und Bratkartoffeln', 36),
        g('Holzfällersteak', 'zwei Schweinenackensteaks mit gebratenen Zwiebeln und Bratkartoffeln', 22),
      ]],
      ['Vom argentinischen Angusrind, mit Steakbrot', [
        g('Rinderfilet', '', [['200 g', 45], ['300 g', 65]]),
        g('Rumpsteak', '', [['200 g', 35], ['300 g', 50]]),
      ]],
      ['Saucen und Beilagen', [
        g('Rahmsauce', 'Pfeffer, Champignon oder Kräuter', 4),
        g('Extra Steakbrot oder hausgemachte Kräuterbutter', '', 4),
        g('Kroketten, Pommes frites oder Bratkartoffeln', '', 5),
        g('Pfannengemüse, Butterbohnen oder Champignons', '', 6),
        g('Speckbohnen oder geschmorte Zwiebeln', '', 6.5),
        g('Folienkartoffel', 'mit Kräuter-Rahmsauce', 8.5),
      ]],
    ],
  },
  {
    id: 'fisch',
    titel: 'Fisch und Bratkartoffeln',
    bild: 'tafel',
    alt: 'Eingedeckter Tisch mit Stoffserviette und Tasse',
    gruppen: [
      ['Fisch', [
        g('Matjesfilets', 'mit Butterbohnen und Bratkartoffeln', 18.5),
        g('Heringstopf nach Hausfrauenart', 'mit Apfel, Zwiebel und Gurke in Sahnesauce, dazu Drillinge und Speckstippe', 19),
        g('Rotbarschfilet', 'in Butter gebraten, dazu Salzkartoffeln und Salat', 25),
        g('Kabeljaufilet', 'knusprig gebraten, auf Senfsauce, dazu Bratkartoffeln', 29.5),
      ]],
      ['Zu den Bratkartoffeln', [
        g('Drei Spiegeleier', 'mit Gewürzgurke', 11.5),
        g('Leberkäse', 'mit zwei Spiegeleiern und Gewürzgurke', 17.5),
        g('Hausgemachtes Sauerfleisch', 'mit hausgemachter Remouladensauce und Gewürzgurke', 19.5),
        g('Bauernfrühstück', 'Kartoffelomelett mit Schinken und Zwiebeln, dazu Gewürzgurke', 14.5),
      ]],
    ],
  },
  {
    id: 'klein',
    titel: 'Vorweg und kleiner Hunger',
    bild: 'speisekarte',
    alt: 'Ledereinband der Speisekarte mit geprägtem Schriftzug',
    gruppen: [
      ['Vorspeisen und Suppen', [
        g('Weinbergschnecken', 'in Kräuterbutter, dazu Toastbrot', 15.9),
        g('Riesengarnelen', 'in Kräuterbutter, dazu Baguette', 19.5),
        g('Hochzeitssuppe', 'mit Einlage', 6.9),
        g('Tomatensuppe', 'mit Sahnehaube', 7.5),
      ]],
      ['Kleinigkeiten', [
        g('Currywurst', 'mit Brot', 9),
        g('Hawaiitoast', 'mit Kochschinken, Ananas und Käse', 9.5),
        g('Krösschen', 'kleines Schweineschnitzel mit zwei Spiegeleiern, dazu Toast', 15),
        g('Damentoast', 'kleines Schweineschnitzel mit Champignon-Rahmsauce, dazu Toast', 15),
        g('Ofenkartoffel', 'mit Salat und Kräuterrahm', [['', 11.5], ['dazu Lachs', 11, '+'], ['dazu Hähnchenbrust', 16, '+']]),
      ]],
    ],
  },
  {
    id: 'vegetarisch',
    titel: 'Salate und Vegetarisches',
    bild: 'salat',
    alt: 'Großer Salatteller mit Hirtenkäse, Tomaten und Oliven',
    gruppen: [
      ['Vegetarisch', [
        g('Gebackener Camembert', 'mit Preiselbeeren, Toast und Salat', 13, veg),
        g('Spinat-Champignonpfanne', 'mit Gorgonzola-Sauce und Rösti', 18.5, veg),
        g('Pasta', '', [['mit mediterranem Gemüse', 16.5], ['mit Waldpilzen', 23.5]], veg),
        g('Gebackener Hirtenkäse', 'mit Tomaten und Zwiebeln, dazu Baguette', 15, veg),
      ]],
      ['Salate', [
        g('Großer Salatteller', 'mit Tomaten, Zwiebeln, Hirtenkäse, Croutons, Ei, Grana Padano und Kerne-Mix, dazu Pizzabrot. Mit Sylter- oder Honig-Senf-Dressing', [
          ['', 11.5],
          ['dazu Thunfisch', 9, '+'],
          ['dazu Ziegenkäse', 11.5, '+'],
          ['dazu Hähnchenbrust', 16, '+'],
          ['dazu Rinderfilet', 25, '+'],
        ]),
        g('Gemischter Salat', 'mit Sylter- oder Honig-Senf-Dressing', 5),
        g('Gurkensalat oder Tomatensalat', '', 5),
      ]],
    ],
  },
  {
    id: 'dessert',
    titel: 'Dessert',
    bild: 'tafel',
    alt: 'Eingedeckter Tisch mit Stoffserviette und Tasse',
    gruppen: [
      ['Süßes', [
        g('Apfelstrudel', 'mit Vanilleeis und Sahne', 8.5),
        g('Schokoladensoufflé', 'mit flüssigem Kern auf Himbeerpüree, dazu Vanilleeis und Sahne', 9),
        g('Haselnuss-Schoko-Trüffel', 'mit roter Grütze und Sahne', 8),
        g('Eiskaffee', 'Filterkaffee mit Vanilleeis und Sahne', 5.9),
      ]],
      ['Eisbecher', [
        g('Gemischtes Eis', 'drei Kugeln nach Wahl', [['ohne Sahne', 5.1], ['mit Sahne', 5.6]]),
        g('Coupe Dänemark', 'Vanilleeis mit Sahne und Schokoladensauce', 6.5),
        g('Schwedenbecher', 'Vanilleeis mit Sahne, Apfelmus und einem Schuss Eierlikör', 7.5),
        g('Nussbecher', 'Pistazie, Haselnuss und Schokolade mit Walnüssen und Sahne', 6.5),
        g('Vanilleeis mit heißen Früchten', 'mit Sahne, wahlweise Kirschen oder Himbeeren', 7.2),
        g('Bunter Becher', 'zwei Kugeln nach Wahl mit Sahne, Smarties und bunten Streuseln', 4.1),
      ]],
    ],
  },
  {
    id: 'kinder',
    titel: 'Für Kinder',
    bild: 'kinderkarte',
    alt: 'Illustrierte Kinderkarte mit Eule, Eichhörnchen und Kindern zum Ausmalen',
    quer: true,
    gruppen: [
      ['Kinderkarte', [
        g('Zwei kleine Schweinefilets', 'in Rahmsauce mit Champignons, dazu Mischgemüse und Pommes frites', 7.5),
        g('Kleines Hähnchenschnitzel', 'mit Pommes frites', 7),
        g('Drei Nürnberger Würstchen', 'mit Pommes frites', 5.5),
        g('Drei Fischstäbchen', 'mit Pommes frites', 6),
        g('Nudeln mit Tomatensauce', '', 4),
      ]],
    ],
  },
  {
    id: 'getraenke',
    titel: 'Vom Fass und mehr',
    bild: 'zapfhahn',
    alt: 'Grüne Zapfsäule aus Keramik am Tresen',
    gruppen: [
      ['Biere vom Fass', [
        g('Wolters Pilsener', '', [['0,2 l', 2.7], ['0,3 l', 3.8], ['0,5 l', 5.3]]),
        g('Duckstein', '', [['0,2 l', 2.7], ['0,3 l', 3.8], ['0,5 l', 5.3]]),
        g('Maisel’s Weisse', '', [['0,3 l', 3.8], ['0,5 l', 5.3]]),
        g('Bayreuther Hell', '', [['0,25 l', 2.9], ['0,5 l', 5.3]]),
      ]],
      ['Alkoholfrei', [
        g('Bad Harzburger Mineralwasser', '', [['0,25 l', 2.7], ['0,75 l', 7]]),
        g('Cola, Fanta, Sprite, Spezi', '', [['0,2 l', 2.9], ['0,4 l', 4.5]]),
        g('Apfelsaft oder Orangensaft', '', [['0,2 l', 2.9]]),
        g('Wolters alkoholfrei', '', [['0,33 l', 3.8]]),
        g('Kaffee', '', [['Tasse', 2.6], ['Kännchen', 4.5]]),
      ]],
      ['Zum Aufwärmen und Anstoßen', [
        g('Glühwein', '', 4),
        g('Grog vom Rum', '', 5),
        g('Aperol Spritz', '', 7.5),
        g('Sekt', '', [['0,1 l', 4]]),
      ]],
    ],
  },
]

export const pdfs = [
  ['Speisen', '/karten/speisen.pdf'],
  ['Getränke und Wein', '/karten/getraenke.pdf'],
  ['Saison', '/karten/saisonkarte.pdf'],
  ['Kinder', '/karten/kinderkarte.pdf'],
]

const euro = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' })
export const preis = (n) => euro.format(n)
