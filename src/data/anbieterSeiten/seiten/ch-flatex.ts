import type { AnbieterSeite } from "../typ";

/**
 * /ch/flatex: „Warum flatex meine Nummer 1 ist“ (LGA6, Schweiz, 23.12.2026). Kriterien, Platz und Belege kommen aus dem
 * Depot-Vergleich Schweiz (`flatex-depot-ch`, src/data/land/schweiz.ts). Für flatex Schweiz gibt es keinen Partnerlink
 * (nur `flatex` für Deutschland und `flatex-at`): der Knopf geht direkt auf flatex.de, die Domain steht so im Vergleich.
 * Schritte schlicht gehalten, kein Eintrag für die Schweiz in src/data/investmentStart.ts. Kein Halal-Urteil: nur die Werte des Vergleichs.
 */
const seite: AnbieterSeite = {
  pfad: "/ch/flatex",
  art: "depot",
  land: "ch",
  id: "flatex-depot-ch",
  name: "flatex",
  pille: "Depot bei flatex",
  logoName: "flatex",
  domain: "flatex.de",
  kurz: [
    { text: "Ohne Zinsen nutzbar, alle Halal-ETFs und Fonds kaufbar", schluessel: ["zinsfreiAbStart", "halalEtfsFonds"] },
    { text: "0\u00a0CHF Depotgebühr im Jahr", schluessel: ["depotgebuehr"] },
    { text: "5,90\u00a0CHF pro Order an der SIX", schluessel: ["orderkosten"] },
    { text: "ETF-Sparplan ab 25\u00a0CHF, 0\u00a0% Kosten", schluessel: ["sparrate", "etfSparplanKosten"] },
  ],
  passt: [
    { wenn: "Du sparst jeden Monat.", dann: "Der ETF-Sparplan startet ab 25\u00a0CHF." },
    { wenn: "Du willst an mehreren Börsen kaufen.", dann: "Du handelst in CH, EU, USA und OTC." },
  ],
  schritte: [
    { titel: "Antrag ausfüllen", text: "Name, Adresse und Ausweis." },
    { titel: "Identität bestätigen", text: "Mit deinem Ausweis." },
    { titel: "Geld einzahlen", text: "Danach kaufst du deine erste Anlage." },
  ],
  ohnePartner: true,
  src: { oben: "lgachfx1", mitte: "lgachfx2", ende: "lgachfx3" },
  seoBeschreibung: "Ohne Zinsen nutzbar, alle Halal-ETFs und Fonds kaufbar und 0\u00a0CHF Depotgebühr: das Depot von flatex im Depot-Vergleich für die Schweiz.",
  knopf: "Bei flatex eröffnen",
};

export default seite;
