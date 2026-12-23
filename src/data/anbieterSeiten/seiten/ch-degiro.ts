import type { AnbieterSeite } from "../typ";

/**
 * /ch/degiro: „Warum DEGIRO meine Nummer 2 ist“ (LGA6, Schweiz, 23.12.2026). Kriterien, Platz und Belege kommen aus dem
 * Depot-Vergleich Schweiz (`degiro-depot-ch`, src/data/land/schweiz.ts). Der Partnerlink `degiro-ch` ist zurückgestellt
 * (src/data/land/zurueckgestellt.ts, Vertrag nicht unterschrieben, Link leer): darum `ohnePartner`, der Knopf geht direkt auf degiro.ch.
 * Wird der Link aktiv, wird aus `ohnePartner` ein `out` mit SubIDs. Kein Sparplan und keine Edelmetalle auf der Seite
 * (dort „nicht möglich“ und „0 von 1“). Auf Platz 2 kein Superlativ und kein anderer Anbieter. Kein Halal-Urteil: nur die Werte des Vergleichs.
 */
const seite: AnbieterSeite = {
  pfad: "/ch/degiro",
  art: "depot",
  land: "ch",
  id: "degiro-depot-ch",
  name: "DEGIRO",
  pille: "Depot bei DEGIRO",
  logoName: "DEGIRO",
  domain: "degiro.ch",
  kurz: [
    { text: "Ohne Zinsen nutzbar", schluessel: ["zinsfreiAbStart"] },
    { text: "9 von 10 Halal-ETFs und Fonds bestätigt", schluessel: ["halalEtfsFonds"] },
    { text: "0 CHF Depotgebühr im Jahr", schluessel: ["depotgebuehr"] },
    { text: "6 CHF pro Order an der SIX", schluessel: ["orderkosten"] },
  ],
  passt: [
    { wenn: "Du willst keine Depotgebühr zahlen.", dann: "Die Depotgebühr im Jahr ist 0 CHF." },
    { wenn: "Du kaufst an der Schweizer Börse.", dann: "Eine Order an der SIX kostet 6 CHF." },
  ],
  schritte: [
    { titel: "Antrag ausfüllen", text: "Name, Adresse und Ausweis." },
    { titel: "Identität bestätigen", text: "Mit deinem Ausweis." },
    { titel: "Geld einzahlen", text: "Danach kaufst du deine erste Anlage." },
  ],
  ohnePartner: true,
  src: { oben: "lgachdg1", mitte: "lgachdg2", ende: "lgachdg3" },
  seoBeschreibung: "Ohne Zinsen nutzbar, 9 von 10 Halal-ETFs und Fonds bestätigt und 0 CHF Depotgebühr: das Depot von DEGIRO im Depot-Vergleich für die Schweiz.",
  knopf: "Bei DEGIRO eröffnen",
};

export default seite;
