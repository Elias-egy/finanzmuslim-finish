import { TL } from "@/components/blog/bausteine";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { TITELBILD } from "@/data/titelbilder";
import { zinsHinweis } from "@/data/zinsHinweise";
import type { Frage } from "@/components/blog/bausteine2";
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
 * „Beste Revolut Alternative 2026: 7 Konten für Muslime“ (SEO103-8, E5 der Themenliste, Hauptwort „revolut alternative“ 600 Suchen, KD 0, Ahrefs 03.12.2026).
 * Gemeinsamer Teil und Bausteine: kontoAlternative.tsx. Werte von Revolut nur aus dem Datensatz `revolut-standard` (Platz 6 im Bankkonto-Vergleich).
 * Nebenwörter markengebunden aus Google-Vorschlägen vom 03.12.2026 (Autovervollständigung), nie „bestes Konto“ (gehört dem Muster).
 */

const DATEN_ID = "revolut-standard";
const revolut = girokontoAnzeige.find((a) => a.id === DATEN_ID)!;

export const BOX: Nebenwort[] = [
  { wort: "alternative zu revolut", volumen: 0, quelle: "google", platz: "faq", wortlaut: "Welche Alternative zu Revolut passt für Muslime?" },
  { wort: "revolut alternativen", volumen: 0, quelle: "google", platz: "h2", wortlaut: "Die 7 Revolut Alternativen" },
  { wort: "revolut alternative kostenlos", volumen: 0, quelle: "google", platz: "h3", wortlaut: "Revolut Alternative kostenlos: Konten mit 0 € Kontoführung" },
  { wort: "apps wie revolut", volumen: 0, quelle: "google", platz: "faq", wortlaut: "Welche Apps wie Revolut gibt es?" },
  { wort: "revolut konkurrenz", volumen: 0, quelle: "google", platz: "text", wortlaut: "Zur Revolut Konkurrenz in unserer Liste gehören Konten mit Girocard und Konten ohne." },
  { wort: "revolut gebühren", volumen: 0, quelle: "google", platz: "text", wortlaut: "Das sind die Revolut Gebühren fürs Konto." },
  { wort: "revolut girocard", volumen: 0, quelle: "google", platz: "faq", wortlaut: "Gibt es eine Revolut Girocard?" },
  { wort: "revolut bargeld einzahlen", volumen: 0, quelle: "google", platz: "faq", wortlaut: "Kann man bei Revolut Bargeld einzahlen?" },
  { wort: "revolut zinsen", volumen: 0, quelle: "google", platz: "faq", wortlaut: "Revolut Zinsen deaktivieren: Musst du das?" },
  { wort: "revolut zinsen deaktivieren", volumen: 0, quelle: "google", platz: "faq", wortlaut: "Revolut Zinsen deaktivieren: Musst du das?" },
  { wort: "revolut ohne zinsen", volumen: 0, quelle: "google", platz: "text", wortlaut: "Du kannst Revolut ohne Zinsen nutzen." },
  { wort: "revolut dispo", volumen: 0, quelle: "google", platz: "faq", wortlaut: "Revolut Dispo: Gibt es einen?" },
  { wort: "revolut überziehung", volumen: 0, quelle: "google", platz: "text", wortlaut: "Eine Revolut Überziehung gibt es nicht." },
  { wort: "revolut halal", volumen: 0, quelle: "google", platz: "faq", wortlaut: "Ist Revolut halal?" },
  { wort: "ist revolut halal", volumen: 0, quelle: "google", platz: "faq", wortlaut: "Ist Revolut halal?" },
];

const VEROEFFENTLICHT = { text: "03.12.2026", iso: "2026-12-03T09:00:00+01:00" };
const AKTUALISIERT = { text: "04.12.2026", iso: "2026-12-04T09:00:00+01:00" };

export const CONFIG: MarkeConfig = {
  titelbild: TITELBILD.alternativeRevolut,
  veroeffentlicht: VEROEFFENTLICHT,
  aktualisiert: AKTUALISIERT,
  slug: "revolut-alternative",
  pfad: "/blog/revolut-alternative",
  name: "Revolut",
  datenId: DATEN_ID,
  hauptwort: "revolut alternative",
  vergleichName: "Revolut",
  klammerName: "Revolut",
  tabellenName: "Revolut",
  verglichenSatz: "Revolut steht in der Tabelle in der ersten Zeile, mit Werten aus denselben Daten wie die Alternativen. In der Liste steht es nicht.",
  h2Ueberblick: "Revolut und die Alternativen auf einen Blick",
  h2Warum: "Warum Leute von Revolut wechseln",
  h2Liste: (n) => `Die ${n} Revolut Alternativen`,
  h3Tabelle: "Revolut Alternativen in der Tabelle",
  h3Kostenlos: "Revolut Alternative kostenlos: Konten mit 0 € Kontoführung",
  imListeSchema: "Revolut Alternativen für Muslime 2026: KT Bank und Konten ohne Zinsen",
  meta: (k) =>
    `Revolut Alternative für Muslime: ${k.n} Bankkonten ohne Zinsen und ohne Dispo. Girocard, Bargeld einzahlen und Kosten im Überblick. Revolut auf Platz ${k.platz} von ${k.anzahl}.`,
  einstieg: (k) => [
    "Du suchst eine Revolut Alternative? Vielleicht fehlt dir eine Girocard, oder du willst Bargeld einzahlen. Beides gibt es bei Revolut nicht.",
    `Hier siehst du ${k.n} Bankkonten, die du statt Revolut nutzen kannst. Du kannst sie alle ohne Zinsen nutzen, und nach der Eröffnung wird dir kein Dispo eingeräumt.`,
    KT_SATZ,
    `Revolut liegt in unserem Vergleich auf Platz ${k.platz} von ${k.anzahl}.`,
  ],
  ueberblick: (k) => [
    `Revolut steht in der Tabelle in der ersten Zeile, darunter die ${k.n} Alternativen. Zur Revolut Konkurrenz in unserer Liste gehören Konten mit Girocard und Konten ohne.`,
  ],
  warum: () => (
    <>
      <p>Das fehlt bei Revolut:</p>
      <ul>
        <li>Eine Girocard. Du bekommst nur die Mastercard Debitkarte.</li>
        <li>Bargeld einzahlen geht nicht.</li>
        <li>Kostenlos abheben kannst du 5 Mal im Monat, bis 200 €.</li>
      </ul>
      <p>
        Dafür kostet das Konto 0 € im Monat, ohne Bedingung. Das sind die Revolut Gebühren fürs Konto. Im Ausland kosten Abheben und Bezahlen nichts, Apple Pay und Google Pay gehen auch.
      </p>
      <p>
        Brauchst du eine Girocard oder Bargeld einzahlen, schau zur <AnkerLink id="norisbank">Norisbank</AnkerLink>. Eine Filiale hat die{" "}
        <AnkerLink id="bbbank">BBBank</AnkerLink>.
      </p>
    </>
  ),
  fragen: (k): Frage[] => {
    const zinsRevolut = zinsHinweis("girokonto", revolut) ?? "";
    return [
      {
        frage: "Welche Alternative zu Revolut passt für Muslime?",
        antwort: [
          `Das hängt davon ab, was dir bei Revolut fehlt. Willst du eine Girocard und Bargeld einzahlen, liegt in unserem Vergleich die Norisbank vorn. Du kannst alle ${k.n} Alternativen ohne Zinsen nutzen.`,
          <>
            Alle Konten nebeneinander: <TL to={GIRO}>{ANKER_BANKKONTO}</TL>.
          </>,
        ],
      },
      {
        frage: "Welche Apps wie Revolut gibt es?",
        antwort: [
          `Wie Revolut kommen ${nennenMitArtikel(k.ohneGirocardVideoIdent)} ohne Girocard aus und lassen sich per Video-Ident eröffnen. Du zahlst mit der Debitkarte.`,
          <>
            Eine ähnliche Liste gibt es für <TL to="/blog/n26-alternative">N26 Alternative</TL>.
          </>,
        ],
      },
      {
        frage: "Gibt es eine Revolut Girocard?",
        antwort: "Nein. In unseren Daten steht bei Revolut: keine Girocard. Du zahlst mit der Mastercard Debitkarte für 0 €. Eine Girocard für 0 € bekommst du zum Beispiel bei der Norisbank, der BBBank und der Consorsbank.",
      },
      {
        frage: "Kann man bei Revolut Bargeld einzahlen?",
        antwort: "Nein, laut unseren Daten geht das bei Revolut nicht. Bargeld einzahlen kannst du bei der Norisbank kostenlos an Automaten der Deutschen Bank und bei der BBBank in der Filiale.",
      },
      {
        frage: "Revolut Zinsen deaktivieren: Musst du das?",
        antwort: [zinsRevolut, "Du kannst Revolut ohne Zinsen nutzen."],
      },
      {
        frage: "Revolut Dispo: Gibt es einen?",
        antwort: "Revolut bietet in Deutschland derzeit keinen Überziehungsdienst an. Eine Revolut Überziehung gibt es also nicht, und nach der Eröffnung wird dir kein Dispo eingeräumt.",
      },
      {
        frage: "Ist Revolut halal?",
        antwort: halalAntwort(DATEN_ID, "Revolut"),
      },
      {
        frage: "Gibt es eine Revolut Alternative bei einer islamischen Bank?",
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

const RevolutAlternative = () => <KontoAlternativeSeite marke={CONFIG} />;

export default RevolutAlternative;
