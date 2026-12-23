import type { AnbieterSeite } from "../typ";

/**
 * /vivid: „Warum Vivid meine Nummer 1 ist“ (LGA-04, Elias 22.12.2026, Vault
 * raw/2026-12-22-elias-lga-04-feedback-antworten-je-thema.md): zwei Knöpfe, Vivid für GmbH und UG, Vivid für Freelancer,
 * je mit „für wen“. Texte aus dem Zweig lga3-vivid (src/data/vividNummerEins.ts): VIVID_KURZ und die Schritte aus
 * src/data/investmentStart.ts (vivid-business). Kriterien vom Tarif auf Platz 1 (Freelance Standard), Belege je Zeile im
 * Vergleich. Der Satz zum Zinskonto steht nur am Knopf (zinsHinweis, src/data/zinsHinweise.ts), Zinskonto nicht beworben.
 * Höhere Tarife (Basic, Pro, Prime, Enterprise) nicht auf der Seite.
 */
const seite: AnbieterSeite = {
  pfad: "/vivid",
  art: "geschaeftskonto",
  land: "de",
  id: "vivid-freelance-standard",
  name: "Vivid",
  pille: "Geschäftskonto bei Vivid",
  logoName: "Vivid",
  domain: "vivid.money",
  kurz: [
    { text: "Ohne Zinsen, kein Dispo ab Start", schluessel: ["zinsfreiAbStart", "keinDispoAbStart"] },
    { text: "0\u00a0€ Kontoführung im Start-Tarif", schluessel: ["kontofuehrung"] },
    { text: "Buchungen unbegrenzt kostenlos", schluessel: ["buchungen"] },
    { text: "Unterkonten unbegrenzt", schluessel: ["unterkonten"] },
  ],
  kriterienText: "Ohne Zinsen, ohne Grundgebühr zum Start.",
  zusaetze: {
    keinDispoAbStart: "Vivid bietet keinen Dispo an.",
    karteOhneKredit: "Die Visa-Karte bucht direkt vom Konto ab.",
    unterkonten: "Zum Beispiel für Steuer und Rücklagen.",
  },
  wege: [
    {
      titel: "Vivid für GmbH und UG",
      id: "vivid-business-free-start",
      out: "vivid-business",
      src: { oben: "lgavgmbh1", ende: "lgavgmbh2" },
    },
    {
      titel: "Vivid für Freelancer",
      id: "vivid-freelance-standard",
      out: "vivid-freelance",
      src: { oben: "lgavfree1", ende: "lgavfree2" },
    },
  ],
  zinsHinweis: true,
  schritte: [
    { titel: "Konto online eröffnen", text: "Du richtest das Geschäftskonto in der App ein, ohne Filiale." },
    { titel: "Identität bestätigen", text: "Ausweis in die Kamera halten, alles in der App." },
    { titel: "Loslegen", text: "Die Visa-Karte bestellst du in der App." },
  ],
  seoBeschreibung: "Geschäftskonto ohne Zinsen, 0 € Kontoführung im Start-Tarif und unbegrenzte Unterkonten: Vivid für GmbH, UG und Freelancer im Geschäftskonto-Vergleich.",
  knopf: "Konto eröffnen",
};

export default seite;
