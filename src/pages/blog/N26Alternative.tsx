import { TL } from "@/components/blog/bausteine";
import type { Frage } from "@/components/blog/bausteine2";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { TITELBILD } from "@/data/titelbilder";
import KontoAlternativeSeite, {
  ANKER_BANKKONTO,
  AnkerLink,
  GIRO,
  KT_ANTWORT,
  KT_SATZ,
  halalAntwort,
  kontext,
  nennenMitArtikel,
  titelVon,
  titleTagVon,
  type MarkeConfig,
  type Nebenwort,
} from "./kontoAlternative";

/**
 * „Beste N26 Alternative 2026: 7 Konten für Muslime“ (SEO103-8, E4 der Themenliste, Hauptwort „n26 alternative“ 250 Suchen, KD 0, Ahrefs 03.12.2026).
 * Gemeinsamer Teil und Bausteine: kontoAlternative.tsx. Werte von N26 nur aus dem Datensatz `n26-standard` (Platz 8 im Bankkonto-Vergleich).
 * Die Leser-Stimme (Kommentar 11.11.2026) steht nur als Stimme eines Lesers, nicht als Tatsache über die Bank; die Antwort kommt aus den Daten (zinsHinweis, Quelle der Zinsen).
 * Nebenwörter: n26 zinsen, n26 kosten, n26 gebühren aus Ahrefs (03.12.2026, Liste 3), der Rest aus Google-Vorschlägen vom 03.12.2026.
 */

const DATEN_ID = "n26-standard";
const n26 = girokontoAnzeige.find((a) => a.id === DATEN_ID)!;

/** Zinssatz des N26 Tagesgeldkontos für N26 Standard aus der Quelle der Vergleichsdaten („N26 Smart & N26 Standard: 0,25 % p.a.“); ohne Treffer keine Zahl. */
export const tagesgeldSatz = (): string | null => {
  const q = (n26 as unknown as { quellen?: { zinsfreiAbStart?: { hinweis?: string } } }).quellen?.zinsfreiAbStart?.hinweis ?? "";
  const m = /N26 Standard:\s*([\d,]+)\s*% p\.a\./.exec(q);
  return m ? `${m[1]} %` : null;
};

export const BOX: Nebenwort[] = [
  { wort: "n26 zinsen", volumen: 350, quelle: "ahrefs", platz: "faq", wortlaut: "N26 Zinsen: Kann man sie abwählen?" },
  { wort: "n26 kosten", volumen: 200, quelle: "ahrefs", platz: "text", wortlaut: "Das sind die N26 Kosten." },
  { wort: "n26 gebühren", volumen: 100, quelle: "ahrefs", platz: "text", wortlaut: "N26 Gebühren gibt es beim Abheben im Ausland." },
  { wort: "alternative zu n26", volumen: 0, quelle: "google", platz: "faq", wortlaut: "Welche Alternative zu N26 passt für Muslime?" },
  { wort: "n26 alternativen", volumen: 0, quelle: "google", platz: "h2", wortlaut: "Die 7 N26 Alternativen" },
  { wort: "banken wie n26", volumen: 0, quelle: "google", platz: "faq", wortlaut: "Welche Online Banken wie N26 gibt es?" },
  { wort: "online banken wie n26", volumen: 0, quelle: "google", platz: "faq", wortlaut: "Welche Online Banken wie N26 gibt es?" },
  { wort: "n26 konkurrenz", volumen: 0, quelle: "google", platz: "text", wortlaut: "Zur N26 Konkurrenz in unserer Liste gehören Konten mit Girocard und Konten ohne." },
  { wort: "n26 girocard", volumen: 0, quelle: "google", platz: "faq", wortlaut: "Gibt es eine N26 Girocard?" },
  { wort: "n26 bargeld einzahlen", volumen: 0, quelle: "google", platz: "faq", wortlaut: "Kann man bei N26 Bargeld einzahlen?" },
  { wort: "n26 dispo", volumen: 0, quelle: "google", platz: "faq", wortlaut: "N26 Dispo: Gibt es einen?" },
  { wort: "n26 tagesgeld", volumen: 0, quelle: "google", platz: "text", wortlaut: "Zinsen gibt es nur auf dem N26 Tagesgeldkonto." },
  { wort: "n26 ohne zinsen", volumen: 0, quelle: "google", platz: "text", wortlaut: "Du kannst N26 ohne Zinsen nutzen." },
  { wort: "n26 halal", volumen: 0, quelle: "google", platz: "faq", wortlaut: "Ist N26 halal?" },
];

const VEROEFFENTLICHT = { text: "03.12.2026", iso: "2026-12-03T09:00:00+01:00" };
const AKTUALISIERT = { text: "04.12.2026", iso: "2026-12-04T09:00:00+01:00" };

export const CONFIG: MarkeConfig = {
  titelbild: TITELBILD.alternativeN26,
  veroeffentlicht: VEROEFFENTLICHT,
  aktualisiert: AKTUALISIERT,
  slug: "n26-alternative",
  pfad: "/blog/n26-alternative",
  name: "N26",
  datenId: DATEN_ID,
  hauptwort: "n26 alternative",
  vergleichName: "N26",
  klammerName: "N26",
  tabellenName: "N26",
  verglichenSatz: "N26 steht in der Tabelle in der ersten Zeile, mit Werten aus denselben Daten wie die Alternativen. In der Liste steht es nicht.",
  h2Ueberblick: "N26 und die Alternativen auf einen Blick",
  h2Warum: "Warum Leute von N26 wechseln",
  h2Liste: (n) => `Die ${n} N26 Alternativen`,
  h3Tabelle: "N26 Alternativen in der Tabelle",
  imListeSchema: "N26 Alternativen für Muslime 2026: KT Bank und Konten ohne Zinsen",
  meta: (k) =>
    `N26 Alternative für Muslime: ${k.n} Bankkonten ohne Zinsen und ohne Dispo. Mit Girocard, Bargeld einzahlen und Kosten im Überblick. N26 liegt auf Platz ${k.platz} von ${k.anzahl}.`,
  einstieg: (k) => [
    <>
      Du suchst eine N26 Alternative? Ein Leser schreibt uns: <span data-leser-stimme="">„Bei N26 gibts 0,25% Zinsen, kann man die abwählen?“</span>
    </>,
    "Bei N26 gibt es Zinsen nur auf dem Tagesgeldkonto, das du in der App eigens eröffnen müsstest. Eröffne es nicht. Das Konto selbst zahlt keine.",
    `Willst du trotzdem wechseln? Hier siehst du ${k.n} Bankkonten, die du statt N26 nutzen kannst. Du kannst sie alle ohne Zinsen nutzen, und nach der Eröffnung wird dir kein Dispo eingeräumt.`,
    KT_SATZ,
    `N26 liegt in unserem Vergleich auf Platz ${k.platz} von ${k.anzahl}.`,
  ],
  ueberblick: (k) => [
    `N26 steht in der Tabelle in der ersten Zeile, darunter die ${k.n} Alternativen. Zur N26 Konkurrenz in unserer Liste gehören Konten mit Girocard und Konten ohne.`,
  ],
  warum: () => (
    <>
      <p>Das fehlt bei N26:</p>
      <ul>
        <li>Eine Girocard. Du bekommst nur die Mastercard Debitkarte.</li>
        <li>Bargeld einzahlen kostet 1,5 % und geht nur bei teilnehmenden Handelspartnern.</li>
        <li>Kostenlos abheben kannst du in Deutschland 3 Mal im Monat.</li>
      </ul>
      <p>
        Dafür kostet das Konto 0 € im Monat, ohne Bedingung. Das sind die N26 Kosten. Bezahlen in Fremdwährung kostet nichts, Apple Pay und Google Pay gehen auch.
      </p>
      <p>N26 Gebühren gibt es beim Abheben im Ausland: Im Euro-Raum kostet es 2 €, in Fremdwährung 1,7 %.</p>
      <p>Die Zinsen sind kein Wechselgrund. Du kannst N26 ohne Zinsen nutzen, das Tagesgeld eröffnest du nur selbst.</p>
      <p>
        Brauchst du eine Girocard oder Bargeld einzahlen, schau zur <AnkerLink id="norisbank">Norisbank</AnkerLink>. Eine Filiale hat die <AnkerLink id="bbbank">BBBank</AnkerLink>.
      </p>
    </>
  ),
  fragen: (k): Frage[] => {
    const satz = tagesgeldSatz();
    return [
      {
        frage: "N26 Zinsen: Kann man sie abwählen?",
        antwort: [
          "Auf dem Hauptkonto zahlt N26 keine Zinsen, abwählen musst du dort nichts.",
          `Zinsen gibt es nur auf dem N26 Tagesgeldkonto${satz ? `, für N26 Standard laut N26 ${satz} im Jahr` : ""}. Das Konto eröffnest du in der App selbst. Eröffnest du es nicht, bekommst du keine Zinsen.`,
        ],
      },
      {
        frage: "Welche Alternative zu N26 passt für Muslime?",
        antwort: [
          `Das hängt davon ab, was dir bei N26 fehlt. Willst du eine Girocard und Bargeld einzahlen, liegt in unserem Vergleich die Norisbank vorn. Du kannst alle ${k.n} Alternativen ohne Zinsen nutzen.`,
          <>
            Alle Konten nebeneinander: <TL to={GIRO}>{ANKER_BANKKONTO}</TL>.
          </>,
        ],
      },
      {
        frage: "Welche Online Banken wie N26 gibt es?",
        antwort: [
          `Wie N26 kommen ${nennenMitArtikel(k.ohneGirocardVideoIdent)} ohne Girocard aus und lassen sich per Video-Ident eröffnen. Du zahlst mit der Debitkarte.`,
          <>
            Eine ähnliche Liste gibt es für <TL to="/blog/revolut-alternative">Revolut Alternative</TL>.
          </>,
        ],
      },
      {
        frage: "Gibt es eine N26 Girocard?",
        antwort: [
          "Nein. In unseren Daten steht bei N26: keine Girocard. Du zahlst mit der virtuellen Mastercard Debitkarte für 0 €, für die physische Karte zahlst du einmalig 10 € Versand.",
          "Eine Girocard für 0 € bekommst du zum Beispiel bei der Norisbank, der BBBank und der Consorsbank.",
        ],
      },
      {
        frage: "Kann man bei N26 Bargeld einzahlen?",
        antwort: "Ja, aber nur bei teilnehmenden Handelspartnern und gegen 1,5 % Gebühr. Kostenlos einzahlen kannst du bei der Norisbank an Automaten der Deutschen Bank und bei der BBBank in der Filiale.",
      },
      {
        frage: "N26 Dispo: Gibt es einen?",
        antwort: "Einen Dispokredit bekommst du bei N26 nur, wenn du ihn in der App selbst beantragst. Nach der Eröffnung wird dir keiner eingeräumt.",
      },
      {
        frage: "Ist N26 halal?",
        antwort: halalAntwort(DATEN_ID, "N26"),
      },
      {
        frage: "Gibt es eine N26 Alternative bei einer islamischen Bank?",
        antwort: [
          ...KT_ANTWORT,
          <>
            Warum Zinsen im Islam ein Thema sind, steht unter <TL to="/blog/zinsen-im-islam">Zinsen im Islam</TL>.
          </>,
        ],
      },
    ];
  },
  box: BOX,
};

export const TITEL = titelVon(CONFIG, kontext(CONFIG).n);
export const TITLE_TAG = titleTagVon(CONFIG, kontext(CONFIG).n);

const N26Alternative = () => <KontoAlternativeSeite marke={CONFIG} />;

export default N26Alternative;
