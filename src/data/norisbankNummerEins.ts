import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { GIRO_FINANZ_MAX } from "@/data/girokontoVergleich";
import { noteWort, noteZahl } from "@/components/vergleich/vergleichTypen";
import { werteAus } from "@/lib/vergleichAssistent";
import { noteAufbau } from "@/data/kontoDetail";

/**
 * /norisbank: „Warum die Norisbank meine Nummer 1 ist“ (DM2, Elias 30.11.2026, Vault
 * raw/2026-11-30-elias-dm2-02-antworten-runde1-und-unterseiten.md): „eine Unterseite extra für Norisbank … Warum meine
 * Nummer 1? Und dann kann man extra alle Kriterien hier nochmal runterrattern und dann erst den Angebotsknopf, dass man
 * da weniger Konkurrenz macht … sie kann zwei-, dreimal zum Angebot auch drin haben.“ Die Seite geht in DMs raus.
 *
 * Jeder Wert steht im Girokonto-Vergleich (girokontoAnzeige, Belege im Feld quellen) oder in der Entgeltinformation
 * der norisbank (Top-Girokonto, Datum 15.07.2026, Abruf 27.09.2026, ~/rebrand/data/vergleiche/belege/norisbank/
 * 95-kontopreis-2026-09-27-top-girokonto.txt). Je Zeile nennt `beleg`, woher sie kommt. Die Kontoführung steht seit 05.12.2026
 * (DM5, Elias DM3-03: „seit dem 1. Dezember … komplett bedingungsfrei, kostenlos“) nach Startseite und Preisaushang der Bank
 * (01.12.2026) bei 0 € ohne Bedingung, belegt in .../belege/norisbank/98- und 99-.
 *
 * Bewusst nicht auf der Seite:
 * - „Du kommst nicht ins Minus“: Die Entgeltinformation nennt eine geduldete Kontoüberziehung (10,90 % p. a.). Belegt
 *   ist nur, dass es einen Dispo erst auf eigenen Antrag nach Bonitätsprüfung gibt (Vertragsbedingungen PDF 150).
 * - Das Top-Zinskonto (Tagesgeld), das mit dem Konto kommt: nicht beworben, nur der grüne Hinweis am Knopf (RN21).
 * - Die Bonitätsvoraussetzung der Mastercard direkt: eine Bedingung, die der Leser beim Anbieter sieht.
 */

export const NORIS_ID = "norisbank-top-girokonto";

/** Kurzname für /out/<kurzname> (src/data/partnerLinks.ts), derselbe Weg wie im Girokonto-Vergleich. */
export const NORIS_OUT = "norisbank";

/** Stellen der drei Knöpfe für die SubID (src/lib/attribution.ts VALID_SRC). */
export const NORIS_SRC = { oben: "nr1noris1", mitte: "nr1noris2", ende: "nr1noris3" } as const;

export const norisKnopf = (stelle: keyof typeof NORIS_SRC) => `/out/${NORIS_OUT}?src=${NORIS_SRC[stelle]}`;

const ergebnis = werteAus(girokontoAnzeige, "girokonto", GIRO_FINANZ_MAX, { wuensche: [], gewichte: [] });
const treffer = ergebnis.passt.find((t) => t.anbieter.id === NORIS_ID);

/** Platz im Girokonto-Vergleich, so wie die Vergleichsseite sortiert. Der Test hält fest, dass es Platz 1 ist. */
export const NORIS_PLATZ = ergebnis.passt.findIndex((t) => t.anbieter.id === NORIS_ID) + 1;
export const KONTEN_IM_VERGLEICH = girokontoAnzeige.length;
/** Note als Zahl für die Sterne wie im Vergleich (Elias, 30.11.2026: „die Sterne immer dazu packen“). */
export const NORIS_NOTE_WERT = treffer?.note?.gesamt ?? null;
export const NORIS_NOTE = `${noteWort(treffer?.note?.gesamt ?? null)} (${noteZahl(treffer?.note?.gesamt ?? null)})`;

/**
 * YT13-04 (Elias 07.12.2026): Wie sich die Note zusammensetzt (Halal, Kosten, Ergebnis), aus derselben Funktion wie die Detailseiten.
 * Das Top-Girokonto holt Halal 5 und Kosten 88 von 88 Punkten, die Note 4,8 ist festgelegt (Regel 18 der Rangfolge, VG21-03).
 */
export const NORIS_AUFBAU = noteAufbau(NORIS_ID);

/** Warum die Kosten so gut abschneiden: seit 01.12.2026 bedingungslos kostenlos (Beleg bei der Zeile „Kontoführung“ unten). */
export const NORIS_KOSTEN_GRUND = "Seit dem 1. Dezember 2026 kostet die Kontoführung 0 €, ohne Bedingung.";

/** Werte genau wie im Vergleich, damit Seite und Vergleich nie auseinanderlaufen. */
export const norisWerte = (treffer?.anbieter.werte ?? {}) as Record<string, unknown>;

/**
 * Die Nummer 2 des Girokonto-Vergleichs, klein unter der Norisbank (Elias, 30.11.2026: „und dann halt die Nummer 2
 * noch zeigt“). Live am 30.11.2026 die BBBank BetterSmart; der Test hält fest, dass sie Platz 2 bleibt.
 */
const zweiter = ergebnis.passt[1];
const zweiterWerte = (zweiter?.anbieter.werte ?? {}) as Record<string, unknown>;
export const NR2 = {
  id: zweiter?.anbieter.id ?? "",
  name: zweiter?.anbieter.name ?? "",
  produkt: zweiter?.anbieter.produkt ?? "",
  domain: zweiter?.anbieter.domain ?? "",
  /** /out/<kurzname> wie im Vergleich. */
  link: zweiter?.anbieter.link ?? "",
  note: `${noteWort(zweiter?.note?.gesamt ?? null)} (${noteZahl(zweiter?.note?.gesamt ?? null)})`,
  noteWert: zweiter?.note?.gesamt ?? null,
  werte: zweiterWerte,
  /** Drei Zeilen, nur aus den Werten des Vergleichs; Grund wie auf /vorlagen/girokonto-bonus. */
  punkte: [
    "Komplett zinsfrei, kein Dispo ab Start",
    "0\u00a0€ Kontoführung unter 30 oder ab 1.000\u00a0€ Geldeingang, mit e\u2011Postfach",
    "Bargeld einzahlen kostenlos in der Filiale",
  ],
  beleg: `${"https://finanzmuslim.com/vergleich/girokonto"} Platz 2: „Kontoführung: 0 € unter 30 oder ab 1.000 € Geldeingang, jeweils mit e-Postfach“, „Kostenlose Bargeldeinzahlungen nur bei BBBank Filialen möglich.“`,
};

/** Stelle des kleinen Knopfs zur Nummer 2 (src/lib/attribution.ts VALID_SRC). */
export const NR2_SRC = "nr1noris2nd";

const ENTGELT = "https://www.norisbank.de/dam/norisbank/de/shared/pdf/entgeltinformation-top-girokonto.pdf";
const VERGLEICH = "https://finanzmuslim.com/vergleich/girokonto";

export type Zeile = {
  titel: string;
  /** Rechts in der Zeile: ein Betrag, oder null für einen grünen Haken. */
  wert: string | null;
  /** Eine kurze Zeile unter dem Titel, nur wo sie etwas sagt. */
  zusatz?: string;
  beleg: string;
};

export type Gruppe = { titel: string; zeilen: Zeile[] };

/** Die vier Punkte im ersten Bildschirm, in Elias' Reihenfolge aus dem Diktat. */
export const NORIS_KURZ: string[] = [
  "Komplett zinsfrei, kein Dispo ab Start",
  "0\u00a0€ Kontoführung, ohne Bedingung und für jedes Alter",
  "Bargeld abheben und einzahlen: 0\u00a0€",
  "Bezahlen in Fremdwährung: 0\u00a0€",
];

export const NORIS_GRUPPEN: Gruppe[] = [
  {
    titel: "Ohne Zinsen",
    zeilen: [
      {
        titel: "Keine Zinsen auf dein Guthaben",
        wert: null,
        beleg: `${VERGLEICH} „Ohne Zinsen nutzbar: ja“; Preis- und Leistungsverzeichnis 05.11.2026, Zeile „Zins auf Guthaben“ ohne Eintrag beim Top-Girokonto`,
      },
      {
        titel: "Kein Dispo ab Start",
        wert: null,
        zusatz: "Einen Dispo gibt es nur, wenn du ihn selbst beantragst.",
        beleg: `${VERGLEICH} „Kein Dispo ab Start: ja“; 150_Informationen_und_Bedingungen.pdf: „Auf Antrag und nach Prüfung der Bonität räumt die Bank … einen Dispositionskredit … ein.“`,
      },
      {
        titel: "Karten ohne Kredit",
        wert: null,
        zusatz: "Girocard und Mastercard buchen direkt von deinem Konto ab.",
        beleg: `${VERGLEICH} „Karte ohne Kredit: ja“; ${ENTGELT}: „Ausgabe einer Debitkarte [norisbank Card]“, „Debitkarten [Mastercard direkt …]“`,
      },
    ],
  },
  {
    titel: "Kosten",
    zeilen: [
      {
        titel: "Kontoführung",
        wert: "0 €",
        zusatz: "Ohne Bedingung, für jedes Alter, auch ohne Mindestgeldeingang.",
        beleg: `Startseite norisbank.de (05.12.2026): „Du zahlst 0 € im Monat für die Kontoführung – auch ohne Mindestgeldeingang.“, „Konto ohne Mindestaltersgrenze und Geldeingang.“; Preisaushang norisbank (01.12.2026): „Monatliche Grundgebühr (Kontoführung) 0,00 EUR“ beim Top-Girokonto`,
      },
      { titel: "Girocard", wert: "0 €", beleg: `${VERGLEICH} „Girocard im Monat: 0€“` },
      { titel: "Mastercard", wert: "0 €", beleg: `${VERGLEICH} „Debitkarte im Monat: Mastercard, 0€“` },
      { titel: "Überweisungen", wert: "0 €", beleg: `${VERGLEICH} „Überweisung kostenlos“; ${ENTGELT}: Überweisungen im Dienstleistungspaket` },
    ],
  },
  {
    titel: "Bargeld",
    zeilen: [
      {
        titel: "Abheben in Deutschland",
        wert: "0 €",
        zusatz: "An den Automaten von Deutscher Bank, Postbank, Commerzbank und HypoVereinsbank.",
        beleg: `${VERGLEICH} „Kostenlose Abhebungen im Monat: Unbegrenzt“; ${ENTGELT}: Auszahlungen mit der norisbank Card „am Geldautomaten der Cash Group“ im Paket, Fußnote 2 „Deutsche Bank, Postbank, Commerzbank, HypoVereinsbank“`,
      },
      {
        titel: "Einzahlen",
        wert: "0 €",
        zusatz: "An Automaten der Deutschen Bank und Postbank.",
        beleg: `${VERGLEICH} „Kostenlos an Geldautomaten der Deutschen Bank mit Einzahlfunktion“; ${ENTGELT}: „Bargeldeinzahlungen mit der Debitkarte [norisbank Card] an Geldautomaten der Deutschen Bank und Postbank“ im Paket`,
      },
    ],
  },
  {
    titel: "Im Ausland",
    zeilen: [
      {
        titel: "Bezahlen in Fremdwährung",
        wert: "0 €",
        zusatz: "Mit der Mastercard, auch bei Umrah und Urlaub.",
        beleg: `${VERGLEICH} „Kartenzahlung in Fremdwährung: 0 €“ (Finanzfluss 19.09.2026); ${ENTGELT}: „Einsatz der Debitkarte zum Bezahlen in Fremdwährung … [Mastercard direkt …] 0,00 EUR“`,
      },
      {
        titel: "Abheben weltweit",
        wert: "0 €",
        zusatz: "Mit der Mastercard ab 50\u00a0€.",
        beleg: `${VERGLEICH} „Bargeld abheben im Euro-Ausland: 0 €“, „in Fremdwährung: 0 €“; ${ENTGELT}: „Bargeldauszahlungen mit der Debitkarte [Mastercard direkt …] am Geldautomaten weltweit ab 50 Euro“ im Paket, darunter 2,50 EUR`,
      },
    ],
  },
  {
    titel: "Im Alltag",
    zeilen: [
      { titel: "Apple Pay und Google Pay", wert: null, beleg: `${VERGLEICH} „Apple Pay oder Google Pay“: ja` },
      {
        titel: "Kontowechsel-Service",
        wert: null,
        zusatz: "Meldet Arbeitgeber, Lastschriften und Daueraufträge für dich um.",
        beleg: `${VERGLEICH} „Kontowechsel-Service“: ja; Abschnitt „Girokonto wechseln“`,
      },
      {
        titel: "App",
        wert: `${String(norisWerte.appIos ?? "").replace(" / 5", "")} von 5`,
        zusatz: `Im App Store. Bei Google Play ${String(norisWerte.appAndroid ?? "").replace(" / 5", "")}.`,
        beleg: `${VERGLEICH} „App-Bewertung iOS: 4,7 / 5“, „Android: 4,4 / 5“`,
      },
    ],
  },
];

/** So eröffnest du: wortgleich aus src/data/investmentStart.ts (norisbank, schritte). */
export const NORIS_SCHRITTE: { titel: string; text: string }[] = [
  { titel: "Antrag online ausfüllen", text: "Das Top-Girokonto ist ein Online-Konto, du eröffnest es ohne Filiale." },
  { titel: "Per Video- oder Post-Ident bestätigen", text: "Ausweis in die Kamera halten oder in der Postfiliale vorzeigen." },
  { titel: "Loslegen", text: "Die Karte kommt per Post, danach Apple Pay einrichten." },
];

/**
 * YT13 (06.12.2026): Skript 1 der Agentur zeigt in Teil 3 zuerst das Top-Girokonto, dann das Girokonto Plus „mit den Angaben zu den
 * Zinsen“. Das Girokonto Plus steht im Girokonto-Vergleich ganz hinten, ohne Note („Zinsen nicht abschaltbar“). Alles hier kommt aus
 * den Vergleichsdaten (Beleg im Feld quellen.zinsfreiAbStart, Preisaushang der Norisbank), nichts ist neu eingetragen.
 */
const plus = girokontoAnzeige.find((a) => a.id === "norisbank-girokonto-plus");
const plusBeleg = (plus?.quellen as Record<string, { url?: string; stand?: string; hinweis?: string }> | undefined)?.zinsfreiAbStart;
export const NORIS_PLUS = {
  vorhanden: Boolean(plus?.abgeraten),
  produkt: plus?.produkt ?? "Girokonto Plus",
  /** Der Satz zum Zins aus dem Preisaushang, wörtlich aus dem Vergleich. */
  belegHinweis: plusBeleg?.hinweis ?? "",
  belegUrl: plusBeleg?.url ?? "",
  belegStand: plusBeleg?.stand ?? "",
  /** 0,05 % bis 50.000 €, wie im Preisaushang (03.08.2026). Nur anzeigen, wenn der Beleg die Zahl nennt. */
  zinsSatz: /0,05\s?%/.test(plusBeleg?.hinweis ?? "") ? "0,05\u00a0%" : null,
};
