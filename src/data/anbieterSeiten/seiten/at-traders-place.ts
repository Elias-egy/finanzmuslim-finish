import type { AnbieterSeite } from "../typ";

/**
 * /at/traders-place: „Warum Traders Place meine Nummer 2 ist“ (LGA-10, 23.12.2026), Depot Österreich, Platz 2: kein Superlativ,
 * kein anderer Anbieter. Partnerlink `traders-place-at` (FinanceQuality, Gebiet DE und AT). KESt wird bei Traders Place nicht
 * abgeführt (Vergleich: false): nicht als Vorteil genannt, nichts dazu erfunden. Schritte: investmentStart hat für traders-place-at
 * keine eigenen, darum die drei schlichten Depot-Schritte. Kein Halal-Urteil: nur die Werte des Vergleichs, Belege je Zeile dort.
 */
const seite: AnbieterSeite = {
  pfad: "/at/traders-place",
  art: "depot",
  land: "at",
  id: "traders-place-depot-at",
  name: "Traders Place",
  pille: "Depot bei Traders Place",
  logoName: "Traders Place",
  domain: "tradersplace.de",
  kurz: [
    { text: "Ohne Zinsen nutzbar, Depotgebühr 0\u00a0€", schluessel: ["zinsfreiAbStart", "depotgebuehr"] },
    { text: "ETF-Sparplan 0\u00a0€, Sparrate 1\u00a0€ bis 7.500\u00a0€", schluessel: ["etfSparplanKosten", "sparrate"] },
    { text: "Sparplan von wöchentlich bis jährlich", schluessel: ["intervalle"] },
    { text: "Order ab 500\u00a0€ kostenlos, darunter 0,95\u00a0€", schluessel: ["orderkosten"] },
  ],
  passt: [
    { wenn: "Du sparst gern in kurzen Abständen.", dann: "Der Sparplan läuft auch wöchentlich." },
    { wenn: "Du willst keine Depotgebühr zahlen.", dann: "Das Depot kostet 0\u00a0€ im Jahr." },
  ],
  kriterienText: "Ohne Zinsen, mit Halal-ETFs, Sukuk und Edelmetallen: das Depot von Traders Place im Überblick.",
  schritte: [
    { titel: "Antrag online ausfüllen", text: "Name, Adresse, Ausweis." },
    { titel: "Identität bestätigen", text: "Mit deinem Ausweis." },
    { titel: "Geld einzahlen", text: "Danach legst du deinen ersten Sparplan an." },
  ],
  out: "traders-place-at",
  src: { oben: "lgaattp1", mitte: "lgaattp2", ende: "lgaattp3" },
  seoBeschreibung: "Ohne Zinsen nutzbar, 0 € Depotgebühr und Sparpläne von 1 € bis 7.500 €: das Depot von Traders Place im Depot-Vergleich für Österreich.",
  knopf: "Bei Traders Place eröffnen",
};

export default seite;
