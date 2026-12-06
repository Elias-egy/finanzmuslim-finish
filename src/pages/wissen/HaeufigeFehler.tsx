import Seo from "@/components/Seo";
import { BIO, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE } from "@/components/blog/bausteine";
import { Fliesstext, FragenOffen, H2, MATCH_ZIEL, TOP3_ZIEL, brotkrumenSchema, faqSchema, topDrei, type Frage } from "@/components/blog/bausteine2";
import {
  Base44Aufruf,
  Base44AufrufRechts,
  Base44Inhalt,
  Base44Kopf,
  Base44Schluss,
  Base44Seite,
  Base44Titelbild,
  PartnerHinweis,
  SELBSTTEST_TEXT,
  type InhaltEintrag,
  selbsttestTitel,
} from "@/components/blog/bestenlisteBase44";
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import { depotAnzahl, depotOhneZinsen } from "@/data/depotRatgeber";
import { TITELBILD_F_JPG } from "@/data/titelbilder";
import { beitragName } from "@/data/wissenBeitraege";

/**
 * /blog/haeufige-fehler, Umbau in die Form „Wissensbeitrag und Erklärer“ (SEO107 Nacht, 06.12.2026, Bau-Helfer W5, Zeile L50 der Bauliste,
 * Blatt 05-system.md Abschnitt 3.4 und 4). Kein gemessenes Hauptwort: Der Titel der Seite „Die häufigsten Fehler beim halal investieren“ bleibt, wie er live stand,
 * Antwort zuerst, Links zu den Geschwistern und zur Money Page, drei Aufrufe (Top 3, Selbsttest, Platz 1 der Depots), Karte rechts, Schluss.
 * Aus zwölf Fehlern sind sieben geworden: Es bleibt, was eine Quelle trägt (Hourani Ep. 07, 13, 18; Begleitdatei docs/blog/pruefer-seo106/haeufige-fehler.txt.belege.md).
 * Weggefallen, weil ohne Quelle: Warten, Rücklage von drei bis sechs Monatsausgaben, Rendite der letzten Jahre, Verkauf beim ersten Rückgang,
 * Screening-App als Freibrief mit den Beispielen zu Cannabis und Rüstung (Notiz bau-w5.md).
 */

const PFAD = "/blog/haeufige-fehler";
const URL_VOLL = `${SITE}${PFAD}`;
const DEPOT = "/vergleich/depot";
const VEROEFFENTLICHT = { text: "16.08.2026", iso: "2026-08-16T09:00:00+02:00" };
const AKTUALISIERT = { text: "06.12.2026", iso: "2026-12-06T09:00:00+01:00" };
const RECHTSHINWEIS =
  "Dieser Beitrag gibt Positionen von Sheikh Ibrahim Hourani wieder und dient ausschließlich zu Bildungszwecken. Er ist weder Anlageberatung noch Fatwa und ersetzt keinen Gelehrten. Welche Meinung für dich gilt, klärt ein Gelehrter. Investitionen in Wertpapiere sind mit Risiken verbunden, bis hin zum Totalverlust.";

/* ------------------------------------------------------------------ */
/* Daten                                                               */
/* ------------------------------------------------------------------ */

const nr1 = topDrei()[0];
const NR_EINS = nr1.anbieter;
const NR_EINS_LOGO = { id: NR_EINS.id, name: NR_EINS.name, domain: NR_EINS.domain };

/** Aussagen, die fest im Text stehen und nur gelten, solange die Daten sie tragen (Test haeufigeFehler.test.tsx). */
export const DATEN_AUSSAGEN = {
  /** Die Nr. 1 des Depot-Vergleichs hat Partnerlink (Block 3, Karte rechts, Schluss) */
  nrEinsMitLink: Boolean(NR_EINS.link),
  /** Antwortsatz, Abschnitt Verrechnungskonto und Block 3 nennen die Zahl der Depots im Vergleich */
  depotZahlDa: depotAnzahl > 0 && depotOhneZinsen > 0 && depotOhneZinsen <= depotAnzahl,
};

/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

/** Kein gemessenes Hauptwort (Bauliste L50): der Titel, der live stand, bleibt. Title und H1 gleich, 44 Zeichen. */
export const TITEL = "Die häufigsten Fehler beim halal investieren";
export const TITLE_TAG = TITEL;
export const META =
  "Die häufigsten Fehler beim halal investieren: Dispo, der Name Islamic, eine einzelne Aktie, Zinsen aufs Verrechnungskonto, unreine Erträge, Zakat und Bonus.";

const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  dispo: { id: "dispo-zuerst", text: "Warum kommt der Dispo vor dem Investieren?" },
  islamic: { id: "name-islamic", text: "Reicht es, wenn Islamic im Namen steht?" },
  streuung: { id: "einzelne-aktie", text: "Warum reicht eine einzelne Aktie nicht?" },
  konto: { id: "verrechnungskonto", text: "Was ist mit dem Verrechnungskonto neben dem Depot?" },
  reinigen: { id: "ertraege-reinigen", text: "Warum gehört das Reinigen der Erträge dazu?" },
  zakat: { id: "zakat-stichtag", text: "Wann wird die Zakat auf dein Vermögen fällig?" },
  bonus: { id: "neukundenbonus", text: "Darfst du einen Neukundenbonus mitnehmen?" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zu Fehlern beim halal investieren" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.dispo.id, titel: H.dispo.text },
  { id: H.islamic.id, titel: H.islamic.text },
  { id: H.streuung.id, titel: H.streuung.text },
  { id: H.konto.id, titel: H.konto.text },
  { id: H.reinigen.id, titel: H.reinigen.text },
  { id: H.zakat.id, titel: H.zakat.text },
  { id: H.bonus.id, titel: H.bonus.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

export const FRAGEN: Frage[] = [
  {
    frage: "Soll ich zuerst den Dispo tilgen oder investieren?",
    antwort: [
      "Wer im Dispo ist und Gold oder anderes Vermögen hat, ist laut Sheikh Ibrahim Hourani verpflichtet, es zu verkaufen und den Dispo-Kredit zu tilgen.",
      "Das gilt auch, wenn danach keine Anlagen mehr bleiben.",
    ],
  },
  {
    frage: "Reicht es, wenn Islamic im Namen des Fonds steht?",
    antwort: [
      "Hourani sagt: Alle Islamic ETFs basieren ausschließlich auf Meinung Nummer 2, dem AAOIFI-Standard von 2006. Er vertritt diese Meinung persönlich nicht.",
      "Wer Meinung Nummer 1 folgt, kauft solche Aktien nicht.",
    ],
  },
  {
    frage: "Kann ich Aktien selbst auf halal prüfen?",
    antwort: [
      "Für einen Privatanleger ist es realistisch gesehen unmöglich, diese Screenings zu machen, sagt Hourani.",
    ],
  },
  {
    frage: "Was bringt es, mein Geld zu streuen?",
    antwort: [
      "Streuung senkt das Risiko und die Gewinnchance, sagt Hourani. Fällt eine Firma, kann eine andere steigen.",
      "Ein Fonds ist ein Sammelsurium an Aktien, in die du gestreut investierst.",
    ],
  },
  {
    frage: "Muss ich Erträge auch bei geprüften Firmen reinigen?",
    antwort: [
      "Ja, sagt Hourani: Haram-Einkünfte darf die Firma nicht behalten. Tut sie es nicht, muss der Aktionär das Haram-Geld abführen.",
      "Wie du den Betrag ausrechnest, steht unter Dividenden reinigen.",
    ],
  },
  {
    frage: "Wann zahle ich die Zakat?",
    antwort: [
      "Wenn dein Vermögen ein Mondjahr über dem Nisab bleibt, ist die Zakat Pflicht. Der Stichtag ist der Tag, an dem du den Nisab erreicht hast.",
      "Zu früh zahlen tadelt kein Gelehrter, zu spät zahlen tadeln alle, sagt Hourani.",
    ],
  },
  {
    frage: "Darf ich einen Neukundenbonus mitnehmen?",
    antwort: [
      "Hourani ordnet Boni, die an eine Einlage oder Kartennutzung hängen, unter Riba ein. Das Urteil ist Allahu a'lam.",
      "Eine Prämie fürs Weiterempfehlen ist okay, sagt er.",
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
      knowsAbout: ["Halal Investieren", "Islamic Finance", "Depot", "Halal ETF", "Zakat"],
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
  titel: "Dein erstes Halal-Depot, ohne Zinsen aufs Guthaben",
  knopfText: "Ich möchte starten",
  ziel: NR_EINS.link!,
  partner: true,
};

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const HaeufigeFehler = () => (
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
      rechts={<Base44AufrufRechts {...SCHLUSS} logo={NR_EINS_LOGO} />}
      schluss={<Base44Schluss {...SCHLUSS} anbieter={NR_EINS.name} logo={NR_EINS_LOGO} />}
      fuss={<p className="max-w-[760px] text-[13px] leading-relaxed text-muted-foreground">{RECHTSHINWEIS}</p>}
    >
      {/* Antwort zuerst: Titel der Seite vorn, Name und Zahl, unter 300 Zeichen. */}
      <Fliesstext>
        <p data-antwort-zuerst="">
          Die häufigsten Fehler beim halal investieren sind der Dispo vor dem Depot, der Name Islamic als Nachweis und eine einzelne Aktie. Sheikh Ibrahim Hourani äußert sich zu jedem Punkt. Wer startet, vergleicht {depotAnzahl} Depots.
        </p>
        <p>
          Welches Depot zu dir passt, siehst du im <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            <li>Läuft ein Dispo und hast du Gold oder Rücklagen, tilgst du zuerst damit.</li>
            <li>Islamic im Namen heißt nach Hourani: Der Fonds beruht auf Meinung Nummer 2.</li>
            <li>Eine einzelne Aktie prüfst du als Privatanleger kaum selbst. Streuung senkt das Risiko.</li>
            <li>Das Verrechnungskonto neben dem Depot ist ein eigener Punkt.</li>
            <li>Haram-Geld aus Erträgen gibst du weiter, wenn die Firma es nicht tut.</li>
            <li>Die Zakat zahlst du lieber zu früh als zu spät.</li>
            <li>Ein Bonus fürs Einzahlen fällt unter Riba, eine Prämie fürs Weiterempfehlen nicht.</li>
          </ul>
        </Fliesstext>
      </section>

      {/* Aufruf 1 (05-system Regel 15 a): Top 3 der Depots, führt zum Freebie. */}
      <Base44Aufruf erster form="top3" titel={`Meine Top 3 Halal-Depots aus ${depotAnzahl}`} knopfText="Zu meiner Top 3" ziel={TOP3_ZIEL} stelle="text-vorn" />

      <section>
        <H2 id={H.dispo.id}>{H.dispo.text}</H2>
        <Fliesstext>
          <p>Der Fehler: Du legst an, während ein Dispo läuft und Gold oder Rücklagen unberührt liegen.</p>
          <p>Hourani sagt: Wer im Dispo ist und irgendwo Gold hat, sei es Armreife oder Mahr von vor 30 Jahren, ist verpflichtet, es zu verkaufen und den Dispo-Kredit zu tilgen.</p>
          <p>Das gilt auch, wenn danach keine Anlagen mehr bleiben. Den Einwand, das sei eine Sparanlage, lässt er nicht gelten.</p>
          <p>Wer nichts zum Verkaufen hat, arbeitet sich in Schritten heraus und verringert dafür die Ausgaben. Das ist der zweite Weg, den Hourani nennt.</p>
          <p>
            Beide Wege stehen unter <TL to="/blog/dispo-und-schulden">Dispo kündigen</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.islamic.id}>{H.islamic.text}</H2>
        <Fliesstext>
          <p>Der Fehler: Im Namen steht Islamic, also gilt der Fonds als erledigt.</p>
          <p>Hourani sagt: Alle diese Islamic ETFs basieren ausschließlich auf Meinung Nummer 2. Ohne diese Meinung gäbe es sie nicht.</p>
          <p>Meinung Nummer 2 ist der AAOIFI-Standard von 2006. Haram-Einkünfte dürfen danach höchstens 5 % aller Einkünfte sein.</p>
          <p>Meinung Nummer 1 sagt: Sobald etwas im Finanzmanagement der Firma haram ist, ist die Aktie haram. Das ist laut Hourani die Meinung des Großteils der Gelehrten heute.</p>
          <p>Er vertritt Meinung Nummer 2 persönlich nicht. Wer Meinung Nummer 1 folgt, kauft solche Aktien nicht.</p>
          <p>
            Welche ETFs es gibt, steht unter <TL to="/blog/halal-etf">Halal ETF</TL>. Wie die Prüfung einer Firma abläuft, steht unter <TL to="/blog/sind-aktien-haram">Sind Aktien haram?</TL>
          </p>
        </Fliesstext>
      </section>

      {/* Aufruf 2 (Regel 15 b): Selbsttest, nach den ersten Fehlern. */}
      <Base44Aufruf form="match" titel={selbsttestTitel("depot", depotAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL} stelle="text-kurz" />

      <section>
        <H2 id={H.streuung.id}>{H.streuung.text}</H2>
        <Fliesstext>
          <p>Der Fehler: Du setzt alles auf eine Firma und prüfst sie selbst.</p>
          <p>Hourani sagt: Für einen Privatanleger ist es realistisch gesehen unmöglich, diese Screenings zu machen.</p>
          <p>Zur Streuung nennt er die Strategie: Wer streut, rutscht nicht aus. Auf Arabisch sagt man: Leg nicht alle Eier in einen Korb.</p>
          <p>Streuung senkt das Risiko und die Gewinnchance. Fällt eine Firma, kann eine andere steigen. Ein solches Bündel nennt sich Portfolio.</p>
          <p>Ein Fonds ist laut Hourani ein Sammelsurium an Aktien, in die du gestreut investierst.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.konto.id}>{H.konto.text}</H2>
        <Fliesstext>
          <p>Der Fehler: Der Fonds ist geprüft, aber das Geld daneben liegt auf einem Konto, das Zinsen zahlt.</p>
          <p>Hourani sagt zu Zinsen auf dem Konto: Das Sparbuch, das Festgeldkonto und das Tagesgeldkonto sind das Problem. Die Zinsen kommen aus dem Vertrag, und der Vertrag ist das Problematische.</p>
          <p>
            Bei {depotOhneZinsen} von {depotAnzahl} Depots läuft das Guthaben laut Anbieter ohne Zinsen. Welche das sind, zeigt der <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>.
          </p>
          <p>
            Wie du dein Konto umstellst, steht unter <TL to="/blog/girokonto-ohne-zinsen">Girokonto ohne Zinsen</TL>. Mehr zum Grundsatz steht unter <TL to="/blog/zinsen-im-islam">Zinsen im Islam</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.reinigen.id}>{H.reinigen.text}</H2>
        <Fliesstext>
          <p>Der Fehler: Du kaufst eine geprüfte Firma und lässt den unreinen Anteil der Erträge liegen.</p>
          <p>Hourani sagt: Haram-Einkünfte darf die Firma nicht behalten, sie müssen weggegeben werden. Tut die Firma es nicht, muss der Aktionär dieses Haram-Geld abführen.</p>
          <p>Du rechnest den Betrag selbst aus: unreine Einnahmen der Firma geteilt durch alle Aktien, mal deine Aktien.</p>
          <p>
            Den Weg, die Rechnung und den Rechner findest du unter <TL to="/blog/ertraege-reinigen">{beitragName("/blog/ertraege-reinigen")}</TL> und im <TL to="/bereinigungsrechner">Bereinigungsrechner</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.zakat.id}>{H.zakat.text}</H2>
        <Fliesstext>
          <p>Der Fehler: Du notierst den Stichtag nicht und zahlst die Zakat zu spät.</p>
          <p>Der Stichtag ist der Tag, an dem dein Vermögen den Nisab erreicht. Du notierst ihn in islamischer Zeitrechnung, denn das islamische Jahr ist circa elf Tage kürzer als das gregorianische.</p>
          <p>Vergeht ein Mondjahr, ist die Zakat Pflicht. Kein Gelehrter würde dich tadeln, wenn du sie zu früh bezahlst, sagt Hourani. Alle Gelehrten tadeln dich, wenn du sie zu spät bezahlst.</p>
          <p>
            Wie viel es wird, zeigt der <TL to="/zakat-rechner">Zakat Rechner</TL>. Die Grenze erklärt <TL to="/blog/nisab">{beitragName("/blog/nisab")}</TL>, die Aktien <TL to="/blog/zakat-auf-aktien-etf-krypto">Zakat auf Aktien, ETF und Krypto</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.bonus.id}>{H.bonus.text}</H2>
        <Fliesstext>
          <p>Der Fehler: Du nimmst den Bonus mit, den eine Bank fürs Einzahlen oder fürs Zahlen mit der Karte gibt.</p>
          <p>Hourani ordnet das unter Riba ein. Die Bedingung ist, dass du dir Bankgeld leistest, und dein Geld auf dem Konto ist ein Darlehen an die Bank.</p>
          <p>Er sagt: Wenn sie sagen, gib uns einen Kredit und wir geben dir ein Geschenk, ist das so, wie wenn sie sagen, gib uns einen Kredit und wir geben dir Zins. Das Urteil ist Allahu a'lam.</p>
          <p>Eine Prämie fürs Weiterempfehlen ist anders. Dort bekommst du etwas dafür, dass du Neukunden bringst. Hourani sagt: Das ist okay, wie eine Ja'ala.</p>
        </Fliesstext>
      </section>

      {/* Aufruf 3: Platz 1 des Depot-Vergleichs, direkt zum Partner. Danach kein Aufruf mehr (05-system Regel 15 c). */}
      <Base44Aufruf
        form="eins"
        titel={`Platz ${nr1.platz} von ${depotAnzahl} Depots: ${NR_EINS.name}`}
        satz={`${depotOhneZinsen} von ${depotAnzahl} Depots nutzt du laut Anbieter ohne Zinsen.`}
        knopfText={`Zu ${NR_EINS.name}`}
        ziel={NR_EINS.link!}
        partner
        logos={[NR_EINS_LOGO]}
        stelle="text-nr1"
      />

      <PartnerHinweis />

      <section id="faq">
        <H2 id={H.fragen.id}>{H.fragen.text}</H2>
        <FragenOffen fragen={FRAGEN} />
      </section>
    </Base44Seite>
  </main>
);

export default HaeufigeFehler;
