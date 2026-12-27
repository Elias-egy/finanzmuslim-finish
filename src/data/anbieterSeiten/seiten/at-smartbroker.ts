import type { AnbieterSeite } from "../typ";

/**
 * /at/smartbroker: „Warum Smartbroker+ meine Nummer 1 ist“ (LGA-10, 23.12.2026), Depot Österreich, Platz 1 (die Nummer 2, Scalable,
 * hat keine eigene Seite, darum kein Kasten „Meine Nummer 2“). `ohnePartner`: Der Partnerlink `smartbroker-at` ist zurückgestellt
 * (src/data/land/zurueckgestellt.ts, VG16: financeAds-Link für Österreich nicht belegt, partnerLinks.ts `aktiv` false), der Knopf
 * geht darum direkt auf die Seite des Anbieters. KESt wird bei Smartbroker+ nicht abgeführt (Vergleich: false): nicht als Vorteil
 * genannt, nichts dazu erfunden. Schritte: investmentStart hat für smartbroker-at keine eigenen, darum die drei schlichten
 * Depot-Schritte. Kein Halal-Urteil: nur die Werte des Vergleichs, Belege je Zeile dort.
 */
const seite: AnbieterSeite = {
  pfad: "/at/smartbroker",
  art: "depot",
  land: "at",
  id: "smartbroker-plus-depot-at",
  name: "Smartbroker+",
  pille: "Depot bei Smartbroker+",
  logoName: "Smartbroker+",
  domain: "smartbrokerplus.de",
  ohnePartner: true,
  kurz: [
    { text: "Ohne Zinsen nutzbar, Depotgebühr 0\u00a0€", schluessel: ["zinsfreiAbStart", "depotgebuehr"] },
    { text: "Halal-ETFs und Fonds kaufbar", schluessel: ["halalEtfsFonds"] },
    { text: "ETF-Sparplan 0\u00a0€, Sparrate ab 1\u00a0€", schluessel: ["etfSparplanKosten", "sparrate"] },
    { text: "Order ab 500\u00a0€ kostenlos, darunter 1\u00a0€", schluessel: ["orderkosten"] },
  ],
  schritte: [
    { titel: "Antrag online ausfüllen", text: "Name, Adresse, Ausweis." },
    { titel: "Identität bestätigen", text: "Mit deinem Ausweis." },
    { titel: "Geld einzahlen", text: "Danach legst du deinen ersten Sparplan an." },
  ],
  src: { oben: "lgaatsmb1", mitte: "lgaatsmb2", ende: "lgaatsmb3" },
  seoBeschreibung: "Ohne Zinsen nutzbar, 0 € Depotgebühr und Sparpläne ab 1 €: das Depot von Smartbroker+ im Depot-Vergleich für Österreich.",
  knopf: "Bei Smartbroker+ eröffnen",
};

export default seite;
