import type { AnbieterSeite } from "../typ";

/**
 * /consorsbank: „Warum die Consorsbank meine Nummer 3 ist“ (LGA6). Schritte wortgleich aus src/data/investmentStart.ts
 * (kurzname consorsbank-girokonto). Kurzpunkte nur mit Werten des Vergleichs (kontofuehrung, debitkarte, girocard, abhebungen).
 * Kein Superlativ und kein anderer Anbieter (Platz 3). Kein Halal-Urteil: nur die Vergleichswerte.
 */
const seite: AnbieterSeite = {
  pfad: "/consorsbank",
  art: "girokonto",
  land: "de",
  id: "consorsbank-girokonto",
  name: "die Consorsbank",
  pille: "Girokonto bei der Consorsbank",
  logoName: "Consorsbank",
  domain: "consorsbank.de",
  kurz: [
    { text: "Ohne Zinsen nutzbar, kein Dispo ab Start", schluessel: ["zinsfreiAbStart", "keinDispoAbStart"] },
    { text: "0\u00a0€ Kontoführung ab 700\u00a0€ Geldeingang oder unter 31", schluessel: ["kontofuehrung"] },
    { text: "Visa Debitkarte und Girocard für 0\u00a0€", schluessel: ["debitkarte", "girocard"] },
    { text: "Abheben am Automaten unbegrenzt kostenlos", schluessel: ["abhebungen"] },
  ],
  schritte: [
    { titel: "Antrag online ausfüllen", text: "Das Girokonto eröffnest du komplett online." },
    { titel: "Per Video-, Post- oder E-Ident bestätigen", text: "Ausweis in die Kamera halten, in der Postfiliale vorzeigen oder mit dem Online-Ausweis bestätigen." },
    { titel: "Loslegen", text: "Die Visa Debitkarte kommt per Post, danach Apple Pay einrichten." },
  ],
  out: "consorsbank-girokonto",
  src: { oben: "lgacons1", mitte: "lgacons2", ende: "lgacons3" },
  seoBeschreibung: "Ohne Zinsen nutzbar, kein Dispo ab Start, 0 € Kontoführung ab 700 € Geldeingang oder unter 31: das Girokonto der Consorsbank im Girokonto-Vergleich.",
  knopf: "Bei der Consorsbank eröffnen",
};

export default seite;
