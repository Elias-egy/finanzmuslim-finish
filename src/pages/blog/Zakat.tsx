import Seo from "@/components/Seo";
import { BIO, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE } from "@/components/blog/bausteine";
import { Fliesstext, FragenOffen, H2, H3, brotkrumenSchema, faqSchema, type Frage } from "@/components/blog/bausteine2";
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
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import { TITELBILD_F_JPG } from "@/data/titelbilder";
import nisabDaten from "@/data/nisab.json";
import { nisabEuro } from "@/lib/nisab";
import { beitragName } from "@/data/wissenBeitraege";

/**
 * /blog/zakat, neue Seite im Muster Wissensbeitrag (Nacht SEO107, 06.12.2026, Bau-Helfer N3, Zeile N17 der Bauliste, Blatt 05-system.md Abschnitt 3.4).
 * Hauptwort „zakat“ (1.900 Suchen, KD 21) wortgleich vorn in Title-Tag, H1 und erstem Satz. Die Seite erklärt das Grundwort und verteilt auf ihre drei
 * Geschwister: /zakat-rechner („zakat rechner“), /blog/nisab („nisab 2026“) und /blog/zakat-auf-aktien-etf-krypto („zakat auf aktien“). Sie wiederholt deren
 * Inhalt nicht, kein Abschnitt zu Zakat al-Fitr.
 * Nacharbeit nach P3 (06.12.2026): Jede religiöse Aussage steht mit Zuschreibung und Fundstelle („Sheikh Ibrahim Hourani, Folge N, Zeit“), keine in der Stimme der
 * Seite. Ohne Rechtsschul-Zuordnung, ohne Reingehalt und Unterschreiten (das trägt /blog/nisab), ohne Krypto, Aktien und Zinsgeld (tragen die Geschwisterseiten).
 * Belege je Satz: docs/blog/pruefer-seo106/zakat.txt.belege.md.
 * Der Aufruf führt zum Zakat Rechner (Spalte aufruf_ziel der Bauliste, kein Partner): fetter Satz im ersten Drittel, Karte rechts und Schluss. Den Weg in den
 * Depot-Vergleich nehmen der Textlink im zweiten Absatz und der Beitrag zu Aktien und ETFs.
 * Euro-Werte und Datum kommen aus src/data/nisab.json über src/lib/nisab.ts, das Rechenbeispiel aus dem Code.
 */

const PFAD = "/blog/zakat";
const URL_VOLL = `${SITE}${PFAD}`;
const DEPOT = "/vergleich/depot";
const RECHNER = "/zakat-rechner";
const VEROEFFENTLICHT = { text: "06.12.2026", iso: "2026-12-06T09:00:00+01:00" };
const AKTUALISIERT = { text: "06.12.2026", iso: "2026-12-06T09:00:00+01:00" };
const RECHTSHINWEIS =
  "Dieser Beitrag gibt die Positionen eines Gelehrten wieder und ist keine Fatwa. Für deinen eigenen Fall frag einen Gelehrten. Keine Anlageberatung. Die Eurobeträge beruhen auf Terminkursen für Gold und Silber und weichen meist ein bis zwei Prozent vom Spotpreis ab.";

/** Linktexte gleich dem Titel der Zielseite (05-system.md Regel 27); der Test prüft sie gegen die Seiten. */
export const LINKTEXT = {
  nisab: beitragName("/blog/nisab"),
  aktien: beitragName("/blog/zakat-auf-aktien-etf-krypto"),
  spenden: beitragName("/blog/spenden-im-islam"),
  investieren: beitragName("/blog/halal-investieren"),
  rechner: "Zakat Rechner",
};

/* ------------------------------------------------------------------ */
/* Daten                                                               */
/* ------------------------------------------------------------------ */

const eur = (n: number) => n.toLocaleString("de-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).replace(/\s/g, " ");
const GOLD = eur(nisabEuro("gold"));
const SILBER = eur(nisabEuro("silber"));
const GOLD_GRAMM = nisabDaten.nisabGoldGramm;
const SILBER_GRAMM = nisabDaten.nisabSilberGramm;
/** 2,5 Prozent, ein Vierzigstel (Entwurf B23; als Aussage trägt Folge 17 00:55:54, Folge 21 hat unsichere Sprecher). */
const SATZ = 0.025;
const SATZ_TEXT = `${(SATZ * 100).toLocaleString("de-DE")} Prozent`;
/** Rechenbeispiel des Entwurfs: zehntausend Euro am Stichtag. Es trägt nur, solange der Gold-Nisab darunter liegt (DATEN_AUSSAGEN). */
const BEISPIEL = 10000;
const BEISPIEL_ZAKAT = BEISPIEL * SATZ;
const BEISPIEL_TEXT = eur(BEISPIEL);
const BEISPIEL_ZAKAT_TEXT = eur(BEISPIEL_ZAKAT);

/** Aussagen, die fest im Text stehen und nur gelten, solange die Daten sie tragen (Test zakat.test.tsx). */
export const DATEN_AUSSAGEN = {
  /** „85 Gramm Gold oder 595 Gramm Silber“ steht aus den Daten im Text (B15) */
  gewichte: GOLD_GRAMM === 85 && SILBER_GRAMM === 595,
  /** Das Beispiel mit zehntausend Euro liegt über dem Gold-Nisab, sonst stimmt der Satz „Das liegt über dem Nisab“ nicht */
  beispielUeberNisab: BEISPIEL > nisabEuro("gold"),
  /** Silber liegt unter Gold (Tabelle, Antwortsatz) */
  silberUnterGold: nisabEuro("silber") < nisabEuro("gold"),
  /** Zakat ist ein Vierzigstel (B23) */
  vierzigstel: SATZ === 1 / 40,
};

/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

/** H1: Hauptwort „Zakat“ vorn, Jahr nur hier (05-system.md Regel 4, Muslim-Thema); titel.tsv Variante 1 ohne den gesperrten Zusatz (Regel 32). */
export const TITEL = "Zakat in 2026: was es ist, wer zahlt, wie viel und an wen";
/** Title-Tag nach Plan v3 (Z2, phase2-liste Zeile p2-zakat): „Zakat: wer zahlt, wie viel und an wen“, ohne Jahr, 37 Zeichen. */
export const TITLE_TAG = "Zakat: wer zahlt, wie viel und an wen";
export const META = "Zakat nach Sheikh Ibrahim Hourani: wer sie zahlt, wann sie fällig wird und an wen sie in Deutschland geht. Mit Rechenbeispiel, Nisab in Euro und Rechner.";

const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  was: { id: "was-ist-zakat", text: "Was ist Zakat im Islam?" },
  wer: { id: "wer-zahlt-zakat", text: "Wer zahlt Zakat?" },
  faellig: { id: "zakat-faellig", text: "Wann ist Zakat fällig?" },
  wieviel: { id: "wie-viel-zakat", text: "Wie viel Zakat muss man geben?" },
  wann: { id: "wann-zahle-ich-zakat", text: "Wann zahle ich meine Zakat?" },
  wohin: { id: "zakat-spenden", text: "Zakat spenden in Deutschland: an wen geht sie?" },
  sadaqa: { id: "zakat-und-sadaqa", text: "Was ist der Unterschied zwischen Zakat und Sadaqa?" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zu Zakat" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.was.id, titel: H.was.text },
  { id: H.wer.id, titel: H.wer.text },
  { id: H.faellig.id, titel: H.faellig.text },
  { id: H.wieviel.id, titel: H.wieviel.text },
  { id: H.wann.id, titel: H.wann.text, tief: true },
  { id: H.wohin.id, titel: H.wohin.text },
  { id: H.sadaqa.id, titel: H.sadaqa.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

const HOURANI = "Sheikh Ibrahim Hourani";

export const FRAGEN: Frage[] = [
  {
    frage: "Was ist Zakat?",
    antwort: [
      `Nach ${HOURANI} ist Zakat die dritte Säule des Islams (Folge 8, 00:00:02). Sie gilt auf Geld, Währungen, Gold und Silber (Folge 7, 00:00:00) und wird nach ihm fällig, wenn ein Mondjahr über dem Nisab vergeht (Folge 7, 00:05:13).`,
    ],
  },
  {
    frage: "Wie viel Zakat muss ich zahlen?",
    antwort: [`Nach ${HOURANI} ${SATZ_TEXT} (Folge 17, 00:55:54). Bei ${BEISPIEL_TEXT} wären das ${BEISPIEL_ZAKAT_TEXT}.`],
  },
  {
    frage: "Wann wird Zakat fällig?",
    antwort: [
      `Nach ${HOURANI}, wenn dein Vermögen ein Mondjahr über dem Nisab liegt (Folge 7, 00:05:13).`,
      `Er nennt als Nisab 20 Dinar oder 200 Dirham (Folge 7, 00:00:09), umgerechnet ${GOLD_GRAMM} Gramm Gold oder ${SILBER_GRAMM} Gramm Silber (Folge 7, 00:00:52 und 00:00:55).`,
      `Nach den Preisen vom ${nisabDaten.stand} sind das rund ${GOLD} nach Gold und rund ${SILBER} nach Silber.`,
    ],
  },
  {
    frage: "Zählt mein Girokonto zur Zakat?",
    antwort: [
      `Nach ${HOURANI} zählt es mit. Girokonten sind theoretisch in deinem Eigentum, aber nicht in deinem Besitz (Folge 7, 00:07:26).`,
      `Du hast aber die Verfügung darüber und kannst jederzeit überweisen, bezahlen und abheben. Deshalb zählt es dazu (Folge 7, 00:07:29 bis 00:07:34).`,
    ],
  },
  {
    frage: "Zahle ich am Stichtag auch für Geld, das erst kurz da ist?",
    antwort: [
      `Nach ${HOURANI} zahlst du auch dafür, selbst wenn du das Geld erst vor einem Monat bekommen hast (Folge 7, 00:12:35).`,
      `Kein Gelehrter tadelt dich nach ihm, wenn du zu früh zahlst, aber alle tadeln dich, wenn du zu spät zahlst (Folge 7, 00:13:04 und 00:13:07).`,
    ],
  },
  {
    frage: "An wen gebe ich Zakat in Deutschland?",
    antwort: [
      `In Deutschland organisiert kein Staat die Zakat, und gibt es keinen Staat, der das organisiert, bleibst du nach ${HOURANI} bei zwei Empfängergruppen, den Armen und den Bedürftigen (Folge 6, 00:06:11 bis 00:06:17).`,
      `Kommt die Zakat nicht rechtmäßig an, hast du sie nach ihm islamisch gesehen nicht gezahlt (Folge 6, 00:08:30 bis 00:08:33).`,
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
      knowsAbout: ["Zakat", "Nisab", "Islamic Finance", "Halal Investieren", "Depot"],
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

/** Grafik zum Rechenbeispiel (Entwurf, Bilder): ein Block mit dem Stichtagswert, davon ein schmaler Streifen als Zakat. Maße aus dem Satz, keine feste Zahl. */
const BeispielGrafik = () => {
  const breite = 520;
  const streifen = Math.max(8, Math.round(breite * SATZ));
  return (
    <figure data-vorlage="erklaerbild" className="my-8 max-w-[520px]">
      <svg
        role="img"
        aria-label={`Ein Block steht für ${BEISPIEL_TEXT}. Ein schmaler Streifen daran markiert ${SATZ_TEXT}, das sind ${BEISPIEL_ZAKAT_TEXT}.`}
        viewBox={`0 0 ${breite} 120`}
        className="h-auto w-full text-foreground"
      >
        <rect x="1" y="1" width={breite - 2} height="72" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="8 6" rx="4" />
        <rect x={breite - 1 - streifen} y="1" width={streifen} height="72" fill="currentColor" rx="3" />
        <text x="14" y="44" fontSize="22" fontWeight="700" fill="currentColor">
          {BEISPIEL_TEXT}
        </text>
        <text x={breite - 1} y="104" fontSize="18" fontWeight="700" textAnchor="end" fill="currentColor">
          {`${SATZ_TEXT.replace(" Prozent", " %")} von ${BEISPIEL_TEXT} = ${BEISPIEL_ZAKAT_TEXT}`}
        </text>
      </svg>
      <figcaption>Der schmale Streifen ist die Zakat.</figcaption>
    </figure>
  );
};

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const Zakat = () => (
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
      {/* Antwort zuerst: Hauptwort vorn, Zuschreibung und Fundstelle, Nisab in Euro aus den Daten, 2,5 Prozent, unter 300 Zeichen. */}
      <Fliesstext>
        <p data-antwort-zuerst="">
          Zakat ist nach {HOURANI} die dritte Säule des Islams (Folge 8, 00:00:02). Fällig wird sie über dem Nisab nach einem Mondjahr, nach Gold ab rund {GOLD} (Folge 7, 00:05:13). Es sind{" "}
          {SATZ_TEXT} (Folge 17, 00:55:54).
        </p>
        <p>
          Ob du über dem Nisab liegst, rechnet dir dieses Werkzeug aus: <TL to={RECHNER}>{LINKTEXT.rechner}</TL>. Willst du dein Geld danach anlegen, hilft dir dieser Vergleich:{" "}
          <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            <li>Zakat ist nach {HOURANI} die dritte Säule des Islams (Folge 8, 00:00:02).</li>
            <li>Sie wird nach ihm fällig, wenn dein Vermögen ein Mondjahr über dem Nisab bleibt (Folge 7, 00:05:13).</li>
            <li>
              Den Nisab nennt er mit 20 Dinar oder 200 Dirham (Folge 7, 00:00:09). Umgerechnet sind das {GOLD_GRAMM} Gramm Gold oder {SILBER_GRAMM} Gramm Silber, nach Gold rund {GOLD}.
            </li>
            <li>Es sind {SATZ_TEXT}, so wie wir es kennen, sagt er (Folge 17, 00:55:54).</li>
            <li>Ohne Staat, der die Zakat organisiert, bleibt er bei den Armen und den Bedürftigen als Empfängern (Folge 6, 00:06:14).</li>
          </ul>
          <p>Das sind Positionen von {HOURANI}, keine Fatwa.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.was.id}>{H.was.text}</H2>
        <Fliesstext>
          <p>
            {HOURANI} nennt die Zakat die dritte Säule des Islams (Folge 8, 00:00:02). Die Säulen sind für ihn Schahada, Gebet, Zakat, Fasten und Hajj (Folge 8, 00:00:04).
          </p>
          <p>Für ihn ist die Zakat eine Säule so komplex wie die Säule des Gebets (Folge 8, 00:00:20).</p>
          <p>Nach ihm hat Allah die Zakat zur Pflicht gemacht (Folge 6, 00:00:03). Sie ist ein Recht von Allah und ein Recht der Empfänger (Folge 6, 00:00:00).</p>
          <p>Wer sie vernachlässigt, vernachlässigt nach ihm direkt zwei Rechte (Folge 6, 00:00:43).</p>
          <p>Bei der Zakat geht es nach ihm um mehr, als Salam zu geben und mit den Leuten zu beten, du hilfst den Menschen wirklich (Folge 8, 00:05:32 bis 00:05:38).</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.wer.id}>{H.wer.text}</H2>
        <Fliesstext>
          <p>
            Nach {HOURANI} zahlt Zakat, wessen Finanzmittel eine bestimmte Schwelle erreichen (Folge 7, 00:00:04). Zu den Finanzmitteln zählen Geld, Währungen, Gold und Silber, und zwar ihr
            Gesamtwert (Folge 7, 00:00:00).
          </p>
          <p>Für das vollständige Eigentum nennt er zwei Dinge: Man hat das Eigentum, und man hat die Verfügung darüber (Folge 7, 00:07:06 bis 00:07:11).</p>
          <p>
            Girokonten sind nach ihm theoretisch in deinem Eigentum, aber nicht in deinem Besitz. Du hast die Verfügung darüber und kannst jederzeit überweisen, bezahlen und abheben. Deshalb
            zählen sie mit (Folge 7, 00:07:24 bis 00:07:34).
          </p>
          <p>
            Wie Aktien, ETFs und Krypto in die Rechnung eingehen, steht in einem eigenen Beitrag: <TL to="/blog/zakat-auf-aktien-etf-krypto">{LINKTEXT.aktien}</TL>.
          </p>
        </Fliesstext>
      </section>

      {/* Aufruf (aufruf_ziel N17): fetter Satz im ersten Drittel zum Zakat Rechner. Kein Partner, kein Depot-Block. */}
      <Base44SatzAufruf frage="Liegst du über dem Nisab? Trag Konto und Gold ein." linkText="Zum Zakat Rechner" ziel={RECHNER} stelle="text-drittel" />

      <section>
        <H2 id={H.faellig.id}>{H.faellig.text}</H2>
        <Fliesstext>
          <p>Nach {HOURANI} wird die Zakat Pflicht, wenn ein Mondjahr über der Schwelle vergeht (Folge 7, 00:05:13).</p>
          <p>
            Diese Schwelle heißt Nisab und liegt bei 20 Dinar oder 200 Dirham (Folge 7, 00:00:09). Umgerechnet sind das {GOLD_GRAMM} Gramm Gold oder {SILBER_GRAMM} Gramm Silber (Folge 7, 00:00:52 und
            00:00:55).
          </p>
          <p>
            In Euro sind das nach den Preisen vom {nisabDaten.stand} rund {GOLD} nach Gold und rund {SILBER} nach Silber.
          </p>
          <p>Er selbst richtet sich nach dem Gold-Nisab (Folge 7, 00:02:37). Dessen Euro-Wert ändert sich mit dem Goldpreis (Folge 7, 00:03:45 bis 00:03:55).</p>
          <p>Der Zakat Rechner nennt als Stichtag den Tag, an dem dein Vermögen ein volles Mondjahr über dem Nisab lag.</p>
          <p>
            Wie der Nisab entsteht und was bei einem Unterschreiten gilt, erklärt dieser Beitrag: <TL to="/blog/nisab">{LINKTEXT.nisab}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.wieviel.id}>{H.wieviel.text}</H2>
        <Fliesstext>
          <p>
            Nach {HOURANI} sind es {SATZ_TEXT} (Folge 17, 00:55:54).
          </p>
          <p>
            Ein Rechenbeispiel mit diesem Satz: Hast du am Stichtag {BEISPIEL_TEXT} auf dem Konto und in Gold, sind {SATZ_TEXT} davon {BEISPIEL_ZAKAT_TEXT}. Die {BEISPIEL_TEXT} liegen über dem
            Nisab.
          </p>
        </Fliesstext>
        <BeispielGrafik />
        <H3 id={H.wann.id}>{H.wann.text}</H3>
        <Fliesstext>
          <p>Nach {HOURANI} zählst du Gold, Silber, Währungen und alle Finanzwerte zusammen und zahlst ein Mondjahr später die Zakat für alles (Folge 7, 00:13:20 bis 00:13:30).</p>
          <p>Er sagt, dass sich heute durch die Digitalisierung praktisch nicht mehr nachvollziehen lässt, von welchem Geld du was bezahlt hast (Folge 7, 00:12:14 bis 00:12:18).</p>
          <p>Auch Geld, das du erst vor einem Monat bekommen hast, gehört deshalb dazu (Folge 7, 00:12:35).</p>
          <p>Kein Gelehrter tadelt dich nach ihm, wenn du zu früh zahlst, aber alle Gelehrten tadeln dich, wenn du zu spät zahlst (Folge 7, 00:13:04 und 00:13:07).</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.wohin.id}>{H.wohin.text}</H2>
        <Fliesstext>
          <p>
            {HOURANI} sagt, dass Allah in der Sure at-Tauba die Empfänger nennt, und zählt acht Gruppen auf (Folge 6, 00:00:50 und 00:01:48). Früher war die Zakat nach ihm eine staatlich organisierte
            Angelegenheit (Folge 6, 00:02:47).
          </p>
          <p>
            In Deutschland organisiert kein Staat die Zakat, und gibt es keinen Staat, der das organisiert, bleibst du nach ihm bei zwei Empfängergruppen, den Armen und den Bedürftigen (Folge 6, 00:06:11 bis
            00:06:17).
          </p>
          <p>Kommt die Zakat nicht rechtmäßig an, hast du sie nach ihm islamisch gesehen nicht gezahlt (Folge 6, 00:08:30 bis 00:08:33).</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.sadaqa.id}>{H.sadaqa.text}</H2>
        <Fliesstext>
          <p>
            Die Zakat ist nach {HOURANI} eine Pflicht von Allah (Folge 6, 00:01:41). Für eine freiwillige Tat wie die Sadaqa gibt es nach ihm keine bestimmte Richtlinie, wie viel du geben musst (Folge 9,
            00:02:00).
          </p>
          <p>So wie die Zakat dich reinigt und deine Seele läutert, macht es nach ihm auch die Sadaqa (Folge 5, 00:07:42).</p>
          <p>
            Mehr dazu steht in diesem Beitrag: <TL to="/blog/spenden-im-islam">{LINKTEXT.spenden}</TL>. Wie du dein Depot aufbaust, steht hier: <TL to="/blog/halal-investieren">{LINKTEXT.investieren}</TL>.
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

export default Zakat;
