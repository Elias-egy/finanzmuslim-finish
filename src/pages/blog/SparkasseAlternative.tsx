import { TL } from "@/components/blog/bausteine";
import type { Frage } from "@/components/blog/bausteine2";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { TITELBILD } from "@/data/titelbilder";
import KontoAlternativeSeite, {
  ANKER_BANKKONTO,
  AnkerLink,
  GIRO,
  HALAL_EINLEITUNG,
  KT_ANTWORT,
  KT_SATZ,
  kontext,
  nennenMitArtikel,
  tabellenZeile,
  titelVon,
  titleTagVon,
  type MarkeConfig,
  type Nebenwort,
} from "./kontoAlternative";

/**
 * „Beste Sparkasse Alternative 2026: 7 Konten für Muslime“ (SEO103-8, E3 der Themenliste, Hauptwort „sparkasse alternative“ 200 Suchen, KD 21; „alternative zur sparkasse“ 150, KD 19; Ahrefs 03.12.2026).
 * Gemeinsamer Teil und Bausteine: kontoAlternative.tsx. In den Daten steht nur `hamburger-sparkasse-haspajoker` (Platz 36 im Bankkonto-Vergleich): Der Beitrag sagt ehrlich „am Beispiel der
 * Hamburger Sparkasse“ und nennt keine Zahl, die für alle Sparkassen gelten soll. Die Leser-Stimme (DM 13.11.2026) steht nur als Stimme eines Lesers, nicht als Tatsache über die Bank.
 * Nebenwörter aus Ahrefs (alternative zur sparkasse 150) und Google-Vorschlägen vom 03.12.2026.
 */

const DATEN_ID = "hamburger-sparkasse-haspajoker";
const haspa = girokontoAnzeige.find((a) => a.id === DATEN_ID)!;
const hw = (feld: string) => String((haspa.werte as Record<string, unknown>)[feld] ?? "").replace(/\s?€/g, " €");
/** „1 % (min. 4,95 €)“ aus den Daten als „1 %, mindestens 4,95 €“. */
const auslandAbheben = hw("auslandAbheben").replace(/\s*\(min\. ([\d,]+) €\)/, ", mindestens $1 €");
export const HASPA_KOSTEN = hw("kontofuehrung");
export const HASPA_AUSLAND = auslandAbheben;

export const BOX: Nebenwort[] = [
  { wort: "alternative zur sparkasse", volumen: 150, quelle: "ahrefs", platz: "faq", wortlaut: "Welche Alternative zur Sparkasse passt für Muslime?" },
  { wort: "welche alternative zur sparkasse", volumen: 0, quelle: "google", platz: "faq", wortlaut: "Welche Alternative zur Sparkasse passt für Muslime?" },
  { wort: "sparkasse alternativen", volumen: 0, quelle: "google", platz: "h3", wortlaut: "Sparkasse Alternativen in der Tabelle" },
  { wort: "beste alternative zur sparkasse", volumen: 0, quelle: "google", platz: "text", wortlaut: "Die beste Alternative zur Sparkasse hängt davon ab, was du brauchst." },
  { wort: "alternative banken zur sparkasse", volumen: 0, quelle: "google", platz: "faq", wortlaut: "Welche alternative Banken zur Sparkasse gibt es?" },
  { wort: "sparkasse konkurrenz", volumen: 0, quelle: "google", platz: "text", wortlaut: "Zur Sparkasse Konkurrenz in unserer Liste gehören Konten mit Girocard und Konten ohne." },
  { wort: "sparkasse konto kostenlos", volumen: 0, quelle: "google", platz: "h3", wortlaut: "Sparkasse Konto kostenlos: Alternativen mit 0 € Kontoführung" },
  { wort: "sparkasse kontoführungsgebühren", volumen: 0, quelle: "google", platz: "faq", wortlaut: "Sparkasse Kontoführungsgebühren: Was kostet das Konto?" },
  { wort: "sparkasse zinsen", volumen: 0, quelle: "google", platz: "faq", wortlaut: "Sparkasse Zinsen: Musst du etwas abschalten?" },
  { wort: "sparkasse dispo", volumen: 0, quelle: "google", platz: "faq", wortlaut: "Sparkasse Dispo Zinsen: Wird der Dispo automatisch eingeräumt?" },
  { wort: "sparkasse dispo zinsen", volumen: 0, quelle: "google", platz: "faq", wortlaut: "Sparkasse Dispo Zinsen: Wird der Dispo automatisch eingeräumt?" },
  { wort: "sparkasse dispo kündigen", volumen: 0, quelle: "google", platz: "faq", wortlaut: "Sparkasse Dispo kündigen: Ist das nötig?" },
  { wort: "sparkasse halal", volumen: 0, quelle: "google", platz: "faq", wortlaut: "Ist die Sparkasse halal?" },
];

const VEROEFFENTLICHT = { text: "03.12.2026", iso: "2026-12-03T09:00:00+01:00" };
const AKTUALISIERT = { text: "04.12.2026", iso: "2026-12-04T09:00:00+01:00" };

export const CONFIG: MarkeConfig = {
  titelbild: TITELBILD.alternativeSparkasse,
  veroeffentlicht: VEROEFFENTLICHT,
  aktualisiert: AKTUALISIERT,
  slug: "sparkasse-alternative",
  pfad: "/blog/sparkasse-alternative",
  name: "Sparkasse",
  datenId: DATEN_ID,
  hauptwort: "sparkasse alternative",
  vergleichName: "dem HaspaJoker der Hamburger Sparkasse",
  klammerName: "HaspaJoker",
  tabellenName: "Hamburger Sparkasse",
  tabellenFussnote: "Die Hamburger Sparkasse steht hier für die Sparkassen, weil sie als einzige in unserem Vergleich steht. Andere Sparkassen können andere Preise haben.",
  verglichenSatz:
    "Sparkassen gibt es viele. Die Hamburger Sparkasse steht in der Tabelle in der ersten Zeile, weil sie als einzige in unseren Daten steht. In der Liste steht sie nicht.",
  h2Ueberblick: "Die Sparkasse und die Alternativen auf einen Blick",
  h2Warum: "Warum Leute von der Sparkasse wechseln",
  h2Liste: (n) => `Die ${n} Alternativen zur Sparkasse`,
  h3Tabelle: "Sparkasse Alternativen in der Tabelle",
  h3Kostenlos: "Sparkasse Konto kostenlos: Alternativen mit 0 € Kontoführung",
  imListeSchema: "Sparkasse Alternativen für Muslime 2026: KT Bank und Konten ohne Zinsen",
  meta: (k) =>
    `Sparkasse Alternative für Muslime: ${k.n} Bankkonten ohne Zinsen und ohne Dispo. Kosten, Girocard und Bargeld im Überblick. Die Hamburger Sparkasse auf Platz ${k.platz}.`,
  einstieg: (k) => [
    <>
      Du suchst eine Sparkasse Alternative? Ein Leser schreibt uns: <span data-leser-stimme="">„Bei meinem Girokonto ziehen die auch immer 8€ ab.“</span> Was dein Konto kostet, steht in der
      Preisliste deiner Sparkasse.
    </>,
    "Sparkassen gibt es viele. In unserem Vergleich steht eine, die Hamburger Sparkasse mit dem HaspaJoker. An ihr zeigen wir, was die Alternativen anders machen. Bei deiner Sparkasse kann es anders sein.",
    `Hier siehst du ${k.n} Bankkonten, die du statt der Sparkasse nutzen kannst. Du kannst sie alle ohne Zinsen nutzen, und nach der Eröffnung wird dir kein Dispo eingeräumt.`,
    KT_SATZ,
    `Die Hamburger Sparkasse liegt in unserem Vergleich auf Platz ${k.platz} von ${k.anzahl}.`,
  ],
  ueberblick: (k) => [
    `Die Hamburger Sparkasse steht in der Tabelle in der ersten Zeile, darunter die ${k.n} Alternativen. Zur Sparkasse Konkurrenz in unserer Liste gehören Konten mit Girocard und Konten ohne.`,
  ],
  warum: () => (
    <>
      <p>Am Beispiel der Hamburger Sparkasse mit dem HaspaJoker fallen drei Dinge auf:</p>
      <ul>
        <li>Der HaspaJoker kostet {HASPA_KOSTEN} im Monat.</li>
        <li>
          Die Hamburger Sparkasse stellt keinen Dispo automatisch ein, aber in der Regel gibt es einen kleinen Überziehungspuffer. Den vermeidest du mit einer Überziehungssperre, die du bei der
          Eröffnung verlangst.
        </li>
        <li>Im Ausland kostet Abheben im Euro-Raum {HASPA_AUSLAND}.</li>
      </ul>
      <p>
        Dafür bekommst du Girocard und Mastercard Debitkarte für 0 €, unbegrenzt kostenloses Abheben, Bargeld einzahlen und Apple Pay und Google Pay.
      </p>
      <p>
        Stören dich die Gebühr oder der Überziehungspuffer, lohnt der Blick auf die Alternativen. Eine Filiale hat die <AnkerLink id="bbbank">BBBank</AnkerLink>.
      </p>
    </>
  ),
  fragen: (k): Frage[] => [
    {
      frage: "Welche Alternative zur Sparkasse passt für Muslime?",
      antwort: [
        "Das hängt davon ab, was du bei deiner Sparkasse vermisst. In unserem Vergleich liegt die Norisbank vorn. Du kannst alle " + k.n + " Alternativen ohne Zinsen nutzen.",
        "Die beste Alternative zur Sparkasse hängt davon ab, was du brauchst: eine Girocard, eine Filiale oder ein Konto für 0 € ohne Bedingung.",
        <>
          Alle Konten nebeneinander: <TL to={GIRO}>{ANKER_BANKKONTO}</TL>.
        </>,
      ],
    },
    {
      frage: "Welche alternative Banken zur Sparkasse gibt es?",
      antwort: [
        `Vorn liegen in unserem Vergleich ${nennenMitArtikel(k.konten.filter((x) => ["norisbank", "bbbank", "consorsbank"].includes(x.id)).map((x) => x.name))}. Eine Filiale hat die BBBank.`,
        `Ein Konto für 0 € ohne Bedingung haben ${nennenMitArtikel(k.gratis)}.`,
        <>
          Ähnliche Listen gibt es für <TL to="/blog/revolut-alternative">Revolut Alternative</TL> und <TL to="/blog/n26-alternative">N26 Alternative</TL>.
        </>,
      ],
    },
    {
      frage: "Sparkasse Kontoführungsgebühren: Was kostet das Konto?",
      antwort: `Das hängt von der Sparkasse und vom Konto ab. Die Hamburger Sparkasse nimmt für den HaspaJoker ${HASPA_KOSTEN} im Monat. Was deine Sparkasse nimmt, steht in ihrer Preisliste.`,
    },
    {
      frage: "Sparkasse Zinsen: Musst du etwas abschalten?",
      antwort: "Bei der Hamburger Sparkasse wird dein Guthaben auf dem HaspaJoker nicht verzinst. Du musst nichts einstellen. Wie es bei deiner Sparkasse ist, klärst du dort.",
    },
    {
      frage: "Sparkasse Dispo Zinsen: Wird der Dispo automatisch eingeräumt?",
      antwort: [
        "Bei der Hamburger Sparkasse wird kein Dispo automatisch eingestellt, so hat sie es uns geschrieben.",
        "In der Regel gibt es aber einen kleinen Überziehungspuffer. Den vermeidest du mit einer Überziehungssperre, die du bei der Eröffnung selbst verlangst.",
      ],
    },
    {
      frage: "Sparkasse Dispo kündigen: Ist das nötig?",
      antwort: [
        "Der Dispo ist ein Kredit: Sobald du dein Konto überziehst, zahlst du Zinsen, und Zinsen meidest du als Muslim.",
        "Sheikh Ibrahim Hourani rät, einen Dispo nicht nur auf null zu bringen, sondern bei der Bank zu kündigen, damit du dir nicht die Möglichkeit gibst, wieder ins Minus zu gehen.",
      ],
    },
    {
      frage: "Ist die Sparkasse halal?",
      antwort: [
        HALAL_EINLEITUNG,
        "Bei der Hamburger Sparkasse mit dem HaspaJoker: Dein Guthaben wird nicht verzinst. Du musst nichts einstellen. Die Standardkarte kommt ohne Kreditrahmen. Einen Dispo stellt sie nicht automatisch ein.",
        "In der Regel gibt es aber einen kleinen Überziehungspuffer. Verlange bei der Eröffnung eine Überziehungssperre.",
        "Für andere Sparkassen gilt das nicht automatisch.",
      ],
    },
    {
      frage: "Gibt es eine Alternative zur Sparkasse bei einer islamischen Bank?",
      antwort: [
        ...KT_ANTWORT,
        <>
          Warum Zinsen im Islam ein Thema sind, steht unter <TL to="/blog/zinsen-im-islam">Zinsen im Islam</TL>.
        </>,
      ],
    },
  ],
  box: BOX,
};

export const TITEL = titelVon(CONFIG, kontext(CONFIG).n);
export const TITLE_TAG = titleTagVon(CONFIG, kontext(CONFIG).n);
export const TABELLE_ZEILE = () => tabellenZeile(DATEN_ID);

const SparkasseAlternative = () => <KontoAlternativeSeite marke={CONFIG} />;

export default SparkasseAlternative;
