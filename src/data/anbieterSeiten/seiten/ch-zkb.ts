import type { AnbieterSeite } from "../typ";

/**
 * /ch/zkb: „Warum die Zürcher Kantonalbank meine Nummer 2 ist“ (LGA6, Schweiz, 23.12.2026). Kriterien, Platz und Belege
 * kommen aus dem Girokonto-Vergleich Schweiz (`zkb-privatkonto-ch`, src/data/land/schweiz.ts). Kein Partnerlink: der Knopf
 * geht direkt auf zkb.ch. Auf Platz 2 kein Superlativ und kein anderer Anbieter. Kein Halal-Urteil: nur die Werte des Vergleichs.
 */
const seite: AnbieterSeite = {
  pfad: "/ch/zkb",
  art: "girokonto",
  land: "ch",
  id: "zkb-privatkonto-ch",
  name: "die Zürcher Kantonalbank",
  pille: "Privatkonto bei der Zürcher Kantonalbank",
  logoName: "Zürcher Kantonalbank",
  domain: "zkb.ch",
  kurz: [
    { text: "Ohne Zinsen nutzbar, kein Überzug möglich", schluessel: ["zinsfreiAbStart", "keinDispoAbStart"] },
    { text: "0 CHF Kontoführung, bis zu 3 Privatkonten", schluessel: ["kontofuehrung"] },
    { text: "Bargeld einzahlen kostenlos", schluessel: ["bargeldEinzahlen"] },
    { text: "Gratis abheben an den Geldautomaten aller Kantonalbanken", schluessel: ["abhebungen"] },
  ],
  passt: [
    { wenn: "Du zahlst Bargeld ein.", dann: "Das kostet nichts." },
    { wenn: "Du hebst oft Bargeld ab.", dann: "An den Geldautomaten aller Kantonalbanken in CHF ist es gratis." },
  ],
  schritte: [
    { titel: "Konto beantragen", text: "Name, Adresse und Ausweis." },
    { titel: "Identität bestätigen", text: "Mit deinem Ausweis." },
    { titel: "Loslegen", text: "Danach kommt deine Karte." },
  ],
  ohnePartner: true,
  src: { oben: "lgachzkb1", mitte: "lgachzkb2", ende: "lgachzkb3" },
  seoBeschreibung: "Ohne Zinsen nutzbar, kein Überzug möglich und 0 CHF Kontoführung: das Privatkonto der Zürcher Kantonalbank im Girokonto-Vergleich für die Schweiz.",
  knopf: "Bei der Zürcher Kantonalbank eröffnen",
};

export default seite;
