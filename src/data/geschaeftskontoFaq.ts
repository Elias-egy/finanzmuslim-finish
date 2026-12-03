import { geschaeftskontoAnzeige } from "./anzeige/geschaeftskonto";
import { reihenfolgeAntwortGeschaeft } from "./reihenfolgeText";
import { zahlwort } from "./anzahlen";

/** Fragen und Antworten des Geschäftskonto-Vergleichs (VG2, 23.11.2026). Eigene Datei, damit ein Test sie lesen kann.
 *  VG22 (SEO99): „Welches Geschäftskonto ist halal?“ und „Ist ein Geschäftskonto ein Girokonto?“ sind neu (in `geschaeftsFragen()`), höchstens 10 Fragen je
 *  Seite: „Warum zählt der Dispo?“ und „Was heißt „Offen“ bei den Zinsen?“ fielen weg, beides steht im Ratgeber („Dispo und Kreditrahmen“) und im Kasten
 *  „Worauf wir bei Geschäftskonten achten“. */
const KOSTENLOS = geschaeftskontoAnzeige.filter((a) => a.werte.kontofuehrung === "0 €").length;
const HOECHSTPREIS = Math.max(
  ...geschaeftskontoAnzeige.map((a) => Number(String(a.werte.kontofuehrung).match(/^[\d.,]+/)?.[0].replace(",", ".") ?? 0)),
);

export const GESCHAEFT_FAQ = [
  {
    frage: "Ist ein Geschäftskonto Pflicht?",
    antwort:
      "Für Freiberufler und Einzelunternehmer ist es keine Pflicht. Ein eigenes Konto trennt aber Privates und Geschäftliches und erspart dir Arbeit bei der Steuer. Eine GmbH oder UG braucht ein Konto auf den Namen der Gesellschaft.",
  },
  {
    frage: "Welche Rechtsform passt zu welchem Konto?",
    antwort:
      "Nicht jedes Konto nimmt jede Rechtsform. Die Zeile „Für wen“ zeigt es je Konto. N26 Business gibt es zum Beispiel nur für selbstständige natürliche Personen, also Freiberufler und Einzelunternehmer. Nutze den Filter, wenn du eine GmbH oder UG führst.",
  },
  {
    frage: "Sind Zinskonten und Geldmarktfonds bei Geschäftskonten erlaubt?",
    antwort:
      "Das sind Zinsprodukte. Wir empfehlen sie nicht und zeigen sie nirgends als Vorteil. Ob sie für dich in Ordnung sind, entscheidest du selbst, im Zweifel mit einem Gelehrten.",
  },
  {
    frage: "Was kostet ein Geschäftskonto?",
    antwort: `Das reicht von 0 € bis ${HOECHSTPREIS.toLocaleString("de-DE", { maximumFractionDigits: 0 })} € im Monat. ${zahlwort(KOSTENLOS, true)} Konten in dieser Liste haben keine Kontoführung. Dazu kommen je nach Konto Kosten für Buchungen, Bargeld und weitere Karten.`,
  },
  { frage: "Wie entsteht die Reihenfolge?", antwort: reihenfolgeAntwortGeschaeft() },
];

