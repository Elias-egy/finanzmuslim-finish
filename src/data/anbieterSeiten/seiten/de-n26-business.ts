import type { AnbieterSeite } from "../typ";

/**
 * /n26-business: „Warum N26 meine Nummer 2 ist“ (LGA-10, 23.12.2026). Haus-Platz 2 im Geschäftskonto-Vergleich, darum kein
 * Superlativ und kein anderer Anbieter. Tarif im Vergleich: Business Smart (Kontoführung 4,90 €); die Startseite
 * /dein-investmentstart/n26-business nennt „Business Standard 0 €“, die Seite hier folgt dem Vergleich. Schritte wortgleich aus
 * src/data/investmentStart.ts (kurzname n26-business). Der Satz zur Business-Karte (nur Selbstständige) stammt aus den fakten dort.
 * Kein Halal-Urteil: nur die Werte des Vergleichs, die Belege je Zeile stehen dort.
 */
const seite: AnbieterSeite = {
  pfad: "/n26-business",
  art: "geschaeftskonto",
  land: "de",
  id: "n26-business-smart",
  name: "N26",
  pille: "Business Smart bei N26",
  logoName: "N26",
  domain: "n26.com",
  kurz: [
    { text: "Ohne Zinsen, kein Dispo ab Start", schluessel: ["zinsfreiAbStart", "keinDispoAbStart"] },
    { text: "Buchungen unbegrenzt kostenlos", schluessel: ["buchungen"] },
    { text: "10 Unterkonten", schluessel: ["unterkonten"] },
    { text: "Kartenzahlung in Fremdwährung 0\u00a0%", schluessel: ["fremdwaehrung"] },
  ],
  unterKurz: "Business Smart kostet 4,90\u00a0€ im Monat. Die Business-Karte gibt N26 nur an Selbstständige, zum Beispiel Freelancer.",
  passt: [
    { wenn: "Du bist Freelancer oder hast ein Gewerbe.", dann: "Das Konto ist für Selbstständige gedacht." },
    { wenn: "Du zahlst oft in Fremdwährung.", dann: "Die Kartenzahlung kostet dich 0\u00a0%." },
    { wenn: "Du willst Rücklagen trennen.", dann: "Dafür hast du 10 Unterkonten." },
  ],
  kriterienText: "Ohne Zinsen, ohne Dispo ab Start: die Werte des Business-Smart-Kontos im Überblick.",
  zusaetze: {
    keinDispoAbStart: "N26 führt das Konto als Guthabenkonto.",
    karteOhneKredit: "Die Mastercard bucht direkt vom Konto ab.",
    unterkonten: "Zum Beispiel für Steuer und Rücklagen.",
  },
  schritte: [
    { titel: "Antrag in der App", text: "Name, Adresse, Ausweis und deine Selbstständigkeit angeben. Dauert ein paar Minuten." },
    { titel: "Identität bestätigen", text: "Ausweis in die Kamera halten, alles in der App." },
    { titel: "Loslegen", text: "Die virtuelle Business-Mastercard ist sofort da." },
  ],
  out: "n26-business",
  src: { oben: "lgan26b1", mitte: "lgan26b2", ende: "lgan26b3" },
  seoBeschreibung: "Ohne Zinsen, kein Dispo ab Start, unbegrenzte Buchungen und 10 Unterkonten: das Business-Smart-Konto von N26 im Geschäftskonto-Vergleich.",
  knopf: "Bei N26 eröffnen",
};

export default seite;
