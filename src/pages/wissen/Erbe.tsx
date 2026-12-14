import Seo from "@/components/Seo";
import { BIO, ExternLink, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE } from "@/components/blog/bausteine";
import { Fliesstext, FragenOffen, H2, RuhigeTabelle, brotkrumenSchema, faqSchema, type Frage, Quellen, quellenZitate } from "@/components/blog/bausteine2";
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
import { IlluErbeStufen } from "@/components/illu";
import { beitragName } from "@/data/wissenBeitraege";
import { quellenVon } from "@/data/beitragQuellen";
import { GIRO_ENDE, GIRO_TOP3_RECHTS } from "@/pages/blog/aufrufEnde";
import { GiroBruecke } from "@/pages/blog/GiroBruecke";

const QUELLEN_LISTE = quellenVon("erbe");

/**
 * /blog/erbe, Umbau in die Form „Wissensbeitrag und Erklärer“ (SEO107 Nacht, 06.12.2026, Bau-Helfer W5, Zeile L40 der Bauliste,
 * Blatt 05-system.md Abschnitt 3.4 und 4): Hauptwort „islamisches erbrecht“ (20 Suchen) wortgleich vorn in Title, H1 und erstem Satz,
 * Nebenwörter „erbe im islam“, „erbrecht islam“ und „islamisches testament“ (je 20) als Frage-H2, Adresse /blog/erbe bleibt,
 * drei Aufrufe (Top 3, Selbsttest, Platz 1 der Depots), Karte rechts, Schluss.
 * Religiöse Aussagen sind die der alten Fassung (git c9296714) in Wortlaut und Sache, mit Hourani-Quelle, wo es eine gibt (Ep. 04, 10, 25, Begleitdatei
 * docs/blog/pruefer-seo106/erbe.txt.belege.md). Die alte Anteilstabelle, die offene Zakat im Nachlass und das Märtyrer-Hadith stehen wieder da; was im alten Text
 * keine Hourani-Quelle hatte, steht wie alt und ist in bau-w5.md unter „Für Elias“ gelistet (Nacharbeit nach P2c).
 * Aussagen zum deutschen Recht sind Rechtsstand (BGB, EU-Erbrechtsverordnung), keine Aussagen zu halal oder haram.
 */

const PFAD = "/blog/erbe";
const URL_VOLL = `${SITE}${PFAD}`;
const DEPOT = "/vergleich/depot";
const VEROEFFENTLICHT = { text: "16.08.2026", iso: "2026-08-16T09:00:00+02:00" };
const AKTUALISIERT = { text: "09.12.2026", iso: "2026-12-09T09:00:00+01:00" };
const RECHTSHINWEIS =
  "Dieser Beitrag ist eine stark vereinfachte Übersicht. Die genannten Anteile gelten für einfache Standardfälle; bei Enkeln, Halbgeschwistern, vorverstorbenen Kindern, mehreren Ehen oder Auslandsvermögen gelten abweichende Regeln. Angaben zum deutschen Recht und zur Rechtswahl beruhen auf dem Stand Dezember 2026 und können sich ändern.";
const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

/* ------------------------------------------------------------------ */
/* Daten                                                               */
/* ------------------------------------------------------------------ */

/** Aussagen, die fest im Text stehen und nur gelten, solange die Daten sie tragen (Test erbe.test.tsx). */
export const DATEN_AUSSAGEN = {
  /** Platz 1 der Girokonten hat Partnerlink (Block nach der Brücke, Karte rechts, Schluss), SEO117 Runde 5 */
  giroEinsMitLink: GIRO_ENDE.aufruf.partner,
  /** Der Absatz zum Depot im Einstieg nennt die Zahl der Depots im Vergleich */
  depotZahlDa: depotAnzahl > 0 && depotOhneZinsen > 0 && depotOhneZinsen <= depotAnzahl,
};

/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

/** H1 und Title-Tag gleich: Hauptwort „Islamisches Erbrecht“ vorn (Bauliste L40), danach der Gewinn für den Leser. Das Hauptwort ist ohne Jahr gemessen, darum steht kein Jahr im Titel. */
export const TITEL = "Islamisches Erbrecht: was in Deutschland zählt";
/** Title-Tag, 46 Zeichen. */
/** Title-Tag (SEO117 R2 P6): beginnt mit dem Hauptwort der Beitragskarte „erbe im islam“ (20 Suchen), unterscheidet sich von der H1, 58 Zeichen; Prüfung R2: ohne Dreierreihe, mit „erbrecht“ (6.600, Karte erbe). */
export const TITLE_TAG = "Erbe im Islam: Wer erbt und was das deutsche Erbrecht sagt";
export const META =
  "Islamisches Erbrecht in Deutschland: erst Bestattung und Schulden, dann das Testament bis 1/3. Wer erbt, was die 2:1-Regel meint und was ein Testament leistet.";

const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  was: { id: "was-ist-islamisches-erbrecht", text: "Was ist islamisches Erbrecht?" },
  // SEO117 R4: H2 wortgleich wie Googles „Ähnliche Fragen“ (Funnel-Landkarte Abschnitt 4), vorher „Wie funktioniert das Erbe im Islam?“; Hauptwort „erbe im islam“ bleibt drin.
  funktioniert: { id: "erbe-im-islam", text: "Wie wird das Erbe im Islam aufgeteilt?" },
  wer: { id: "erbrecht-im-islam-wer-erbt", text: "Wer erbt nach dem Erbrecht im Islam?" },
  doppelt: { id: "doppelt-so-viel", text: "Erbt ein Mann im Islam immer doppelt so viel wie eine Frau?" },
  deutschland: { id: "in-deutschland", text: "Gilt das islamische Erbrecht in Deutschland automatisch?" },
  testament: { id: "islamisches-testament", text: "Wie schreibe ich ein islamisches Testament?" },
  leben: { id: "zu-lebzeiten", text: "Was regelst du zu Lebzeiten?" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zum Erbe im Islam" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.was.id, titel: H.was.text },
  { id: H.funktioniert.id, titel: H.funktioniert.text },
  { id: H.wer.id, titel: H.wer.text },
  { id: H.doppelt.id, titel: H.doppelt.text },
  { id: H.deutschland.id, titel: H.deutschland.text },
  { id: H.testament.id, titel: H.testament.text },
  { id: H.leben.id, titel: H.leben.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

/** Das eine Beispiel, das Hourani in der Folge durchrechnet (Ep. 04 00:08:15 bis 00:08:27). Mehr Anteile nennt dieser Beitrag nicht, weil keine Quelle sie trägt. */
const BEISPIEL: { schluessel: string; wer: string; anteil: string; wortlaut: string }[] = [
  { schluessel: "tochter", wer: "Tochter", anteil: "1/2", wortlaut: "die Hälfte von dem kompletten Besitz" },
  { schluessel: "mutter", wer: "Mutter", anteil: "1/6", wortlaut: "ein Sechstel" },
  { schluessel: "vater", wer: "Vater", anteil: "1/6 und der Rest", wortlaut: "ein Sechstel und den Rest" },
];

/** Die Tabelle „Die häufigsten Anteile, vereinfacht“ der alten Fassung (c9296714), Zeile für Zeile wie alt. Ohne Hourani-Quelle, Zeile „Vater ohne Kinder“ Für Elias. */
const ANTEILE: { schluessel: string; wer: string; fall: string; anteil: string }[] = [
  { schluessel: "ehefrau-mit", wer: "Ehefrau", fall: "mit Kindern", anteil: "1/8" },
  { schluessel: "ehefrau-ohne", wer: "Ehefrau", fall: "ohne Kinder", anteil: "1/4" },
  { schluessel: "ehemann-mit", wer: "Ehemann", fall: "mit Kindern", anteil: "1/4" },
  { schluessel: "ehemann-ohne", wer: "Ehemann", fall: "ohne Kinder", anteil: "1/2" },
  { schluessel: "mutter-mit", wer: "Mutter", fall: "mit Kindern oder mehreren Geschwistern", anteil: "1/6" },
  { schluessel: "mutter-sonst", wer: "Mutter", fall: "sonst", anteil: "1/3" },
  { schluessel: "vater-mit", wer: "Vater", fall: "mit Kindern", anteil: "1/6" },
  { schluessel: "vater-ohne", wer: "Vater", fall: "ohne Kinder", anteil: "1/6 und der verbleibende Rest" },
  { schluessel: "tochter-eine", wer: "Eine Tochter, keine Söhne", fall: "allein", anteil: "1/2" },
  { schluessel: "toechter", wer: "Zwei oder mehr Töchter, keine Söhne", fall: "zusammen", anteil: "2/3 zu gleichen Teilen" },
  { schluessel: "soehne", wer: "Söhne und Töchter zusammen", fall: "sie teilen den Rest", anteil: "Sohn doppelt so viel wie Tochter" },
];

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

export const FRAGEN: Frage[] = [
  {
    // SEO117 R4: Frage wortgleich aus Googles „Ähnliche Fragen“ (Funnel-Landkarte Abschnitt 4). Quelle: Koran Sure 4, Vers 12 (quran.com/4/12, Übersetzung Bubenheim und Elyas,
    // gelesen am 08.12.2026: „Und ihnen steht ein Viertel von dem zu, was ihr hinterlaßt, wenn ihr keine Kinder habt. Wenn ihr jedoch Kinder habt, dann steht ihnen ein Achtel … zu“).
    frage: "Wie viel erbt die Ehefrau im Islam?",
    antwort: [
      <>
        Ein Viertel, wenn ihr Mann keine Kinder hinterlässt, und ein Achtel, wenn er Kinder hat. So steht es in <ExternLink href="https://quran.com/4/12">Sure 4, Vers 12</ExternLink>, jeweils nach Testament und Schulden.
      </>,
    ],
  },
  {
    frage: "Gilt islamisches Erbrecht in Deutschland automatisch?",
    antwort: [
      "Nein. Ohne Testament gilt deutsches Erbrecht, wenn der gewöhnliche Aufenthalt in Deutschland liegt.",
      "Wer eine andere Staatsangehörigkeit hat, kann im Testament das Recht seines Heimatstaats wählen.",
    ],
  },
  {
    frage: "Wie viel darf ich frei vermachen?",
    antwort: [
      "Das Testament wird bis zu einem Drittel der Erbmasse ausgeführt, sagen die Gelehrten. Der Rest gehört den Haupterben.",
      "Ein Testament an Haupterben gibt es nicht: Der Prophet sagte, kein Testament an Haupterben.",
    ],
  },
  {
    frage: "Erbt ein Mann immer doppelt so viel wie eine Frau?",
    antwort: [
      "Nein. Die 2:1-Regel gilt nur, wenn Brüder und Schwestern auf gleicher Ebene stehen. Dann bekommt der Sohn das Doppelte der Tochter.",
      "Ein Mufti in Ägypten hat nach dem Bericht eines Gelehrten neun Fälle aufgelistet, in denen die Frau mehr bekommt als der Mann.",
    ],
  },
  {
    frage: "Warum erbt der Sohn dort, wo die Regel gilt, doppelt so viel?",
    antwort: [
      "Nach klassischer Lehre ist der Mann unterhaltspflichtig für Frau und Familie, die Frau nicht. Was sie erbt, gehört ihr allein und muss für niemanden ausgegeben werden.",
      "Der Anteil hängt also an einer Pflicht.",
    ],
  },
  {
    frage: "Erben Geschwister oder Enkel mit?",
    antwort: [
      "Das hängt davon ab, wer da ist. Nähere Erben blockieren entferntere. Dieses Prinzip heißt Al-Hajb.",
      "Existiert ein Sohn, blockiert er alle, die unter ihm stehen, auch die Enkel. Sonderfälle gehören zu einem Gelehrten.",
    ],
  },
  {
    frage: "Was passiert mit offenen Schulden und offener Zakat?",
    antwort: [
      "Beides wird aus dem Nachlass beglichen, bevor irgendetwas verteilt wird. Nach den Bestattungskosten kommen die Schulden, erst dann das Testament.",
      "Stirbt jemand krank, bevor er die Zakat zahlen konnte, sollen die Hinterbliebenen sie noch zahlen, sagt ein Gelehrter.",
    ],
  },
  {
    frage: "Kann ich den Pflichtteil ausschließen?",
    antwort: [
      "In der Regel nicht. Kinder, Ehepartner und unter Umständen Eltern haben nach deutschem Recht Anspruch auf die Hälfte des Wertes ihres gesetzlichen Erbteils.",
      "Ein Verzicht ist nur mit notariellem Vertrag zu Lebzeiten möglich. Das gehört zu einem Fachanwalt für Erbrecht.",
    ],
  },
  {
    frage: "Reicht ein handschriftliches Testament?",
    antwort: [
      "Es kann wirksam sein, wenn es vollständig von dir selbst geschrieben und unterschrieben ist. Ort und Datum sollen darin stehen.",
      "Bei Immobilien, Betriebsvermögen oder Kindern aus mehreren Ehen ist der Gang zum Notar sicherer.",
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
      knowsAbout: ["Islamisches Erbrecht", "Testament", "Islamic Finance", "Halal Investieren", "Depot"],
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

/**
 * SEO117 Runde 5 (pruefung-runde4b.md, Offen „Brücken laut Landkarte Abschnitt 5“; memory ferne-themen-bruecke-zum-girokonto, Elias SEO116-09; funnel-landkarte.md
 * Abschnitt 5: Erbe → Girokonto): Erbe ist fern vom Abschluss. Die Brücke steht im Lesefluss unter „Was regelst du zu Lebzeiten?“, wo der Leser
 * seine Konten aufschreibt; danach der eine Aufruf im Text (Platz 1 der Girokonten). Karte rechts und Schluss führen zum Platz 1 des Girokonto-Vergleichs (aufrufEnde.ts).
 * Die drei Depot-Blöcke (Top 3, Selbsttest, Platz 1 Depot) sind weg, höchstens ein Aufruf in der Mitte (SEO116-04); der Depot-Vergleich bleibt als Textlink im Einstieg.
 */
const SCHLUSS = GIRO_ENDE.aufruf;
const GIRO_NR_EINS = GIRO_ENDE.anbieter;
const GIRO_NR_EINS_LOGO = GIRO_ENDE.logo;

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const Erbe = () => (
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
      {/* Hook (Elias SEO118-09), dann die Antwort mit dem Hauptwort, Name und Zahl, unter 300 Zeichen. */}
      <Fliesstext>
        <p data-hook="">
          Viele Muslime wissen nicht, dass ohne Testament in Deutschland deutsches Recht gilt, auch für ihren Nachlass. Hier siehst du, wie das islamische Erbrecht den Nachlass verteilt.
        </p>
        <p data-antwort-zuerst="">
          Islamisches Erbrecht ist eine feste Reihenfolge, wie Gelehrte es erklären: Erst Bestattung und Schulden, dann ein Testament bis höchstens 1/3, den Rest erben die Haupterben. Ohne Testament gilt in
          Deutschland deutsches Recht.
        </p>
        <p>
          Zu einem Nachlass gehört oft ein Depot. Wer eines eröffnen will, vergleicht {depotAnzahl} Depots unter <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            <li>Vier Stufen: Bestattung, Schulden, Testament bis 1/3, dann die Haupterben.</li>
            <li>Schulden werden vor jeder Verteilung beglichen. Sie sind das Recht einer anderen Person.</li>
            <li>Die 2:1-Regel gilt nur für Brüder und Schwestern auf gleicher Ebene.</li>
            <li>Ohne Testament gilt in Deutschland deutsches Erbrecht.</li>
            <li>Der Pflichtteil bleibt auch mit Testament bestehen.</li>
          </ul>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.was.id}>{H.was.text}</H2>
        <Fliesstext>
          <p>Das Erbrecht im Islam regelt, wer nach einem Todesfall wie viel bekommt. Ein Gelehrter sagt: Allah hat jeder Person ihren Anteil fest zugeschrieben.</p>
          <p>Die Quelle sind drei Verse in der Sure an-Nisa: Vers 11 und 12 und der letzte Vers der Sure.</p>
          <p>Die Anteile stehen weitgehend fest und sind nicht Verhandlungssache. Allah gibt nach seinen Worten keinen großen Freiraum für Interpretationen.</p>
          <p>Er sieht darin ein Zeichen, wie hoch beim Erbe das Streitpotenzial unter den Menschen ist.</p>
          <p>Er nennt das Erbe den Punkt, der den Zusammenhalt einer Familie nachhaltig gefährdet.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.funktioniert.id}>{H.funktioniert.text}</H2>
        <Fliesstext>
          <p>In vier Stufen: Bestattung, Schulden, Testament bis 1/3, dann die Haupterben. Verteilt wird nicht sofort. Aus der Erbmasse werden zuerst die Bestattungskosten bezahlt, angemessen und ohne Aufwand, danach die Schulden.</p>
          <figure data-vorlage="erklaerbild" className="my-8 max-w-[520px]">
            <IlluErbeStufen />
            <figcaption className="mt-3 text-[16px] leading-6">Erst die Bestattung, dann die Schulden, dann das Testament bis 1/3. Den Rest bekommen die Haupterben.</figcaption>
          </figure>
          <p>Bleibt etwas übrig, wird das Testament ausgeführt, bis zu einem Drittel der Erbmasse. Der Rest gehört den Haupterben.</p>
          <p>Die Schulden stehen vor der Verteilung, weil die Schuld das Recht einer anderen Person ist, sagt ein Gelehrter. Sie muss vorher beglichen werden.</p>
          <p>Alle offenen Verbindlichkeiten werden beglichen, gegenüber Menschen wie gegenüber Gott, etwa noch offene Zakat. Erst was danach übrig ist, wird verteilt.</p>
          <p>Eine Schuld wird nur auf zwei Wegen beglichen: Entweder du bezahlst sie oder der Gläubiger erlässt sie. Auch ein Insolvenzverfahren und eine Restschuldbefreiung ändern das nicht.</p>
          <p>Ein Gelehrter erzählt dazu vom Propheten: Eine Person wird für die Schuld bestraft, die sie hat, bis sie für sie beglichen wird.</p>
          <p>Wie ernst das genommen wird, zeigt auch die Überlieferung, die ein Gelehrter nennt: Selbst dem, der auf dem Weg Gottes fällt, werde alles vergeben, mit Ausnahme seiner Schulden.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.wer.id}>{H.wer.text}</H2>
        <Fliesstext>
          <p>Wer erbt, hängt davon ab, wer da ist: Nähere Verwandte blockieren entferntere. Das Erbrecht unterscheidet die Verwandtschaftsgrade sehr genau.</p>
          <p>Es kommt darauf an, über wen die Verwandtschaft geht. Auf Arabisch heißen die Großeltern je nach Seite anders: Vater vom Vater, Mutter vom Vater, Vater von der Mutter, Mutter von der Mutter.</p>
          <p>Wer tatsächlich etwas bekommt, hängt davon ab, wer von der Verwandtschaft da ist. Näher verwandte Erben blockieren entferntere.</p>
          <p>Dieses Prinzip heißt Al-Hajb. Existiert ein Sohn, bekommt er das Erbe und blockiert alle, die unter ihm stehen, auch die Enkel.</p>
          <p>Ein Beispiel von einem Gelehrten: Jemand stirbt, ist nicht verheiratet und hinterlässt eine Tochter. Beide Eltern leben noch.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Wer"
            beschriftung="Das Beispiel eines Gelehrten: unverheiratet, eine Tochter, beide Eltern leben"
            spalten={["Anteil", "So sagt er es"]}
            zeilen={BEISPIEL.map((z) => ({ schluessel: z.schluessel, merkmal: z.wer, werte: [z.anteil, z.wortlaut] }))}
          />
        </div>
        {/* Fundstelle (SEO117 R5 nachgelesen): Clip 04 „Die Weisheit des islamischen Erbrechts“, 00:08:34 „das ist eine Sache, die geht zurück auf die Weisheit von Allah“. */}
        <Fliesstext>
          <p>In diesem Fall hat die Tochter am meisten bekommen. Welcher Anteil in welcher Lage gilt, geht nach diesem Gelehrten auf die Weisheit von Allah zurück.</p>
          <p>Die häufigsten Anteile stehen in der Übersicht darunter.</p>
          <p>Sie deckt den Normalfall ab: eine Familie mit Ehepartner, Kindern und gegebenenfalls lebenden Eltern. Sie ist bewusst vereinfacht und ersetzt keine Einzelfallprüfung.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Wer"
            beschriftung="Die häufigsten Anteile, vereinfacht: wer in welchem Fall welchen Anteil bekommt"
            spalten={["In welchem Fall", "Anteil"]}
            zeilen={ANTEILE.map((z) => ({ schluessel: z.schluessel, merkmal: z.wer, werte: [z.fall, z.anteil] }))}
          />
        </div>
        <Fliesstext>
          <p>Es gilt der Grundsatz, dass nähere Verwandte entferntere verdrängen. Solange Kinder da sind, erben Geschwister und Enkel in aller Regel nichts.</p>
          <p>Deshalb kommen die meisten Familien mit den Zeilen oben aus, und erst wenn eine der nahen Stellen leer bleibt, wird es kompliziert.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.doppelt.id}>{H.doppelt.text}</H2>
        <Fliesstext>
          <p>Nein. Die Regel gilt nur, wenn Brüder und Schwestern auf gleicher Ebene stehen. Dann bekommt der Sohn das Doppelte der Tochter.</p>
          <p>Die Grundlage ist Sure an-Nisa, Vers 11. Ein Gelehrter sagt: Das ist oft das Einzige, was die Leute kennen.</p>
          <p>Ein Mufti in Ägypten hat neun Konstellationen aufgelistet, in denen die Frau mehr bekommt. Das Beispiel mit Tochter und Eltern oben ist eine davon.</p>
          <p>Die Begründung eines Gelehrten für die 2:1-Regel: Im klassischen islamischen Familiensystem ist die Frau immer in einem finanziell geschützten Rahmen.</p>
          <p>Als Tochter hat sie den Vater als Unterhaltspflichtigen. Heiratet sie, ist es der Mann. Stirbt der Mann und sie hat Kinder, sind es die Kinder.</p>
          <p>Sie ist nach seinen Worten nicht verpflichtet, für sich zu sorgen oder für jemand anderen Unterhalt zu zahlen. Der Mann ist unterhaltspflichtig.</p>
          <p>Darum ist es auf derselben Ebene logisch, dass der Junge mehr Geld braucht als das Mädchen und das Doppelte bekommt.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.deutschland.id}>{H.deutschland.text}</H2>
        <Fliesstext>
          <p>Nein. Ohne Testament gilt deutsches Erbrecht, und das sieht andere Anteile vor.</p>
          <p>Seit 2015 richtet sich das anwendbare Erbrecht in der EU grundsätzlich nach dem gewöhnlichen Aufenthalt. Wer in Deutschland lebt, fällt damit unter deutsches Recht.</p>
          <p>Wer eine andere Staatsangehörigkeit hat, kann im Testament das Recht seines Heimatstaats wählen. Das heißt Rechtswahl.</p>
          <p>Der Pflichtteil bleibt. Kinder, Ehepartner und unter Umständen Eltern haben nach deutschem Recht Anspruch auf die Hälfte des Wertes ihres gesetzlichen Erbteils.</p>
          <p>Ein Verzicht darauf ist nur mit notariellem Vertrag zu Lebzeiten möglich. Wer nach den Anteilen des Erbrechts verteilen will, muss den Pflichtteil mitdenken.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.testament.id}>{H.testament.text}</H2>
        <Fliesstext>
          <p>Ein wichtiger Hadith: Der Prophet sagte, kein Testament an Haupterben. Haupterben sind vom Testament ausgeschlossen.</p>
          <p>Das Testament betrifft also Menschen oder Einrichtungen, die ohnehin nichts erben würden, und umfasst bis zu einem Drittel der Erbmasse.</p>
          <p>Im Testament sollte man nach ihm auflisten, ob man Schulden und Forderungen hat und ob noch Zakat offen ist.</p>
          <p>Er schlägt vor, den Stichtag der Zakat zu nennen, damit die Hinterbliebenen nachsehen können, ob sie bezahlt wurde.</p>
          <p>Stirbt jemand krank über den Stichtag hinweg und konnte die Zakat nicht zahlen, sollen die Hinterbliebenen sie zahlen.</p>
          <p>Zur Form: Ein handschriftliches Testament muss vollständig von dir selbst geschrieben und unterschrieben sein. Ort und Datum sollen darin stehen.</p>
          <p>Sicherer ist der Notar, besonders bei Immobilien, Betriebsvermögen oder Kindern aus mehreren Ehen.</p>
          <p>Sinnvoll sind zwei Ansprechpartner: ein Gelehrter für die Anteile und ein Notar oder Fachanwalt für Erbrecht für die Form.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.leben.id}>{H.leben.text}</H2>
        <Fliesstext>
          <p>Erben wird einfacher, wenn vorher aufgeräumt ist. Vier Dinge kosten wenig Zeit.</p>
          <ul>
            <li>Schreib eine Liste, was es gibt: Konten, Depot, Versicherungen, Immobilien, offene Forderungen. Ein Depot, von dem niemand weiß, wird zum Problem.</li>
            <li>Schreib die Schulden auf, auch die privaten, mit Namen und Betrag. Dazu gehört das geliehene Werkzeug und die Zusage an den Nachbarn.</li>
            <li>
              Notiere deinen Zakat-Stichtag und den offenen Stand. Wie viel es ist, rechnet der <TL to="/zakat-rechner">Zakat Rechner</TL> aus. Ab wann Zakat fällig wird, steht unter <TL to="/blog/nisab">{beitragName("/blog/nisab")}</TL>.
            </li>
            <li>Gib das Testament an einen Ort, an dem es gefunden wird: beim Notar oder beim Nachlassgericht hinterlegt, nicht in einer Schublade.</li>
          </ul>
          <p>
            Wie Zakat bei einem Depot gerechnet wird, steht unter <TL to="/blog/zakat-auf-aktien-etf-krypto">Zakat auf Aktien, ETFs und Krypto</TL>. Zur Absicherung der Familie lies <TL to="/blog/sind-versicherungen-haram">Sind Versicherungen haram?</TL>
          </p>
        </Fliesstext>
        {/* SEO117 Runde 5: Brücke vom Aufräumen der Konten zum Zinsproblem im eigenen Girokonto (Elias SEO116-09), danach der eine Aufruf im Text. */}
        <GiroBruecke>
          <p>Ganz oben auf deiner Liste steht fast immer ein Girokonto. Was darauf jeden Tag passiert, schaut sich kaum jemand an.</p>
          <p>
            Dabei arbeiten viele Muslime über ihr eigenes Girokonto tagtäglich mit Zinsen, ohne es zu wissen. Ein eingeräumter Dispo oder Zinsen aufs Guthaben reichen schon. Ändern kannst du das
            heute, mit einem kurzen Check und zehn Minuten Wechsel.
          </p>
        </GiroBruecke>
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

export default Erbe;
