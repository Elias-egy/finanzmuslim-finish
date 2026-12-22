/**
 * Zurückgestellte Anbieter der Länderversionen (DACH1, Prüfung 2, 23.11.2026). Regelbuch anbieter-und-partner.md, Gilt:
 * „Fehlen Infos zu einem Anbieter, bleibt er erstmal draußen“ und „Erst die Belege holen, dann kann es rein.“ Die Daten
 * bleiben in `oesterreich.ts`, `partnerLinks.ts` und `investmentStart.ts` stehen. Ein Eintrag hier nimmt den Anbieter aus
 * jeder öffentlichen Liste, schaltet seinen Partnerlink ab und seine Startseite aus. Kommt der Beleg, löscht eine Zeile
 * hier den Eintrag, und der Anbieter steht wieder an seinem Platz in `reihenfolge`.
 *
 * Diese Datei importiert nichts, damit Partnerlinks, Startseiten und Länderlisten sie ohne Kreis lesen können.
 */
export type Zurueckgestellt = {
  /** IDs in den Länderlisten (`src/data/land/*.ts`). */
  ids: string[];
  /** Kurznamen in `partnerLinks.ts` und `investmentStart.ts`, die mit ihm ausgehen. */
  kurznamen: string[];
  /** Welcher Beleg fehlt. */
  grund: string;
  /** Was offen ist, damit er wieder reinkommt (Mail-Nummer in mails-entwuerfe.md im Arbeitsordner DACH1). */
  offen: string;
};

export const ZURUECKGESTELLT: Zurueckgestellt[] = [
  /* VG16 (30.11.2026, Elias: erst alle Anbieter geordnet, Partnerlinks danach): easybank steht jetzt mit „offen“ in den Listen
     (offen ist nicht draußen). VG17 (30.11.2026): Die Reihenfolge steht, der Girokonto-Link ist frei (Eintrag sichtbar, Zins 0 % und
     Überziehung belegt, gelb wie bei den anderen Konten mit Link). Der Depot-Link bleibt aus: Ein Link kommt nicht an einen
     Eintrag ohne die Halal-Angaben (Regelbuch vergleiche-und-rangfolge.md, Gilt 12.10.: „mit Link und ohne Infos nicht“). */
  { ids: [], kurznamen: ["easybank-depot-at"], grund: "Halal-ETFs, Sukuk und Royal Mint ohne Kaufbeleg; Link nur an einem Eintrag mit diesen Angaben", offen: "Mail 6 an easybank offen" },
  /* VG16 (30.11.2026, Elias: „Automatisch verzinst kann raus.“): Erste Bank zahlt auf dem Verrechnungskonto automatisch 0,010 %. */
  { ids: ["erste-bank-selfinvest-depot-at"], kurznamen: [], grund: "Habenzins 0,010 % wird automatisch gezahlt, ein Abschalten ist nicht belegt", offen: "Antwort der Erste Bank auf die Frage nach einem Konto ohne Habenzins (Vorgang 4697845)" },
  /* VW5 (15.12.2026): scalable-at freigegeben, AT-Link aus dem Programm „Scalable Capital AT“ (cpid 6) in startLinks.ts. */
  /* VG16 (30.11.2026, Zweitprüfung): Smartbroker+ nutzt den deutschen financeAds-Textlink 55636, ein Beleg für Österreich fehlt; Scalable hat am 26.11.2026 deutsche Textlinks für Österreich verboten. Eintrag und Note bleiben, Link und Startseite ruhen. */
  { ids: [], kurznamen: ["smartbroker-at"], grund: "Deutscher financeAds-Textlink 55636, für Österreich nicht belegt (Programm 2968, Produkt „Kurzantrag AT“, AT-Tracking offen); Scalable verbot am 26.11.2026 deutsche Textlinks für Österreich; Lauf 2 am 30.11.2026: alle vier Textlinks (55636, 117306, 122832, 124479) führen auf get.smartbrokerplus.de, ein AT-Werbemittel gibt es nicht", offen: "Frage an die financeAds-Betreuung (E5), ob der Link für Neukunden mit Wohnsitz Österreich zählt" },
  /* VG18 (01.12.2026, Elias: „Raus“): Bitpanda Krypto Österreich. Passive Earn läuft automatisch, Abschalten nur über den Kundenservice. */
  { ids: ["bitpanda-standard-at"], kurznamen: [], grund: "Passive Earn läuft automatisch, Abschalten nur über den Kundenservice (Elias 01.12.2026: raus)", offen: "nichts, Entscheidung von Elias; kommt nur zurück, wenn Passive Earn belegt aus ist" },
  /* VG27-01 (06.12.2026, Elias: „Corner Trader aus, ja“): Cornèrtrader steht in keiner Schweizer Liste, das Konto führt vor allem CFDs. */
  { ids: ["cornertrader-depot-ch"], kurznamen: [], grund: "Elias 06.12.2026: vor allem CFDs, raus", offen: "nichts, Entscheidung von Elias" },
  /* SEO117 (Elias 08.12.2026, SEO117-02: „Trade 2 und 2 muss ja auch raus“, wie in Deutschland, dort schon seit SEO116-05): Trading 212 steht auch in Österreich nicht mehr in Depot, ETF-Sparplan und Edelmetallen. In der Schweiz folgt die Streichung mit VW6-02 (unten). */
  { ids: ["trading-212-depot-at", "trading-212-sparplan-at", "trading-212-depot-gold-at"], kurznamen: [], grund: "Trading 212 ist wie in Deutschland aus den Vergleichen raus (Elias SEO117-02)", offen: "nichts, Entscheidung von Elias" },
  /* VW6-02 (Elias 16.12.2026: „Ja, auch raus“, raw/2026-12-16-elias-vw6-02-pass-selbst-vl-konzept-spaeter-t212-ch-raus.md): Trading 212 kommt auch in der Schweiz aus allen Vergleichen (Depot, Edelmetalle; einen Schweizer ETF-Sparplan gibt es noch nicht). */
  { ids: ["trading-212-depot-ch", "trading-212-depot-gold-ch"], kurznamen: [], grund: "Trading 212 ist wie in Deutschland und Österreich aus den Vergleichen raus (Elias VW6-02, 16.12.2026: Ja, auch raus)", offen: "nichts, Entscheidung von Elias" },
  /* VW6-05 (Elias 16.12.2026: „Wir können nichts vergleichen im Schweiz-Vergleich, wenn nur so wenige Anbieter irgendwas haben“, raw/2026-12-16-elias-vw6-05-ch-nur-flatex-degiro-sicher-gehen-mails-links-intern-vorschau-artefakt.md): Im Schweizer Depot steht nur, wer Halal-Anlagen führt oder bei wem es noch offen ist. neon invest führt belegt keinen der zehn Halal-ETFs, keinen Sukuk und kein Gold (Asset-Liste und Mail, data/vergleiche-ausbau/vw6d/schweiz-depot-halal-pruefung.md). neon free bleibt im Girokonto. */
  { ids: ["neon-invest-depot-ch"], kurznamen: [], grund: "Keiner der zehn Halal-ETFs, kein Sukuk, kein Gold kaufbar (neon Asset-Liste und Mail); Elias VW6-05", offen: "nichts; kommt zurück, wenn neon einen der Halal-ETFs aufnimmt" },
  { ids: [], kurznamen: ["degiro-ch"], grund: "DEGIRO-Partnervertrag (DE+CH, 50 € je Registrierung) noch nicht unterschrieben", offen: "Vertrag unterschreiben, Link eintragen, dann Zeile löschen" },
  /* LG3c (Elias 21.12.2026: „Wenn es nur eine ganz wichtige Sache ist, die offen ist, kann man's ja nicht richtig bewerten. Die können alle raus.“, raw/2026-12-21-elias-lg3-02-schweiz-bringt-kein-geld-offene-raus.md im Vault): In der Schweiz steht nur noch, wer alle Halal-Angaben belegt hat. */
  { ids: ["yuh-depot-ch", "swissquote-depot-ch", "postfinance-etrading-depot-ch", "migros-bank-depot-ch"], kurznamen: [], grund: "Halal-ETFs, Sukuk und Gold ohne Kaufbeleg des Anbieters (Elias LG3c: Offenes raus)", offen: "Kaufbeleg je ISIN vom Anbieter, dann Werte eintragen und ID hier löschen" },
  /* LG3d (21.12.2026): Die Zürcher Kantonalbank zeigt alle zwölf Papiere in ihren öffentlichen Finanzinformationen (zehn ETFs, Sukuk, Royal Mint Gold, Werte stehen im Eintrag). Es fehlt allein der Kredit ab Start: Keine ZKB-Seite sagt, ob ein Wertschriftenkredit ohne Antrag entsteht; das Privatkonto, über das Wertschriften laufen, nennt nur „Bei kurzfristigen Kontoüberziehungen wird ein Sollzins verrechnet“. */
  { ids: ["zkb-depot-ch"], kurznamen: [], grund: "Kredit ab Start ohne Beleg der ZKB (Elias LG3c: Offenes raus); Halal-Angaben sind belegt", offen: "Auskunft der ZKB, ob ein Wertschriftenkredit ohne Antrag eingeräumt wird; dann kreditAbStart eintragen und ID hier löschen" },
  /* LG3d (Elias 22.12.2026: „Du kannst die nicht mit einem Stern drinnen lassen nur weil sie nicht genug Infos haben“; dazu Elias 07.11.2026, Anbieter mit abschaltbaren Zinsen, die eher Trading sind, können raus): Interactive Brokers führt alle zwölf Papiere, aber Zins läuft ab Start über den Schwellen (USD und EUR ab 10.000) und ist nur per Ticket abschaltbar; ob das Cash-Konto bei Interactive Brokers U.K. für Schweizer gilt, sagt das FAQ nicht eigens. Im deutschen Vergleich abgeraten. Belege bleiben im Eintrag. */
  { ids: ["interactive-brokers-depot-ch"], kurznamen: [], grund: "Zins ab Start über den Schwellen, nur per Ticket abschaltbar; Cash-Konto für Schweizer bei IB U.K. nicht eigens belegt; in Deutschland abgeraten", offen: "nur auf Elias' Wort zurück" },
  { ids: ["revolut-standard-ch", "bcn-compte-prive-ch", "bank-avera-privatkonto-ch", "fkb-privatkonto-ch", "bank-linth-privatkonto-ch", "cic-privatkonto-ch", "zak-privatkonto-ch"], kurznamen: [], grund: "Überzug, Karte ohne Kredit oder Kontoführung ohne Beleg (Elias LG3c: Offenes raus); Bank Linth, Bank CIC und Zak verzinsen dazu automatisch", offen: "Beleg für die fehlende Angabe vom Anbieter" },
  /* DR32 (Elias 22.12.2026: „von regional kleinen Banken kriegen wir auch keine Vierlinger … ne ganz ganz komische Bank, die man irgendwie nur in der kleinen Ortschaft benutzt … das macht dann wenig Sinn“, raw/2026-12-22-elias-dr32-02-at-grosse-banken-top3-mit-link.md und raw/2026-12-22-elias-dr32-03-oesterreich-fuers-erste-aendern.md im Vault): Kleine Ortsbanken ohne Portal-Platz und ohne Partnerprogramm raus. */
  { ids: ["btv-btvkonto-at", "hypo-tirol-konto-pur-at", "vkb-kontopaket-smart-at", "bank-burgenland-active-at", "rlb-kaernten-smart-konto-at", "schelhammer-kontopaket-basis-at", "hypo-ooe-konto-smart-at"], kurznamen: [], grund: "Kleine Ortsbank, kein Vergleichsportal führt sie, kein Partnerprogramm (Elias DR32-02, DR32-03)", offen: "nichts; kommt nur auf Elias' Wort zurück" },
  { ids: ["trade-republic-krypto-at"], kurznamen: [], grund: "Echte Coins, Auszahlung auf eigene Wallet und Bezahlmodell für Österreich ohne Beleg", offen: "Mail 2 an Trade Republic offen, die Krypto-Fragen dort ergänzen" },
];

const IDS = new Set(ZURUECKGESTELLT.flatMap((z) => z.ids));
const KURZNAMEN = new Set(ZURUECKGESTELLT.flatMap((z) => z.kurznamen));

/** Steht dieser Anbieter einer Länderliste gerade nicht auf der Seite? */
export const idZurueckgestellt = (id: string): boolean => IDS.has(id);

/** Sind Partnerlink und Startseite dieses Kurznamens gerade abgeschaltet? */
export const kurznameZurueckgestellt = (kurzname: string): boolean => KURZNAMEN.has(kurzname);
