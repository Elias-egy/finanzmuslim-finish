import type { AnbieterSeite } from "../typ";

/**
 * /s-broker: „Warum der S Broker meine Nummer 1 ist“ (LGA6). Kurzpunkte nur mit Werten des Vergleichs (depotgebuehr,
 * orderkosten, etfSparplanKosten, sparrate). Checkliste wortgleich aus src/data/investmentStart.ts (kurzname s-broker).
 * Dort haben Depots keine Schritte: drei schlichte Schritte ohne erfundene Wege. Kein Halal-Urteil: nur die Vergleichswerte.
 */
const seite: AnbieterSeite = {
  pfad: "/s-broker",
  art: "depot",
  land: "de",
  id: "s-broker-direkt-depot",
  name: "der S Broker",
  pille: "Direkt-Depot beim S Broker",
  logoName: "S Broker",
  domain: "sbroker.de",
  kurz: [
    { text: "Ohne Zinsen nutzbar", schluessel: ["zinsfreiAbStart"] },
    { text: "0\u00a0€ Depotgebühr", schluessel: ["depotgebuehr"] },
    { text: "0,95\u00a0€ pro Order", schluessel: ["orderkosten"] },
    { text: "ETF-Sparpläne für 0\u00a0€, ab 5\u00a0€ im Monat", schluessel: ["etfSparplanKosten", "sparrate"] },
  ],
  schritte: [
    { titel: "Antrag online ausfüllen", text: "Name, Adresse, Steuer-ID." },
    { titel: "Identität bestätigen", text: "Mit deinem Ausweis." },
    { titel: "Geld einzahlen", text: "Danach legst du deinen ersten Sparplan an." },
  ],
  checkliste: {
    titel: ["2 Regeln halten dein S Broker-Depot", "riba-frei"],
    punkte: [
      {
        titel: "Nur das Verrechnungskonto nutzen.",
        text: "Das Verrechnungskonto hat 0,00 % Zins. Zinsen gibt es nur auf dem Tagesgeldkonto KontoPlus: Zahl dort nichts ein, das Depot funktioniert ohne.",
      },
      { titel: "Finger weg von Derivaten, Optionsscheinen und Hebelprodukten.", text: "Übermäßige Unsicherheit (Gharar), unabhängig vom Broker nicht islamkonform." },
    ],
  },
  out: "s-broker",
  src: { oben: "lgasb1", mitte: "lgasb2", ende: "lgasb3" },
  seoBeschreibung: "Ohne Zinsen nutzbar, 0 € Depotgebühr, 0,95 € pro Order und ETF-Sparpläne für 0 €: das Direkt-Depot des S Broker im Depot-Vergleich.",
  knopf: "Beim S Broker eröffnen",
};

export default seite;
