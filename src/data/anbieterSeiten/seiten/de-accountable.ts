import type { AnbieterSeite } from "../typ";

/**
 * /accountable: „Warum Accountable zu dir passt“ (LGA-10, 23.12.2026). Accountable steht im sichtbaren Geschäftskonto-Vergleich
 * (Platz 16, Haus 8). Die Seite bleibt ohne Platz auf Elias' Wort: LGA-10 verlangt sie, LGA-05 „nicht meine Nummer eins“
 * (`ohnePlatz`, der Titel entsteht daraus von selbst); kein Superlativ, kein anderer Anbieter. Schritte wortgleich aus
 * src/data/investmentStart.ts (kurzname accountable). Werte laut Vergleich: Unterkonten 1, Kontowechselservice „Nein“ (steht darum nicht
 * auf der Seite). Kein Halal-Urteil: nur die Werte des Vergleichs, die Belege je Zeile stehen dort.
 */
const seite: AnbieterSeite = {
  pfad: "/accountable",
  art: "geschaeftskonto",
  land: "de",
  id: "accountable-geschaeftskonto",
  name: "Accountable",
  pille: "Geschäftskonto bei Accountable",
  logoName: "Accountable",
  domain: "accountable.de",
  ohnePlatz: true,
  kurz: [
    { text: "Ohne Zinsen, kein Dispo ab Start", schluessel: ["zinsfreiAbStart", "keinDispoAbStart"] },
    { text: "0\u00a0€ Kontoführung im Monat", schluessel: ["kontofuehrung"] },
    { text: "Buchungen unbegrenzt kostenlos", schluessel: ["buchungen"] },
    { text: "Mastercard Debitkarte ohne Monatsgebühr", schluessel: ["debitkarte"] },
  ],
  passt: [
    { wenn: "Du bist Freiberufler, hast ein Gewerbe oder eine GbR.", dann: "Das Konto ist für Selbstständige gedacht." },
    { wenn: "Du willst keine Grundgebühr zahlen.", dann: "Die Kontoführung kostet 0\u00a0€." },
  ],
  kriterienText: "Ohne Zinsen, ohne Dispo ab Start, ohne Grundgebühr: die Werte des Geschäftskontos im Überblick.",
  zusaetze: {
    keinDispoAbStart: "Eine Zahlung ohne Deckung wird abgelehnt.",
    karteOhneKredit: "Die Debit Card bucht nur ab, was auf dem Konto liegt.",
  },
  schritte: [
    { titel: "Konto online eröffnen", text: "Du richtest das Geschäftskonto in der App ein, ohne Filiale." },
    { titel: "Per Video- oder E-Ident bestätigen", text: "Ausweis in die Kamera halten, eine Schufa-Abfrage gibt es nicht." },
    { titel: "Loslegen", text: "Die virtuelle Karte ist gleich da, die physische bestellst du in der App." },
  ],
  out: "accountable",
  src: { oben: "lgaacc1", mitte: "lgaacc2", ende: "lgaacc3" },
  seoBeschreibung: "Ohne Zinsen, kein Dispo ab Start und 0 € Kontoführung: das Geschäftskonto von Accountable für Freiberufler und Gewerbe.",
  knopf: "Bei Accountable eröffnen",
};

export default seite;
