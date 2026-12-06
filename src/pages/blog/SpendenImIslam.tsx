import Seo from "@/components/Seo";
import { beitragName } from "@/data/wissenBeitraege";
import { BIO, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE } from "@/components/blog/bausteine";
import { Fliesstext, FragenOffen, H2, RuhigeTabelle, brotkrumenSchema, faqSchema, type Frage } from "@/components/blog/bausteine2";
import {
  Base44AufrufRechts,
  Base44Inhalt,
  Base44Kopf,
  Base44SatzAufruf,
  Base44Schluss,
  Base44Seite,
  Base44Titelbild,
  type InhaltEintrag,
} from "@/components/blog/bestenlisteBase44";
import { TITELBILD_F_JPG } from "@/data/titelbilder";

/**
 * /blog/spenden-im-islam, neue Seite im Muster Wissensbeitrag (Nacht SEO107, 06.12.2026, Bau-Helfer N3, Zeile N16 der Bauliste, Blatt 05-system.md Abschnitt 3.4).
 * Hauptwort „spenden im islam“ (480 Suchen, KD 12) wortgleich vorn in Title-Tag, H1 und erstem Satz; Nebenwörter „spenden islam“ (590) und „sadaqa“ (480)
 * stehen im Text und als H2 „Was ist Sadaqa?“.
 * Nacharbeit nach P3 (06.12.2026): Jede religiöse Aussage steht mit Zuschreibung und Fundstelle („Sheikh Ibrahim Hourani, Folge N, Zeit“), keine in der Stimme der
 * Seite. Gestrichen: „Je mehr du gibst, desto besser“ (nur eine verdorbene Transkriptionszeile, Folge 9 00:05:29), der Hadith „Kein Besitz hat sich verringert“
 * (Sprecher in Folge 5 00:04:26 unsicher). Belege je Satz: docs/blog/pruefer-seo106/spenden-im-islam.txt.belege.md.
 * Keine Spendenorganisation genannt oder verlinkt, kein Betrag in Euro, kein Partner. Der Aufruf führt zum Zakat Rechner (Spalte aufruf_ziel der Bauliste):
 * fetter Satz im ersten Drittel, Karte rechts und Schluss; dazu der Verweis auf /blog/zakat.
 */

const PFAD = "/blog/spenden-im-islam";
const URL_VOLL = `${SITE}${PFAD}`;
const RECHNER = "/zakat-rechner";
const VEROEFFENTLICHT = { text: "06.12.2026", iso: "2026-12-06T09:00:00+01:00" };
const AKTUALISIERT = { text: "06.12.2026", iso: "2026-12-06T09:00:00+01:00" };
const RECHTSHINWEIS = "Dieser Beitrag gibt die Positionen eines Gelehrten wieder und ist keine Fatwa. Für deinen eigenen Fall frag einen Gelehrten.";
const TABELLE_KLASSE =
  "[&_tbody_th]:font-extrabold [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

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
/** Title-Tag nach dem Entwurf: „Spenden im Islam: was Sadaqa ist und wie viel du gibst“, ohne Jahr, unter 60 Zeichen. */
export const TITLE_TAG = "Spenden im Islam: was Sadaqa ist und wie viel du gibst";
export const META =
  "Spenden im Islam nach Sheikh Ibrahim Hourani: was Sadaqa ist, ob Spenden ärmer machen, welche Höhe es gibt und wie es sich mit gespendetem Zinsgeld verhält.";

const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  was: { id: "was-ist-sadaqa", text: "Was ist Sadaqa?" },
  unterschied: { id: "sadaqa-und-zakat", text: "Was ist der Unterschied zwischen Sadaqa und Zakat?" },
  verlust: { id: "spenden-kein-verlust", text: "Macht Spenden mich ärmer?" },
  wieviel: { id: "wie-viel-spenden", text: "Wie viel sollte man spenden?" },
  nachrechnen: { id: "ohne-nachzurechnen", text: "Wie gibst du, ohne nachzurechnen?" },
  challenges: { id: "zwei-challenges", text: "Welche zwei Challenges kannst du ausprobieren?" },
  zinsgeld: { id: "zinsgeld-sadaqa", text: "Zählt gespendetes Zinsgeld als Sadaqa?" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zu Spenden im Islam" },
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

const HOURANI = "Sheikh Ibrahim Hourani";

export const FRAGEN: Frage[] = [
  {
    frage: "Was ist Sadaqa?",
    antwort: [
      `Nach ${HOURANI} eine freiwillige Tat, anders als die Zakat keine Pflicht (Folge 9, 00:02:00).`,
      `Du gibst sie in der Gewissheit, dass Allah dich dafür vergilt (Folge 5, 00:00:14).`,
    ],
  },
  {
    frage: "Wie viel sollte ich spenden?",
    antwort: [
      `Nach ${HOURANI} gibt es für eine freiwillige Tat keine bestimmte Richtlinie, wie viel du geben musst (Folge 9, 00:02:00).`,
      `Der Hadith von Sa'd ibn Abi Waqqas, den er erzählt, endet mit: „ein Drittel und ein Drittel ist viel“ (Folge 18, 00:42:13).`,
    ],
  },
  {
    frage: "Macht Spenden mich ärmer?",
    antwort: [
      `Nach ${HOURANI} geht es dir durch das Spenden nicht schlechter (Folge 5, 00:03:51 bis 00:03:56).`,
      `Er vergleicht es mit zwei Konten: Du überweist vom Dunya-Konto aufs Akhira-Konto (Folge 5, 00:04:31 bis 00:04:35).`,
    ],
  },
  {
    frage: "Ist es schlimm, wenn ich nie spende?",
    antwort: [
      `Nach ${HOURANI} kann man dich nicht komplett geizig nennen, wenn du deine Pflichten wie die Zakat erfüllst und sonst nie spendest (Folge 9, 00:01:10 bis 00:02:19).`,
      `Der beste Zustand ist es aber nicht (Folge 9, 00:02:23).`,
    ],
  },
  {
    frage: "Zählt gespendetes Zinsgeld als Sadaqa?",
    antwort: [`Nach ${HOURANI} gilt es für die Person nicht als Sadaqa, sie gibt das Geld einfach weg (Folge 13, 00:11:27).`],
  },
  {
    frage: "Was ist der Unterschied zwischen Zakat und Sadaqa?",
    antwort: [
      `Nach ${HOURANI} ist die Zakat eine Pflicht von Allah (Folge 6, 00:01:41) und beträgt ${SATZ_TEXT} (Folge 17, 00:55:54), sobald ein Mondjahr über dem Nisab vergeht (Folge 7, 00:05:13).`,
      `Die Sadaqa ist freiwillig und hat keine feste Höhe (Folge 9, 00:02:00).`,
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
      inLanguage: "de-DE",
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

const SCHLUSS = {
  titel: "Rechne deine Zakat aus",
  knopfText: "Ich möchte starten",
  ziel: RECHNER,
};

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
      rechts={<Base44AufrufRechts {...SCHLUSS} />}
      schluss={<Base44Schluss {...SCHLUSS} logos={[]} anbieter="Zakat Rechner" />}
      fuss={<p className="max-w-[760px] text-[13px] leading-relaxed text-muted-foreground">{RECHTSHINWEIS}</p>}
    >
      {/* Antwort zuerst: Hauptwort vorn, Zuschreibung und Fundstelle, Name „Sadaqa“, die Zahl 2,5 Prozent, unter 300 Zeichen. */}
      <Fliesstext>
        <p data-antwort-zuerst="">
          Spenden im Islam heißen nach {HOURANI} Sadaqa und sind freiwillig (Folge 9, 00:02:00). Bei der Zakat sind es {SATZ_TEXT} ab dem Nisab (Folge 17, 00:55:54), für die Sadaqa gibt es keine feste Höhe.
        </p>
        <p>
          Die Pflicht dahinter erklärt dieser Beitrag: <TL to="/blog/zakat">{LINKTEXT.zakat}</TL>. Ob du über dem Nisab liegst, rechnet dir dieses Werkzeug aus:{" "}
          <TL to={RECHNER}>{LINKTEXT.rechner}</TL>.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            <li>Sadaqa ist nach {HOURANI} die freiwillige Spende, anders als die Zakat keine Pflicht (Folge 9, 00:02:00).</li>
            <li>Eine feste Höhe gibt es nach ihm nicht (Folge 9, 00:02:00).</li>
            <li>Mit ihr zeigst du nach ihm dein Ikhlas, und sie reinigt von Habgier und Geiz (Folge 5, 00:00:00 und 00:00:05).</li>
            <li>Spenden machen dich nach ihm nicht ärmer (Folge 5, 00:03:51 bis 00:03:56).</li>
            <li>Gespendetes Zinsgeld gilt nach ihm für dich nicht als Sadaqa (Folge 13, 00:11:27).</li>
          </ul>
          <p>Das sind Positionen von {HOURANI}, keine Fatwa.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.was.id}>{H.was.text}</H2>
        <Fliesstext>
          <p>Sadaqa ist nach {HOURANI} eine freiwillige Tat. Du gibst sie in der Gewissheit, dass Allah dich für das vergilt, was du tust (Folge 5, 00:00:14).</p>
          <p>Mit der Sadaqa zeigst du nach ihm dein Ikhlas, sie beweist, dass du freigiebig bist und wirklich an die Akhira glaubst (Folge 5, 00:00:00 bis 00:00:08).</p>
          <p>So wie die Zakat dich reinigt und deine Seele läutert, macht es nach ihm auch die Sadaqa (Folge 5, 00:07:42).</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.unterschied.id}>{H.unterschied.text}</H2>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Frage"
            beschriftung={`Sadaqa und Zakat nach ${HOURANI}: Pflicht und Höhe, jeweils mit Folge und Zeit`}
            spalten={["Sadaqa", "Zakat"]}
            zeilen={[
              { schluessel: "pflicht", merkmal: "Pflicht?", werte: ["Nein, freiwillig (Folge 9, 00:02:00)", "Ja, Pflicht von Allah (Folge 6, 00:01:41)"] },
              {
                schluessel: "hoehe",
                merkmal: "Wie viel?",
                werte: ["Keine feste Vorgabe (Folge 9, 00:02:00)", `${SATZ_TEXT} ab dem Nisab (Folge 17, 00:55:54 und Folge 7, 00:05:13)`],
              },
            ]}
          />
        </div>
      </section>

      {/* Aufruf (aufruf_ziel N16): fetter Satz im ersten Drittel zum Zakat Rechner. Kein Partner, kein Depot-Block. */}
      <Base44SatzAufruf frage="Ob du über dem Nisab liegst, zeigt dir der Zakat Rechner." linkText="Zum Zakat Rechner" ziel={RECHNER} stelle="text-drittel" />

      <section>
        <H2 id={H.verlust.id}>{H.verlust.text}</H2>
        <Fliesstext>
          <p>{HOURANI} sagt unter Verweis auf einen Vers: Allah zerstört Riba und lässt die Sadaqa wachsen und gedeihen (Folge 2, 00:00:43).</p>
          <p>Nach ihm geht es dir durch das Spenden nicht schlechter (Folge 5, 00:03:51 bis 00:03:56).</p>
          <p>Er beschreibt es als zwei Konten bei der Bank, ein Dunya-Konto und ein Akhira-Konto. Spendest du, überweist du vom einen aufs andere (Folge 5, 00:04:31 bis 00:04:35).</p>
          <p>Alles, was du auf dein Akhira-Konto überweist, ist nach ihm dein eigentliches Kapital (Folge 5, 00:03:48).</p>
          <p>Die Gedanken, die dich vom Spenden abhalten, sind nach ihm sehr stark vom Schaitan beeinflusst (Folge 5, 00:04:15).</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.wieviel.id}>{H.wieviel.text}</H2>
        <Fliesstext>
          <p>Nach {HOURANI} gibt es für eine freiwillige Tat keine bestimmte Richtlinie, wie viel du geben musst (Folge 9, 00:02:00).</p>
          <p>Er sagt, man solle zuerst rational schauen, wo eine Spende Sinn ergibt und wo weniger (Folge 5, 00:00:26).</p>
          <p>Dann stellt er die Frage: Was hält dich davon ab, den größten Schein in deinem Geldbeutel zu geben? (Folge 5, 00:00:40).</p>
          <p>Geizig ist nach ihm, wer bei den Pflichten geizt, die Allah einem auferlegt hat, etwa bei der Zakat (Folge 9, 00:01:10 bis 00:01:16).</p>
          <p>Wer diese Pflichten erfüllt und sonst nie spendet, den kann man nach ihm nicht komplett geizig nennen (Folge 9, 00:02:14 bis 00:02:19). Der beste Zustand ist es aber nicht (Folge 9, 00:02:23).</p>
          <p>Er erinnert daran, dass Allah droht, uns auszuwechseln, wenn wir nicht auf dem Wege Allahs spenden (Folge 9, 00:02:27).</p>
          <p>Er erzählt auch den Hadith von Sa'd ibn Abi Waqqas, der unterwegs krank wurde und nicht wusste, ob er es überlebt (Folge 18, 00:41:48 bis 00:41:57).</p>
          <p>Sa'd fragt, ob er sein ganzes Geld spenden kann, dann die Hälfte, dann ein Drittel. Die Antwort endet mit: „ein Drittel und ein Drittel ist viel.“ (Folge 18, 00:42:03 bis 00:42:13).</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.nachrechnen.id}>{H.nachrechnen.text}</H2>
        <Fliesstext>
          <p>{HOURANI} erzählt von sieben Gruppen, die der Prophet beschrieben hat und die am Tag der Auferstehung unter einem Schatten versammelt werden (Folge 5, 00:05:04 bis 00:05:09).</p>
          <p>Zu ihnen gehört eine Person, bei der die linke Hand nicht weiß, was die rechte gespendet hat (Folge 5, 00:05:09 bis 00:05:13).</p>
          <p>Er erklärt das so: Du greifst in deine Tasche, nimmst irgendwas und gibst es, ohne dass es dich interessiert, wie viel es war (Folge 5, 00:05:13 bis 00:05:18).</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.challenges.id}>{H.challenges.text}</H2>
        <Fliesstext>
          <p>{HOURANI} gibt zwei Challenges mit (Folge 5, 00:05:28 und 00:06:16).</p>
          <p>Bei der ersten nennt er den Vers, in dem Allah sagt: „ihr werdet nicht die Stufe von der Güte, von Al-Birr erreichen, bis ihr von dem ausgebt, was ihr liebt.“ (Folge 5, 00:05:28 bis 00:05:38).</p>
          <p>Diesen Vers soll nach ihm jeder Muslim mindestens einmal im Leben praktizieren (Folge 5, 00:05:40 bis 00:05:47).</p>
          <p>Sein Beispiel: Du hast dir gerade etwas gekauft, das du richtig magst. Genau dann gibst du es weg (Folge 5, 00:05:47 bis 00:05:56).</p>
          <p>
            Die zweite geht beim Jummah, wo die Moscheen meistens Spenden sammeln. Du gibst das größte Geldformat, das du im Geldbeutel hast, und nicht die kleinen Münzen (Folge 5, 00:06:16 bis 00:06:28).
          </p>
          <p>Den Geldbeutel nimmst du mit und lässt ihn nicht im Auto, um dich nicht auszutricksen (Folge 5, 00:07:08 bis 00:07:10).</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.zinsgeld.id}>{H.zinsgeld.text}</H2>
        <Fliesstext>
          <p>Hast du Zinsen bekommen und gibst sie weg, nennt man das nach {HOURANI} zwar Spende, als Sadaqa gilt es für die Person aber nicht, sie gibt das Geld einfach weg (Folge 13, 00:11:27).</p>
          <p>Wofür das Geld gehen kann, nennt er so: nicht für den Bau einer Moschee und nicht für Koranausgaben, sondern zum Beispiel für Essen und Trinken an Arme (Folge 13, 00:11:05 bis 00:11:11).</p>
          <p>Dazu sagt er: Dass du das Geld weggibst, erlaubt dir nicht, das Konto zu haben (Folge 13, 00:11:33).</p>
          <p>
            Mehr dazu: <TL to="/blog/zinsen-im-islam">{LINKTEXT.zinsen}</TL>. Wie du Erträge reinigst, steht hier: <TL to="/blog/ertraege-reinigen">{LINKTEXT.bereinigung}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.fragen.id}>{H.fragen.text}</H2>
        <FragenOffen fragen={FRAGEN} />
      </section>
    </Base44Seite>
  </main>
);

export default SpendenImIslam;
