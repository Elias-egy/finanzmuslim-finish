import Seo from "@/components/Seo";
import { beitragName } from "@/data/wissenBeitraege";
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
import { TITELBILD_F_JPG } from "@/data/titelbilder";
import { quellenVon } from "@/data/beitragQuellen";
import { GIRO_ENDE, GIRO_TOP3_RECHTS } from "./aufrufEnde";
import { GiroBruecke } from "./GiroBruecke";

const QUELLEN_LISTE = quellenVon("spenden-im-islam");

/**
 * /blog/spenden-im-islam, neue Seite im Muster Wissensbeitrag (Nacht SEO107, 06.12.2026, Bau-Helfer N3, Zeile N16 der Bauliste, Blatt 05-system.md Abschnitt 3.4).
 * Hauptwort „spenden im islam“ (480 Suchen, KD 12) wortgleich vorn in Title-Tag, H1 und erstem Satz; Nebenwörter „spenden islam“ (590) und „sadaqa“ (480)
 * stehen im Text und als H2 „Was ist Sadaqa?“.
 * Nacharbeit nach P3 (06.12.2026), SEO110-01 (Elias: Hourani sparsam): Jede religiöse Aussage bleibt zugeschrieben („ein Gelehrter“, „er“, „nach ihm“), keine in der Stimme der
 * Seite. Der volle Name steht höchstens dreimal sichtbar (erste Antwort, Zinsgeld, Quellenzeile unten). Folge und Zeit stehen nur als Kommentar über dem Satz. Gestrichen: „Je mehr du gibst, desto besser“ (nur eine verdorbene Transkriptionszeile, Folge 9 00:05:29), der Hadith „Kein Besitz hat sich verringert“
 * (Sprecher in Folge 5 00:04:26 unsicher). Belege je Satz: docs/blog/pruefer-seo106/spenden-im-islam.txt.belege.md.
 * Keine Spendenorganisation genannt oder verlinkt, kein Betrag in Euro. Aufrufe seit SEO116 (Elias SEO116-04, 08.12.2026): Es gibt keinen Vergleich zum Thema, darum steht der
 * Zakat Rechner in der Mitte als blauer Link in einem Satz (kein Aufruf-Block, kein fetter Satz); Karte rechts und Schluss führen zu Geld, zum Platz 1 des
 * Girokonto-Vergleichs („Finde dein zinsfreies Girokonto“, Name, Platz und Zahl aus den Daten, aufrufEnde.ts), passend zum Abschnitt über Zinsgeld; dazu der Verweis auf /blog/zakat.
 * Seit SEO116-09 (Elias, 08.12.2026: „nicht, Hausfinanzierung, und es gibt ja auch ein Bankkonto. Sowas wollen wir nicht“): Der angehängte Satz „Wer gar keine Zinsen bekommen
 * will …“ am Ende des Zinsgeld-Abschnitts ist durch eine Brücke ersetzt (woher die Zinsen kommen: das eigene Girokonto), danach der eine Aufruf im Text (Platz 1 der Girokonten).
 */

const PFAD = "/blog/spenden-im-islam";
const URL_VOLL = `${SITE}${PFAD}`;
const RECHNER = "/zakat-rechner";
/**
 * SEO115 (zitierbar, 07.12.2026): Quellen, gelesen am 07.12.2026.
 * quran.com/3/92 (Sure 3, Vers 92): „You will never achieve righteousness until you donate some of what you cherish.“
 */
const QURAN_92 = "https://quran.com/3/92";
const VEROEFFENTLICHT = { text: "06.12.2026", iso: "2026-12-06T09:00:00+01:00" };
const AKTUALISIERT = { text: "09.12.2026", iso: "2026-12-09T09:00:00+01:00" };
const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

/** Linktexte gleich dem Titel der Zielseite beziehungsweise dem Namen im Entwurf („Mehr dazu“); der Test prüft sie gegen die Seiten. */
export const LINKTEXT = {
  zakat: "Zakat in 2026: was es ist, wer zahlt, wie viel und an wen",
  bereinigung: beitragName("/blog/ertraege-reinigen"),
  zinsen: "Zinsen im Islam",
  rechner: "Zakat Rechner",
};

/* ------------------------------------------------------------------ */
/* Daten                                                               */
/* ------------------------------------------------------------------ */

/** 2,5 Prozent (Entwurf B24; als Aussage trägt Folge 17 00:55:54, Folge 21 hat unsichere Sprecher). */
const SATZ = 0.025;
const SATZ_TEXT = `${(SATZ * 100).toLocaleString("de-DE")} Prozent`;

/** Aussagen, die fest im Text stehen und nur gelten, solange die Daten sie tragen (Test spendenImIslam.test.tsx). */
export const DATEN_AUSSAGEN = {
  /** Zakat ist ein Vierzigstel (B24) */
  vierzigstel: SATZ === 1 / 40,
  /** „2,5 Prozent“ steht in Text und Tabelle aus dem Wert (B24) */
  satzText: SATZ_TEXT === "2,5 Prozent",
};

/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

/** H1: Hauptwort „Spenden im Islam“ vorn, Jahr nur hier (05-system.md Regel 4, Muslim-Thema); Entwurf ohne den gesperrten Zusatz (Regel 32). */
export const TITEL = "Spenden im Islam 2026: was Sadaqa ist und wie viel du gibst";
/**
 * Title-Tag (SEO117 Runde 4, Funnel-Landkarte Rang 17): die Schreibweise „Sadaka“ (720 Suchen) hat mehr Suchen als „Sadaqa“ (480), darum steht sie im Title
 * (Guide D4); H1 und Text bleiben bei „Sadaqa“ und nennen „Sadaka“ als Schreibweise. Ohne Dreierreihe und ohne Fidya (gehört der geplanten Seite Zakat ul Fitr), 54 Zeichen.
 * Vorher „Spenden im Islam: was Sadaqa ist und wie viel du gibst“.
 */
export const TITLE_TAG = "Spenden im Islam: was Sadaka ist und wie viel du gibst";
export const META =
  "Spenden im Islam: was Sadaqa ist, ob Spenden dich wirklich ärmer machen, welche Höhe es gibt und wie es sich mit gespendetem Zinsgeld ganz genau verhält.";

const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  was: { id: "was-ist-sadaqa", text: "Was ist Sadaqa?" },
  unterschied: { id: "sadaqa-und-zakat", text: "Was ist der Unterschied zwischen Sadaqa und Zakat?" },
  verlust: { id: "spenden-kein-verlust", text: "Macht Spenden mich ärmer?" },
  wieviel: { id: "wie-viel-spenden", text: "Wie viel sollte man spenden?" },
  nachrechnen: { id: "ohne-nachzurechnen", text: "Wie gibst du, ohne nachzurechnen?" },
  challenges: { id: "zwei-challenges", text: "Welche zwei Challenges kannst du ausprobieren?" },
  zinsgeld: { id: "zinsgeld-sadaqa", text: "Zählt gespendetes Zinsgeld als Sadaqa?" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zur Sadaqa" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.was.id, titel: H.was.text },
  { id: H.unterschied.id, titel: H.unterschied.text },
  { id: H.verlust.id, titel: H.verlust.text },
  { id: H.wieviel.id, titel: H.wieviel.text },
  { id: H.nachrechnen.id, titel: H.nachrechnen.text },
  { id: H.challenges.id, titel: H.challenges.text },
  { id: H.zinsgeld.id, titel: H.zinsgeld.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */


export const FRAGEN: Frage[] = [
  {
    // SEO117 R4: Frage wortgleich aus Googles „Ähnliche Fragen“ (Funnel-Landkarte Abschnitt 4), vorher „Was ist Sadaqa?“ (steht als H2 schon da).
    frage: "Ist Spenden im Islam Pflicht?",
    antwort: [
      // Fundstellen: (Folge 6, 00:01:41) Zakat Pflicht von Allah; (Folge 9, 00:02:00) Sadaqa freiwillig; (Folge 5, 00:00:14) Gewissheit des Lohns.
      // SEO117 R4 Prüfung: Reihenfolge gedreht, damit „sie“ im zweiten Satz die Sadaqa meint und nicht die Zakat.
      `Pflicht ist die Zakat. Die freiwillige Spende, die Sadaqa, ist nach einem Gelehrten keine Pflicht.`,
      `Du gibst sie in der Gewissheit, dass Allah dich dafür vergilt.`,
    ],
  },
  {
    frage: "Wie viel sollte ich spenden?",
    antwort: [
      // Fundstelle: (Folge 9, 00:02:00)
      `Nach einem Gelehrten gibt es für eine freiwillige Tat keine bestimmte Richtlinie, wie viel du geben musst.`,
      // Fundstelle: (Folge 18, 00:42:13)
      `Der Hadith von Sa'd ibn Abi Waqqas, den er erzählt, endet mit: „ein Drittel und ein Drittel ist viel“.`,
    ],
  },
  {
    frage: "Macht Spenden mich ärmer?",
    antwort: [
      // Fundstelle: (Folge 5, 00:03:51 bis 00:03:56)
      `Nach einem Gelehrten geht es dir durch das Spenden nicht schlechter.`,
      // Fundstelle: (Folge 5, 00:04:31 bis 00:04:35)
      `Er vergleicht es mit zwei Konten: Du überweist vom Dunya-Konto aufs Akhira-Konto.`,
    ],
  },
  {
    frage: "Ist es schlimm, wenn ich nie spende?",
    antwort: [
      // Fundstelle: (Folge 9, 00:01:10 bis 00:02:19)
      `Nach einem Gelehrten kann man dich nicht komplett geizig nennen, wenn du deine Pflichten wie die Zakat erfüllst und sonst nie spendest.`,
      // Fundstelle: (Folge 9, 00:02:23)
      `Der beste Zustand ist es aber nicht.`,
    ],
  },
  {
    // SEO117 R4: Frage aus Googles „Ähnliche Fragen“ („Wo kann ich Spenden im Islam?“, Funnel-Landkarte Abschnitt 4), Wortstellung gerade gezogen; „moschee spenden“ (110).
    frage: "Wo kann ich im Islam spenden?",
    antwort: [
      // Fundstellen: Sadaqa an eine Moschee (Hourani Transkript 27 „Alles, was du über Sadaqah wissen musst“, 00:31:26 „wenn du für eine Meshit etwas spenden möchtest,
      // dann such dir eine Meshit aus, aus der wirklich was rauskommt“, 01:16:40); Zakat (Folge 6, 00:06:11 bis 00:06:17). SEO117 R4 Prüfung: „Koranausgaben“ hier gestrichen,
      // dafür liegt für die Sadaqa kein eigener Satz vor (nur der Umkehrschluss aus Ep. 13 zum Zinsgeld).
      `Als Sadaqa darfst du nach einem Gelehrten auch an Projekte spenden, etwa an eine Moschee, aus der wirklich etwas entsteht. Die Zakat geht an Arme und Bedürftige.`,
    ],
  },
  {
    frage: "Zählt gespendetes Zinsgeld als Sadaqa?",
    antwort: [
      // Fundstelle: (Folge 13, 00:11:27)
      `Nach einem Gelehrten gilt es für die Person nicht als Sadaqa, sie gibt das Geld einfach weg.`,
    ],
  },
  {
    frage: "Was ist der Unterschied zwischen Zakat und Sadaqa?",
    antwort: [
      // Fundstellen: (Folge 6, 00:01:41) Pflicht von Allah; (Folge 17, 00:55:54) 2,5 Prozent; (Folge 7, 00:05:13) Mondjahr über dem Nisab
      `Nach einem Gelehrten ist die Zakat eine Pflicht von Allah und beträgt ${SATZ_TEXT}, sobald ein Mondjahr über dem Nisab vergeht.`,
      // Fundstelle: (Folge 9, 00:02:00)
      `Die Sadaqa ist freiwillig und hat keine feste Höhe.`,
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
    brotkrumenSchema({ rubrik: "Zakat", rubrikZiel: RECHNER, titel: TITEL, url: URL_VOLL, pfadName: "Blog" }),
    {
      "@type": "Person",
      "@id": `${SITE}/ueber-mich#elias`,
      name: "Elias El-Gendy",
      jobTitle: "Gründer von finanzmuslim",
      description: BIO,
      url: `${SITE}/ueber-mich`,
      image: `${SITE}/elias-el-gendy.webp`,
      worksFor: { "@id": `${SITE}/#organization` },
      knowsAbout: ["Sadaqa", "Spenden im Islam", "Zakat", "Islamic Finance", "Halal Investieren"],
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

/** Karte rechts und Schluss: Platz 1 des Girokonto-Vergleichs (Name, Logo, Link, Platz und Zahl aus den Daten). */
const SCHLUSS = GIRO_ENDE.aufruf;
const NR_EINS = GIRO_ENDE.anbieter;
const NR_EINS_LOGO = GIRO_ENDE.logo;

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const SpendenImIslam = () => (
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
          rubrik="Zakat"
          rubrikZiel={RECHNER}
        />
      }
      inhalt={<Base44Inhalt eintraege={INHALT} immerKleben />}
      rechts={<Base44AufrufRechts {...GIRO_TOP3_RECHTS} />}
      schluss={<Base44Schluss {...SCHLUSS} anbieter={NR_EINS.name} logo={NR_EINS_LOGO} />}
    >
      {/* Hook (Elias SEO118-09), dann die Antwort mit dem Hauptwort, Zuschreibung, Name „Sadaqa“, die Zahl 2,5 Prozent, unter 300 Zeichen. */}
      <Fliesstext>
        <p data-hook="">
          Viele Muslime wollen spenden und fragen sich, wie viel sie geben sollen. Hier siehst du den Unterschied zwischen Zakat und Sadaqa.
        </p>
        {/* Fundstellen: (Folge 9, 00:02:00) Sadaqa ist freiwillig; (Folge 17, 00:55:54) 2,5 Prozent ab dem Nisab */}
        <p data-antwort-zuerst="">
          Spenden im Islam heißen nach den Gelehrten Sadaqa und sind freiwillig. Bei der Zakat sind es {SATZ_TEXT} ab dem Nisab, für die Sadaqa gibt es keine feste Höhe.
        </p>
        <p>
          Die Pflicht dahinter erklärt dieser Beitrag: <TL to="/blog/zakat">{LINKTEXT.zakat}</TL>.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            {/* Fundstelle: (Folge 9, 00:02:00) */}
            <li>Sadaqa ist nach einem Gelehrten die freiwillige Spende, anders als die Zakat keine Pflicht.</li>
            {/* Fundstelle: (Folge 9, 00:02:00) */}
            <li>Eine feste Höhe gibt es nach ihm nicht.</li>
            {/* Fundstelle: (Folge 5, 00:00:00 und 00:00:05) */}
            <li>Mit ihr zeigst du nach ihm dein Ikhlas, und sie reinigt von Habgier und Geiz.</li>
            {/* Fundstelle: (Folge 5, 00:03:51 bis 00:03:56) */}
            <li>Spenden machen dich nach ihm nicht ärmer.</li>
            {/* Fundstelle: (Folge 13, 00:11:27) */}
            <li>Gespendetes Zinsgeld gilt nach ihm für dich nicht als Sadaqa.</li>
          </ul>
          <p>Das sind Positionen eines Gelehrten.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.was.id}>{H.was.text}</H2>
        <Fliesstext>
          {/* Fundstelle: (Folge 5, 00:00:14) */}
          <p>Sadaqa ist eine freiwillige Tat. Nach einem Gelehrten gibst du sie in der Gewissheit, dass Allah dich für das vergilt, was du tust.</p>
          {/* Fundstelle: (Folge 5, 00:00:00 bis 00:00:08) */}
          <p>Mit der Sadaqa zeigst du nach ihm dein Ikhlas, sie beweist, dass du freigiebig bist und wirklich an die Akhira glaubst.</p>
          {/* SEO117 R1: Schreibweisen „sadaka“ 720 und „sadaqah“ (Semrush DE, Karte spenden-im-islam), live 0 Mal; reine Schreibweise, keine neue Aussage. */}
          <p>Du liest das Wort auch als Sadaka oder Sadaqah, gemeint ist dasselbe.</p>
          {/* Fundstelle: (Folge 5, 00:07:42) */}
          <p>So wie die Zakat dich reinigt und deine Seele läutert, macht es nach ihm auch die Sadaqa.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.unterschied.id}>{H.unterschied.text}</H2>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Frage"
            beschriftung="Sadaqa und Zakat nach einem Gelehrten: Pflicht und Höhe"
            spalten={["Sadaqa", "Zakat"]}
            zeilen={[
              // Fundstellen: Sadaqa (Folge 9, 00:02:00); Zakat (Folge 6, 00:01:41)
              { schluessel: "pflicht", merkmal: "Pflicht?", werte: ["Nein, freiwillig", "Ja, Pflicht von Allah"] },
              {
                schluessel: "hoehe",
                merkmal: "Wie viel?",
                // Fundstellen: Sadaqa (Folge 9, 00:02:00); Zakat (Folge 17, 00:55:54 und Folge 7, 00:05:13)
                werte: ["Keine feste Vorgabe", `${SATZ_TEXT} ab dem Nisab`],
              },
              // Fundstellen: Zakat (Folge 6, 00:06:11 bis 00:06:17); Sadaqa an eine Moschee (Transkript 27, 00:31:26 und 01:16:40). SEO117 Runde 5 (pruefung-runde4b.md, Offen):
              // „Koranausgaben“ gestrichen, dafür steht in Transkript 25 kein Satz; für Koranausgaben gibt es nur den Satz zum Zinsgeld (Folge 13), nicht zur Sadaqa.
              {
                schluessel: "empfaenger",
                merkmal: "An wen?",
                werte: ["Auch Projekte wie eine Moschee", "Arme und Bedürftige, wenn kein Staat sie organisiert"],
              },
            ]}
            quelle={
              <>
                Stand {AKTUALISIERT.text}, Positionen eines Gelehrten.
              </>
            }
          />
        </div>
      </section>

      {/* Mitte: das Werkzeug als blauer Link in einem Satz (Elias SEO116-04: „nicht als Call to Action, sondern einfach so als blauer Link, Unterlinkung“). */}
      <Fliesstext>
        <p>
          Ob du über dem Nisab liegst, zeigt dir der <TL to={RECHNER}>{LINKTEXT.rechner}</TL>.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.verlust.id}>{H.verlust.text}</H2>
        <Fliesstext>
          {/* Fundstelle: (Folge 2, 00:00:43) */}
          <p>Ein Gelehrter sagt unter Verweis auf einen Vers: Allah zerstört Riba und lässt die Sadaqa wachsen und gedeihen.</p>
          {/* Fundstelle: (Folge 5, 00:03:51 bis 00:03:56) */}
          <p>Nach ihm geht es dir durch das Spenden nicht schlechter.</p>
          {/* Fundstelle: (Folge 5, 00:04:31 bis 00:04:35) */}
          <p>Er beschreibt es als zwei Konten bei der Bank, ein Dunya-Konto und ein Akhira-Konto. Spendest du, überweist du vom einen aufs andere.</p>
          {/* Fundstelle: (Folge 5, 00:03:48) */}
          <p>Alles, was du auf dein Akhira-Konto überweist, ist nach ihm dein eigentliches Kapital.</p>
          {/* Fundstelle: (Folge 5, 00:04:15) */}
          <p>Die Gedanken, die dich vom Spenden abhalten, sind nach ihm sehr stark vom Schaitan beeinflusst.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.wieviel.id}>{H.wieviel.text}</H2>
        <Fliesstext>
          {/* Fundstelle: (Folge 9, 00:02:00) */}
          <p>Nach einem Gelehrten gibt es für eine freiwillige Tat keine bestimmte Richtlinie, wie viel du geben musst.</p>
          {/* Fundstelle: (Folge 5, 00:00:26) */}
          <p>Er sagt, man solle zuerst rational schauen, wo eine Spende Sinn ergibt und wo weniger.</p>
          {/* Fundstelle: (Folge 5, 00:00:40) */}
          <p>Dann stellt er die Frage: Was hält dich davon ab, den größten Schein in deinem Geldbeutel zu geben?</p>
          {/* Fundstelle: (Folge 9, 00:01:10 bis 00:01:16) */}
          <p>Geizig ist nach ihm, wer bei den Pflichten geizt, die Allah einem auferlegt hat, etwa bei der Zakat.</p>
          {/* Fundstellen: (Folge 9, 00:02:14 bis 00:02:19) nicht komplett geizig; (Folge 9, 00:02:23) nicht der beste Zustand */}
          <p>Wer diese Pflichten erfüllt und sonst nie spendet, den kann man nach ihm nicht komplett geizig nennen. Der beste Zustand ist es aber nicht.</p>
          {/* Fundstelle: (Folge 9, 00:02:27) */}
          <p>Er erinnert daran, dass Allah droht, uns auszuwechseln, wenn wir nicht auf dem Wege Allahs spenden.</p>
          {/* Fundstelle: (Folge 18, 00:41:48 bis 00:41:57) */}
          <p>Er erzählt auch den Hadith von Sa'd ibn Abi Waqqas, der unterwegs krank wurde und nicht wusste, ob er es überlebt.</p>
          {/* Fundstelle: (Folge 18, 00:42:03 bis 00:42:13) */}
          <p>Sa'd fragt, ob er sein ganzes Geld spenden kann, dann die Hälfte, dann ein Drittel. Die Antwort endet mit: „ein Drittel und ein Drittel ist viel.“</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.nachrechnen.id}>{H.nachrechnen.text}</H2>
        <Fliesstext>
          {/* Fundstelle: (Folge 5, 00:05:04 bis 00:05:09) */}
          <p>Ein Gelehrter erzählt von sieben Gruppen, die der Prophet ﷺ beschrieben hat und die am Tag der Auferstehung unter einem Schatten versammelt werden.</p>
          {/* Fundstelle: (Folge 5, 00:05:09 bis 00:05:13) */}
          <p>Zu ihnen gehört eine Person, bei der die linke Hand nicht weiß, was die rechte gespendet hat.</p>
          {/* Fundstelle: (Folge 5, 00:05:13 bis 00:05:18) */}
          <p>Er erklärt das so: Du greifst in deine Tasche, nimmst irgendwas und gibst es, ohne dass es dich interessiert, wie viel es war.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.challenges.id}>{H.challenges.text}</H2>
        <Fliesstext>
          {/* Fundstelle: (Folge 5, 00:05:28 und 00:06:16) */}
          <p>Ein Gelehrter gibt zwei Challenges mit.</p>
          {/* Fundstelle: (Folge 5, 00:05:28 bis 00:05:38) */}
          <p>Bei der ersten nennt er <ExternLink href={QURAN_92}>den Vers</ExternLink>, in dem Allah sagt: „ihr werdet nicht die Stufe von der Güte, von Al-Birr erreichen, bis ihr von dem ausgebt, was ihr liebt.“</p>
          {/* Fundstelle: (Folge 5, 00:05:40 bis 00:05:47) */}
          <p>Diesen Vers soll nach ihm jeder Muslim mindestens einmal im Leben praktizieren.</p>
          {/* Fundstelle: (Folge 5, 00:05:47 bis 00:05:56) */}
          <p>Sein Beispiel: Du hast dir gerade etwas gekauft, das du richtig magst. Genau dann gibst du es weg.</p>
          {/* Fundstelle: (Folge 5, 00:06:16 bis 00:06:28) */}
          <p>
            Die zweite geht beim Jummah, wo die Moscheen meistens Spenden sammeln. Du gibst das größte Geldformat, das du im Geldbeutel hast, und nicht die kleinen Münzen.
          </p>
          {/* Fundstelle: (Folge 5, 00:07:08 bis 00:07:10) */}
          <p>Den Geldbeutel nimmst du mit und lässt ihn nicht im Auto, um dich nicht auszutricksen.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.zinsgeld.id}>{H.zinsgeld.text}</H2>
        <Fliesstext>
          {/* Fundstelle: (Folge 13, 00:11:27) */}
          <p>Hast du Zinsen bekommen und gibst sie weg, nennt man das nach einer Gelehrtenquelle zwar Spende, als Sadaqa gilt es für die Person aber nicht, sie gibt das Geld einfach weg.</p>
          {/* Fundstelle: (Folge 13, 00:11:05 bis 00:11:11) */}
          <p>Wofür das Geld gehen kann, nennt er so: nicht für den Bau einer Moschee und nicht für Koranausgaben, sondern zum Beispiel für Essen und Trinken an Arme.</p>
          {/* Fundstelle: (Folge 13, 00:11:33) */}
          <p>Dazu sagt er: Dass du das Geld weggibst, erlaubt dir nicht, das Konto zu haben.</p>
          <p>
            Mehr dazu: <TL to="/blog/zinsen-im-islam">{LINKTEXT.zinsen}</TL>. Wie du Erträge reinigst, steht hier: <TL to="/blog/ertraege-reinigen">{LINKTEXT.bereinigung}</TL>.
          </p>
        </Fliesstext>
        {/* SEO116-09: Brücke vom Zinsgeld zum Zinsproblem im eigenen Girokonto (statt des angehängten Satzes aus SEO115 M13), danach der eine Aufruf im Text.
            Sachaussagen wie im Beitrag /blog/girokonto-ohne-zinsen (Dispo, Zinsen aufs Guthaben, „in zehn Minuten“); keine religiöse Aussage. */}
        <GiroBruecke>
          <p>Bleibt die Frage, woher solche Zinsen kommen. Die wenigsten Muslime wissen, dass sie über ihr eigenes Girokonto tagtäglich mit Zinsen arbeiten.</p>
          <p>Ein eingeräumter Dispo oder Zinsen aufs Guthaben reichen schon. Statt Zinsen wegzugeben, stellst du das mit einem kurzen Check und zehn Minuten Wechsel ab.</p>
        </GiroBruecke>
      </section>

      <PartnerHinweis />

      <section>
        <H2 id={H.fragen.id}>{H.fragen.text}</H2>
        <FragenOffen fragen={FRAGEN} />
      </section>
      <Quellen eintraege={QUELLEN_LISTE} />
    </Base44Seite>
  </main>
);

export default SpendenImIslam;
