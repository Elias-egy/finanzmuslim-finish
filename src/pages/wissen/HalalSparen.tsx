import type { ReactNode } from "react";
import Seo from "@/components/Seo";
import { BIO, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE } from "@/components/blog/bausteine";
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
import { anlageBySlug } from "@/data/halalAnlagen";
import { kursFuerIsin, kursStand, renditeText } from "@/lib/kurse";
import { beitragName } from "@/data/wissenBeitraege";
import { quellenVon } from "@/data/beitragQuellen";
import { GiroBruecke } from "@/pages/blog/GiroBruecke";
import { GIRO_ENDE, GIRO_TOP3_RECHTS } from "@/pages/blog/aufrufEnde";
import { ANKER_GIRO, GIRO, giroAnzahl } from "@/pages/blog/bankDaten";
import { ANKER_VERGLEICH } from "@/data/ankertexte";

const QUELLEN_LISTE = quellenVon("halal-sparen");

/**
 * /blog/halal-sparen (GS1, Gameplan Nr. 8, 13.12.2026). Hauptwort „halal sparen“ (Semrush 20, Google-Vorschläge: halal sparkonto, halal sparbuch, halal sparplan).
 * Google-Test D27 (13.12.2026): „halal sparen“ und „halal investieren“ zeigen verschiedene Top 10 (sparen: derfinanzpaedagoge.de, akte-islam.de, senverse.de, TikTok;
 * investieren: inaia, alleaktien, tradersunion, halalwallet, zoya), darum bleibt „halal sparen“ hier und nicht auf /blog/halal-investieren.
 * Umgezogen von der Karte girokonto-ohne-zinsen: „sparkonto ohne zinsen“ (70), „sparen ohne zinsen“ (20); von /blog/halal-investieren der Satz „halal sparen ohne Sparbuch“.
 * „Ist Tagesgeld haram?“ („tagesgeld haram“, „tagesgeld halal“) bleibt auf /blog/girokonto-ohne-zinsen (D36); diese Seite verlinkt dorthin und schreibt die Fragen nicht als Überschrift.
 * Religiöse Aussagen nur zugeschrieben („Gelehrte nennen …“, Quelle im Register), kein eigenes Halal-Urteil. KT Bank: nur, was die Bank auf ihrer Produktseite schreibt (gelesen 13.12.2026).
 * Geldmarkt-ETF: nur die Bauart (justETF, 13.04.2026), kein Gelehrten-Urteil gefunden, darum nur „Zinsen im Kurs“ und kein Platz in der Liste.
 */

const PFAD = "/blog/halal-sparen";
const URL_VOLL = `${SITE}${PFAD}`;
const GOZ = "/blog/girokonto-ohne-zinsen";
const KT = "/blog/kt-bank-erfahrungen";
const BANK_SEITE = "/blog/islamische-bank-deutschland";
const EDEL = "/vergleich/edelmetalle";
const DEPOT = "/vergleich/depot";
const VEROEFFENTLICHT = { text: "13.12.2026", iso: "2026-12-13T09:00:00+01:00" };
const AKTUALISIERT = { text: "13.12.2026", iso: "2026-12-13T09:00:00+01:00" };
export { VEROEFFENTLICHT, AKTUALISIERT };

export const KT_BETEILIGUNGSKONTO = "https://www.kt-bank.de/privatkunden/sparen/beteiligungskonto/";
export const JUSTETF_GELDMARKT = "https://www.justetf.com/de/academy/tagesgeld-etf.html";
const NORIS_PLV = "https://www.norisbank.de/dam/norisbank/de/shared/pdf/Preis_und_Leistungsverzeichnis.pdf";
const ING_GIRO = "https://www.ing.de/girokonto/kundenservice/";
const TR_ZINSEN = "https://traderepublic.com/de-de/zinsen";

/* ------------------------------------------------------------------ */
/* Daten                                                               */
/* ------------------------------------------------------------------ */

const GOLD = anlageBySlug("invesco-physical-gold-etc")!;
const SUKUK = anlageBySlug("ishares-usd-sukuk-ucits-etf")!;
const WORLD = anlageBySlug("ishares-msci-world-islamic")!;
const BAUSTEINE = [
  { zeile: "Gold: Invesco Physical Gold ETC", a: GOLD },
  { zeile: "Sukuk-ETF: iShares USD Sukuk", a: SUKUK },
  { zeile: "Islamic ETF: iShares MSCI World Islamic", a: WORLD },
];
const rendite = (isin: string | undefined, key: "r1j" | "r5j") => {
  const k = isin ? kursFuerIsin(isin) : undefined;
  return renditeText(k?.[key]) ?? "keine Angabe";
};

/** Aussagen, die fest im Text stehen und nur gelten, solange die Daten sie tragen (Test halalSparen.test.tsx). */
export const DATEN_AUSSAGEN = {
  /** Platz 1 der Girokonten hat einen Partnerlink (Schluss, Karte rechts) */
  nrEinsMitLink: Boolean(GIRO_ENDE.anbieter.link),
  /** Die drei Bausteine der Tabelle haben Kosten und einen Kurs in den Daten */
  bausteineDa: BAUSTEINE.every(({ a }) => Boolean(a.kostenLabel) && a.isin !== undefined && kursFuerIsin(a.isin)?.r1j != null),
  /** Sukuk-ETF und Islamic ETF haben ein Gremium, das sie prüft */
  pruefer: Boolean(SUKUK.zertifizierer) && Boolean(WORLD.zertifizierer),
};

/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

export const TITEL = "Halal sparen 2026: wohin mit dem Geld ohne Tagesgeld und Sparbuch";
export const TITLE_TAG = "Halal sparen 2026: Notgroschen, Gold und ETFs ohne Zinsen";
export const META =
  "Halal sparen ohne Tagesgeld, Festgeld und Sparbuch: So legst du den Notgroschen ohne Zinsen an und wohin Gold, Sukuk-ETF und Islamic ETF für länger passen.";

const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  problem: { id: "tagesgeld-festgeld-sparbuch", text: "Was ist an Tagesgeld, Festgeld und Sparbuch das Problem?" },
  notgroschen: { id: "notgroschen-ohne-zinsen", text: "Wo parke ich meinen Notgroschen ohne Zinsen?" },
  sparkonto: { id: "halal-sparkonto", text: "Gibt es ein halal Sparkonto oder ein zinsfreies Sparbuch?" },
  alternative: { id: "tagesgeld-alternative", text: "Welche Tagesgeld Alternative gibt es für Muslime?" },
  gold: { id: "gold-als-ruecklage", text: "Ist Gold eine Rücklage ohne Zinsen?" },
  etf: { id: "sukuk-etf-islamic-etf", text: "Wohin mit Geld, das du lange nicht brauchst?" },
  geldmarkt: { id: "geldmarkt-etf", text: "Warum ist ein Geldmarkt-ETF kein Ersatz für Tagesgeld?" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zum Sparen ohne Zinsen" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.problem.id, titel: H.problem.text },
  { id: H.notgroschen.id, titel: H.notgroschen.text },
  { id: H.sparkonto.id, titel: H.sparkonto.text },
  { id: H.alternative.id, titel: H.alternative.text },
  { id: H.gold.id, titel: H.gold.text },
  { id: H.etf.id, titel: H.etf.text },
  { id: H.geldmarkt.id, titel: H.geldmarkt.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

const extern = (href: string, text: ReactNode) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {text}
  </a>
);

/** Wohin mit welchem Geld: nur Einordnung nach Zweck, kein Urteil über halal oder haram. */
const WEGE: { zweck: string; wohin: string; warum: string }[] = [
  { zweck: "Notgroschen", wohin: "Girokonto ohne Zinsen", warum: "Du brauchst ihn sofort, und er soll nicht wachsen, sondern da sein." },
  { zweck: "Geld für eine feste Zeit", wohin: "KT BeteiligungsKonto", warum: "Anteil am Gewinn statt Zins, nicht gesetzlich gesichert, Laufzeit 3 bis 36 Monate." },
  { zweck: "Rücklage über Jahre", wohin: "Gold", warum: "Gold zahlt keine Zinsen, der Kurs schwankt." },
  { zweck: "Geld, das du lange nicht brauchst", wohin: "Sukuk-ETF und Islamic ETF", warum: "Du beteiligst dich, statt Zinsen zu bekommen." },
  { zweck: "Geld parken wie auf dem Tagesgeld", wohin: "Geldmarkt-ETF: fällt weg", warum: "Die Zinsen stecken im Kurs." },
];

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

export const FRAGEN: Frage[] = [
  {
    frage: "Was ist ein halal Sparkonto?",
    antwort: [
      "Ein Sparkonto, auf dem du keinen Zins bekommst. Eine Bank, die ein Sparprodukt als islamrechtlich geprüft und zertifiziert beschreibt, ist die KT Bank mit dem BeteiligungsKonto.",
      "Das Urteil über das Wort halal bleibt bei den Gelehrten. Ich zeige nur, was die Bank auf ihrer Seite schreibt.",
    ],
  },
  {
    frage: "Gibt es ein zinsfreies Sparbuch?",
    antwort: [
      "Ein Sparbuch hat einen festen Zinssatz. Gelehrte nennen Konten mit festem Zinssatz klar haram.",
      "Am nächsten kommt dem Sparbuch ein Konto mit Anteil am Gewinn statt Zins, wie das BeteiligungsKonto der KT Bank. Es ist nicht gesetzlich gesichert.",
    ],
  },
  {
    frage: "Was mache ich mit Zinsen, die ich schon bekommen habe?",
    antwort: (
      <>
        Das Weggeben allein macht den Vertrag nicht in Ordnung. Wie du mit schon erhaltenen Zinsen vorgehst, steht unter{" "}
        <TL to="/blog/ertraege-reinigen">{beitragName("/blog/ertraege-reinigen")}</TL>.
      </>
    ),
  },
  {
    frage: "Ist Gold halal?",
    antwort: (
      <>
        Gold zahlt keine Zinsen. Wie Gelehrte Gold einordnen und welche Prüfer es für Gold-ETCs gibt, steht unter{" "}
        <TL to="/blog/halal-gold-kaufen">{beitragName("/blog/halal-gold-kaufen")}</TL>.
      </>
    ),
  },
  {
    frage: "Ist ein Sukuk-ETF halal?",
    antwort: (
      <>
        Der iShares USD Sukuk hat ein eigenes Gremium, das Sukuk Fund Panel mit dem Shariah-Board von Amanie Advisors. So steht es im Verkaufsprospekt von iShares. Was Sukuk sind, steht unter{" "}
        <TL to="/blog/sukuk">{beitragName("/blog/sukuk")}</TL>.
      </>
    ),
  },
  {
    frage: "Wie spare ich halal für meine Kinder?",
    antwort: (
      <>
        Für Kinder gibt es das Kinderdepot. Welche Depots dafür in Frage kommen, steht unter <TL to="/blog/kinderdepot">{beitragName("/blog/kinderdepot")}</TL>.
      </>
    ),
  },
  {
    frage: "Muss ich auf mein Erspartes Zakat zahlen?",
    antwort: (
      <>
        Ob Zakat fällig wird, hängt von der Grenze ab, dem Nisab. Rechne es mit dem <TL to="/zakat-rechner">Zakat Rechner</TL> aus. Alles zur Grenze steht unter{" "}
        <TL to="/blog/nisab">{beitragName("/blog/nisab")}</TL>.
      </>
    ),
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
    brotkrumenSchema({ rubrik: "Girokonto", rubrikZiel: GIRO, titel: TITEL, url: URL_VOLL, pfadName: "Blog" }),
    {
      "@type": "Person",
      "@id": `${SITE}/ueber-mich#elias`,
      name: "Elias El-Gendy",
      jobTitle: "Gründer von finanzmuslim",
      description: BIO,
      url: `${SITE}/ueber-mich`,
      image: `${SITE}/elias-el-gendy.webp`,
      worksFor: { "@id": `${SITE}/#organization` },
      knowsAbout: ["Halal sparen", "Islamic Finance", "Girokonto", "Riba", "Halal Investieren"],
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

const SCHLUSS = GIRO_ENDE.aufruf;
const NR_EINS = GIRO_ENDE.anbieter;
const NR_EINS_LOGO = GIRO_ENDE.logo;

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const HalalSparen = () => (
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
          rubrik="Girokonto"
          rubrikZiel={GIRO}
        />
      }
      inhalt={<Base44Inhalt eintraege={INHALT} immerKleben />}
      rechts={<Base44AufrufRechts {...GIRO_TOP3_RECHTS} />}
      schluss={<Base44Schluss {...SCHLUSS} anbieter={NR_EINS.name} logo={NR_EINS_LOGO} />}
    >
      <Fliesstext>
        {/* Hook (Elias SEO118-09): der Pain Point der Leser, kein Link, danach „Hier siehst du …“. */}
        <p data-hook="">Viele Muslime legen Geld zur Seite und merken erst später, dass das Konto dafür Zinsen zahlt. Hier siehst du, wo dein Erspartes ohne Zinsen liegt.</p>
        <p data-antwort-zuerst="">
          Halal sparen heißt: Tagesgeld, Festgeld und Sparbuch lässt du weg, weil sie Zinsen zahlen. Den Notgroschen hältst du auf einem Girokonto ohne Zinsen, Geld für länger legst du in Gold,
          Sukuk-ETF oder Islamic ETF an.
        </p>
        <p>
          Das Girokonto dafür findest du im <TL to={GIRO}>{ANKER_GIRO}</TL>. {giroAnzahl} Girokonten sind dort für Muslime verglichen.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            <li>
              <strong>Tagesgeld, Festgeld und Sparbuch:</strong> Gelehrte nennen Konten mit festem Zinssatz klar haram. Du lässt sie weg.
            </li>
            <li>
              <strong>Notgroschen:</strong> Er liegt auf einem Girokonto ohne Zinsen und ohne Dispo.
            </li>
            <li>
              <strong>Halal Sparkonto:</strong> Die KT Bank beschreibt ihr BeteiligungsKonto als islamrechtlich geprüft und zertifiziert. Es ist nicht gesetzlich gesichert.
            </li>
            <li>
              <strong>Gold:</strong> zahlt keine Zinsen, der Kurs schwankt.
            </li>
            <li>
              <strong>Für länger:</strong> Sukuk-ETF und Islamic ETF, bei denen du dich beteiligst, statt Zinsen zu bekommen.
            </li>
            <li>
              <strong>Geldmarkt-ETF:</strong> Kein Ersatz für Tagesgeld, denn die Zinsen stecken im Kurs.
            </li>
          </ul>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.problem.id}>{H.problem.text}</H2>
        <Fliesstext>
          <p>Alle drei zahlen dir einen festen Zinssatz auf dein Geld. Gelehrte nennen diese Konten deshalb klar haram.</p>
          <p>
            Ein Tagesgeldkonto eröffnest du nur wegen der Zinsen. Bei der Norisbank gibt es Zinsen nur auf dem {extern(NORIS_PLV, "Top-Zinskonto")}, bei der ING nur auf dem{" "}
            {extern(ING_GIRO, "Extra-Konto")}, bei Trade Republic erst, wenn du sie {extern(TR_ZINSEN, "in der App aktivierst")}.
          </p>
          <p>
            Die Zinsen wegzugeben ändert nichts am Vertrag. Warum das so ist und wie du ein Girokonto ohne Zinsen führst, steht unter <TL to={GOZ}>{beitragName(GOZ)}</TL>.
          </p>
          <p>
            Was Riba ist, steht unter <TL to="/blog/zinsen-im-islam">{beitragName("/blog/zinsen-im-islam")}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.notgroschen.id}>{H.notgroschen.text}</H2>
        <Fliesstext>
          <p>Auf deinem Girokonto, wenn es keine Zinsen zahlt. Der Notgroschen ist Geld, das du sofort brauchst, wenn etwas kaputtgeht. Er soll nicht wachsen, sondern da sein.</p>
          <p>Ein Tagesgeld dafür brauchst du nicht. Legt deine Bank eins nebenbei an, zahl dort nichts ein.</p>
        </Fliesstext>
        {/* Brücke zum Girokonto (SEO118-09): vom Zinsproblem des Themas zum eigenen Girokonto, danach „Entdecke meine Top 3“. Kein Name von Platz 1 in den Absätzen. */}
        <GiroBruecke>
          <p>Zinsen stecken nicht nur im Tagesgeld, sondern oft im eigenen Girokonto, etwa als Dispo oder auf einem Unterkonto.</p>
          <p>Die wenigsten Muslime wissen, dass sie tagtäglich mit Zinsen arbeiten, obwohl sie es mit einem kurzen Check und zehn Minuten Wechsel schon ändern können.</p>
        </GiroBruecke>
      </section>

      <section>
        <H2 id={H.sparkonto.id}>{H.sparkonto.text}</H2>
        <Fliesstext>
          <p>
            Sparen ohne Zinsen geht, aber ein Sparkonto ohne Zinsen, auf dem dein Geld einfach wächst, gibt es so nicht. Ohne Zins wächst Geld nur, wenn du dich an etwas beteiligst.
          </p>
          <p>
            Die KT Bank bietet dafür das {extern(KT_BETEILIGUNGSKONTO, "BeteiligungsKonto")}. Auf der Produktseite steht: „Islamrechtlich geprüft und zertifiziert.“ Du bekommst keinen Zins, sondern
            einen Anteil am erwirtschafteten Gewinn.
          </p>
          <p>
            Die Bank schreibt, dass die Höhe künftiger Renditen nicht garantiert werden kann. Das Konto unterliegt nicht der gesetzlichen Einlagensicherung. Los geht es ab 200 €, die Laufzeit
            reicht von 3 bis 36 Monaten.
          </p>
          <p>Als Konto für den Notgroschen taugt es darum nicht.</p>
          <p>
            Was Kunden über die KT Bank sagen, steht unter <TL to={KT}>{beitragName(KT)}</TL>.
          </p>
          <p>
            Wie sich eine islamische Bank von normalen Banken unterscheidet, steht unter <TL to={BANK_SEITE}>{beitragName(BANK_SEITE)}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.alternative.id}>{H.alternative.text}</H2>
        <Fliesstext>
          <p>Es kommt darauf an, wofür das Geld da ist. Die Tabelle ordnet den Zweck dem Weg zu.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Wofür"
            beschriftung="Wohin mit welchem Geld: Notgroschen, Geld für eine feste Zeit, Rücklage über Jahre, Geld für lange Zeit und Geldmarkt-ETF"
            spalten={["Wohin", "Warum"]}
            zeilen={WEGE.map((z) => ({ schluessel: z.zweck, merkmal: z.zweck, werte: [z.wohin, z.warum] }))}
          />
        </div>
      </section>

      <section>
        <H2 id={H.gold.id}>{H.gold.text}</H2>
        <Fliesstext>
          <p>Ja, Gold zahlt keine Zinsen. Es wächst auch nicht von selbst, du verdienst nur, wenn der Kurs steigt.</p>
          <p>Der Kurs kann gerade dann fallen, wenn du das Geld brauchst. Darum ist Gold eine Rücklage für Jahre und kein Notgroschen.</p>
          <p>
            Wie du Gold kaufst, steht unter <TL to="/blog/halal-gold-kaufen">{beitragName("/blog/halal-gold-kaufen")}</TL>.
          </p>
          <p>
            Wie ein Sparplan auf Gold geht, steht unter <TL to="/blog/goldsparplan">{beitragName("/blog/goldsparplan")}</TL>.
          </p>
          <p>
            Händler und Depots nebeneinander siehst du unter <TL to={EDEL}>{ANKER_VERGLEICH[EDEL]}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.etf.id}>{H.etf.text}</H2>
        <Fliesstext>
          <p>
            In einen Sukuk-ETF oder einen Islamic ETF. Beim Sukuk-ETF liegt dein Geld in Sukuk, beim Islamic ETF in Aktien, die vorher nach islamischen Regeln gefiltert wurden.
          </p>
          <p>
            Dem iShares USD Sukuk und dem iShares MSCI World Islamic hat iShares im {extern(WORLD.zertifikatLink ?? "", "Verkaufsprospekt")} je ein eigenes Gremium zugeordnet. Ein Islamic ETF
            kann im Jahr fallen. Die Tabelle zeigt es für jeden Baustein einzeln.
          </p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Baustein"
            beschriftung={`Gold, Sukuk-ETF und Islamic ETF: Kosten im Jahr, Wertänderung in Euro über 1 Jahr und 5 Jahre, Yahoo Finance, Stand ${kursStand}`}
            spalten={["Kosten im Jahr", "1 Jahr", "5 Jahre"]}
            zeilen={BAUSTEINE.map(({ zeile, a }) => ({
              schluessel: a.slug,
              merkmal: zeile,
              werte: [a.kostenLabel ?? "keine Angabe", rendite(a.isin, "r1j"), rendite(a.isin, "r5j")],
            }))}
            quelle={
              <>
                Kosten und Prüfer aus unserer <TL to="/halal-anlagen">Datenbank der Halal-Anlagen</TL>, Kurse in Euro von Yahoo Finance, Stand {kursStand}. Vergangene Wertänderung ist kein Versprechen.
              </>
            }
          />
        </div>
        <Fliesstext>
          <p>
            Welche Islamic ETFs es gibt, steht unter <TL to="/blog/halal-etf">{beitragName("/blog/halal-etf")}</TL>. Das Depot dafür findest du im{" "}
            <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.geldmarkt.id}>{H.geldmarkt.text}</H2>
        <Fliesstext>
          <p>
            Ein Geldmarkt-ETF besteht nach {extern(JUSTETF_GELDMARKT, "justETF")} aus sehr kurz laufenden Staatsanleihen oder anderen festverzinslichen Papieren. Die Zinsen sind im Kurs enthalten.
          </p>
          <p>Er verdient also an Zinsen, nur im Kurs statt auf dem Konto. Als Muslim meidest du Zinsen, darum zeige ich ihn hier nicht als Ersatz.</p>
          <p>Ein Urteil von Gelehrten zu Geldmarkt-ETFs habe ich nicht gefunden.</p>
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

export { PFAD };
export default HalalSparen;
