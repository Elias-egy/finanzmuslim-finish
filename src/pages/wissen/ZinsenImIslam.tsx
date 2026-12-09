import Seo from "@/components/Seo";
import { BIO, ExternLink, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE } from "@/components/blog/bausteine";
import { Fliesstext, FragenOffen, H2, RuhigeTabelle, brotkrumenSchema, faqSchema, topDrei, type Frage, Quellen, quellenZitate } from "@/components/blog/bausteine2";
import {
  Base44AufrufRechts,
  Base44Inhalt,
  Base44Kopf,
  Base44Schluss,
  Base44Seite,
  Base44Titelbild,
  PartnerHinweis,
  type InhaltEintrag,
} from "@/components/blog/bestenlisteBase44";
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import { depotAnzahl, depotOhneZinsen } from "@/data/depotRatgeber";
import { TITELBILD_F_JPG } from "@/data/titelbilder";
import { IlluHandel, IlluZins } from "@/components/illu";
import { beitragName } from "@/data/wissenBeitraege";
import { quellenVon } from "@/data/beitragQuellen";
import { GIRO_ENDE, GIRO_TOP3_RECHTS } from "@/pages/blog/aufrufEnde";
import { GiroBruecke } from "@/pages/blog/GiroBruecke";

const QUELLEN_LISTE = quellenVon("zinsen-im-islam");

/**
 * /blog/zinsen-im-islam, Umbau in die Form „Wissensbeitrag und Erklärer“ (SEO107 Nacht, 06.12.2026, Bau-Helfer W4, Zeile L38 der Bauliste,
 * Blatt 05-system.md Abschnitt 3.4 und 4): Hauptwort „Zinsen im Islam“ (zinsen islam 210 und zinsen im islam 210 Suchen, KD 25; Schreibweise
 * „im“ nach titel.tsv) wortgleich vorn in Title, H1 und erstem Satz, Nebenwörter „riba“ (1.000), „sind zinsen haram“ (110), „riba islam“ (170) als
 * Frage-H2 und im Text, drei Aufrufe (Top 3, Selbsttest, Platz 1 von den Depots), Karte rechts, Schluss.
 * Gleiche Datei, gleicher Default-Export, gleiche Adresse. Zahlen kommen aus dem Depot-Vergleich (depotRatgeber), nie von Hand.
 * „riba“ gehört nur dieser Seite: /wissen/was-ist-riba leitet hierher weiter (src/data/routen.ts Z. 316), WasIstRiba.tsx hat keine eigene Route.
 * Religiöse Aussagen sind die des alten Beitrags in der Sache gleich, mit ihrer Quelle (docs/blog/pruefer-seo106/zinsen-im-islam.txt.belege.md);
 * neu ist keine. Notiz: Vault data/seo/nacht-2026-12-06/bau-w4.md.
 * SEO117 Runde 4 (Funnel-Landkarte Rang 13 und Abschnitt 5, memory ferne-themen-bruecke-zum-girokonto, Elias SEO116-09): Am Ende von „Warum sind Zinsen haram?“ führt eine Brücke
 * vom Zins im Kredit zum Zins im eigenen Girokonto, danach der eine Aufruf im Text (Platz 1 der Girokonten). Karte rechts und Schluss führen zu Platz 1 des
 * Girokonto-Vergleichs (aufrufEnde.ts). Die drei Depot-Blöcke (Top 3, Selbsttest, Platz 1) sind weg (SEO116-04: „Weniger Call to Actions“); der Weg zum Depot
 * bleibt im Text (Antwortsatz, „Gibt es in Deutschland eine Alternative zu Zinsen?“). Drei Fragen aus Googles „Ähnliche Fragen“ wortgleich als FAQ, jede mit Quelle
 * (Quran Sure 2, Sahih Muslim 1598, Hourani Ep. 22); Title bleibt (Landkarte Variante 2 tauscht „warum sind zinsen haram“ 140 gegen eine Frage ohne Suchzahl).
 */

const PFAD = "/blog/zinsen-im-islam";
const URL_VOLL = `${SITE}${PFAD}`;
const DEPOT = "/vergleich/depot";
const VEROEFFENTLICHT = { text: "16.08.2026", iso: "2026-08-16T09:00:00+02:00" };
const AKTUALISIERT = { text: "09.12.2026", iso: "2026-12-09T09:00:00+01:00" };
/**
 * SEO115 (zitierbar, 07.12.2026): Quellen mit Adresse, gelesen am 07.12.2026. quran.com/2/275 (Sure 2, Vers 275: „But Allah has permitted trading and forbidden interest.“),
 * quran.com/2/278 („O believers! Fear Allah, and give up outstanding interest if you are ˹true˺ believers.“), quran.com/2/279 („If you do not, then beware of a war with Allah and His
 * Messenger!“ und „But if you repent, you may retain your principal“), hadithunlocked.com/muslim:1598 (Sahih Muslim 1598: der Prophet verfluchte den, der Zinsen nimmt, den, der sie
 * zahlt, den, der sie aufschreibt, und den Zeugen: „They are all equal.“).
 */
const QURAN_275 = "https://quran.com/2/275";
const QURAN_278 = "https://quran.com/2/278";
const QURAN_279 = "https://quran.com/2/279";
const HADITH_MUSLIM = "https://hadithunlocked.com/muslim:1598";
const RECHTSHINWEIS =
  "Quranstellen sind sinngemäß wiedergegeben und nicht wörtlich übersetzt. Die Zahlen in den Beispielen sind erfunden.";
const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

/* ------------------------------------------------------------------ */
/* Daten                                                               */
/* ------------------------------------------------------------------ */

/** Nr. 1 des Depot-Vergleichs (S Broker), Name, Partnerlink und Platz kommen aus den Daten. */
const nr1 = topDrei()[0];
const NR_EINS = nr1.anbieter;

/** Aussagen, die fest im Text stehen und nur gelten, solange die Daten sie tragen (Test zinsenImIslam.test.tsx). */
export const DATEN_AUSSAGEN = {
  /** Die Nr. 1 des Depot-Vergleichs steht mit Namen und Platz im Text („Gibt es in Deutschland eine Alternative zu Zinsen?“) */
  nrEinsMitLink: Boolean(NR_EINS.link) && nr1.platz === 1,
  /** Der Antwortsatz nennt eine Zahl der Depots ohne Zinsen laut Anbieter */
  depotZahlDa: depotOhneZinsen > 0 && depotOhneZinsen <= depotAnzahl,
};

/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

/**
 * H1: Hauptwort „Zinsen im Islam“ vorn (Bauliste L38), danach die gemessene Frage der Live-Fassung „was Riba ist“ (nebenwort riba 1.000) und
 * „sind zinsen haram“ (110); Jahr nur in der H1 (05-system Regel 4, Muslim-Thema). der Zusatz „Riba …“ aus titel.tsv Variante 2 bleibt ohne das Nie-Wort aus Regel 32.
 */
export const TITEL = "Zinsen im Islam 2026: Was ist Riba und warum sind Zinsen haram?";
/** Title-Tag: der Stand des Zweigs (SEO106 B13 Paket 1), 58 Zeichen, ohne Jahr. */
export const TITLE_TAG = "Zinsen im Islam: Was ist Riba und warum sind Zinsen haram?";
export const META =
  "Zinsen im Islam: Riba ist Geld, das nur mehr wird, weil Zeit vergeht. Sieh, was darunter fällt, was nicht, und was du tust, wenn du schon Zinsen bekommen hast.";

const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  riba: { id: "was-ist-riba", text: "Was ist Riba?" },
  haram: { id: "sind-zinsen-haram", text: "Sind Zinsen haram?" },
  warum: { id: "warum-sind-zinsen-haram", text: "Warum sind Zinsen haram?" },
  zeit: { id: "aufschlag-fuer-zeit", text: "Ist jeder Aufschlag für spätere Zahlung Zins?" },
  arten: { id: "zwei-arten-von-riba", text: "Welche zwei Arten von Riba gibt es?" },
  vertraege: { id: "welche-vertraege", text: "Welche Verträge fallen unter Zinsen und welche nicht?" },
  tun: { id: "was-tun-bei-zinsen", text: "Was tue ich, wenn ich schon Zinsen bekommen habe?" },
  alternative: { id: "alternative-zu-zinsen", text: "Gibt es in Deutschland eine Alternative zu Zinsen?" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zu Zinsen im Islam" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.riba.id, titel: H.riba.text },
  { id: H.haram.id, titel: H.haram.text },
  { id: H.warum.id, titel: H.warum.text },
  { id: H.zeit.id, titel: H.zeit.text },
  { id: H.arten.id, titel: H.arten.text },
  { id: H.vertraege.id, titel: H.vertraege.text },
  { id: H.tun.id, titel: H.tun.text },
  { id: H.alternative.id, titel: H.alternative.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

export const FRAGEN: Frage[] = [
  {
    // SEO117 R4: Frage wortgleich aus Googles „Ähnliche Fragen“ (Funnel-Landkarte Abschnitt 4). Quelle: quran.com/2/275 und 2/278 bis 279 (Quellen oben).
    frage: "Was sagt Allah zu Zinsen?",
    antwort: [
      <>
        Im Koran erlaubt Allah den Handel und verbietet den Zins, so steht es in <ExternLink href={QURAN_275}>Sure 2, Vers 275</ExternLink>.
      </>,
      "In den Versen 278 und 279 fordert er auf, ausstehende Zinsen aufzugeben. Wer nicht davon ablässt, dem kündigt er Krieg von Allah und seinem Gesandten an.",
    ],
  },
  {
    // SEO117 R4: Frage wortgleich aus Googles „Ähnliche Fragen“. Quelle: Sahih Muslim 1598 (hadithunlocked.com/muslim:1598, Quellen oben).
    frage: "Warum darf man im Islam keine Zinsen zahlen?",
    antwort: [
      <>
        Weil das Verbot auch den trifft, der Zinsen zahlt. <ExternLink href={HADITH_MUSLIM}>Ein bekannter Bericht</ExternLink> nennt ausdrücklich beide, den, der sie nimmt, und den, der sie zahlt.
      </>,
      "Daraus leiten Gelehrte ab, dass auch das Mitwirken am Zinsvertrag zählt.",
    ],
  },
  {
    // SEO117 R4: Frage wortgleich aus Googles „Ähnliche Fragen“. Fundstellen: Hourani Ep. 22, 00:14:20 („So jetzt aus islamischer Sicht ist das ganz klar haram.“) und 00:14:43.
    frage: "Sind Zinsen beim Hauskauf im Islam erlaubt?",
    antwort: [
      "Nein. Den normalen Baukredit mit Zinsen nennt ein Gelehrter aus islamischer Sicht ganz klar haram.",
      <>
        Welche Wege es ohne Zinsen gibt, steht unter <TL to="/blog/haus-kaufen-ohne-zinsen">{beitragName("/blog/haus-kaufen-ohne-zinsen")}</TL>.
      </>,
    ],
  },
  {
    frage: "Sind auch Zinsen haram, die ich bekomme, ohne sie zu wollen?",
    antwort: [
      "Auf einem Girokonto bekommst du manchmal Zinsen, ohne dass du es wolltest. Dann rechnest du den Betrag aus, gibst ihn weg und stellst die Zinsen ab.",
      "Anders liegt es bei Tagesgeld, Festgeld und Sparbuch. Dort ist das Konto selbst das Problem, denn du hast es genau für die Zinsen eröffnet. Die Zinsen wegzugeben macht ein solches Konto nicht in Ordnung.",
    ],
  },
  {
    // SEO117 R4: Frage wortgleich aus Googles „Ähnliche Fragen“ (Funnel-Landkarte Abschnitt 4), vorher „Darf ich Zinsgeld an die Moschee spenden?“; Sätze wie vorher.
    frage: "Ist es im Islam erlaubt, Zinsen zu spenden?",
    antwort: [
      // SEO117 R4 Prüfung: erster Satz nach Hourani Ep. 13, 00:11:02 („Man nimmt das und man gibt das weiter.“) und 00:11:27 („es gilt nicht als Sadaka für die Person“).
      "Weitergeben ja, aber es zählt nach einem Gelehrten nicht als Sadaqa für dich. Für ehrenhafte Zwecke wie den Bau einer Moschee oder Koranausgaben nimmt man das Geld nach verbreiteter Auffassung nicht.",
      "Üblich ist die Weitergabe an Bedürftige und für Verbrauchsgüter, etwa Essen und Trinken. Wichtig ist auch: Das Geld muss wirklich weitergegeben werden, es beiseitezulegen genügt nicht.",
      <>
        Was Sadaqa ist und wie viel du freiwillig gibst: <TL to="/blog/spenden-im-islam">{beitragName("/blog/spenden-im-islam")}</TL>
      </>,
    ],
  },
  {
    frage: "Darf ich für einen Zinskredit bürgen?",
    antwort: [
      "Wer mitunterschreibt, steht mit im Zinsvertrag. Der bekannte Bericht nennt neben dem Zinsnehmer auch den Zahler, den Schreiber und die Zeugen. Daraus leiten Gelehrte ab, dass auch das Mitwirken zählt.",
      "Das trifft besonders Eltern, die für ihre Kinder unterschreiben sollen.",
    ],
  },
  {
    frage: "Was ist mit Zinsen, die ich in Deutschland zahlen muss, etwa Verzugszinsen vom Amt?",
    antwort: [
      "Was dir der Staat oder jemand, dem du Geld schuldest, einseitig auferlegt, hast du nicht vereinbart. Viele Gelehrte behandeln das anders als einen freiwillig geschlossenen Zinsvertrag.",
      "Sicher ist: vermeiden, wo es geht.",
    ],
  },
  {
    frage: "Ist die Inflation nicht auch eine Art Zins?",
    antwort: [
      "Nein. Inflation heißt, dass du für dieselben 100 Euro beim Einkauf weniger bekommst als früher. Das hat niemand mit dir in einem Vertrag vereinbart, einen Zins dagegen schon.",
      "Sie ist ein Grund, sein Geld anzulegen, aber keine Rechtfertigung für Zinsen.",
    ],
  },
  {
    frage: "Verliere ich ohne Zinsen nicht Geld durch die Inflation?",
    antwort: [
      "Das ist ein echtes Problem, aber kein Argument für Zinsen. Es ist ein Argument dagegen, Geld auf dem Konto liegen zu lassen.",
      "Wer sein Geld in Sachwerte legt, hält gegen die Inflation, ohne Geld zu verleihen. Sachwerte sind zum Beispiel Anteile an Firmen oder Gold.",
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Schema                                                              */
/* ------------------------------------------------------------------ */

const graph = () => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": `${URL_VOLL}#beitrag`,
      headline: TITEL,
      description: META,
      image: `${SITE}${TITELBILD_F_JPG}`,
      mainEntityOfPage: URL_VOLL,
      url: URL_VOLL,
      author: { "@id": `${SITE}/ueber-mich#elias` },
      publisher: { "@id": `${SITE}/#organization` },
      isPartOf: { "@type": "Blog", "@id": `${SITE}/blog#blog`, name: "finanzmuslim Blog", url: `${SITE}/blog` },
      datePublished: VEROEFFENTLICHT.iso,
      dateModified: AKTUALISIERT.iso,
      inLanguage: "de",
      citation: quellenZitate(QUELLEN_LISTE),
    },
    faqSchema(FRAGEN, URL_VOLL),
    brotkrumenSchema({ rubrik: "Depot", rubrikZiel: DEPOT, titel: TITEL, url: URL_VOLL, pfadName: "Blog" }),
    {
      "@type": "Person",
      "@id": `${SITE}/ueber-mich#elias`,
      name: "Elias El-Gendy",
      jobTitle: "Gründer von finanzmuslim",
      description: BIO,
      url: `${SITE}/ueber-mich`,
      image: `${SITE}/elias-el-gendy.webp`,
      worksFor: { "@id": `${SITE}/#organization` },
      knowsAbout: ["Riba", "Zinsen im Islam", "Islamic Finance", "Halal Investieren", "Depot"],
      sameAs: PROFILE,
    },
    {
      "@type": "Organization",
      "@id": `${SITE}/#organization`,
      name: "finanzmuslim",
      url: SITE,
      logo: `${SITE}/apple-touch-icon.png`,
      sameAs: [INSTAGRAM, "https://www.tiktok.com/@finanz.muslim", YOUTUBE, LINKEDIN_FIRMA],
    },
  ],
});

/** Karte rechts und Schluss: Platz 1 des Girokonto-Vergleichs (Name, Logo, Link, Platz und Zahl aus den Daten, SEO116-09, SEO117 R4). */
const SCHLUSS = GIRO_ENDE.aufruf;
const GIRO_NR_EINS = GIRO_ENDE.anbieter;
const GIRO_NR_EINS_LOGO = GIRO_ENDE.logo;

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const ZinsenImIslam = () => (
  <main className="bg-background">
    <Seo title={TITLE_TAG} description={META} path={PFAD} image={`${SITE}${TITELBILD_F_JPG}`} jsonLd={graph()} />
    <Base44Seite
      kopf={
        <Base44Kopf
          titel={TITEL}
          bild={<Base44Titelbild alt="Das Zeichen von finanzmuslim auf blauer Fläche" />}
          veroeffentlicht={VEROEFFENTLICHT}
          aktualisiert={AKTUALISIERT}
          url={URL_VOLL}
          rubrik="Depot"
          rubrikZiel={DEPOT}
        />
      }
      inhalt={<Base44Inhalt eintraege={INHALT} immerKleben />}
      rechts={<Base44AufrufRechts {...GIRO_TOP3_RECHTS} />}
      schluss={<Base44Schluss {...SCHLUSS} anbieter={GIRO_NR_EINS.name} logo={GIRO_NR_EINS_LOGO} />}
      fuss={<p className="max-w-[760px] text-[13px] leading-relaxed text-muted-foreground">{RECHTSHINWEIS}</p>}
    >
      {/* Hook (Elias SEO118-09), dann die Antwort mit dem Hauptwort, Name und Zahl aus den Daten, unter 300 Zeichen. */}
      <Fliesstext>
        <p data-hook="">
          Viele Muslime wissen, dass Zinsen verboten sind, aber nicht, wo sie im Alltag stecken. Hier siehst du, warum Zinsen haram sind und welche Verträge betroffen sind.
        </p>
        <p data-antwort-zuerst="">
          Ja, Zinsen im Islam sind haram. Verboten ist Geld, das nur mehr wird, weil Zeit vergeht. Das Verbot heißt Riba. {depotOhneZinsen} von {depotAnzahl} Depots nutzt du ohne Zinsen.
        </p>
        <p>
          Welche Depots das sind, steht unter <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>. Für dein Girokonto lies{" "}
          <TL to="/blog/girokonto-ohne-zinsen">{beitragName("/blog/girokonto-ohne-zinsen")}</TL>.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            <li>Verboten ist Geld, das mehr wird, nur weil Zeit vergeht.</li>
            <li>Nicht die Zeit ist das Problem, sondern der Aufschlag auf geliehenes Geld. Ein Ratenkauf beim Händler ist Handel.</li>
            <li>Handel, Miete, Lohn und Gewinnbeteiligung sind ausdrücklich erlaubt.</li>
            <li>Betroffen sind Kredit, Dispo, Tagesgeld, Festgeld, Bausparvertrag und auch Verzugszinsen.</li>
            <li>Wer schon Zinsen hat: erst abstellen, dann den Betrag weitergeben, aber nicht für eine Moschee oder Koranausgaben. Wer mitbürgt, steht mit im Vertrag.</li>
          </ul>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.riba.id}>{H.riba.text}</H2>
        <Fliesstext>
          <p>
            Das Zinsverbot im Islam heißt auf Arabisch <strong>Riba</strong>. Übersetzt bedeutet das Wort Zuwachs oder Vermehrung. Gemeint ist eine ganz bestimmte Art von Zuwachs:
          </p>
          <p>
            <strong>Geld, das mehr wird, nur weil Zeit vergeht.</strong>
          </p>
          <p>
            Du leihst jemandem 100 Euro und willst 110 zurück. Für die zusätzlichen 10 Euro hat niemand gearbeitet, niemand etwas hergestellt und niemand ein Risiko getragen. Sie
            entstehen allein daraus, dass ein Jahr vergangen ist.
          </p>
          <p>Genau das ist der Kern. Nicht Gewinn ist verboten, nicht Handel, nicht Reichtum. Verboten ist der Zuwachs ohne Gegenleistung und ohne Risiko.</p>
          <figure data-vorlage="erklaerbild" className="my-8 max-w-[520px]">
            <IlluZins />
            <figcaption className="mt-3 text-[16px] leading-6">
              Links und rechts steht dasselbe Geld. Der einzige Unterschied ist die Zeit dazwischen. Genau das meint das Riba-Verbot.
            </figcaption>
          </figure>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.haram.id}>{H.haram.text}</H2>
        <Fliesstext>
          <p>
            Ja. Das Verbot steht im Quran, unter anderem in Sure 2, <ExternLink href={QURAN_275}>Vers 275</ExternLink> sowie <ExternLink href={QURAN_278}>Vers 278</ExternLink> und{" "}
            <ExternLink href={QURAN_279}>Vers 279</ExternLink>. Gemeint ist Geld, das allein durch Zeitablauf mehr wird.
          </p>
          <p>
            In Vers 275 wird der Handel ausdrücklich erlaubt und der Zins ausdrücklich davon abgegrenzt. Das ist der wichtigste Satz für das Verständnis: Es geht nicht darum, Geld zu
            vermehren, sondern darum, wie.
          </p>
          <p>
            In den Versen 278 und 279 wird es deutlicher. Wer nicht davon ablässt, dem wird Krieg von Gott und seinem Gesandten angekündigt. Diese Schärfe findet sich im Quran bei
            kaum einem anderen Thema im Bereich des Geldes.
          </p>
          <p>Zugleich steht dort, dass man das verliehene Geld selbst zurückbekommen darf, ohne Aufschlag. Man soll niemanden ausbeuten und selbst nicht ausgebeutet werden.</p>
          <p>
            In der Überlieferung des Propheten Muhammad ﷺ wird das ausgeweitet. <ExternLink href={HADITH_MUSLIM}>Ein bekannter Bericht</ExternLink> nennt nicht nur den, der Zinsen nimmt, sondern auch den, der sie zahlt, den,
            der den Vertrag aufschreibt, und die Zeugen.
          </p>
          <p>
            Aus diesem Bericht leiten Gelehrte ab, dass auch das Mitwirken zählt.
          </p>
          <p>
            Der häufigste Fall in deutschen Familien: Eltern bürgen für den Zinskredit ihrer Kinder oder unterschreiben mit. Wer mitunterschreibt, steht mit im Vertrag, und das ist
            etwas anderes als danebenzustehen.
          </p>
          <p>
            Das ist bewusst kurz gehalten und ohne wörtliche Übersetzung. Wer die Stellen genau lesen will, sollte sie in einer Ausgabe mit Kommentar nachschlagen oder mit jemandem
            durchgehen, der sich damit auskennt.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.warum.id}>{H.warum.text}</H2>
        <Fliesstext>
          <p>Die Frage kommt oft, gerade von jüngeren Leuten, und sie ist berechtigt. Es gibt mehrere Begründungen, die Gelehrte anführen.</p>
          <ul>
            <li>
              <strong>Das Risiko wird einseitig verteilt.</strong> Wer Zinsen bekommt, verdient unabhängig davon, ob das Geschäft des anderen läuft. Geht es schief, trägt es der eine
              allein. Bei einer Gewinnbeteiligung tragen beide.
            </li>
            <li>
              <strong>Geld arbeitet nicht.</strong> Geld ist zum Tauschen da, es stellt selbst nichts her. Wer aus Geld allein mehr Geld macht, hat nichts geschaffen, was vorher nicht
              da war. Was er bekommt, kommt von jemand anderem.
            </li>
            <li>
              <strong>Es trifft die Falschen.</strong> Zinsen zahlt, wer Geld braucht. Zinsen bekommt, wer welches übrig hat. Über die Zeit fließt Vermögen zuverlässig von unten nach oben.
            </li>
            <li>
              <strong>Schulden wachsen von selbst.</strong> Wer einmal in Verzug gerät, kommt schwer wieder heraus, weil die Summe weiterläuft, auch wenn er nichts tut.
            </li>
          </ul>
        </Fliesstext>
        {/* SEO117 R4: Brücke zum Girokonto (memory ferne-themen-bruecke-zum-girokonto). Sachlich wie Tabelle „Welche Verträge …“ (Dispo, Zinsen aufs Guthaben) und FAQ „Sind auch Zinsen haram, die ich bekomme …“. */}
        <GiroBruecke>
          <p>Und Zinsen stecken nicht nur im Kredit. Auch dein Girokonto kann Zinsen bringen oder kosten, über Zinsen aufs Guthaben oder einen Dispo, also einen Rahmen fürs Minus.</p>
          <p>Die wenigsten Muslime wissen, dass sie über ihr eigenes Girokonto tagtäglich mit Zinsen arbeiten.</p>
          <p>Ändern kannst du das mit einem kurzen Check und zehn Minuten Wechsel.</p>
        </GiroBruecke>
      </section>

      <section>
        <H2 id={H.zeit.id}>{H.zeit.text}</H2>
        <Fliesstext>
          <p>
            Nein. Dieses Missverständnis richtet mehr Schaden an als fast jedes andere. Nicht die Zeit an sich ist das Problem, sondern ein Aufschlag für Zeit, wenn Geld verliehen wird.
          </p>
          <p>
            Wer Geld verleiht und mehr Geld zurückverlangt, macht Riba. Wer eine Ware verkauft und für die Ratenzahlung einen höheren Preis nimmt, macht Handel.
          </p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Fall"
            beschriftung="Zweimal Zeit, zwei Urteile: Ratenkauf beim Händler und Darlehen von der Bank im Vergleich"
            spalten={["Ratenkauf beim Händler", "Darlehen von der Bank"]}
            zeilen={[
              { schluessel: "was", merkmal: "Was passiert?", werte: ["Eine Ware wird verkauft.", "Geld wird verliehen."] },
              {
                schluessel: "preis",
                merkmal: "Beispiel",
                werte: ["Sofa bar 1.000 € oder in Raten 1.200 €, du wählst vor dem Vertrag.", "Die Bank leiht dir 1.000 €, du zahlst 1.200 € zurück."],
              },
              { schluessel: "urteil", merkmal: "Wie es zählt", werte: ["Handel, erlaubt.", "Zins, verboten."] },
            ]}
            quelle={
              <>
                Stand {AKTUALISIERT.text}. Grundlage ist <ExternLink href={QURAN_275}>Sure 2, Vers 275</ExternLink>: Handel ist erlaubt, Zins verboten.
              </>
            }
          />
        </div>
        <Fliesstext>
          <p>Beim Ratenkauf muss der Preis vor der Unterschrift feststehen und darf danach nicht mehr steigen.</p>
          <p>
            <strong>Nicht die Zeit ist verboten, sondern der Aufschlag auf geliehenes Geld.</strong> Ob Raten zur Falle werden, steht unter{" "}
            <TL to="/blog/ratenzahlung-haram">{beitragName("/blog/ratenzahlung-haram")}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.arten.id}>{H.arten.text}</H2>
        <Fliesstext>
          <p>Islamische Gelehrte unterscheiden zwei Formen. Die Namen musst du dir nicht merken, die Unterschiede schon.</p>
          <ul>
            <li>
              <strong>Zins auf Zeit (Riba an-Nasi&apos;a).</strong> Der Fall, den jeder kennt. Kredit, Dispo, Tagesgeld, Festgeld, Bausparvertrag. Geld wird verliehen und kommt größer
              zurück.
            </li>
            <li>
              <strong>Ungleicher Tausch (Riba al-Fadl).</strong> Betrifft bestimmte Waren, vor allem Gold, Silber und einige Grundnahrungsmittel. Tauscht man Gleiches gegen Gleiches,
              muss die Menge gleich sein und die Übergabe sofort erfolgen. Also nicht 100 Gramm Gold heute gegen 110 Gramm Gold im nächsten Monat.
            </li>
          </ul>
          <p>
            Deshalb gelten beim Goldkauf besondere Regeln, nachzulesen in <TL to="/blog/halal-gold-kaufen">{beitragName("/blog/halal-gold-kaufen")}</TL>.
          </p>
          <p>Für den Alltag in Deutschland ist die erste Form die wichtigere. Sie steckt in fast jedem Bankprodukt. Und sie hat zwei Gesichter:</p>
          <ol>
            <li>
              <strong>Der Aufschlag beim Abschluss.</strong> Du leihst 10.000 Euro und schuldest 11.500. Der Aufschlag steht schon im Vertrag. Das ist der Fall, an den jeder denkt.
            </li>
            <li>
              <strong>Der Aufschlag beim Verzug.</strong> Du kannst eine Rate nicht zahlen, und die Schuld wird dafür erhöht. Genau das war die Form, die zur Zeit der Offenbarung
              üblich war. Sie steckt bis heute in Verzugszinsen und Mahngebühren.
            </li>
          </ol>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.vertraege.id}>{H.vertraege.text}</H2>
        <Fliesstext>
          <p>
            Viele meinen, im Islam sei fast alles rund ums Geld verboten. Das Gegenteil stimmt. Der allergrößte Teil des Wirtschaftslebens ist ausdrücklich erlaubt.
          </p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Vertrag"
            beschriftung="Verträge aus dem Alltag und ob in ihnen Zins steckt: Kredit, Dispo, Tagesgeld, Bausparvertrag, Versicherung, Anleihe, Kreditkarte, Verzugszinsen, Ratenkauf, Miete, Unternehmensgewinn, Aktien, Lohn, Gewinnbeteiligung und zinsloses Darlehen"
            spalten={["Zins?"]}
            zeilen={[
              { schluessel: "ratenkreditund", merkmal: "Ratenkredit und Autokredit", werte: ["Zins, also betroffen"] },
              { schluessel: "dispoaufdemgir", merkmal: "Dispo auf dem Girokonto", werte: ["Zins, also betroffen"] },
              { schluessel: "tagesgeldfestg", merkmal: "Tagesgeld, Festgeld, Sparbuch", werte: ["Zins, also betroffen"] },
              { schluessel: "bausparvertrag", merkmal: "Bausparvertrag", werte: ["Zins, also betroffen"] },
              { schluessel: "klassischelebe", merkmal: "Klassische Lebens- und Rentenversicherung", werte: ["Zins, also betroffen"] },
              { schluessel: "anleihenmitfes", merkmal: "Anleihen mit festem Kupon", werte: ["Zins, also betroffen"] },
              { schluessel: "kreditkartemit", merkmal: "Kreditkarte mit Teilzahlung", werte: ["Zins, also betroffen"] },
              { schluessel: "verzugszinsenu", merkmal: "Verzugszinsen und Mahnaufschläge", werte: ["Zins, also betroffen"] },
              { schluessel: "handelkaufenun", merkmal: "Handel, kaufen und verkaufen", werte: ["Kein Zins, also erlaubt"] },
              { schluessel: "ratenkaufbeimh", merkmal: "Ratenkauf beim Händler mit festem Preis", werte: ["Kein Zins, also erlaubt"] },
              { schluessel: "mieteundvermie", merkmal: "Miete und Vermietung", werte: ["Kein Zins, also erlaubt"] },
              { schluessel: "gewinnauseinem", merkmal: "Gewinn aus einem Unternehmen", werte: ["Kein Zins, also erlaubt"] },
              { schluessel: "aktienwenndief", merkmal: "Aktien, wenn die Firma geprüft ist", werte: ["Kein Zins, also erlaubt"] },
              { schluessel: "lohnfurarbeit", merkmal: "Lohn für Arbeit", werte: ["Kein Zins, also erlaubt"] },
              { schluessel: "gewinnbeteilig", merkmal: "Gewinnbeteiligung mit geteiltem Risiko", werte: ["Kein Zins, also erlaubt"] },
              { schluessel: "einzinslosesda", merkmal: "Ein zinsloses Darlehen unter Freunden", werte: ["Kein Zins, also erlaubt"] },
            ]}
            quelle={
              <>
                Stand {AKTUALISIERT.text}. Grundlage ist <ExternLink href={QURAN_275}>Sure 2, Vers 275</ExternLink>. Ob ein Vertrag Zins enthält, hängt am Aufschlag auf geliehenes Geld.
              </>
            }
          />
        </div>
        <Fliesstext>
          <p>
            Der Unterschied ist immer derselbe. Wo jemand ein Risiko trägt oder eine Leistung erbringt, ist der Ertrag verdient. Wo jemand nur wartet, ist er es nicht.
          </p>
          <p>
            Mit solchen Verträgen arbeitet das islamische Finanzwesen, auf Englisch Islamic Banking, etwa mit dem Kauf mit offenem Aufschlag (Murabaha) oder der Miete (Idschara).
          </p>
          <p>
            Wie sich das in Deutschland umsetzen lässt, steht unter <TL to="/blog/islamische-bank-deutschland">Islamic Banking in Deutschland</TL>.
          </p>
          <p>
            Wie das beim Leasing aussieht, steht in <TL to="/blog/ist-leasing-haram">{beitragName("/blog/ist-leasing-haram")}</TL>.
          </p>
          <p>
            Wie du ein Auto ohne Ratenkredit kaufst: <TL to="/blog/auto-kaufen-ohne-zinsen">{beitragName("/blog/auto-kaufen-ohne-zinsen")}</TL>
          </p>
          <figure data-vorlage="erklaerbild" className="my-8 max-w-[520px]">
            <IlluHandel />
            <figcaption className="mt-3 text-[16px] leading-6">Beim Handel geben beide Seiten etwas her. Genau das unterscheidet ihn vom Zins, wo nur eine Seite wartet.</figcaption>
          </figure>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.tun.id}>{H.tun.text}</H2>
        <Fliesstext>
          {/* SEO112 (Prüfer B 5): die Frage gehört /blog/ertraege-reinigen; hier zwei Sätze und der Link. Dort stehen Schritte, Betrag und Moscheebau-Regel. */}
          <p>Sorg zuerst dafür, dass keine neuen Zinsen dazukommen. Den Betrag, der dir nicht zusteht, gibst du weiter, ohne dafür einen Lohn zu erwarten. Das ist keine Spende und zählt nicht als Zakat.</p>
          <p>
            Wie du den Betrag ausrechnest und wohin er geht: <TL to="/blog/ertraege-reinigen">{beitragName("/blog/ertraege-reinigen")}</TL>
          </p>
          <p>
            Beim Kredit wird es schwieriger. Wer in einem laufenden Vertrag steckt, sollte prüfen, ob er den Kredit früher auf einmal zurückzahlen kann und was das kostet. Wo das nicht geht, zahlt
            man wie vereinbart weiter.
          </p>
          <p>Einen Vertrag zu brechen und in noch größere Not zu geraten, ist keine Lösung. Das Ziel ist der Ausstieg, nicht der Zusammenbruch.</p>
          <p>
            Bei größeren Beträgen und bei einer laufenden Baufinanzierung gehört das besprochen, mit einem Gelehrten und mit jemandem, der die Zahlen versteht.
          </p>
          <p>
            Mehr dazu steht unter <TL to="/blog/haus-kaufen-ohne-zinsen">{beitragName("/blog/haus-kaufen-ohne-zinsen")}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.alternative.id}>{H.alternative.text}</H2>
        <Fliesstext>
          <p>Ja, beim Anlegen: Geprüfte Fonds, Aktien und Gold sind über jedes normale Depot erreichbar. Beim Kredit ist das Angebot dünn.</p>
          <p>
            Was fehlt, ist die Information, nicht das Produkt. In unserem Vergleich nutzt du {depotOhneZinsen} von{" "}
            {depotAnzahl} Depots ohne Zinsen, vorn liegt {NR_EINS.name} auf Platz {nr1.platz}.
          </p>
          <p>
            Wie du dein Depot aufbaust, steht unter <TL to="/blog/halal-investieren">Halal investieren</TL>, die Fonds unter <TL to="/blog/halal-etf">{beitragName("/blog/halal-etf")}</TL>.
          </p>
          <p>
            Was Unsicherheit in einem Vertrag bedeutet, steht in <TL to="/blog/gharar">{beitragName("/blog/gharar")}</TL>.
          </p>
          <p>
            Wie du unreine Erträge ausgleichst, steht unter <TL to="/blog/ertraege-reinigen">{beitragName("/blog/ertraege-reinigen")}</TL>.
          </p>
        </Fliesstext>
      </section>

      <PartnerHinweis />

      <section id="faq">
        <H2 id={H.fragen.id}>{H.fragen.text}</H2>
        <FragenOffen fragen={FRAGEN} />
      </section>
      <Quellen eintraege={QUELLEN_LISTE} />
    </Base44Seite>
  </main>
);

export default ZinsenImIslam;
