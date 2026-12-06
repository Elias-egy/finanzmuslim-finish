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
 * Religiöse Aussagen sind die des Entwurfs data/seo/quellen/semrush-2026-12/beitragsplan/entwuerfe/spenden-im-islam.md (Belege B1 bis B28) in der Sache
 * unverändert, ohne den gesperrten Zusatz im Titel und ohne Namen des Gelehrten. Belege je Satz: docs/blog/pruefer-seo106/spenden-im-islam.txt.belege.md.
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

/** Zakat ist ein Vierzigstel, also 2,5 Prozent (Entwurf B24). */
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
  "Spenden im Islam: was Sadaqa ist, warum Spenden kein Verlust sind, wie viel du geben kannst und warum gespendetes Zinsgeld für dich nicht als Sadaqa zählt.";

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

export const FRAGEN: Frage[] = [
  {
    frage: "Was ist Sadaqa?",
    antwort: ["Die freiwillige Spende. Du gibst sie in der Gewissheit, dass Allah dir vergilt. Anders als die Zakat ist sie keine Pflicht."],
  },
  {
    frage: "Wie viel sollte ich spenden?",
    antwort: ["Eine feste Vorgabe gibt es nicht. Je mehr, desto besser, sagt der Gelehrte."],
  },
  {
    frage: "Macht Spenden mich ärmer?",
    antwort: [
      "Ein Hadith sagt: Kein Besitz hat sich jemals durch eine Sadaqa verringert. Der Gelehrte sieht das auch bildlich.",
      "Was du spendest, überweist du von deinem Dunya-Konto auf dein Akhira-Konto.",
    ],
  },
  {
    frage: "Ist es schlimm, wenn ich nie spende?",
    antwort: ["Erfüllst du deine Pflichten wie die Zakat, bist du nicht komplett geizig, auch wenn du sonst nie spendest. Der beste Zustand ist es aber nicht."],
  },
  {
    frage: "Zählt gespendetes Zinsgeld als Sadaqa?",
    antwort: ["Nein. Du gibst es weg, als Sadaqa gilt es für dich nicht."],
  },
  {
    frage: "Was ist der Unterschied zwischen Zakat und Sadaqa?",
    antwort: [`Die Zakat ist Pflicht und beträgt ${SATZ_TEXT}, sobald dein Vermögen den Nisab erreicht. Die Sadaqa ist freiwillig und hat keine feste Höhe.`],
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
      {/* Antwort zuerst: Hauptwort vorn, Name „Sadaqa“, die Zahl 2,5 Prozent, unter 300 Zeichen (B1, B4, B24, B26). */}
      <Fliesstext>
        <p data-antwort-zuerst="">
          Spenden im Islam heißen Sadaqa und sind freiwillig. Anders als bei der Zakat mit ihren {SATZ_TEXT} ab dem Nisab gibt es keine feste Höhe. Die Sadaqa reinigt dich von Habgier und Geiz.
        </p>
        <p>
          Die Pflicht dahinter steht im Beitrag <TL to="/blog/zakat">{LINKTEXT.zakat}</TL>. Ob du über dem Nisab liegst, zeigt der <TL to={RECHNER}>{LINKTEXT.rechner}</TL>.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            <li>Sadaqa ist die freiwillige Spende im Islam.</li>
            <li>Sie ist empfehlenswert, aber anders als die Zakat keine Pflicht.</li>
            <li>Eine feste Höhe gibt es nicht. Je mehr du gibst, desto besser.</li>
            <li>Spenden verringern deinen Besitz nicht, sagt ein Hadith.</li>
            <li>Gespendetes Zinsgeld gilt für dich nicht als Sadaqa.</li>
          </ul>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.was.id}>{H.was.text}</H2>
        <Fliesstext>
          <p>Sadaqa ist eine freiwillige Gabe. Du gibst sie in der Gewissheit, dass Allah dir vergilt, was du tust.</p>
          <p>Mit der Sadaqa zeigst du dein Ikhlas. Sie beweist auch, dass du wirklich an die Akhira glaubst.</p>
          <p>So wie die Zakat dich reinigt und deine Seele läutert, macht es die Sadaqa auch.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.unterschied.id}>{H.unterschied.text}</H2>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Frage"
            beschriftung="Sadaqa und Zakat im Vergleich: Pflicht, Höhe und Wirkung"
            spalten={["Sadaqa", "Zakat"]}
            zeilen={[
              { schluessel: "pflicht", merkmal: "Pflicht?", werte: ["Nein, freiwillig", "Ja"] },
              { schluessel: "hoehe", merkmal: "Wie viel?", werte: ["Keine feste Vorgabe", `${SATZ_TEXT} ab dem Nisab`] },
              { schluessel: "wirkung", merkmal: "Was sie bewirkt", werte: ["Reinigt von Habgier und Geiz", "Reinigt und läutert die Seele"] },
            ]}
          />
        </div>
        <Fliesstext>
          <p>Die Zakat ist Pflicht, die Sadaqa ist freiwillig.</p>
        </Fliesstext>
      </section>

      {/* Aufruf (aufruf_ziel N16): fetter Satz im ersten Drittel zum Zakat Rechner. Kein Partner, kein Depot-Block. */}
      <Base44SatzAufruf
        frage="Sadaqa ist freiwillig, die Zakat ist Pflicht. Ob du über dem Nisab liegst, zeigt dir der Zakat Rechner."
        linkText="Zum Zakat Rechner"
        ziel={RECHNER}
        stelle="text-drittel"
      />

      <section>
        <H2 id={H.verlust.id}>{H.verlust.text}</H2>
        <Fliesstext>
          <p>Im Koran heißt es: Allah zerstört Riba, also den Zins, und lässt die Sadaqa wachsen und gedeihen.</p>
          <p>Ein Hadith sagt: Kein Besitz hat sich jemals durch eine Sadaqa verringert. Der Gelehrte sagt direkt danach, das kann man auch bildlich sehen.</p>
          <p>
            Sieh es wie zwei Konten bei der Bank, ein Dunya-Konto und ein Akhira-Konto. Spendest du, überweist du vom einen aufs andere. Alles, was du auf dein Akhira-Konto überweist, ist dein
            eigentliches Kapital.
          </p>
          <p>Und die Gedanken, die dich vom Spenden abhalten? Die sind nach dem Gelehrten sehr stark vom Schaitan beeinflusst.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.wieviel.id}>{H.wieviel.text}</H2>
        <Fliesstext>
          <p>Außerhalb der Pflichten wie der Zakat gibt es keine feste Vorgabe, wie viel du freiwillig gibst.</p>
          <p>Schau zuerst nüchtern, wo eine Spende Sinn ergibt und wo weniger. Dann kommt die Frage nach der Höhe: Was hält dich davon ab, den größten Schein in deinem Geldbeutel zu geben?</p>
          <p>Je mehr du spendest, desto besser, sagt der Gelehrte.</p>
          <p>
            Geizig ist hier, wer bei den Pflichten geizt, die Allah einem auferlegt hat, etwa bei der Zakat. Erfüllst du diese Pflichten und spendest sonst nie, bist du nicht komplett geizig.
            Der beste Zustand ist es aber nicht.
          </p>
          <p>Denn Allah droht, uns auszuwechseln, wenn wir nicht auf dem Wege Allahs spenden.</p>
          <p>
            In einem Hadith fragt Sa'd ibn Abi Waqqas, ob er sein ganzes Geld spenden kann. Es ging um sein Erbe, vor seinem Tod. Die Antwort endet mit: „ein Drittel und ein Drittel ist viel.“
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.nachrechnen.id}>{H.nachrechnen.text}</H2>
        <Fliesstext>
          <p>
            Der Prophet ﷺ hat sieben Gruppen beschrieben, die am Tag der Auferstehung unter einem Schatten versammelt werden. Zu ihnen gehört eine Person, bei der die linke Hand nicht weiß, was
            die rechte gespendet hat.
          </p>
          <p>Der Gelehrte erklärt das so: Du greifst in deine Tasche, nimmst irgendwas und gibst es. Wie viel es war, interessiert dich nicht.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.challenges.id}>{H.challenges.text}</H2>
        <Fliesstext>
          <p>Der Gelehrte gibt dir zwei Challenges mit.</p>
          <p>Die erste ist die schwerere. In einem Vers heißt es: „ihr werdet nicht die Stufe von der Güte, von Al-Birr erreichen, bis ihr von dem ausgebt, was ihr liebt.“</p>
          <p>Setz das einmal im Leben um. Du hast dir gerade etwas gekauft, das du richtig magst, und freust dich darüber. Genau dann spendest du es.</p>
          <p>
            Die zweite geht beim Freitagsgebet. Meist sammelt die Moschee dort Spenden. Dann gibst du den größten Schein, den du im Geldbeutel hast, und nicht die kleinen Münzen. Lass den
            Geldbeutel nicht absichtlich im Auto.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.zinsgeld.id}>{H.zinsgeld.text}</H2>
        <Fliesstext>
          <p>Hast du Zinsen bekommen und gibst sie weg, nennt man das zwar Spende. Als Sadaqa gilt es für dich aber nicht, du gibst es einfach weg.</p>
          <p>Der Gelehrte sagt auch, wofür das Geld gehen kann. Nicht für den Bau einer Moschee und nicht für Koranausgaben, sondern zum Beispiel für Essen und Trinken an Arme.</p>
          <p>Und er sagt dazu: Dass du das Geld weggibst, erlaubt dir nicht, das Konto zu haben.</p>
          <p>
            Mehr dazu steht unter <TL to="/blog/zinsen-im-islam">{LINKTEXT.zinsen}</TL> und unter <TL to="/blog/ertraege-reinigen">{LINKTEXT.bereinigung}</TL>.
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
