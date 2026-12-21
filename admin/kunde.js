/* Admin-Dashboard für HERBY Family (seit 17.12.2026): was vom gemeinsamen Dashboard admin/index.html abweicht. Felder erklärt in
   kunden/_vorlage/admin/kunde.js. Niklas am 17.12.: „admin dashboard sollte aber für jeden hub kunden ungefähr gleiche funktion haben,
   mitt kleinen abweichungen wenn nötig“, gewählt „HiLo und HERBY jetzt“.
   Säfte, Preise, Kapitel, Fragen aus „Eure 4 Wochen mit HERBY“ und Ratgeber wie im Test-Hub (hub/produkt-hub.html). Ohne WhatsApp,
   ohne Checks; als Extras „Erinnerungen und Nachschub“ und seit 21.12. der HERBY Club (Upgrade wie bei HiLo, im Hub mit ?club=1). Alle
   Mengen und Anteile sind Beispiele [Annahme]. Das Freitextfeld der Umfrage kommt nie ins Dashboard (es geht laut Hub nicht an Klaviyo) */
window.ADMIN_KUNDE = {
  id: "herby-family",
  name: "HERBY Family",
  hub: "HERBY Guide",
  logo: "bilder/logo.png",
  farbe: "#095577",
  produkte: [
    { id: "chilly-milly", name: "Chilly Milly", kurz: "Chilly Milly", anteil: .27 },
    { id: "hokus-fokus", name: "Hokus Fokus", kurz: "Hokus Fokus", anteil: .25 },
    { id: "mister-big", name: "Mister Big", kurz: "Mister Big", anteil: .2 },
    { id: "oh-la-lax", name: "Oh-Là-Lax", kurz: "Oh-Là-Lax", anteil: .14 },
    { id: "mahlzeit", name: "Mahlzeit!", kurz: "Mahlzeit!", anteil: .14 }
  ],
  /* Kapitel jedes Guides (KAPITEL im Hub) und Meine Bestellungen */
  bereiche: [
    { name: "Überblick", anteil: .88 },
    { name: "Richtig dosieren", anteil: .61 },
    { name: "Fragen und Hilfe", anteil: .27 },
    { name: "Was drin ist", anteil: .33 },
    { name: "Ratgeber", anteil: .24 },
    { name: "Extra", anteil: .29 },
    { name: "Eure 4 Wochen", anteil: .43 },
    { name: "Für euren Alltag", anteil: .26 },
    { name: "Passt dazu", anteil: .21 },
    { name: "Meine Bestellungen", anteil: .32 },
    { name: "HERBY Club", anteil: .37 }
  ],
  einstiege: [["Mails aus Klaviyo", 44], ["Danke-Seite", 19], ["Erinnerung im Kalender", 17], ["Direkt oder Lesezeichen", 20]],
  geraete: [["Handy", 79], ["Desktop", 21]],
  inhalte: {
    titel: "Meistgelesen im Ratgeber", anteil: .16,
    werte: [
      ["Chill mal deine Base! Was helfen kann, damit Abends schneller Ruhe einkehrt", 19, "chilly-milly"],
      ["Volle Konzentration voraus! Tipps & Tricks wie sich Dein Kind besser konzentrieren kann", 16, "hokus-fokus"],
      ["Dein Kind hat keinen Appetit? 10 hilfreiche und natürliche Tipps", 13, "mahlzeit"],
      ["Immer krank in der Kita? So kann Ernährung das Immunsystem unterstützen", 12, "mister-big"],
      ["Verstopfung bei Kindern lösen ohne Medikamente: Effektive Hausmittel und Tipps", 11, "oh-la-lax"],
      ["Keine Kraft mehr? Warum du als Mutter ständig müde bist – und was du dagegen tun kannst", 15],
      ["10 Gesunde Waffel-Rezepte für kleine Genießer", 9, "mahlzeit"]
    ]
  },
  plan: {
    name: "Eure 4 Wochen", kennzahl: "„Eure 4 Wochen“ gestartet", satz: "„Eure 4 Wochen mit HERBY“ gestartet", ereignis: "Familien-Plan erstellt",
    anteil: .36, mitMail: .71, mitMailText: "mit Mails zu den 4 Wochen",
    fragen: [
      { titel: "Worum geht es gerade?", werte: [["Ruhe am Abend", 26], ["Konzentration in Kita und Schule", 22], ["Wählerisch, wenig Gemüse", 17], ["Essen und Appetit", 14], ["Bauch und Toilettengang", 13], ["Herbst und Winter", 8]] },
      { titel: "Wie alt ist das Kind?", sortieren: false, werte: [["unter 2 Jahren", 7], ["2 bis 3 Jahre", 26], ["4 bis 6 Jahre", 36], ["7 bis 10 Jahre", 23], ["11 Jahre und älter", 8]] },
      { titel: "Wie oft gibt es Fisch?", sortieren: false, werte: [["Regelmäßig", 18], ["Selten", 46], ["Nie", 27], ["Wir essen vegan", 9]] },
      { titel: "Wie viele Kinder bekommen HERBY?", sortieren: false, werte: [["1 Kind", 59], ["2 Kinder", 33], ["3 und mehr", 8]] },
      { titel: "Und wie geht es dir gerade?", werte: [["Müde und erschöpft", 37], ["Kopf voll", 27], ["Wenig Zeit für mich", 22], ["Eigentlich gut", 14]] }
    ]
  },
  verkaeufe: {
    bestellungenProTag: 3.1, artikelProBestellung: 1.35, rabatt: .03,
    /* [Name, Preis laut Hub, Anteil, nur im Guide zu] */
    produkte: [
      ["Chilly Milly, 2 × 150 ml", 29.68, 14, "chilly-milly"], ["Chilly Milly, 150 ml", 15.95, 12, "chilly-milly"],
      ["Hokus Fokus, 150 ml", 16.95, 13, "hokus-fokus"], ["Hokus Fokus, 2 × 150 ml", 31.54, 8, "hokus-fokus"],
      ["Mister Big, 150 ml", 15.95, 10, "mister-big"], ["Oh-Là-Lax, 150 ml", 15.95, 7, "oh-la-lax"],
      ["Mahlzeit!, 150 ml", 14.95, 8, "mahlzeit"], ["Wild Child Set", 29.6, 9], ["Picky Eater Set", 27.8, 6],
      ["Happy Poop Set", 47.45, 3, "oh-la-lax"], ["Starter Set", 41.5, 4]
    ],
    orte: [["„Passt dazu“ im Guide", 31], ["Mail „Bald leer“", 27], ["Empfehlung in „Eure 4 Wochen“", 21], ["Mails aus Klaviyo", 13], ["„Nochmal bestellen“ in Meine Bestellungen", 8], ["HERBY Club", 7]],
    codes: [["4WOCHEN10", "10 % auf die Empfehlung aus „Eure 4 Wochen“", .19], ["Club-Codes", "KEIM5, SPROSS10, BLUETE20, CLUB5", .34], ["Geschenk", "Self-Care-Überraschung in voller Blüte", .03]]
  },
  extras: [{
    id: "erinnerungen", titel: "Erinnerungen und Nachschub", quelle: "Aus dem Hub (Erinnerungen im Kalender, anonym gezählt) und Klaviyo (Mails „Bald leer“)",
    kennzahlen: [
      { label: "Tägliche Erinnerung gestartet", basis: "plan", faktor: .74, text: "aus „Eure 4 Wochen“, im Kalender" },
      { label: "Mails „Bald leer“ verschickt", basis: "aktiv", faktor: .41, text: "etwa 5 Tage vor der leeren Flasche" },
      { label: "Danach nachbestellt", basis: "aktiv", faktor: .41, quote: .31 },
      { label: "2er-Pack gewählt", basis: "bestellungen", faktor: 1, quote: .38, text: "Bestellungen" }
    ],
    verteilung: { titel: "Erinnerung am liebsten", basis: "plan", faktor: .74, werte: [["Morgens", 49], ["Nachmittags", 22], ["Abends", 29]] }
  }, {
    id: "club", titel: "HERBY Club", quelle: "Aus Shopify (Codes, die Shopify Flow beim Versand anlegt) und Klaviyo (Ereignis „Club Code“), wie beim HiLo Club",
    kennzahlen: [
      { label: "Mitglieder", basis: "angemeldet", faktor: 1, text: "alle angemeldeten HERBY-Familien" },
      { label: "Codes verschickt", basis: "bestellungen", faktor: 2.4, text: "einer je versendeter Bestellung" },
      { label: "Codes eingelöst", basis: "bestellungen", faktor: 2.4, quote: .34 },
      { label: "E-Books geladen", basis: "aktiv", faktor: .08, text: "„Mental Load“ ab dem Sprössling" },
      { label: "Geschenke eingelöst", basis: "bestellungen", faktor: .04, text: "Self-Care-Überraschung in voller Blüte" }
    ],
    stufen: { titel: "Mitglieder je Stufe", basis: "angemeldet", werte: [["Keimling", 44], ["Sprössling", 28], ["Blüte", 16], ["Danach, dauerhaft 5 %", 12]] }
  }],
  /* Ausgedachte Beispiele [Annahme], tage = vor wie vielen Tagen */
  feedback: [
    { tage: 1, name: "Sarah Lang", mail: "sarah@example.com", produkt: "chilly-milly", seite: "Richtig dosieren", text: "Kann ich Chilly Milly auch in warmen Tee geben?", status: "neu" },
    { tage: 3, name: "Kathrin Moser", mail: "kathrin@example.com", produkt: "hokus-fokus", seite: "Eure 4 Wochen", text: "Die Erinnerung am Morgen ist super. Für zwei Kinder hätte ich gern eine gemeinsame.", status: "neu" },
    { tage: 6, name: "Jana Peters", mail: "jana@example.com", produkt: "mahlzeit", seite: "Extra", text: "Mehr Rezepte ohne Ei wären toll, mein Sohn verträgt keins.", status: "gelesen" },
    { tage: 12, name: "Daniel Roth", mail: "daniel@example.com", produkt: "oh-la-lax", seite: "Fragen und Hilfe", text: "Wie lange sollen wir Oh-Là-Lax am Stück geben?", status: "erledigt" },
    { tage: 20, name: "Nina Koch", mail: "nina@example.com", seite: "Meine Bestellungen", text: "Die Lieferung hat diesmal länger gedauert als angezeigt.", status: "erledigt" },
    { tage: 52, name: "Melanie Graf", mail: "melanie@example.com", produkt: "mister-big", seite: "Was drin ist", text: "Danke für die Erklärung zu den Vitaminen, das hat mir sehr geholfen.", status: "gelesen" }
  ],
  beispiel: {
    angemeldet: 1200, neuProTag: 1.1, besucheProTag: 58, wiederkehr: 2.8, wochenende: .9,
    saison: [1.1, 1.05, 1, .95, .9, .85, .82, .88, 1, 1.1, 1.15, 1.2]
  }
};
