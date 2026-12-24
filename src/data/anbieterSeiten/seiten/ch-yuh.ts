import type { AnbieterSeite } from "../typ";

/**
 * /ch/yuh: „Warum Yuh meine Nummer 3 ist“ (LGA6, Schweiz, 23.12.2026; Platz 3 seit dem Abgleich mit main am 24.12.2026, Titel rechnet sich aus dem Vergleich). Kriterien, Platz und Belege kommen aus dem
 * Girokonto-Vergleich Schweiz (`yuh-konto-ch`, src/data/land/schweiz.ts). Kein Partnerlink: der Knopf geht direkt auf yuh.com.
 * Schritte schlicht gehalten, Yuh hat in src/data/investmentStart.ts keinen Eintrag. Kein Halal-Urteil: nur die Werte des Vergleichs.
 */
const seite: AnbieterSeite = {
  pfad: "/ch/yuh",
  art: "girokonto",
  land: "ch",
  id: "yuh-konto-ch",
  name: "Yuh",
  pille: "Konto bei Yuh",
  logoName: "Yuh",
  domain: "yuh.com",
  kurz: [
    { text: "Ohne Zinsen nutzbar, kein Überzug möglich", schluessel: ["zinsfreiAbStart", "keinDispoAbStart"] },
    { text: "0\u00a0CHF Kontoführung im Monat", schluessel: ["kontofuehrung"] },
    { text: "Debit Mastercard für 0\u00a0CHF", schluessel: ["debitkarte"] },
    { text: "Apple Pay und Google Pay", schluessel: ["applePay"] },
  ],
  schritte: [
    { titel: "Konto beantragen", text: "Name, Adresse und Ausweis." },
    { titel: "Identität bestätigen", text: "Mit deinem Ausweis." },
    { titel: "Loslegen", text: "Danach kommt deine Karte." },
  ],
  ohnePartner: true,
  src: { oben: "lgachyuh1", mitte: "lgachyuh2", ende: "lgachyuh3" },
  seoBeschreibung: "Ohne Zinsen nutzbar, kein Überzug möglich und 0\u00a0CHF Kontoführung im Monat: das Konto von Yuh im Girokonto-Vergleich für die Schweiz.",
  knopf: "Bei Yuh eröffnen",
};

export default seite;
