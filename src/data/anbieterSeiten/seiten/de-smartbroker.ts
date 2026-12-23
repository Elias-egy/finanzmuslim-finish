import type { AnbieterSeite } from "../typ";

/**
 * /smartbroker: „Warum Smartbroker+ meine Nummer 3 ist“ (LGA6). Kurzpunkte nur mit Werten des Vergleichs (depotgebuehr,
 * orderkosten, etfSparplanKosten, aktienSparplanKosten, sparrate). Checkliste wortgleich aus src/data/investmentStart.ts
 * (kurzname smartbroker). Platz 3: kein Superlativ, kein anderer Anbieter. Kein Halal-Urteil: nur die Vergleichswerte.
 */
const seite: AnbieterSeite = {
  pfad: "/smartbroker",
  art: "depot",
  land: "de",
  id: "smartbroker-plus-depot",
  name: "Smartbroker+",
  pille: "Depot bei Smartbroker+",
  logoName: "Smartbroker+",
  domain: "smartbrokerplus.de",
  kurz: [
    { text: "Ohne Zinsen nutzbar", schluessel: ["zinsfreiAbStart"] },
    { text: "0\u00a0€ Depotgebühr", schluessel: ["depotgebuehr"] },
    { text: "Order ab 500\u00a0€ für 0\u00a0€, darunter 1\u00a0€", schluessel: ["orderkosten"] },
    { text: "ETF- und Aktien-Sparpläne für 0\u00a0€, ab 1\u00a0€ im Monat", schluessel: ["etfSparplanKosten", "aktienSparplanKosten", "sparrate"] },
  ],
  schritte: [
    { titel: "Antrag online ausfüllen", text: "Name, Adresse, Steuer-ID." },
    { titel: "Identität bestätigen", text: "Mit deinem Ausweis." },
    { titel: "Geld einzahlen", text: "Danach legst du deinen ersten Sparplan an." },
  ],
  checkliste: {
    titel: ["2 Regeln halten dein Smartbroker+-Depot", "riba-frei"],
    punkte: [
      {
        titel: "Kein Zinskonto eröffnen.",
        text: "Smartbroker+ bietet ein Zinskonto mit Guthabenzins an. Eröffne es nicht, dein Depot funktioniert ohne.",
      },
      { titel: "Finger weg von Derivaten, Optionsscheinen und Hebelprodukten.", text: "Übermäßige Unsicherheit (Gharar), unabhängig vom Broker nicht islamkonform." },
    ],
  },
  out: "smartbroker",
  src: { oben: "lgasmb1", mitte: "lgasmb2", ende: "lgasmb3" },
  seoBeschreibung: "Ohne Zinsen nutzbar, 0 € Depotgebühr und Sparpläne für 0 € ab 1 € im Monat: das Depot von Smartbroker+ im Depot-Vergleich.",
  knopf: "Bei Smartbroker+ eröffnen",
};

export default seite;
