import Seo from "@/components/Seo";
import { BIO, ExternLink, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE } from "@/components/blog/bausteine";
import { Fliesstext, FragenOffen, H2, H3, RuhigeTabelle, brotkrumenSchema, faqSchema, type Frage, Quellen, quellenZitate } from "@/components/blog/bausteine2";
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
import { TITELBILD_F_JPG } from "@/data/titelbilder";
import nisabDaten from "@/data/nisab.json";
import { nisabEuro } from "@/lib/nisab";
import { beitragName } from "@/data/wissenBeitraege";
import { quellenVon } from "@/data/beitragQuellen";
import { GIRO_ENDE, GIRO_TOP3_RECHTS } from "./aufrufEnde";
import { GiroBruecke } from "./GiroBruecke";

const QUELLEN_LISTE = quellenVon("zakat");

/**
 * /blog/zakat, neue Seite im Muster Wissensbeitrag (Nacht SEO107, 06.12.2026, Bau-Helfer N3, Zeile N17 der Bauliste, Blatt 05-system.md Abschnitt 3.4).
 * Hauptwort „zakat“ (1.900 Suchen, KD 21) wortgleich vorn in Title-Tag, H1 und erstem Satz. Die Seite erklärt das Grundwort und verteilt auf ihre drei
 * Geschwister: /zakat-rechner („zakat rechner“), /blog/nisab („nisab 2026“) und /blog/zakat-auf-aktien-etf-krypto („zakat auf aktien“). Sie wiederholt deren
 * Inhalt nicht, kein Abschnitt zu Zakat al-Fitr.
 * Nacharbeit nach P3 (06.12.2026), SEO110-01 (Elias: Hourani sparsam): Jede religiöse Aussage bleibt zugeschrieben („ein Gelehrter“, „er“, „nach ihm“), keine in der Stimme der
 * Seite. Der Name steht nur unten als Gelehrtenquelle (Elias SEO110-03, Regel 46a), im Text „Gelehrte“ oder „nach einer Gelehrtenquelle“. Folge und Zeit stehen nur als Kommentar über dem Satz. Ohne Rechtsschul-Zuordnung, ohne Reingehalt und Unterschreiten (das trägt /blog/nisab), ohne Krypto, Aktien und Zinsgeld (tragen die Geschwisterseiten).
 * Belege je Satz: docs/blog/pruefer-seo106/zakat.txt.belege.md.
 * Aufrufe seit SEO116 (Elias SEO116-04, 08.12.2026): Es gibt keinen Vergleich zum Thema, darum steht der Zakat Rechner in der Mitte als blauer Link in einem Satz (kein
 * Aufruf-Block, kein fetter Satz), die Karte rechts und der Schluss führen zu Geld.
 * Seit SEO116-09 (Elias, 08.12.2026: „bei sowas wie der Zakat … die Girokonten sind meist immer besser als die Depots bei weit entfernten Themen … nicht nur zählen muss,
 * sondern auch weiß, dass sein Konto ohne Zinsen arbeitet“): Unter „Wer zahlt Zakat?“ führt eine Brücke vom Girokonto, das zur Zakat zählt, zum Zinsproblem im eigenen
 * Girokonto, danach der eine Aufruf im Text (Platz 1 der Girokonten); Karte rechts und Schluss führen zum Platz 1 des Girokonto-Vergleichs („Finde dein zinsfreies
 * Girokonto“, Name, Platz und Zahl aus den Daten, aufrufEnde.ts). Den Weg in den Depot-Vergleich nehmen weiter der Textlink im zweiten Absatz und der Beitrag zu Aktien und ETFs.
 * Neuer Abschnitt „Worauf zahle ich Zakat und wie viel?“ mit Tabelle (Elias SEO116-04: „worauf zahle ich Zakat … Gold oder was“): nur Aussagen, die in diesem Beitrag oder in
 * /blog/zakat-auf-aktien-etf-krypto schon mit ihrer Quelle stehen.
 * Euro-Werte und Datum kommen aus src/data/nisab.json über src/lib/nisab.ts, das Rechenbeispiel aus dem Code.
 */

const PFAD = "/blog/zakat";
const URL_VOLL = `${SITE}${PFAD}`;
const DEPOT = "/vergleich/depot";
const RECHNER = "/zakat-rechner";
const VEROEFFENTLICHT = { text: "06.12.2026", iso: "2026-12-06T09:00:00+01:00" };
const AKTUALISIERT = { text: "08.12.2026", iso: "2026-12-08T09:00:00+01:00" };
const RECHTSHINWEIS =
  "Die Eurobeträge beruhen auf Terminkursen für Gold und Silber und weichen meist ein bis zwei Prozent vom Spotpreis ab.";

/**
 * SEO115 (zitierbar, 07.12.2026): Quellen mit Adresse. Gelesen am 07.12.2026, die Seite trägt die Aussage:
 * Yahoo Finance GC=F (Gold-Terminkontrakt, USD) und SI=F (Silber-Terminkontrakt, USD): die Preisquelle von src/data/nisab.json (Quelle dort benannt).
 * Keine Hilfswerk-Seite als Quelle (Test: kein Islamic Relief, Muslim Aid, Zakat Foundation).
 */
const QUELLE_GOLD = "https://finance.yahoo.com/quote/GC%3DF/";
const QUELLE_SILBER = "https://finance.yahoo.com/quote/SI%3DF/";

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
/** Zwei weitere Rechenbeispiele für die Tabelle: 25.000 € aus Konto und Gold zusammen (alle Finanzwerte werden zusammengezählt), 5.000 € unter dem Nisab. */
const BEISPIEL_GROSS = 25000;
const BEISPIEL_KLEIN = 5000;

/** Aussagen, die fest im Text stehen und nur gelten, solange die Daten sie tragen (Test zakat.test.tsx). */
export const DATEN_AUSSAGEN = {
  /** „85 Gramm Gold oder 595 Gramm Silber“ steht aus den Daten im Text (B15) */
  gewichte: GOLD_GRAMM === 85 && SILBER_GRAMM === 595,
  /** Das Beispiel mit zehntausend Euro liegt über dem Gold-Nisab, sonst stimmt der Satz „Das liegt über dem Nisab“ nicht */
  beispielUeberNisab: BEISPIEL > nisabEuro("gold"),
  /** Das große Beispiel liegt über dem Gold-Nisab, das kleine darunter (Tabelle „Drei Rechenbeispiele“) */
  beispielTabelle: BEISPIEL_GROSS > nisabEuro("gold") && BEISPIEL_KLEIN < nisabEuro("gold"),
  /** Der Silber-Satz in der Quellenzeile der Tabelle stimmt nur, solange das kleine Beispiel über dem Silber-Nisab liegt */
  beispielKleinUeberSilber: BEISPIEL_KLEIN > nisabEuro("silber"),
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
/**
 * Title-Tag (SEO117 Runde 4, Funnel-Landkarte Rang 12 und Abschnitt 4 „Elias' Beispiel Zakat, mit Zahlen“): Hauptwort „Zakat“ (1.900) vorn, dann das stärkste
 * Zusatzwort „in Deutschland“ (zakat deutschland 170, zakat in deutschland 140, zakat germany 140), das Jahr als Frische-Zeichen, dann die Google-Vorschläge
 * „zakat wie viel prozent“ und „Wen darf man Zakat geben?“. Ohne Dreierreihe (stimme.md), ohne „berechnen“ und „Rechner“ (gehören /zakat-rechner), 55 Zeichen.
 * Vorher „Zakat: wer zahlt, wie viel und an wen“ (Plan v3, ohne Jahr).
 */
export const TITLE_TAG = "Zakat in Deutschland 2026: wie viel Prozent und an wen?";
export const META = "Zakat im Islam: wer sie zahlt, wann sie fällig wird und an wen sie in Deutschland gehen darf. Mit Rechenbeispiel, Nisab in Euro und kostenlosem Rechner.";

const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  was: { id: "was-ist-zakat", text: "Was ist Zakat im Islam?" },
  wer: { id: "wer-zahlt-zakat", text: "Wer zahlt Zakat?" },
  worauf: { id: "worauf-zakat", text: "Worauf zahle ich Zakat und wie viel?" },
  faellig: { id: "zakat-faellig", text: "Wann ist Zakat fällig?" },
  wieviel: { id: "wie-viel-zakat", text: "Wie viel Zakat muss man geben?" },
  wann: { id: "wann-zahle-ich-zakat", text: "Wann muss man Zakat bezahlen?" },
  wohin: { id: "zakat-spenden", text: "Zakat spenden in Deutschland, Österreich und der Schweiz: an wen geht sie?" },
  sadaqa: { id: "zakat-und-sadaqa", text: "Was ist der Unterschied zwischen Zakat und Sadaqa?" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zu Zakat" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.was.id, titel: H.was.text },
  { id: H.wer.id, titel: H.wer.text },
  { id: H.worauf.id, titel: H.worauf.text },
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


export const FRAGEN: Frage[] = [
  {
    frage: "Was ist Zakat?",
    antwort: [
      // Fundstellen: (Folge 8, 00:00:02) dritte Säule; (Folge 7, 00:00:00) Geld, Währungen, Gold und Silber; (Folge 7, 00:05:13) Mondjahr über dem Nisab
      `Zakat ist die dritte Säule des Islams. Sie gilt nach einem Gelehrten auf Geld, Währungen, Gold und Silber und wird nach ihm fällig, wenn ein Mondjahr über dem Nisab vergeht.`,
    ],
  },
  {
    // SEO117 R4: Frage wortgleich aus Googles „Ähnliche Fragen“ (Funnel-Landkarte Abschnitt 4), vorher „Wie viel Zakat muss ich zahlen?“
    frage: "Wie hoch ist das Zakat?",
    antwort: [
      // Fundstelle: (Folge 17, 00:55:54)
      `Nach einem Gelehrten ${SATZ_TEXT}. Bei ${BEISPIEL_TEXT} wären das ${BEISPIEL_ZAKAT_TEXT}.`,
    ],
  },
  {
    frage: "Wann wird Zakat fällig?",
    antwort: [
      // Fundstelle: (Folge 7, 00:05:13)
      `Nach einem Gelehrten, wenn dein Vermögen ein Mondjahr über dem Nisab liegt.`,
      // Fundstellen: (Folge 7, 00:00:09) 20 Dinar oder 200 Dirham; (Folge 7, 00:00:52 und 00:00:55) Gramm Gold und Silber
      `Er nennt als Nisab 20 Dinar oder 200 Dirham, umgerechnet ${GOLD_GRAMM} Gramm Gold oder ${SILBER_GRAMM} Gramm Silber.`,
      `Nach den Preisen vom ${nisabDaten.stand} sind das rund ${GOLD} nach Gold und rund ${SILBER} nach Silber.`,
    ],
  },
  {
    frage: "Zählt mein Girokonto zur Zakat?",
    antwort: [
      // Fundstelle: (Folge 7, 00:07:26)
      `Nach einem Gelehrten zählt es mit. Girokonten sind theoretisch in deinem Eigentum, aber nicht in deinem Besitz.`,
      // Fundstelle: (Folge 7, 00:07:29 bis 00:07:34)
      `Du hast aber die Verfügung darüber und kannst jederzeit überweisen, bezahlen und abheben. Deshalb zählt es für ihn dazu.`,
    ],
  },
  {
    frage: "Zahle ich am Stichtag auch für Geld, das erst kurz da ist?",
    antwort: [
      // Fundstelle: (Folge 7, 00:12:35)
      `Nach einem Gelehrten zahlst du auch dafür, selbst wenn du das Geld erst vor einem Monat bekommen hast.`,
      // Fundstelle: (Folge 7, 00:13:04 und 00:13:07)
      `Kein Gelehrter tadelt dich nach ihm, wenn du zu früh zahlst, aber alle tadeln dich, wenn du zu spät zahlst.`,
    ],
  },
  {
    // SEO117 R4: Frage wortgleich aus Googles „Ähnliche Fragen“ (Funnel-Landkarte Abschnitt 4), vorher „An wen gebe ich Zakat in Deutschland?“
    frage: "Wen darf man Zakat geben?",
    antwort: [
      // Fundstelle: (Folge 6, 00:06:11 bis 00:06:17)
      `In Deutschland, Österreich und der Schweiz organisiert kein Staat die Zakat, und gibt es keinen Staat, der das organisiert, bleibst du nach einem Gelehrten bei zwei Empfängergruppen, den Armen und den Bedürftigen.`,
      // Fundstelle: (Folge 6, 00:08:30 bis 00:08:33)
      `Kommt die Zakat nicht rechtmäßig an, hast du sie nach ihm islamisch gesehen nicht gezahlt.`,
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

/** Karte rechts und Schluss: Platz 1 des Girokonto-Vergleichs (Name, Logo, Link, Platz und Zahl aus den Daten, SEO116-09). */
const SCHLUSS = GIRO_ENDE.aufruf;
const NR_EINS = GIRO_ENDE.anbieter;
const NR_EINS_LOGO = GIRO_ENDE.logo;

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
      rechts={<Base44AufrufRechts {...GIRO_TOP3_RECHTS} />}
      schluss={<Base44Schluss {...SCHLUSS} anbieter={NR_EINS.name} logo={NR_EINS_LOGO} />}
      fuss={<p className="max-w-[760px] text-[13px] leading-relaxed text-muted-foreground">{RECHTSHINWEIS}</p>}
    >
      {/* Hook (Elias SEO118-09), dann die Antwort mit dem Hauptwort, Zuschreibung, Nisab in Euro aus den Daten, 2,5 Prozent, unter 300 Zeichen. */}
      <Fliesstext>
        <p data-hook="">
          Viele Muslime wissen, dass sie Zakat zahlen müssen, aber nicht ab wann und wie viel. Hier siehst du, wann Zakat fällig wird und wie du sie berechnest.
        </p>
        {/* Fundstellen: (Folge 8, 00:00:02) dritte Säule; (Folge 7, 00:05:13) fällig nach einem Mondjahr über dem Nisab; (Folge 17, 00:55:54) 2,5 Prozent */}
        <p data-antwort-zuerst="">
          Zakat ist die dritte Säule des Islams. Nach den Gelehrten wird sie über dem Nisab nach einem Mondjahr fällig, nach Gold ab rund {GOLD}. Es sind {SATZ_TEXT}.
        </p>
        <p>
          Willst du dein Geld anlegen, hilft dir dieser Vergleich: <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            {/* Fundstelle: (Folge 8, 00:00:02) */}
            <li>Zakat ist die dritte Säule des Islams.</li>
            {/* Fundstelle: (Folge 7, 00:05:13) */}
            <li>Sie wird nach einem Gelehrten fällig, wenn dein Vermögen ein Mondjahr über dem Nisab bleibt.</li>
            {/* Fundstelle: (Folge 7, 00:00:09) */}
            <li>
              Den Nisab nennt er mit 20 Dinar oder 200 Dirham. Umgerechnet sind das {GOLD_GRAMM} Gramm Gold oder {SILBER_GRAMM} Gramm Silber, nach Gold rund {GOLD}.
            </li>
            {/* Fundstelle: (Folge 17, 00:55:54) */}
            <li>Es sind {SATZ_TEXT}, so wie wir es kennen, sagt er.</li>
            {/* Fundstelle: (Folge 6, 00:06:14) */}
            <li>Ohne Staat, der die Zakat organisiert, bleibt er bei den Armen und den Bedürftigen als Empfängern.</li>
          </ul>
          <p>Das sind Positionen eines Gelehrten.</p>
        </Fliesstext>
        {/* SEO112 (Prüfer B 19, R1.32): eine Tabelle „Zakat auf einen Blick“, alle Werte stehen schon im Text und kommen aus den Daten. */}
        <RuhigeTabelle
          merkmalTitel="Zakat auf einen Blick"
          beschriftung="Zakat auf einen Blick: Satz, Nisab nach Gold und nach Silber, wann sie fällig wird und wer sie ohne Staat bekommt, Positionen eines Gelehrten"
          spalten={["Wert"]}
          zeilen={[
            { schluessel: "satz", merkmal: "Satz", werte: [SATZ_TEXT.replace(" Prozent", " %")] },
            { schluessel: "nisab-gold", merkmal: "Nisab nach Gold", werte: [`${GOLD_GRAMM} Gramm, rund ${GOLD}`] },
            { schluessel: "nisab-silber", merkmal: "Nisab nach Silber", werte: [`${SILBER_GRAMM} Gramm, rund ${SILBER}`] },
            { schluessel: "faellig", merkmal: "Fällig", werte: ["nach einem Mondjahr über dem Nisab"] },
            { schluessel: "empfaenger", merkmal: "Empfänger ohne Staat", werte: ["Arme und Bedürftige"] },
          ]}
          quelle={
            <>
              Stand {AKTUALISIERT.text}, Positionen eines Gelehrten. Preise vom {nisabDaten.stand}: Terminkurse für{" "}
              <ExternLink href={QUELLE_GOLD}>Gold</ExternLink> und <ExternLink href={QUELLE_SILBER}>Silber</ExternLink>, in Euro umgerechnet.
            </>
          }
        />
      </section>

      <section>
        <H2 id={H.was.id}>{H.was.text}</H2>
        <Fliesstext>
          {/* Fundstellen: (Folge 8, 00:00:02) dritte Säule; (Folge 8, 00:00:04) die fünf Säulen */}
          <p>Zakat ist die dritte Säule des Islams. Die Säulen sind Schahada, Gebet, Zakat, Fasten und Hajj.</p>
          {/* Fundstelle: (Folge 8, 00:00:20) */}
          <p>Nach einem Gelehrten ist die Zakat eine Säule so komplex wie die Säule des Gebets.</p>
          {/* Fundstellen: (Folge 6, 00:00:03) Pflicht; (Folge 6, 00:00:00) Recht von Allah und Recht der Empfänger */}
          <p>Nach ihm hat Allah die Zakat zur Pflicht gemacht. Sie ist ein Recht von Allah und ein Recht der Empfänger.</p>
          {/* Fundstelle: (Folge 6, 00:00:43) */}
          <p>Wer sie vernachlässigt, vernachlässigt nach ihm direkt zwei Rechte.</p>
          {/* Fundstelle: (Folge 8, 00:05:32 bis 00:05:38) */}
          <p>Bei der Zakat geht es nach ihm um mehr, als Salam zu geben und mit den Leuten zu beten, du hilfst den Menschen wirklich.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.wer.id}>{H.wer.text}</H2>
        <Fliesstext>
          {/* Fundstellen: (Folge 7, 00:00:04) Schwelle; (Folge 7, 00:00:00) Geld, Währungen, Gold und Silber, Gesamtwert */}
          <p>
            Nach einem Gelehrten zahlt Zakat, wessen Finanzmittel eine bestimmte Schwelle erreichen. Zu den Finanzmitteln zählen Geld, Währungen, Gold und Silber, und zwar ihr Gesamtwert.
          </p>
          {/* Fundstelle: (Folge 7, 00:07:06 bis 00:07:11) */}
          <p>Für das vollständige Eigentum nennt er zwei Dinge: Man hat das Eigentum, und man hat die Verfügung darüber.</p>
          {/* Fundstelle: (Folge 7, 00:07:24 bis 00:07:34) */}
          <p>
            Girokonten sind nach ihm theoretisch in deinem Eigentum, aber nicht in deinem Besitz. Du hast die Verfügung darüber und kannst jederzeit überweisen, bezahlen und abheben. Deshalb
            zählen sie mit.
          </p>
        </Fliesstext>
        {/* SEO116-09: Brücke vom Girokonto, das zur Zakat zählt, zum Zinsproblem im eigenen Girokonto; danach der eine Aufruf im Text. Sachaussagen wie im Beitrag
            /blog/girokonto-ohne-zinsen („Fünf Dinge an einem Girokonto bringen Zinsen ins Spiel: der Dispo, Zinsen aufs Guthaben …“, „Den Dispo nur nicht zu nutzen reicht nicht,
            solange er eingeräumt ist“, „in zehn Minuten“); keine religiöse Aussage. */}
        <GiroBruecke>
          <p>Dein Girokonto zählt also zur Zakat, und du rechnest es auf den Cent genau. Ob es auch ohne Zinsen arbeitet, prüfen die wenigsten.</p>
          <p>Dabei arbeiten viele Muslime über ihr eigenes Girokonto tagtäglich mit Zinsen, ohne es zu wissen. Ein eingeräumter Dispo oder Zinsen aufs Guthaben reichen schon.</p>
          <p>Ändern kannst du das mit einem kurzen Check und zehn Minuten Wechsel.</p>
        </GiroBruecke>
      </section>

      <section>
        <H2 id={H.worauf.id}>{H.worauf.text}</H2>
        <Fliesstext>
          {/* Fundstellen: (Folge 7, 00:00:00) Geld, Währungen, Gold und Silber, Gesamtwert; (Folge 17, 00:55:54) 2,5 Prozent; (Folge 7, 00:05:13) Mondjahr über dem Nisab */}
          <p>
            Nach einem Gelehrten zahlst du {SATZ_TEXT} auf Geld, Währungen, Gold und Silber, und zwar auf ihren Gesamtwert, wenn dein Vermögen ein Mondjahr über dem Nisab liegt.
          </p>
        </Fliesstext>
        {/* SEO116 (Elias SEO116-04): Tabelle „Worauf zahle ich Zakat“. Jede Zeile steht in diesem Beitrag oder in /blog/zakat-auf-aktien-etf-krypto (Tabelle „Was in die Zakat-Rechnung geht und was nicht“, Fragen „Wie viel Zakat zahlt man auf Krypto?“ und „Muss man Zakat auf Aktien und ETFs zahlen?“). */}
        <div>
          <RuhigeTabelle
            merkmalTitel="Vermögensart"
            beschriftung="Worauf Zakat fällt und wie viel: Bargeld und Girokonto, Gold, Silber, Aktien und ETFs, Krypto, Sukuk und was nicht zählt, jeweils mit Satz oder Hinweis"
            spalten={["Zählt zur Zakat?", "Wie viel, Hinweis"]}
            zeilen={[
              { schluessel: "konto", merkmal: "Bargeld und Girokonto", werte: ["Ja", `${SATZ_TEXT} vom Wert am Stichtag. Das Girokonto zählt mit, weil du darüber verfügst.`] },
              { schluessel: "gold", merkmal: "Gold", werte: ["Ja", `${SATZ_TEXT} vom Wert. Nisab nach Gold: ${GOLD_GRAMM} Gramm, rund ${GOLD}.`] },
              { schluessel: "silber", merkmal: "Silber", werte: ["Ja", `${SATZ_TEXT} vom Wert. Nisab nach Silber: ${SILBER_GRAMM} Gramm, rund ${SILBER}.`] },
              {
                schluessel: "aktien",
                merkmal: "Aktien und ETFs",
                werte: ["Ja", `Zum Weiterverkauf gehalten: ${SATZ_TEXT} vom vollen Kurswert. Langfristig gehalten: Der Zakat Rechner setzt ein Viertel des Depotwerts an.`],
              },
              { schluessel: "krypto", merkmal: "Krypto", werte: ["Ja", `${SATZ_TEXT} vom Wert am Stichtag.`] },
              { schluessel: "sukuk", merkmal: "Sukuk", werte: ["Ja", "Zählt mit, so führt es der Beitrag zu Aktien, ETFs und Krypto auf."] },
              { schluessel: "benutzt", merkmal: "Wohnung, Auto, Möbel", werte: ["Nein", "Was du benutzt statt verkaufst, zählt nicht mit."] },
            ]}
            quelle={
              <>
                Stand {AKTUALISIERT.text}. Satz, Nisab und Girokonto sind Positionen eines Gelehrten. Aktien, ETFs, Krypto und Sukuk stehen ausführlich im Beitrag{" "}
                <TL to="/blog/zakat-auf-aktien-etf-krypto">{LINKTEXT.aktien}</TL>.
              </>
            }
          />
        </div>
        <Fliesstext>
          {/* Mitte der Seite: das Werkzeug als blauer Link in einem Satz (Elias SEO116-04: „nicht als Call to Action, sondern einfach so als blauer Link, Unterlinkung“). */}
          <p>
            Liegst du über dem Nisab? Trag Konto und Gold in den <TL to={RECHNER}>{LINKTEXT.rechner}</TL> ein.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.faellig.id}>{H.faellig.text}</H2>
        <Fliesstext>
          {/* Fundstelle: (Folge 7, 00:05:13) */}
          <p>Nach einem Gelehrten wird die Zakat Pflicht, wenn ein Mondjahr über der Schwelle vergeht.</p>
          {/* Fundstellen: (Folge 7, 00:00:09) 20 Dinar oder 200 Dirham; (Folge 7, 00:00:52 und 00:00:55) Gramm Gold und Silber */}
          <p>
            Diese Schwelle heißt Nisab und liegt nach ihm bei 20 Dinar oder 200 Dirham. Umgerechnet sind das {GOLD_GRAMM} Gramm Gold oder {SILBER_GRAMM} Gramm Silber.
          </p>
          <p>
            In Euro sind das nach den Preisen vom {nisabDaten.stand} rund {GOLD} nach Gold und rund {SILBER} nach Silber.
          </p>
          {/* Fundstellen: (Folge 7, 00:02:37) Gold-Nisab; (Folge 7, 00:03:45 bis 00:03:55) Euro-Wert ändert sich mit dem Goldpreis */}
          <p>Er selbst richtet sich nach dem Gold-Nisab. Dessen Euro-Wert ändert sich mit dem Goldpreis.</p>
          <p>Der Zakat Rechner nennt als Stichtag den Tag, an dem dein Vermögen ein volles Mondjahr über dem Nisab lag.</p>
          <p>
            Wie der Nisab entsteht und was bei einem Unterschreiten gilt, erklärt dieser Beitrag: <TL to="/blog/nisab">{LINKTEXT.nisab}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.wieviel.id}>{H.wieviel.text}</H2>
        <Fliesstext>
          {/* Fundstelle: (Folge 17, 00:55:54) */}
          <p>Nach einem Gelehrten sind es {SATZ_TEXT}.</p>
          <p>
            Ein Rechenbeispiel mit diesem Satz: Hast du am Stichtag {BEISPIEL_TEXT} auf dem Konto und in Gold, sind {SATZ_TEXT} davon {BEISPIEL_ZAKAT_TEXT}. Die {BEISPIEL_TEXT} liegen über dem
            Nisab.
          </p>
        </Fliesstext>
        <BeispielGrafik />
        {/* SEO115 (Rangliste Teil B, Beitrag 1): drei Rechenbeispiele mit Ergebnis in Euro, alle Werte aus dem Code. */}
        <div>
          <RuhigeTabelle
            merkmalTitel="Beispiel"
            beschriftung={`Drei Rechenbeispiele für Zakat: ${BEISPIEL_TEXT} auf dem Konto, ${eur(BEISPIEL_GROSS)} aus Konto und Gold zusammen und ${eur(BEISPIEL_KLEIN)} unter dem Gold-Nisab, jeweils mit der Zakat in Euro`}
            spalten={["Am Stichtag", "Zakat"]}
            zeilen={[
              { schluessel: "konto", merkmal: "Nur Konto", werte: [BEISPIEL_TEXT, BEISPIEL_ZAKAT_TEXT] },
              { schluessel: "gold", merkmal: "Konto und Gold zusammen", werte: [eur(BEISPIEL_GROSS), eur(BEISPIEL_GROSS * SATZ)] },
              { schluessel: "darunter", merkmal: "Unter dem Gold-Nisab", werte: [eur(BEISPIEL_KLEIN), "0 € nach dem Gold-Nisab"] },
            ]}
            quelle={
              <>
                Gerechnet mit {SATZ_TEXT} vom Wert am Stichtag, Stand {AKTUALISIERT.text}. Der Gelehrte richtet sich nach dem Gold-Nisab. Nach dem Silber-Nisab (rund {SILBER}) wären bei {eur(BEISPIEL_KLEIN)} {eur(BEISPIEL_KLEIN * SATZ)} fällig. Aktien und ETFs
                stehen im Beitrag dazu.
              </>
            }
          />
        </div>
        <H3 id={H.wann.id}>{H.wann.text}</H3>
        <Fliesstext>
          {/* Fundstelle: (Folge 7, 00:13:20 bis 00:13:30) */}
          <p>Nach ihm zählst du Gold, Silber, Währungen und alle Finanzwerte zusammen und zahlst ein Mondjahr später die Zakat für alles.</p>
          {/* Fundstelle: (Folge 7, 00:12:14 bis 00:12:18) */}
          <p>Er sagt, dass sich heute durch die Digitalisierung praktisch nicht mehr nachvollziehen lässt, von welchem Geld du was bezahlt hast.</p>
          {/* Fundstelle: (Folge 7, 00:12:35) */}
          <p>Auch Geld, das du erst vor einem Monat bekommen hast, gehört deshalb dazu.</p>
          {/* Fundstelle: (Folge 7, 00:13:04 und 00:13:07) */}
          <p>Kein Gelehrter tadelt dich nach ihm, wenn du zu früh zahlst, aber alle Gelehrten tadeln dich, wenn du zu spät zahlst.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.wohin.id}>{H.wohin.text}</H2>
        <Fliesstext>
          {/* Fundstellen: (Folge 6, 00:00:50 und 00:01:48) Sure at-Tauba, acht Gruppen; (Folge 6, 00:02:47) früher staatlich organisiert */}
          <p>In der Sure at-Tauba nennt Allah die Empfänger und zählt acht Gruppen auf. Früher war die Zakat eine staatlich organisierte Angelegenheit.</p>
          {/* Fundstelle: (Folge 6, 00:06:11 bis 00:06:17) */}
          <p>
            In Deutschland, Österreich und der Schweiz organisiert kein Staat die Zakat, und gibt es keinen Staat, der das organisiert, bleibst du nach einer Gelehrtenquelle bei zwei Empfängergruppen, den Armen und den Bedürftigen.
          </p>
          {/* Fundstelle: (Folge 6, 00:08:30 bis 00:08:33) */}
          <p>Kommt die Zakat nicht rechtmäßig an, hast du sie nach ihm islamisch gesehen nicht gezahlt. Sie muss dann noch einmal gegeben werden.</p>
          {/* Fundstellen Ja-Nein-Liste, Hourani, ilmCast:
              Ja Arme und Bedürftige: Folge 6, 00:06:11 bis 00:06:17 (ohne Staat bleibt es bei den Armen und Bedürftigen); Organisation nur staatlich zugelassen: Folge 6, 00:07:17 bis 00:07:26 „eine vom Staat zugelassene Organisation … Das funktioniert“ (Wortlaut wegen Whisper-Fehler „Säcke“ nur im Teil ohne Zakat-Wort zitiert), davor 00:05:10 bis 00:05:22 kein Verein oder Hilfsorganisation darf einsammeln;
              Ja Verwandtschaft ohne Unterhaltspflicht und Nein Eltern, Kinder, Ehepartner: Folge 25, 01:18:32 bis 01:18:48;
              Nein Moschee, Korankopien, Vereinsarbeit: Folge 25 (Projekte trägt die Spende, nicht die Zakat) und Folge 6, 00:08:10 (nicht selbst in ein Projekt geben);
              Nein nicht mit der Bereinigung verrechnen: Folge 13, 00:11:27 (Zinsgeld gilt nicht als Sadaqa). */}
          <p>Nach ihm gilt dazu diese Ja-Nein-Liste. Eine Organisation kommt nach ihm nur in Frage, wenn es „eine vom Staat zugelassene Organisation“ ist.</p>
          <ul>
            <li>Ja: an Arme und Bedürftige.</li>
            <li>Ja: innerhalb der eigenen Verwandtschaft, sofern du für die Person nicht ohnehin unterhaltspflichtig bist.</li>
            <li>Nein: nicht für den Bau einer Moschee, Korankopien oder allgemeine Vereinsarbeit. Das sind Sadaqa-Zwecke, keine Zakat-Empfänger.</li>
            <li>Nein: nicht an Eltern, Kinder oder den Ehepartner, für die du ohnehin sorgen musst.</li>
            <li>Nein: nicht mit der Bereinigung deiner Aktienerträge verrechnen. Das sind zwei verschiedene Dinge.</li>
          </ul>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.sadaqa.id}>{H.sadaqa.text}</H2>
        <Fliesstext>
          {/* Fundstellen: (Folge 6, 00:01:41) Pflicht von Allah; (Folge 9, 00:02:00) keine Richtlinie bei Sadaqa */}
          <p>
            Nach einem Gelehrten ist die Zakat eine Pflicht von Allah. Für eine freiwillige Tat wie die Sadaqa gibt es nach ihm keine bestimmte Richtlinie, wie viel du geben musst.
          </p>
          {/* Fundstelle: (Folge 5, 00:07:42) */}
          <p>So wie die Zakat dich reinigt und deine Seele läutert, macht es nach ihm auch die Sadaqa.</p>
          <p>
            Mehr dazu steht in diesem Beitrag: <TL to="/blog/spenden-im-islam">{LINKTEXT.spenden}</TL>. Wie du dein Depot aufbaust, steht hier: <TL to="/blog/halal-investieren">{LINKTEXT.investieren}</TL>.
          </p>
        </Fliesstext>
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

export default Zakat;
