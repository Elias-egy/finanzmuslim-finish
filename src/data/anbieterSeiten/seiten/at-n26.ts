import type { AnbieterSeite } from "../typ";

/**
 * /at/n26: „Warum N26 meine Nummer 2 ist“ (LGA-10, 23.12.2026), Girokonto Österreich, Platz 2: kein Superlativ, kein anderer
 * Anbieter. Wörter des Landes: „Keine Überziehung möglich“ statt Dispo. Schritte wortgleich aus src/data/investmentStart.ts
 * (kurzname n26-at). Der dortige Satz zum selbst aktivierbaren Überziehungsrahmen steht nicht auf der Seite, weil der Vergleich
 * „Keine Überziehung möglich“ führt. Kein Halal-Urteil: nur die Werte des Vergleichs, Belege je Zeile dort.
 */
const seite: AnbieterSeite = {
  pfad: "/at/n26",
  art: "girokonto",
  land: "at",
  id: "n26-standard-at",
  name: "N26",
  pille: "Standard Konto bei N26",
  logoName: "N26",
  domain: "n26.com",
  kurz: [
    { text: "Ohne Zinsen, keine Überziehung möglich", schluessel: ["zinsfreiAbStart", "keinDispoAbStart"] },
    { text: "0\u00a0€ Kontoführung im Monat", schluessel: ["kontofuehrung"] },
    { text: "Unbegrenzt kostenlos abheben", schluessel: ["abhebungen"] },
    { text: "Kartenzahlung in Fremdwährung 0\u00a0€", schluessel: ["auslandFremdZahlen"] },
  ],
  passt: [
    { wenn: "Du willst alles in der App erledigen.", dann: "Antrag, Ausweis und Karte laufen ohne Filiale." },
    { wenn: "Du zahlst oft im Ausland.", dann: "Die Kartenzahlung in Fremdwährung kostet 0\u00a0€." },
  ],
  kriterienText: "Ohne Zinsen, ohne Überziehung, ohne Grundgebühr: die Werte des Standard Kontos im Überblick.",
  zusaetze: {
    karteOhneKredit: "Die Mastercard bucht direkt vom Konto ab.",
  },
  schritte: [
    { titel: "Antrag in der App", text: "Name, Adresse und Ausweis. Dauert ein paar Minuten." },
    { titel: "Identität bestätigen", text: "Ausweis in die Kamera halten, alles in der App." },
    { titel: "Loslegen", text: "Die virtuelle Karte ist sofort da, danach Apple Pay oder Google Pay einrichten." },
  ],
  out: "n26-at",
  src: { oben: "lgaatn261", mitte: "lgaatn262", ende: "lgaatn263" },
  seoBeschreibung: "Ohne Zinsen, keine Überziehung möglich und 0 € Kontoführung: das Standard Konto von N26 im Girokonto-Vergleich für Österreich.",
  knopf: "Bei N26 eröffnen",
};

export default seite;
