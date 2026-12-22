import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { BBBANK_PRAEMIE } from "@/data/girokontoBonus";
import { GIRO_FINANZ_MAX } from "@/data/girokontoVergleich";
import { noteWort, noteZahl } from "@/components/vergleich/vergleichTypen";
import { werteAus } from "@/lib/vergleichAssistent";

/**
 * /bbbank: „Warum die BBBank meine Nummer 2 ist“ (LGA-04, Elias 22.12.2026, Vault
 * raw/2026-12-22-elias-lga-04-feedback-antworten-je-thema.md): „Schicke nicht die Top 3, schicke dann lieber, warum [die
 * BBBank] meine Nummer zwei ist oder … warum die BBBank zu dir passt … Genau das Gleiche, warum Norisbank meine Nummer
 * eins ist, das Gleiche bei [der BBBank]. Und dann halt irgendwie passt vor allem für dich wenn. Und dann machst du halt
 * irgendwie sowas wie du eine Filiale brauchst, hat Filialen da und da.“ Dazu: „sie ist günstiger als alle anderen mit
 * einer Filiale“. Die Seite geht in DMs raus, Form und Look wie /norisbank (src/data/norisbankNummerEins.ts).
 *
 * Jeder Wert steht im Girokonto-Vergleich (girokontoAnzeige, Belege im Feld quellen), in der Startprämie
 * (girokontoBonus.ts BBBANK_PRAEMIE, deals.ts) oder im Faktenblatt (Vault data/nachrichten/fakten.md, Abschnitt BBBank:
 * bbbank-051 bis bbbank-059). Je Zeile nennt `beleg`, woher sie kommt.
 *
 * Bewusst nicht auf der Seite:
 * - Eine Stadtliste der Filialen: belegt ist nur „über 70 Filialen“ (bbbank-059) und die Filiale München (bbbank-060).
 *   Die Seite sagt, der Leser soll schauen, ob eine Filiale bei ihm in der Nähe ist. Eine Filialsuche der BBBank ist im Repo
 *   sonst nirgends verlinkt, also steht hier auch kein Link dahin.
 * - Das Tagesgeld, das zum BetterSmart Konto gehört: nicht beworben, nur der grüne Hinweis am Knopf (RN21, giroKnopfHinweis.ts).
 * - Eine Aussage über die Girocard: Der Vergleich nennt 1,25 €, die BBBank wirbt mit „digitale girocard kostenfrei“. Der
 *   Widerspruch ist offen, darum steht nur die Visa Debitkarte (0 €) da.
 * - Kein Halal-Urteil über die Bank als Firma: nur „ohne Zinsen nutzbar“ und „kein Dispo ab Start“ nach den Daten des Vergleichs.
 */

export const BB_ID = "bbbank-bettersmart";

/** Kurzname für /out/<kurzname> (src/data/partnerLinks.ts), derselbe Weg wie im Girokonto-Vergleich. */
export const BB_OUT = "bbbank-bettersmart";

/** Stellen der drei Knöpfe für die SubID (src/lib/attribution.ts VALID_SRC), höchstens zwölf Zeichen, klein. */
export const BB_SRC = { oben: "lgabb1", mitte: "lgabb2", ende: "lgabb3" } as const;

export const bbKnopf = (stelle: keyof typeof BB_SRC) => `/out/${BB_OUT}?src=${BB_SRC[stelle]}`;

/** Kurzer Weg zur Nummer 1 (Norisbank), ein Link ohne Partnerlink: die Seite /norisbank. */
export const BB_NR1_PFAD = "/norisbank";

const ergebnis = werteAus(girokontoAnzeige, "girokonto", GIRO_FINANZ_MAX, { wuensche: [], gewichte: [] });
const treffer = ergebnis.passt.find((t) => t.anbieter.id === BB_ID);

/** Platz im Girokonto-Vergleich, so wie die Vergleichsseite sortiert. Der Test hält fest, dass es Platz 2 ist. */
export const BB_PLATZ = ergebnis.passt.findIndex((t) => t.anbieter.id === BB_ID) + 1;
export const KONTEN_IM_VERGLEICH = girokontoAnzeige.length;
export const BB_NOTE_WERT = treffer?.note?.gesamt ?? null;
export const BB_NOTE = `${noteWort(treffer?.note?.gesamt ?? null)} (${noteZahl(treffer?.note?.gesamt ?? null)})`;

/** Werte genau wie im Vergleich, damit Seite und Vergleich nie auseinanderlaufen. */
export const bbWerte = (treffer?.anbieter.werte ?? {}) as Record<string, unknown>;

/** Geldeingang im Monat, ab dem die Kontoführung 0 € kostet, und die Altersgrenze (girokontoBonus.ts, BetterSmart). */
export const BB_GELDEINGANG = "1.000\u00a0€";

const VERGLEICH = "https://finanzmuslim.com/vergleich/girokonto";
const PREISE = "https://www.bbbank.de/privatkunden/girokonto.html";

export type Zeile = {
  titel: string;
  /** Rechts in der Zeile: ein Betrag, oder null für einen grünen Haken. */
  wert: string | null;
  /** Eine kurze Zeile unter dem Titel, nur wo sie etwas sagt. */
  zusatz?: string;
  beleg: string;
};

export type Gruppe = { titel: string; zeilen: Zeile[] };

/** Die Punkte im ersten Bildschirm. Reihenfolge: Halal-Merkmale, Kosten, Filiale, Prämie. */
export const BB_KURZ: string[] = [
  "Komplett zinsfrei, kein Dispo ab Start",
  "0\u00a0€ Kontoführung unter 30 oder ab 1.000\u00a0€ Geldeingang",
  "Bargeld einzahlen kostenlos in der Filiale",
  `${BBBANK_PRAEMIE.betrag}\u00a0€ Startprämie für Neukunden`,
];

/** „Das passt zu dir, wenn …“ (Elias: „passt vor allem für dich wenn“). Je Punkt ein Satz, wie du ihn am Handy liest. */
export type Passt = { wenn: string; dann: string; beleg: string };
export const BB_PASST: Passt[] = [
  {
    wenn: "Du willst eine Filiale in der Nähe.",
    dann: "Die BBBank hat über 70. Schau, ob eine bei dir in der Nähe ist.",
    beleg: "Vault data/nachrichten/fakten.md bbbank-059 „über 70 Filialen“ (bbbank.de, 04.12.2026); bbbank-060 München-Barer-Straße als Beispiel, keine Stadtliste",
  },
  {
    wenn: "Du willst Bargeld einzahlen.",
    dann: "In der Filiale kostet das nichts.",
    beleg: `${VERGLEICH} „Bargeld einzahlen: Kostenlose Bargeldeinzahlungen nur bei BBBank Filialen möglich.“`,
  },
  {
    wenn: "Du bist unter 30.",
    dann: "Dann zahlst du 0\u00a0€ Kontoführung, auch ohne Geldeingang.",
    beleg: `${PREISE} (14.11.2026): „Kostenfrei bei einem Geldeingang von 1.000 € monatlich oder für alle unter 30 Jahren. Sonst 4,95 € monatlich“`,
  },
  {
    wenn: "Bei dir gehen im Monat 1.000\u00a0€ oder mehr ein.",
    dann: "Dann ist die Kontoführung auch 0\u00a0€, mit e-Postfach.",
    beleg: `${VERGLEICH} „Kontoführung: 0 € unter 30 oder ab 1.000 € Geldeingang, jeweils mit e-Postfach“`,
  },
];

export const BB_PASST_NICHT =
  "Brauchst du keine Filiale? Dann ist die Norisbank meine Nummer 1: komplett kostenlos, ohne Bedingung.";

export const BB_GRUPPEN: Gruppe[] = [
  {
    titel: "Ohne Zinsen",
    zeilen: [
      {
        titel: "Keine Zinsen auf dein Guthaben",
        wert: null,
        beleg: `${VERGLEICH} „Ohne Zinsen nutzbar: ja“; bbbank.de/services/preise-und-konditionen.html (20.09.2026) 3.1.1 Privatkonten: „BetterSmart Konto ./.“ ohne Guthabenzins`,
      },
      {
        titel: "Kein Dispo ab Start",
        wert: null,
        zusatz: "Einen Dispo gibt es nur, wenn du ihn selbst beantragst.",
        beleg: `${VERGLEICH} „Kein Dispo ab Start: ja“; bbbank.de/privatkunden/girokonto/erste-schritte-girokonto.html (14.09.2026): „Den Dispokredit können Sie bequem online oder direkt in Ihrer Filiale beantragen.“`,
      },
      {
        titel: "Karte ohne Kredit",
        wert: null,
        zusatz: "Die Visa Debitkarte bucht direkt von deinem Konto ab.",
        beleg: `${VERGLEICH} „Karte ohne Kredit: ja“, „Debitkarte im Monat: VISA, 0€“`,
      },
    ],
  },
  {
    titel: "Kosten",
    zeilen: [
      {
        titel: "Kontoführung unter 30",
        wert: "0 €",
        zusatz: "Auch ohne Geldeingang.",
        beleg: `${PREISE} (14.11.2026): „Kostenfrei bei einem Geldeingang von 1.000 € monatlich oder für alle unter 30 Jahren. Sonst 4,95 € monatlich“; ${VERGLEICH} „Kontoführung: 0 € unter 30 oder ab 1.000 € Geldeingang“`,
      },
      {
        titel: "Kontoführung ab 1.000 € Geldeingang",
        wert: "0 €",
        zusatz: "Im Monat, mit e-Postfach.",
        beleg: `${VERGLEICH} „Kontoführung: 0 € unter 30 oder ab 1.000 € Geldeingang, jeweils mit e-Postfach“; Vault fakten.md bbbank-052`,
      },
      {
        titel: "Sonst",
        wert: "4,95 €",
        zusatz: "Im Monat.",
        beleg: `Vault fakten.md bbbank-053 „4,95 € im Monat“; ${PREISE} (14.11.2026)`,
      },
      { titel: "Visa Debitkarte", wert: "0 €", beleg: `${VERGLEICH} „Debitkarte im Monat: VISA, 0€“` },
      { titel: "Überweisungen", wert: "0 €", beleg: `${VERGLEICH} „Überweisung kostenlos“` },
    ],
  },
  {
    titel: "Bargeld",
    zeilen: [
      {
        titel: "Abheben",
        wert: "0 €",
        zusatz: "So oft du willst.",
        beleg: `${VERGLEICH} „Kostenlose Abhebungen im Monat: Unbegrenzt“`,
      },
      {
        titel: "Einzahlen",
        wert: "0 €",
        zusatz: "In der Filiale.",
        beleg: `${VERGLEICH} „Kostenlose Bargeldeinzahlungen nur bei BBBank Filialen möglich.“; Vault fakten.md bbbank-054`,
      },
    ],
  },
  {
    titel: "Im Alltag",
    zeilen: [
      { titel: "Apple Pay und Google Pay", wert: null, beleg: `${VERGLEICH} „Apple Pay oder Google Pay“: ja` },
      {
        titel: "Filialen",
        wert: null,
        zusatz: "Über 70. Schau, ob eine bei dir in der Nähe ist.",
        beleg: `${VERGLEICH} „Filialen: ja“; Vault fakten.md bbbank-059 „über 70 Filialen“ (bbbank.de, 04.12.2026)`,
      },
      {
        titel: "Kontowechsel-Service",
        wert: null,
        zusatz: "Meldet Arbeitgeber, Lastschriften und Daueraufträge für dich um.",
        beleg: `${VERGLEICH} „Kontowechsel-Service“: ja`,
      },
      {
        titel: "App",
        wert: `${String(bbWerte.appIos ?? "").replace(" / 5", "")} von 5`,
        zusatz: `Im App Store. Bei Google Play ${String(bbWerte.appAndroid ?? "").replace(" / 5", "")}.`,
        beleg: `${VERGLEICH} „App-Bewertung iOS: 4,7 / 5“, „Android: 4,6 / 5“`,
      },
    ],
  },
];

/** Die Startprämie, Bedingung wörtlich nach der BBBank (BBBANK_PRAEMIE, deals.ts). Steht klein unter den Punkten. */
export const BB_PRAEMIE_ZEILE = `Startprämie: nur für Neukunden, die in den letzten 24 Monaten kein Girokonto bei der BBBank hatten. Die BBBank zahlt sie innerhalb von 8 Wochen aus und kann die Aktion jederzeit ändern.`;

/** So eröffnest du: wortgleich aus src/data/investmentStart.ts (bbbank-bettersmart, schritte). */
export const BB_SCHRITTE: { titel: string; text: string }[] = [
  { titel: "Antrag online ausfüllen", text: "Name, Adresse, Steuer-ID. Dauert ein paar Minuten." },
  { titel: "Per Video- oder E-Ident bestätigen", text: "Ausweis in die Kamera halten oder mit dem Online-Ausweis." },
  { titel: "App einrichten", text: "Karte kommt per Post, Beratung gibt es auch in der Filiale." },
];
