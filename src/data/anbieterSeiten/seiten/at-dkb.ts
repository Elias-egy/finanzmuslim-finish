import type { AnbieterSeite } from "../typ";

/**
 * /at/dkb: „Warum die DKB meine Nummer 1 ist“ (LGA-10, 23.12.2026), Girokonto Österreich, Platz 1 (die Nummer 2, /at/n26, zeigt
 * die Seite von selbst klein). Wörter des Landes: „Keine Überziehung möglich“ statt Dispo (Vergleich Österreich). Schritte wortgleich
 * aus src/data/investmentStart.ts (kurzname dkb-girokonto-at). Kein Halal-Urteil: nur die Werte des Vergleichs, Belege je Zeile dort.
 */
const seite: AnbieterSeite = {
  pfad: "/at/dkb",
  art: "girokonto",
  land: "at",
  id: "dkb-girokonto-at",
  name: "die DKB",
  pille: "Girokonto bei der DKB",
  logoName: "DKB",
  domain: "dkb.de",
  kurz: [
    { text: "Ohne Zinsen, keine Überziehung möglich", schluessel: ["zinsfreiAbStart", "keinDispoAbStart"] },
    { text: "0\u00a0€ Kontoführung ab 700\u00a0€ Geldeingang oder unter 28", schluessel: ["kontofuehrung"] },
    { text: "Visa-Debitkarte ohne Monatsgebühr", schluessel: ["debitkarte"] },
    { text: "Unbegrenzt kostenlos abheben", schluessel: ["abhebungen"] },
  ],
  unterKurz: "Mit Wohnsitz in Österreich bestätigst du deine Identität per Video-Ident.",
  passt: [
    { wenn: "Du hast mindestens 700\u00a0€ Geldeingang im Monat.", dann: "Dann kostet die Kontoführung nichts." },
    { wenn: "Du bist unter 28.", dann: "Dann kostet die Kontoführung auch nichts." },
    { wenn: "Du hebst oft Bargeld ab.", dann: "Die Abhebungen sind unbegrenzt kostenlos." },
  ],
  kriterienText: "Ohne Zinsen, ohne Überziehung, mit kostenlosen Abhebungen: das Girokonto der DKB im Überblick.",
  zusaetze: {
    karteOhneKredit: "Die Visa-Debitkarte bucht direkt vom Konto ab, ohne Kreditrahmen und ohne Teilzahlung.",
  },
  schritte: [
    { titel: "Antrag online ausfüllen", text: "Name, Adresse und Ausweis. Dauert ein paar Minuten." },
    { titel: "Per Video-Ident bestätigen", text: "Mit Wohnsitz in Österreich geht es nur per Video-Ident." },
    { titel: "App einrichten", text: "Die Karte kommt per Post, danach Apple Pay einrichten." },
  ],
  out: "dkb-girokonto-at",
  src: { oben: "lgaatdkb1", mitte: "lgaatdkb2", ende: "lgaatdkb3" },
  seoBeschreibung: "Ohne Zinsen, keine Überziehung möglich und kostenlose Abhebungen: das Girokonto der DKB im Girokonto-Vergleich für Österreich.",
  knopf: "Bei der DKB eröffnen",
};

export default seite;
