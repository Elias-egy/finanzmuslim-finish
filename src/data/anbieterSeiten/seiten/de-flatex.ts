import type { AnbieterSeite } from "../typ";

/**
 * /flatex: „Warum flatex meine Nummer 2 ist“ (LGA6). Kurzpunkte nur mit Werten des Vergleichs (depotgebuehr,
 * etfSparplanKosten, sparrate, handelsplaetze). Checkliste wortgleich aus src/data/investmentStart.ts (kurzname flatex).
 * Platz 2: kein Superlativ, kein anderer Anbieter. Keine Halal-Bruchzahlen, kein Halal-Urteil: nur die Vergleichswerte.
 */
const seite: AnbieterSeite = {
  pfad: "/flatex",
  art: "depot",
  land: "de",
  id: "flatex-depot",
  name: "flatex",
  pille: "Depot bei flatex",
  logoName: "flatex",
  domain: "flatex.de",
  kurz: [
    { text: "Ohne Zinsen nutzbar", schluessel: ["zinsfreiAbStart"] },
    { text: "0\u00a0€ Depotgebühr", schluessel: ["depotgebuehr"] },
    { text: "ETF-Sparpläne für 0\u00a0€, ab 1\u00a0€ im Monat", schluessel: ["etfSparplanKosten", "sparrate"] },
    { text: "Handel an internationalen Börsen", schluessel: ["handelsplaetze"] },
  ],
  schritte: [
    { titel: "Antrag online ausfüllen", text: "Name, Adresse, Steuer-ID." },
    { titel: "Identität bestätigen", text: "Mit deinem Ausweis." },
    { titel: "Geld einzahlen", text: "Danach legst du deinen ersten Sparplan an." },
  ],
  checkliste: {
    titel: ["3 Regeln halten dein flatex-Depot", "riba-frei"],
    punkte: [
      {
        titel: "Keinen Wertpapierkredit beantragen.",
        text: "flatex richtet bei der Kontoeröffnung keinen Kredit mehr ein. Einen Wertpapierkredit gibt es nur, wenn du ihn später extra beantragst. Das lässt du einfach weg.",
      },
      {
        titel: "Keine Zinsangebote annehmen.",
        text: "Bietet dir flatex später Zinsen an, lehne ab. Dein Depot funktioniert ohne.",
      },
      { titel: "Finger weg von Derivaten, Optionsscheinen und Hebelprodukten.", text: "Übermäßige Unsicherheit (Gharar), unabhängig vom Broker nicht islamkonform." },
    ],
  },
  out: "flatex",
  src: { oben: "lgafx1", mitte: "lgafx2", ende: "lgafx3" },
  seoBeschreibung: "Ohne Zinsen nutzbar, 0 € Depotgebühr und ETF-Sparpläne für 0 € ab 1 € im Monat: das Depot von flatex im Depot-Vergleich.",
  knopf: "Bei flatex eröffnen",
};

export default seite;
