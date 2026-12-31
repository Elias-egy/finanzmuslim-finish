import type { AnbieterSeite } from "../typ";

/**
 * /bbbank: „Warum die BBBank meine Nummer 2 ist“ (LGA-04, Elias 22.12.2026, Vault
 * raw/2026-12-22-elias-lga-04-feedback-antworten-je-thema.md). Texte aus dem Zweig lga3-bbbank (src/data/bbbankNummerZwei.ts):
 * BB_KURZ, BB_SCHRITTE (LGA7, Elias LGA-20: keine Startprämie, keine grauen Zeilen, kein „Passt zu dir“). Nicht übernommen: BB_PASST_NICHT und der Link auf /norisbank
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
  kurz: [
    { text: "Komplett zinsfrei, kein Dispo ab Start", schluessel: ["zinsfreiAbStart", "keinDispoAbStart"] },
    { text: "0\u00a0€ Kontoführung unter 30 oder ab 1.000\u00a0€ Geldeingang", schluessel: ["kontofuehrung"] },
    { text: "Bargeld einzahlen kostenlos in der Filiale", schluessel: ["bargeldEinzahlen"] },
  ],
  schritte: [
    { titel: "Antrag online ausfüllen", text: "Name, Adresse, Steuer-ID. Dauert ein paar Minuten." },
    { titel: "Per Video- oder E-Ident bestätigen", text: "Ausweis in die Kamera halten oder mit dem Online-Ausweis." },
    { titel: "App einrichten", text: "Karte kommt per Post, Beratung gibt es auch in der Filiale." },
  ],
  out: "bbbank-bettersmart",
  src: { oben: "lgabb1", mitte: "lgabb2", ende: "lgabb3" },
  seoBeschreibung: "Komplett zinsfrei, kein Dispo ab Start, 0 € Kontoführung unter 30 und Bargeld einzahlen in der Filiale: das BetterSmart Konto der BBBank im Girokonto-Vergleich.",
  knopf: "Bei der BBBank eröffnen",
};

export default seite;
