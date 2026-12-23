import { BBBANK_PRAEMIE } from "@/data/girokontoBonus";
import type { AnbieterSeite } from "../typ";

/**
 * /bbbank: „Warum die BBBank meine Nummer 2 ist“ (LGA-04, Elias 22.12.2026, Vault
 * raw/2026-12-22-elias-lga-04-feedback-antworten-je-thema.md). Texte aus dem Zweig lga3-bbbank (src/data/bbbankNummerZwei.ts):
 * BB_KURZ, BB_PASST, BB_PRAEMIE_ZEILE, BB_SCHRITTE. Nicht übernommen: BB_PASST_NICHT und der Link auf /norisbank
 * (auf Platz 2 steht kein anderer Anbieter, Regelbuch „Auf der Unterseite kein Angebot für einen anderen Broker“).
 * Die Belege je Zeile stehen im Vergleich (`quellen` des Anbieters); Filialen: Vault data/nachrichten/fakten.md bbbank-059
 * „über 70 Filialen“ (bbbank.de, 04.12.2026). Kein Halal-Urteil: nur die Werte des Vergleichs.
 */
const seite: AnbieterSeite = {
  pfad: "/bbbank",
  art: "girokonto",
  land: "de",
  id: "bbbank-bettersmart",
  name: "die BBBank",
  pille: "BetterSmart Konto bei der BBBank",
  logoName: "BBBank",
  domain: "bbbank.de",
  fakten: { praemie: `${BBBANK_PRAEMIE.betrag}\u00a0€` },
  kurz: [
    { text: "Komplett zinsfrei, kein Dispo ab Start", schluessel: ["zinsfreiAbStart", "keinDispoAbStart"] },
    { text: "0\u00a0€ Kontoführung unter 30 oder ab 1.000\u00a0€ Geldeingang", schluessel: ["kontofuehrung"] },
    { text: "Bargeld einzahlen kostenlos in der Filiale", schluessel: ["bargeldEinzahlen"] },
    { text: `${BBBANK_PRAEMIE.betrag}\u00a0€ Startprämie für Neukunden`, schluessel: ["fakten.praemie"] },
  ],
  unterKurz:
    "Startprämie: nur für Neukunden, die in den letzten 24 Monaten kein Girokonto bei der BBBank hatten. Die BBBank zahlt sie innerhalb von 8 Wochen aus und kann die Aktion jederzeit ändern.",
  passt: [
    { wenn: "Du willst eine Filiale in der Nähe.", dann: "Die BBBank hat über 70. Schau, ob eine bei dir in der Nähe ist." },
    { wenn: "Du willst Bargeld einzahlen.", dann: "In der Filiale kostet das nichts." },
    { wenn: "Du bist unter 30.", dann: "Dann zahlst du 0\u00a0€ Kontoführung, auch ohne Geldeingang." },
    { wenn: "Bei dir gehen im Monat 1.000\u00a0€ oder mehr ein.", dann: "Dann ist die Kontoführung auch 0\u00a0€, mit e-Postfach." },
  ],
  kriterienText: "Komplett zinsfrei, dazu Filialen: Das ist das Konto, wenn du vor Ort jemanden brauchst.",
  zusaetze: {
    keinDispoAbStart: "Einen Dispo gibt es nur, wenn du ihn selbst beantragst.",
    karteOhneKredit: "Die Visa Debitkarte bucht direkt von deinem Konto ab.",
    filialen: "Über 70. Schau, ob eine bei dir in der Nähe ist.",
    kontowechsel: "Meldet Arbeitgeber, Lastschriften und Daueraufträge für dich um.",
  },
  schritte: [
    { titel: "Antrag online ausfüllen", text: "Name, Adresse, Steuer-ID. Dauert ein paar Minuten." },
    { titel: "Per Video- oder E-Ident bestätigen", text: "Ausweis in die Kamera halten oder mit dem Online-Ausweis." },
    { titel: "App einrichten", text: "Karte kommt per Post, Beratung gibt es auch in der Filiale." },
  ],
  out: "bbbank-bettersmart",
  src: { oben: "lgabb1", mitte: "lgabb2", ende: "lgabb3" },
  seoBeschreibung: "Komplett zinsfrei, kein Dispo ab Start, Filialen und 50 € Startprämie: das BetterSmart Konto der BBBank im Girokonto-Vergleich.",
  knopf: "Bei der BBBank eröffnen",
};

export default seite;
