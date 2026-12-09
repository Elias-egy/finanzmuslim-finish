import Seo from "@/components/Seo";
import { BIO, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE } from "@/components/blog/bausteine";
import {
  Fliesstext,
  FragenOffen,
  H2,
  H3,
  MATCH_ZIEL,
  RuhigeTabelle,
  TOP3_ZIEL,
  brotkrumenSchema,
  faqSchema,
  topDrei,
  type Frage,
  Quellen,
  quellenZitate,
} from "@/components/blog/bausteine2";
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
import { TITELBILD_F_JPG } from "@/data/titelbilder";
import { anlageVon, etfListe } from "@/data/halalEtfListe";
import { anzahl, depotAnzahl, depotOhneZinsen, vorteile } from "@/data/depotRatgeber";
import { IlluHebel } from "@/components/illu";
import { beitragName } from "@/data/wissenBeitraege";
import { quellenVon } from "@/data/beitragQuellen";
import { DepotBruecke } from "@/pages/blog/GiroBruecke";
import { DEPOT_TOP3_RECHTS, PLATZ_EINS_GRUND_DEPOT } from "@/pages/blog/aufrufEnde";

/**
 * Quellen unter der Adresse (beitragQuellen.ts ist nach dem Adress-Slug geschlüsselt, quellenAbschnitt.test). Der Schlüssel im Register wissenBeitraege.ts
 * und in werbung.ts bleibt „trading-forex-cfd“ mit `pfad` /blog/ist-trading-haram (wie die Versicherung, SEO69).
 */
const QUELLEN_LISTE = quellenVon("ist-trading-haram");

/**
 * /blog/ist-trading-haram, Erklärer „Ist Trading haram?“ im neuen Design (Nacht SEO107, 06.12.2026, Bau-Helfer W3, Bauliste L27),
 * Ausbau SEO118 Runde 10 Paket T (09.12.2026, Plan Vault data/seo/seo118/trading-halal-pruefung.md Abschnitt 5).
 * Art 3.4 nach data/seo/nacht-2026-12-06/05-system.md (Abschnitt 3.4 und 4): Antwort zuerst, Kurz gesagt mit der ersten Tabelle, drei Blöcke
 * (Top 3, Selbsttest, Platz 1), Frage-H2 in der Denkordnung des Lesers, FAQ, Karte rechts, Schluss zur Nr. 1.
 *
 * Adresse: Hauptwort „ist trading haram“ (Semrush 140, Ahrefs 200) in Adresse, Title und H1 wortgleich (Skill seo-beitrag Schritt 4, Register J7,
 * Guide D49, SEITENKARTE Z. 106). Die alte Adresse /blog/trading-forex-cfd und /wissen/trading-forex-cfd leiten direkt hierher (routen.ts).
 * Title-Tag und H1 bleiben (paket1Titel.test). Kein Partnerausbau für Trading (Bauliste: Trader-Fragen führen zu CFD-Brokern, kein Partnerweg); der
 * Weg des Lesers geht zum Depot ohne Hebel (/vergleich/depot), Platz 1 aus topDrei(). Kein CFD- oder Forex-Broker genannt oder verlinkt
 * (memory nichts-bauen-was-haram-voraussetzt). Krypto-Trading gehört /blog/ist-bitcoin-halal (nur Link).
 *
 * Halal-Aussagen nur mit Fundstelle im Code (Sheikh Ibrahim Hourani, ilmCast; im sichtbaren Text nur „Gelehrte“, Name unten in den Quellen,
 * memory hourani-sparsam-keine-folgen-minuten): Ep. 17 (forex-trading.md) 00:10:10 Hebel als Darlehen, 00:15:37 Forex haram, 00:16:02 Hebel
 * einstimmig haram, 00:18:13 bis 00:18:27 CFDs haram, 00:18:36 Short-Sales haram, 00:18:39 Futures haram (Geld ist Riba-Ware, keine Übergabe),
 * 00:22:13 islamisches Konto, 00:25:01 Geldwechsel von Hand zu Hand; Ep. 18 (aktien.md, maisir-gluecksspiel.md) 00:26:26 Suchtverhalten wie im
 * Casino, 00:27:10 Aktienkauf nicht das Urteil von Glücksspiel, 01:15:04 Derivate einstimmig haram, 01:15:26 Options als Recht zu kaufen,
 * 01:18:56 Margin haram, 01:19:12 bis 01:20:07 Wetten auf fallende Kurse; Ep. 15 (gold-silber.md) 00:58:04 Handel mit Gold erlaubt, 01:02:15 bis
 * 01:02:19 von Hand zu Hand ohne Zeitverzögerung, 01:39:21 bis 01:40:15 Goldpapiere nur mit Zertifikat. Gremium: International Islamic Fiqh Academy,
 * Resolution No. 63 (1/7), Jeddah 1992 (QUELLEN.iifa). Begleitdatei: Vault data/seo/seo118/r10t/trading-neu.txt.belege.md.
 * Hebelgrenze und Verlustquote: ESMA, siehe QUELLEN.
 */

const PFAD = "/blog/ist-trading-haram";
const URL_VOLL = `${SITE}${PFAD}`;
const DEPOT = "/vergleich/depot";
const EDELMETALLE = "/vergleich/edelmetalle";
const VEROEFFENTLICHT = { text: "05.09.2026", iso: "2026-09-05T09:00:00+02:00" };
const AKTUALISIERT = { text: "09.12.2026", iso: "2026-12-09T09:00:00+01:00" };
const RECHTSHINWEIS =
  "Angaben zu Hebelgrenzen und Veröffentlichungspflichten beziehen sich auf die Regulierung für Privatanleger in der EU und können sich ändern.";

const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

/* ------------------------------------------------------------------ */
/* Daten und Quellen                                                   */
/* ------------------------------------------------------------------ */

const must = <T,>(x: T | null | undefined, was: string): T => {
  if (x == null) throw new Error(`Daten fehlen: ${was}`);
  return x;
};
const pz = (n: number) => `${n.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} %`;

/** Günstigster Halal ETF auf Aktien der Liste von /blog/halal-etf: das Beispiel im Abschnitt „Halal Trading“. */
const ETFS = etfListe.filter((e) => anlageVon(e.isin).kategorie === "aktien").sort((a, b) => anlageVon(a.isin).kosten - anlageVon(b.isin).kosten);
const guenstigster = ETFS[0];
const guenstigsterKosten = anlageVon(guenstigster.isin).kosten;

const nr1 = topDrei()[0];
const NR_EINS = nr1.anbieter;
const NR_EINS_LOGO = { id: NR_EINS.id, name: NR_EINS.name, domain: NR_EINS.domain };
const nrEinsEtf = must(anzahl(NR_EINS, "halalEtfsFonds"), "Halal ETFs der Nr. 1");
/** „ETF-Sparplan ab 5€, kostenlos“ aus dem Depot-Vergleich wird „5 €“. Ohne Sparrate in den Daten kein Satz. */
const nrEinsSparplanAb = (() => {
  const t = vorteile(NR_EINS).find((v) => v.text.startsWith("ETF-Sparplan ab"))?.text ?? "";
  const m = /ab ([\d.,]+)\s?€/.exec(t);
  return m ? `${m[1]} €` : null;
})();

/** Fremde Zahlen und Gremien mit Fundstelle. */
const QUELLEN = {
  /** ESMA, Pressemitteilung vom 27.03.2018: Hebelgrenze 30:1 für große Währungspaare, Risikohinweis mit dem Anteil verlustreicher Privatkonten (abgerufen 06.12.2026) */
  esma: "https://www.esma.europa.eu/press-news/esma-news/esma-agrees-prohibit-binary-options-and-restrict-cfds-protect-retail-investors",
  hebelGrenze: "30:1",
  /** ESMA, gleiche Pressemitteilung: „74-89% of retail accounts typically lose money on their investments“ (abgerufen 09.12.2026, SEO118: kein CFD-Broker als Quelle) */
  esmaVerlust: "74 bis 89 Prozent",
  /**
   * International Islamic Fiqh Academy, Resolution No. 63 (1/7) „Financial Markets (Shares, Options, Commodities, and Credit Cards)“, 7. Sitzung,
   * Jeddah, 9. bis 14. Mai 1992 (abgerufen 09.12.2026). First 7.1: „It is not permissible to purchase a share with an interest-based loan offered to
   * the purchaser by the broker …“; First 7.2: „It is also not permissible to sell a share that the seller does not possess …“; Second 2 und 3
   * (Optionen): „… the contract is not permissible, according to Shariah.“ und „Since these contracts are initially not permissible, neither is their
   * trading.“; Third 1 (Termingeschäfte mit späterer Lieferung und Zahlung): „This type of contract is the most prevalent in the commodity markets and
   * it is essentially not permissible by Shariah.“; Third 2: „Purchase and sale of currencies are not permissible through the third and fourth modes.“
   */
  iifa: "https://iifa-aifi.org/en/32438.html",
};

/** Aussagen, die fest im Text stehen und nur gelten, solange die Daten sie tragen (Test tradingForexCfd.test.tsx). */
export const DATEN_AUSSAGEN = {
  /** Die Nr. 1 des Depot-Vergleichs hat Partnerlink (Block 3, Karte rechts, Schluss) */
  nrEinsMitLink: Boolean(NR_EINS.link),
  /** Antwortsatz, Halal Trading und Block 3: „ohne Zinsen aufs Guthaben“ nur, wenn der Depot-Vergleich das für die Nr. 1 so führt */
  nrEinsOhneZinsen: NR_EINS.werte.zinsfreiAbStart === "gut",
  /** Halal Trading: Sparplan der Nr. 1 ab einem Betrag aus den Daten */
  nrEinsSparplan: nrEinsSparplanAb !== null,
  /** Der günstigste Halal ETF steht im Abschnitt „Halal Trading“ mit seinen Kosten */
  etfMitKosten: ETFS.length > 0 && guenstigsterKosten > 0,
};

/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

/** Title-Tag und H1: Hauptwort „ist trading haram“ vorn, wortgleich mit der Adresse (B14 Paket 1, paket1Titel.test, J7). */
export const TITLE_TAG = "Ist Trading haram? Daytrading, Forex und CFDs im Islam";
export const TITEL = "Ist Trading haram? Daytrading, Forex und CFDs";
export const META =
  "Ist Trading haram? Warum Forex und CFDs wie eine Wette funktionieren und nicht wie Handel, was ein islamisches Konto ändert und was du stattdessen tun kannst.";

/*
 * Überschriften: Fragen der Leute wortgleich (Plan Schritt 5, Secondary-Box): „ist hebel trading haram“, „ist futures trading haram“,
 * „sind optionen haram“ (halal optionen), „ist gold trading haram“ (Google-Vorschläge 09.12.2026), „halal trading“ (Semrush 30), „leerverkauf haram“.
 * Ids der alten Überschriften bleiben, damit Anker von außen weiter treffen.
 */
const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  haram: { id: "ist-trading-haram", text: "Ist Trading haram?" },
  leerverkauf: { id: "leerverkauf", text: "Sind Leerverkäufe haram?" },
  forex: { id: "forex-halal", text: "Ist Forex halal?" },
  wechsel: { id: "geldwechsel", text: "Ist Geldwechseln auch verboten?" },
  hebel: { id: "hebel", text: "Ist Hebel-Trading haram?" },
  cfd: { id: "cfd-haram", text: "Sind CFDs haram?" },
  futures: { id: "futures", text: "Ist Futures-Trading haram?" },
  optionen: { id: "optionen", text: "Sind Optionen haram?" },
  gold: { id: "gold-trading", text: "Ist Gold-Trading haram?" },
  wette: { id: "wette", text: "Warum ist Trading eine Wette und kein Handel?" },
  konto: { id: "islamisches-konto", text: "Was ist ein islamisches Trading-Konto?" },
  zahlen: { id: "verlierer", text: "Wie viele Trader verlieren Geld?" },
  daytrading: { id: "daytrading", text: "Ist Daytrading haram?" },
  traden: { id: "wo-traden", text: "Halal Trading: Wo kann ich als Muslim traden?" },
  besser: { id: "stattdessen", text: "Was kannst du stattdessen tun?" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zu Trading im Islam" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.haram.id, titel: H.haram.text },
  { id: H.leerverkauf.id, titel: H.leerverkauf.text, tief: true },
  { id: H.forex.id, titel: H.forex.text },
  { id: H.wechsel.id, titel: H.wechsel.text, tief: true },
  { id: H.hebel.id, titel: H.hebel.text },
  { id: H.cfd.id, titel: H.cfd.text },
  { id: H.futures.id, titel: H.futures.text },
  { id: H.optionen.id, titel: H.optionen.text, tief: true },
  { id: H.gold.id, titel: H.gold.text },
  { id: H.wette.id, titel: H.wette.text },
  { id: H.konto.id, titel: H.konto.text },
  { id: H.zahlen.id, titel: H.zahlen.text },
  { id: H.daytrading.id, titel: H.daytrading.text },
  { id: H.traden.id, titel: H.traden.text },
  { id: H.besser.id, titel: H.besser.text, tief: true },
  { id: H.fragen.id, titel: H.fragen.text },
];

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

const FRAGEN: Frage[] = [
  {
    // SEO118 R10: Google-Vorschlag „ist trading halal oder haram“, Nebenwort „ist trading halal“ (Ahrefs 20); ersetzt die FAQ „Ist Trading haram?“, die als H2 steht.
    // Fundstellen: Ep. 17 00:15:37, 00:16:02, 00:18:13 bis 00:18:39; Ep. 18 01:15:04 (Derivate); Ep. 18 00:27:10 (Aktienkauf kein Glücksspiel).
    frage: "Ist Trading halal oder haram?",
    antwort: [
      "Haram, sobald Hebel, Leerverkäufe, Futures, Optionen, CFDs oder Forex dabei sind. So sehen es Gelehrte.",
      <>
        Ist Trading halal, wenn du nur echte Aktien ohne Hebel kaufst? Der Kauf selbst ist nach Gelehrten kein Glücksspiel. Ob die einzelne Firma passt, steht unter{" "}
        <TL to="/blog/sind-aktien-haram">{beitragName("/blog/sind-aktien-haram")}</TL>.
      </>,
    ],
  },
  {
    // SEO118 R10: KI-Frage „darf man als Muslim traden“ (Plan Box Nr. 16), Antwort wie der Abschnitt „Halal Trading“.
    frage: "Darf man als Muslim traden?",
    antwort: [
      "Mit Hebel, CFDs, Futures, Optionen, Leerverkäufen oder Forex nach Gelehrten nicht.",
      `Was bleibt, ist der Kauf echter Aktien und Halal ETFs ohne Hebel, in einem Depot ohne Zinsen aufs Guthaben. Mein Platz 1 dafür unter ${depotAnzahl} Depots ist ${NR_EINS.name}.`,
    ],
  },
  {
    // SEO118 R10: Wortlaut gedreht auf den Google-Vorschlag „ist forex trading haram“ (vorher „Ist Forex-Trading halal?“). Fundstelle Ep. 17 00:15:37.
    frage: "Ist Forex-Trading haram?",
    antwort: [
      "Ja, nach verbreiteter Auffassung. Es werden keine Währungen übergeben, sondern Kursverhältnisse gehandelt, und rentabel wird das erst durch den Hebel, also ein Darlehen des Brokers.",
      "Dazu kommen Leerverkäufe, Termingeschäfte und CFDs, die jeweils eigene Probleme haben. Gelehrte, die sich damit befasst haben, beschreiben das gesamte Konstrukt als Wette, nicht als Handel.",
    ],
  },
  {
    frage: "Ist Geldwechseln auch verboten?",
    antwort: [
      "Nein. Der echte Währungstausch von Hand zu Hand, bei dem beide Seiten sofort übergeben, heißt Sarf und ist erlaubt.",
      "Genau mit dieser Ähnlichkeit wird für Forex geworben, obwohl beim Trading nie eine Währung den Besitzer wechselt.",
    ],
  },
  {
    // SEO117 R4: Frage wortgleich aus Googles „Ähnliche Fragen“ (Funnel-Landkarte Abschnitt 4), vorher „Warum ist der Hebel ein Problem?“.
    // Fundstelle: Hourani Ep. 17, 00:16:02 („Das mit dem Hebel ist mit Einstimmigkeit der Gelehrten haram, den Hebel zu benutzen.“).
    frage: "Ist Traden mit Hebeln haram?",
    antwort: [
      "Ja, die Nutzung des Hebels beschreiben Gelehrte als einstimmig unzulässig. Der Hebel ist ein Kredit: Der Broker leiht dir Geld, damit du ein Vielfaches deines Einsatzes bewegen kannst.",
      "Er verdient daran über Gebühren und Finanzierungskosten. Zudem wäre das Geschäft ohne ihn für Privatleute gar nicht rentabel.",
    ],
  },
  {
    frage: "Sind CFDs haram?",
    antwort: [
      "Nach verbreiteter Auffassung ja. Bei einem CFD wird nichts gekauft und nichts geliefert, du vereinbarst mit dem Broker lediglich, dass die Kursdifferenz ausgeglichen wird.",
      "Das ist eine Wette in Vertragsform, und Gelehrte ordnen sie entsprechend ein.",
    ],
  },
  {
    frage: "Was ist ein islamisches Trading-Konto?",
    antwort: [
      "Ein Konto, bei dem der Broker die Swap-Gebühr streicht, also den Zinsausgleich für über Nacht gehaltene Positionen. Auf Englisch heißt es Swap Free Account.",
      "Alles andere bleibt: Hebel, Leerverkäufe, CFDs und die Wettstruktur. Einen kleinen Teil zu ändern macht das Geschäft nicht islamisch.",
    ],
  },
  /*
   * SEO118 R11 A5: KI-Frage „welche broker bieten scharia-konforme konten auch für gold und indizes an?“ (ai-visibility.md Abschnitt 4), Wortlaut nah, Großschreibung frei.
   * Fundstellen: islamisches Konto streicht nur den Swap, Ep. 17 00:22:13 (forex-trading.md „ich mache diese Swap-Gebühren weg“); CFDs Ep. 17 00:18:13 bis 00:18:35 („Und die sind auch haram, ganz klar.“ bei 00:18:32),
   * Hebel Ep. 17 00:16:02 (wie Tabellenzeile „CFDs und Hebelprodukte“, Begleitdatei r10t); Goldpapiere nur mit Zertifikat Ep. 15 01:39:21 bis 01:40:15. Weg ins Depot mit
   * Platz 1 aus topDrei() (wie „Darf man als Muslim traden?“). Kein CFD- oder Forex-Broker genannt oder verlinkt (memory nichts-bauen-was-haram-voraussetzt).
   */
  {
    frage: "Welche Broker bieten scharia-konforme Konten für Gold und Indizes an?",
    antwort: [
      "Ein islamisches Konto beim CFD- oder Forex-Broker streicht nur die Swap-Gebühr, das Geschäft bleibt gleich. Gold und Indizes handelst du dort als CFD mit Hebel, und beides nennen Gelehrte haram.",
      `Gold-ETCs mit Shariah-Zertifikat und Halal ETFs auf islamische Indizes kaufst du ohne Hebel im Depot. Mein Platz 1 dafür unter ${depotAnzahl} Depots ist ${NR_EINS.name}.`,
      <>
        Alle Depots stehen in <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>, die Gold-ETCs in <TL to={EDELMETALLE}>{ANKER_VERGLEICH[EDELMETALLE]}</TL>.
      </>,
    ],
  },
  {
    frage: "Macht eine gute Strategie das Trading erlaubt?",
    antwort: [
      "Nein. Auch Poker lässt sich strategisch spielen und bleibt Glücksspiel.",
      "Eine Strategie verbessert nur die Chancen innerhalb der Wette, sie ändert nicht die Struktur: Es entsteht kein neues Geld, dein Gewinn ist der Verlust eines anderen.",
    ],
  },
  /*
   * Prüfung SEO118 R10 A (D36): Die FAQ „Ist es haram, mit Aktien zu handeln?“ (SEO117 R4) ist weg. Dieselbe Frage steht seit R10 als H2
   * „Ist Aktienhandel haram?“ auf /blog/sind-aktien-haram (Nebenwort „aktienhandel haram“ jener Karte); der Satz „kein Glücksspiel“ steht hier
   * schon in „Ist Trading halal oder haram?“.
   */
  {
    frage: "Wie viele Trader verlieren tatsächlich Geld?",
    antwort: [
      <>
        Die europäische Wertpapieraufsicht hat die Konten von Privatanlegern in mehreren EU-Ländern ausgewertet: {QUELLEN.esmaVerlust} der Konten verlieren beim CFD-Handel typischerweise Geld, nachzulesen bei der{" "}
        <a href={QUELLEN.esma} rel="noopener">
          ESMA
        </a>
        .
      </>,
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
      knowsAbout: ["Trading", "Forex", "Halal Aktien", "Islamic Finance", "Riba"],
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
  titel: `Dein erstes Halal-Depot ohne Zinsen aufs Guthaben: mein Platz 1 unter ${depotAnzahl} Depots`,
  knopfText: "Ich möchte starten",
  ziel: NR_EINS.link!,
  partner: true,
  // SEO118-09: der Schluss erklärt, warum Platz 1 Platz 1 ist, bevor der Knopf zu ihm führt.
  grund: PLATZ_EINS_GRUND_DEPOT,
};

const IIFA_LINK = (
  <a href={QUELLEN.iifa} rel="noopener">
    Internationale Islamische Fiqh-Akademie
  </a>
);

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const TradingForexCfd = () => (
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
      rechts={<Base44AufrufRechts {...DEPOT_TOP3_RECHTS} />}
      schluss={<Base44Schluss {...SCHLUSS} anbieter={NR_EINS.name} logo={NR_EINS_LOGO} />}
      fuss={<p className="max-w-[760px] text-[13px] leading-relaxed text-muted-foreground">{RECHTSHINWEIS}</p>}
    >
      <Fliesstext>
        {/* Hook (Elias SEO118-09): der Pain Point der Leser, kein Link, danach „Hier siehst du …“. */}
        <p data-hook="">
          Viele Muslime wollen aus wenig Geld mehr machen und fragen sich, ob Trading dafür erlaubt ist. Hier siehst du, was beim Trading wegfällt und welcher Weg bleibt.
        </p>
        {/* SEO118 R10: Satz 2 nennt den Weg mit Namen aus den Daten (Elias SEO117-27: „ganz klar auf S-Broker führt“), Platz 1 aus topDrei(). */}
        <p data-antwort-zuerst="">
          Ist Trading haram? Mit Hebel, CFDs, Leerverkäufen, Futures und Forex ja, Gelehrte nennen das eine Wette. Echte Aktien und ETFs ohne Hebel kaufst du
          im Depot: Mein Platz 1 unter {depotAnzahl} Depots ist {NR_EINS.name}, ohne Zinsen aufs Guthaben.
        </p>
        <p>
          Es sieht aus wie Handel, funktioniert aber wie eine Wette. Welche Depots Aktien und ETFs ohne Hebel führen und ohne Zinsen aufs Guthaben nutzbar sind, zeigt dir der Vergleich:{" "}
          <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            <li>
              <strong>Geldwechsel von Hand zu Hand ist erlaubt.</strong> Beim Trading wechselt nie eine Währung den Besitzer.
            </li>
            <li>
              <strong>Der Hebel ist ein Darlehen des Brokers.</strong> Ohne ihn wäre das Geschäft für Privatleute nicht rentabel.
            </li>
            <li>
              <strong>Short, Futures und CFDs haben jeweils ein eigenes Problem:</strong> fremdes Verkaufen, verschobene Übergabe, reine Wette.
            </li>
            <li>
              <strong>Es entsteht kein neues Geld.</strong> Dein Gewinn ist der Verlust eines anderen, und daran ändert keine Strategie etwas.
            </li>
            <li>
              <strong>Ein islamisches Konto streicht nur die Swap-Gebühr.</strong> Alles andere bleibt, wie es war.
            </li>
            {/* SEO118 R10: Ep. 18 00:27:10 „ich sage nicht, dass es das Urteil von Glücksspiel hat“ (Aktienkauf). */}
            <li>
              <strong>Echte Aktien ohne Hebel zu kaufen ist nach Gelehrten kein Glücksspiel.</strong> Ob die einzelne Firma passt, ist eine eigene Frage.
            </li>
          </ul>
          <p>So ordnen sich die Fälle ein:</p>
        </Fliesstext>
        {/*
         * SEO118 R10: erste echte Tabelle direkt nach Kurz gesagt (Guide D50, D58, STATION Schritt 10), Etiketten nach STATION SEO48-04. Fundstelle je Zeile:
         * wechsel Ep. 17 00:25:01 („ein von Hand zu Hand Geschäft.“); aktien Ep. 18 00:27:10; gold Ep. 15 00:58:04 („Handeln mit Gold ist erlaubt.“) und
         * 01:02:15 bis 01:02:19 („von Hand zu Hand ohne Zeitverzögerung“); daytrading Ep. 18 00:26:26 („krasses Suchtverhalten, als ob sie ins Casino gehen“)
         * und 00:27:10 („sehr, sehr fragwürdig“); hebel Ep. 17 00:16:02, Ep. 18 01:18:56, IIFA 63 First 7.1; cfd Ep. 17 00:18:13 bis 00:18:27; forex
         * Ep. 17 00:15:37, IIFA 63 Third 2; futures Ep. 17 00:18:39, IIFA 63 Third 1; optionen Ep. 18 01:15:04, IIFA 63 Second 2 und 3; leerverkauf
         * Ep. 17 00:18:36, Ep. 18 01:20:07, IIFA 63 First 7.2. Keine Blog-Links über dem ersten Anbieter-Kasten (Regelbuch, SEO54).
         */}
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Fall"
            beschriftung="Was beim Trading erlaubt ist und was wegfällt, mit Einordnung und Grund"
            spalten={["Einordnung", "Warum"]}
            zeilen={[
              { schluessel: "wechsel", merkmal: "Geld wechseln im Urlaub oder bei der Bank", werte: ["klar erlaubt", "Ein Tausch von Hand zu Hand, beide Seiten sofort. Das ist Sarf."] },
              { schluessel: "aktien", merkmal: "Aktien und Halal ETFs kaufen und halten", werte: ["geht mit Prüfung", "Du wirst Miteigentümer. Ob die einzelne Firma passt, wird gesondert geprüft."] },
              { schluessel: "gold", merkmal: "Gold kaufen und verkaufen", werte: ["geht mit Prüfung", "Erlaubt, wenn beide Seiten sofort übergeben, von Hand zu Hand."] },
              {
                schluessel: "daytrading",
                merkmal: "Daytrading mit echten Aktien, ohne Hebel",
                werte: ["Gelehrte warnen", "Der Kauf selbst ist nach Gelehrten kein Glücksspiel, das Verhalten am Chart nennen sie aber sehr fragwürdig."],
              },
              { schluessel: "hebel", merkmal: "Hebel und Margin", werte: ["fällt weg", "Ein Darlehen des Brokers. Gelehrte nennen es einstimmig haram."] },
              { schluessel: "cfd", merkmal: "CFDs und Hebelprodukte auf Aktien, Gold oder Krypto", werte: ["fällt weg", "Eine Wette auf die Kursdifferenz, gekauft wird nichts."] },
              { schluessel: "forex", merkmal: "Forex-Trading", werte: ["fällt weg", "Gehandelt werden Kursverhältnisse mit Hebel, keine Währung wechselt den Besitzer."] },
              { schluessel: "futures", merkmal: "Futures", werte: ["fällt weg", "Kauf auf später: Bei Geld fehlt die sofortige Übergabe."] },
              { schluessel: "optionen", merkmal: "Optionen", werte: ["fällt weg", "Du kaufst nur ein Recht, keine Ware."] },
              { schluessel: "leerverkauf", merkmal: "Leerverkauf, Wetten auf fallende Kurse", werte: ["fällt weg", "Du verkaufst Aktien, die dir nicht gehören."] },
            ]}
          />
        </div>
      </section>

      <Base44Aufruf erster form="top3" titel={`Meine Top 3 Halal-Depots aus ${depotAnzahl}`} knopfText="Zu meiner Top 3" ziel={TOP3_ZIEL} stelle="text-vorn" />

      <section>
        <H2 id={H.haram.id}>{H.haram.text}</H2>
        <Fliesstext>
          <p>Nach verbreiteter Auffassung ja. Trading ist kein einzelnes Geschäft, sondern ein Baukasten. Jedes Stück darin hat sein eigenes Problem, und keines davon lässt sich einfach weglassen.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Baustein"
            beschriftung="Die vier Bausteine des Tradings mit dem, was sie sind, und dem, woran sie scheitern"
            spalten={["Was es ist", "Woran es scheitert"]}
            zeilen={[
              { schluessel: "hebel", merkmal: "Hebel", werte: ["Ein Darlehen des Brokers, mit dem du ein Vielfaches bewegst", "Geld gegen mehr Geld, also Riba"] },
              {
                schluessel: "short",
                merkmal: "Short Selling",
                werte: ["Du verkaufst etwas, das du dir geliehen hast, und hoffst auf fallende Kurse", "Verkauf einer Sache, die dir nicht gehört, dazu eine Gebühr für die Leihe"],
              },
              {
                schluessel: "futures",
                merkmal: "Futures und Forwards",
                werte: ["Ein Vertrag, in Zukunft zu einem festen Kurs zu kaufen", "Bei Geld gegen Geld muss beides sofort übergeben werden"],
              },
              {
                schluessel: "cfd",
                merkmal: "CFDs",
                werte: ["Eine Wette auf die Kursdifferenz, ohne dass irgendetwas gekauft wird", "Reine Spekulation, es wechselt nie etwas den Besitzer"],
              },
            ]}
          />
        </div>
        <Fliesstext>
          <p>Gelehrte, die sich damit befasst haben, beschreiben das gesamte Konstrukt als Wette, nicht als Handel.</p>
          <p>
            Bei Geld gilt eine zusätzliche Regel, die viele nicht kennen: Geld gehört zu den Waren, bei denen ein Tausch nur Zug um Zug erlaubt ist.
          </p>
          <p>Ein Vertrag, der einen Währungskauf in die Zukunft verschiebt, ist deshalb auch dann problematisch, wenn niemand einen Zins nennt.</p>
        </Fliesstext>
        {/*
         * SEO118 R10, H3 neu (Nebenwort „leerverkauf haram“). Fundstellen: Ep. 17 00:18:36 „ja, die Short-Sales sind haram“, Begründung „du leihst dir etwas und
         * musst für das Leihen etwas zurückgeben“; Ep. 18 01:19:12 bis 01:20:07 (Wetten auf den Fall, „die eigentlichen Aktionäre haben alles verloren“,
         * „einfach nur Glücksspiel“); IIFA 63 First 7.2.
         */}
        <H3 id={H.leerverkauf.id}>{H.leerverkauf.text}</H3>
        <Fliesstext>
          <p>Ja, nach Gelehrten. Beim Leerverkauf leihst du dir Aktien gegen eine Gebühr, verkaufst sie und hoffst, sie später billiger zurückzukaufen.</p>
          <p>Du verkaufst also etwas, das dir nicht gehört. Auch die {IIFA_LINK} hält in ihrem Beschluss Nr. 63 fest: Eine Aktie, die du nicht besitzt, darfst du nicht verkaufen.</p>
          <p>Gelehrte nennen die Wette auf fallende Kurse Glücksspiel. Du verdienst daran, dass die Aktie fällt und die eigentlichen Aktionäre verlieren.</p>
        </Fliesstext>
      </section>

      <Base44Aufruf form="match" titel={selbsttestTitel("depot", depotAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL} stelle="text-kurz" />

      <section>
        <H2 id={H.forex.id}>{H.forex.text}</H2>
        <Fliesstext>
          <p>Nach verbreiteter Auffassung nicht. Forex heißt Währungstausch, und das klingt nach Geldwechsel. Es sind aber zwei Dinge, die nur denselben Namen tragen.</p>
          <p>
            Du besitzt keine Währung und kommst nur mit dem Geld heraus, mit dem du hineingegangen bist. Gehandelt werden <strong>Währungspaare</strong>, also Kursverhältnisse. Nicht Geld.
          </p>
          <ol>
            <li>
              <strong>Du kommst nicht selbst in den Markt.</strong> Der Devisenmarkt ist der größte digitale Markt der Welt, und darin handeln Banken und Staaten. Privatleute brauchen einen Broker als
              Türöffner.
            </li>
            <li>
              <strong>Die Schwankungen sind winzig.</strong> Ein Kurs bewegt sich am Tag um Bruchteile eines Prozents. Mit eigenem Geld ist damit fast nichts zu verdienen.
            </li>
            <li>
              <strong>Deshalb kommt der Hebel.</strong> Damit sich das lohnt, leiht dir der Broker Geld und du handelst mit einem Vielfachen deines Einsatzes.
            </li>
          </ol>
        </Fliesstext>
        <H3 id={H.wechsel.id}>{H.wechsel.text}</H3>
        <Fliesstext>
          <p>Nein. Wer im Urlaub Euro gegen Lira tauscht, macht ein Geschäft von Hand zu Hand: Beide Seiten geben, beide Seiten bekommen, sofort.</p>
          <p>Das heißt Sarf und ist erlaubt. Genau mit dieser Verwechslung wird für Forex geworben.</p>
          <p>Wird eine Seite in die Zukunft verschoben, ist es kein Sarf mehr.</p>
        </Fliesstext>
      </section>

      <section>
        {/* SEO118 R10: H2 auf den Google-Vorschlag „ist hebel trading haram“ (vorher „Warum ist der Hebel ein Problem?“). Ep. 17 00:10:10, 00:16:02; IIFA 63 First 7.1. */}
        <H2 id={H.hebel.id}>{H.hebel.text}</H2>
        <Fliesstext>
          <p>Ja, Gelehrte nennen den Hebel einstimmig unzulässig. Der Hebel ist ein Kredit des Brokers: Er leiht dir Geld, damit du eine größere Position eröffnen kannst, als dein Guthaben hergibt.</p>
        </Fliesstext>
        <figure data-vorlage="erklaerbild" className="my-8 max-w-[520px]">
          <IlluHebel />
          <figcaption className="mt-3 text-[16px] leading-6">
            Mit 100 Euro Einsatz und Hebel 30 bewegst du 3.000 Euro. Ein Prozent Kursbewegung ist dann ein Drittel deines Geldes.
          </figcaption>
        </figure>
        <Fliesstext>
          <p>
            Der Grund ist nicht die Größe der Position, sondern die Struktur: Der Broker gibt Geld und bekommt mehr zurück, in Form von Gebühren und Finanzierungskosten.
          </p>
          <p>Und ohne diesen Kredit wäre das ganze Geschäft für dich gar nicht rentabel. Ein Geschäft, das sich nur mit einem Kredit lohnt, ist kein Handel. Es ist ein Kredit mit Kursrisiko.</p>
          <p>Auch die Fiqh-Akademie schließt aus, Aktien mit einem verzinsten Kredit des Brokers zu kaufen. Das nennt man Margin.</p>
          <p>
            Wie hoch der Hebel sein darf: Für Privatanleger in der EU gilt bei den großen Währungspaaren {QUELLEN.hebelGrenze}, bei volatileren Werten ist er niedriger. Das hat die{" "}
            <a href={QUELLEN.esma} rel="noopener">
              ESMA
            </a>{" "}
            im März 2018 für die EU festgelegt.
          </p>
          <p>Broker außerhalb der EU werben mit weit höheren Werten. Die Begrenzung ändert die islamische Bewertung nicht, sie begrenzt nur, wie schnell das Konto leer ist.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.cfd.id}>{H.cfd.text}</H2>
        <Fliesstext>
          <p>
            Nach verbreiteter Auffassung ja. CFD heißt Contract for Difference, auf Deutsch Differenzkontrakt. Du und der Broker vereinbaren, dass derjenige dem anderen die Kursdifferenz zahlt, der falsch lag.
          </p>
          <p>Es wird nichts gekauft, nichts geliefert und nichts besessen. Das ist eine Wette in Vertragsform.</p>
          <p>
            Hebelprodukte auf Aktien, Gold oder Krypto sind dasselbe. Knock-outs, Optionsscheine, gehebelte ETPs und Perpetual Futures haben denselben Baukasten wie Forex. Der Basiswert ändert daran
            nichts.
          </p>
          {/* SEO118 R10: Krypto ohne Hebel gehört /blog/ist-bitcoin-halal (Nebenwort „ist krypto trading haram“ dort, funnel-landkarte Z. 111). */}
          <p>
            Ob Krypto ohne Hebel erlaubt ist, ist eine eigene Frage. Sie steht in <TL to="/blog/ist-bitcoin-halal">{beitragName("/blog/ist-bitcoin-halal")}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        {/*
         * SEO118 R10, H2 neu (Google-Vorschlag „ist futures trading haram“). Fundstellen: Ep. 17 00:18:39 „die Futures sind haram“, Begründung „Geld
         * Rieberware ist [Riba-Ware]. Das heißt, in Zukunft handelst du etwas, wo beides nicht übertragen wird“; Ep. 18 01:15:04 (Derivate einstimmig haram)
         * und 01:15:26 (Future Sales: an einem bestimmten Tag eine bestimmte Ware zu einem bestimmten Preis kaufen); IIFA 63 Third 1.
         */}
        <H2 id={H.futures.id}>{H.futures.text}</H2>
        <Fliesstext>
          <p>Ja, nach Gelehrten. Mit einem Future legst du heute einen Preis fest und kaufst oder verkaufst erst an einem späteren Tag.</p>
          <p>Bei Geld muss beides sofort übergeben werden. Beim Future wird beides in die Zukunft geschoben, deshalb fällt es weg.</p>
          <p>Auch bei Rohstoffen hält die Fiqh-Akademie solche Verträge, bei denen Ware und Zahlung erst später kommen, im Kern nicht für erlaubt.</p>
        </Fliesstext>
        {/* SEO118 R10, H3 neu (Google-Vorschlag „halal optionen“). Ep. 18 01:15:04 (Derivate haram), 01:16:24 („alle diese Dinge sind Haram. In Einstimmigkeit. Ich kenne keinen Gelehrten, der das erlaubt hat.“, Prüfung R10 A), 01:15:51 (Options); IIFA 63 Second 2 und 3. */}
        <H3 id={H.optionen.id}>{H.optionen.text}</H3>
        <Fliesstext>
          <p>Ja, Gelehrte nennen Optionen einstimmig haram. Mit einer Option kaufst du nur das Recht, später zu kaufen oder zu verkaufen.</p>
          <p>Eine Ware bekommst du dafür nicht. Die {IIFA_LINK} schreibt in Beschluss Nr. 63: Solche Verträge sind nicht erlaubt, und damit auch nicht der Handel mit ihnen.</p>
        </Fliesstext>
      </section>

      <section>
        {/*
         * SEO118 R10, H2 neu (Google-Vorschläge „ist gold trading haram“, „ist gold traden haram“). Fundstellen: Ep. 15 00:58:04 „Handeln mit Gold ist erlaubt.“;
         * 01:02:15 „sondern dann gilt nur noch das von Hand zu Hand.“ und 01:02:19 „Das heißt von Hand zu Hand ohne Zeitverzögerung.“ (Gold gegen Geld);
         * 01:39:21 „diese Papiere nicht wirklich“, 01:39:50 bis 01:40:15 „Zertifikat fragen und schauen … wenn das halal ist, ist es okay.“ Gold-CFD fällt
         * unter CFD (Ep. 17 00:18:13). Keine Anleitung zum Gold-Trading, nur Kauf; Brücke zum Edelmetall-Vergleich (Hauptsitzung SEO118).
         */}
        <H2 id={H.gold.id}>{H.gold.text}</H2>
        <Fliesstext>
          <p>Gold kaufen und verkaufen ist nach Gelehrten erlaubt, wenn beide Seiten sofort übergeben: du das Geld, der Händler das Gold. Das heißt von Hand zu Hand, ohne Aufschub.</p>
          <p>Ein Gold-CFD oder Gold mit Hebel fällt dagegen weg, wie jeder andere CFD. Bei Goldpapieren frag vorher nach einem Shariah-Zertifikat.</p>
          <p>
            Wie das beim Online-Kauf geht, steht in <TL to="/blog/halal-gold-kaufen">{beitragName("/blog/halal-gold-kaufen")}</TL>. Wo du Gold ohne Hebel kaufst, siehst du unter{" "}
            <TL to={EDELMETALLE}>{ANKER_VERGLEICH[EDELMETALLE]}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.wette.id}>{H.wette.text}</H2>
        <Fliesstext>
          <p>
            Der Punkt, an dem sich alles entscheidet, ist einfacher als jede Vertragsklausel: <strong>Beim Trading entsteht kein neues Geld.</strong> Was du gewinnst, hat jemand anderes verloren.
          </p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Frage"
            beschriftung="Eine Aktie kaufen und auf einen Kurs wetten im Vergleich: was dir gehört, was entsteht und wer verliert"
            spalten={["Eine Aktie kaufen", "Auf einen Kurs wetten"]}
            zeilen={[
              { schluessel: "besitz", merkmal: "Was gehört dir?", werte: ["Du wirst Miteigentümer an einer Firma", "Du besitzt nichts, du hast eine Position"] },
              { schluessel: "wert", merkmal: "Was entsteht?", werte: ["Die Firma stellt her, verkauft, beschäftigt Menschen", "Es wird nichts produziert und nichts geliefert"] },
              { schluessel: "kuchen", merkmal: "Was passiert mit dem Kuchen?", werte: ["Wenn die Firma wächst, wird er größer", "Er bleibt gleich groß, er wird nur neu verteilt"] },
              { schluessel: "gewinn", merkmal: "Wer zahlt deinen Gewinn?", werte: ["Dein Gewinn setzt nicht den Verlust eines anderen voraus", "Dein Gewinn ist genau der Verlust der Gegenseite"] },
            ]}
          />
        </div>
        <Fliesstext>
          <p>Genau diese Struktur beschreiben Gelehrte als Glücksspiel: Einsatz, ein ungewisser Ausgang, und am Ende steht einer als Gewinner und einer geht leer aus.</p>
          <p>Dass die Gesellschaft davon nichts hat, ist dabei kein Nebenaspekt, sondern der eigentliche Einwand.</p>
          <p>
            Und die Strategie? Poker spielt man auch strategisch, mit Regeln und jahrelanger Übung, und es bleibt Glücksspiel. Eine Strategie macht aus einer Wette keinen Handel. Sie verbessert nur die
            Chancen innerhalb der Wette.
          </p>
          <p>
            Mehr zu den zwei Bestandteilen, an denen Gelehrte Glücksspiel festmachen, steht in <TL to="/blog/maysir">{beitragName("/blog/maysir")}</TL>.
          </p>
          <p>
            Der Test, ob ein Vertrag zu viel Ungewissheit enthält, steht in{" "}
            <TL to="/blog/gharar">{beitragName("/blog/gharar")}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.konto.id}>{H.konto.text}</H2>
        <Fliesstext>
          <p>Ein islamisches Konto ist ein Konto, bei dem der Broker die Swap-Gebühr streicht.</p>
          <p>
            Wer eine Position über Nacht hält, zahlt oder bekommt eine <strong>Swap-Gebühr</strong>. Dahinter steckt der Zinsunterschied zwischen den beiden Währungen. Es ist Zins, und er heißt bei manchen
            Brokern sogar so.
          </p>
          <p>
            Genau an diesem Wort sind muslimische Trader hängengeblieben, und die Broker haben reagiert: Sie bieten ein „islamisches Konto“ oder „swapfreies Konto“ an. Darin fällt die Swap-Gebühr weg. Sonst
            ändert sich nichts.
          </p>
          <p>Ein Bruchteil eines Geschäfts zu ändern macht das Geschäft nicht islamisch. Alles andere bleibt, wie es war.</p>
          <p>Der Hebel bleibt, die Shorts bleiben, die CFDs bleiben, und die Wettstruktur bleibt.</p>
          <p>
            Absicherungen wie Verlustbegrenzungen oder garantierte Stopps sind sinnvoller Verbraucherschutz. Sie machen aus einer Wette keinen Handel.</p>
          {/* SEO117 Runde 3 (wettbewerb-runde3.md, halal broker Punkt 4): Rückweg zum Abschnitt „Halal Broker“ im Depot-Vergleich. */}
          <p>
            Depot-Broker und CFD-Broker mit islamischem Konto nebeneinander: <TL to="/vergleich/depot#halal-broker">Halal Broker im Depot-Vergleich</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.zahlen.id}>{H.zahlen.text}</H2>
        <Fliesstext>
          <p>
            {QUELLEN.esmaVerlust} der Privatkundenkonten verlieren typischerweise Geld mit CFDs. Das hat die europäische Wertpapieraufsicht{" "}
            <a href={QUELLEN.esma} rel="noopener">
              ESMA
            </a>{" "}
            ausgewertet.
          </p>
          <p>Es gibt bei diesem Thema eine Besonderheit: Die Anbieter müssen selbst veröffentlichen, wie es ihren Kunden ergeht.</p>
          <p>
            Wer in der EU CFDs anbietet, muss nach einer Vorgabe der{" "}
            <a href={QUELLEN.esma} rel="noopener">
              ESMA
            </a>{" "}
            auf der eigenen Website angeben, welcher Anteil der Privatkonten mit Verlust handelt.
          </p>
          <p>Die Zahl von IG steht auf derselben Seite, auf der mit Freiheit und finanzieller Unabhängigkeit geworben wird.</p>
          <p>Es lohnt, sie einmal bewusst zu suchen, bevor man einer Anzeige glaubt.</p>
          <p>Das System lebt davon, dass laufend neue, meist junge Leute Geld hineintragen, das sie sich nicht leisten können zu verlieren.</p>
        </Fliesstext>
      </section>

      <section>
        {/*
         * SEO118 R10: nur, was die Fundstellen tragen, kein eigenes Urteil zum Daytrading ohne Hebel (Hauptsitzung SEO118). Ep. 18 00:27:10 „ich sage nicht,
         * dass es das Urteil von Glücksspiel hat, aber“ / „Aber die Art und Weise, wie die Menschen sich verhalten, ist sehr, sehr fragwürdig.“; 00:26:26
         * „haben die so ein krasses Suchtverhalten, als ob sie ins Casino gehen.“
         */}
        <H2 id={H.daytrading.id}>{H.daytrading.text}</H2>
        <Fliesstext>
          <p>
            Ohne Hebel und ohne Leerverkauf kaufst du echte Anteile, das bleibt ein Kauf. Daytrading ist das kurzfristige Kaufen und Verkaufen von Aktien.
          </p>
          <p>
            Den Aktienkauf selbst nennen Gelehrte kein Glücksspiel. Sie warnen aber vor dem, was dabei mit vielen passiert: ein Suchtverhalten am Chart, als ginge man ins Casino.
          </p>
          <p>Mit Hebel oder Leerverkauf gilt dagegen alles, was oben steht: Dann ist es keine Frage des Tempos mehr.</p>
        </Fliesstext>
      </section>

      <section>
        {/* SEO117 R1: „halal trading“ 30 (Landkarte 1c); SEO118 R10: als Zusatz in der H2 (Plan Box Nr. 2), Brücke zur Nr. 1 aus den Daten direkt vor Block 3. */}
        <H2 id={H.traden.id}>{H.traden.text}</H2>
        <Fliesstext>
          <p>Mit Hebel, CFDs, Leerverkäufen oder Forex gar nicht. Was bleibt, ist, echte Anteile ohne Hebel zu kaufen. Dafür brauchst du ein Depot.</p>
          <p>Halal Trading heißt also: echte Anteile ohne Hebel in einer App mit Depot kaufen.</p>
          <p>
            In meinem Vergleich von {depotAnzahl} Depots liegt dafür {NR_EINS.name} vorn, ohne Zinsen aufs Guthaben. Ein ETF-Sparplan geht dort ab {nrEinsSparplanAb}.
          </p>
          <p>
            Ein Halal ETF wie der {guenstigster.name} kostet {pz(guenstigsterKosten)} im Jahr.
          </p>
        </Fliesstext>

        {/* Brücke zum Depot (SEO118-09, Elias: bei fernen Themen vom Zinsproblem des Themas zum eigenen Depot, danach der Top-3-Block). Kein Name von Platz 1 in der Brücke. Der Grund für Platz 1 steht im Schluss. */}
        <DepotBruecke>
          <p>Beim Trading steckt das Zinsproblem im Hebel: Er ist ein Darlehen des Brokers, und ein Darlehen kostet Zinsen.</p>
          <p>Auch auf dem Guthaben im Depot können Zinsen laufen. {depotOhneZinsen} von {depotAnzahl} Depots nutzt du ohne Zinsen.</p>
        </DepotBruecke>

        <H3 id={H.besser.id}>{H.besser.text}</H3>
        <Fliesstext>
          <p>
            Der Wunsch hinter dem Trading ist meistens berechtigt: aus wenig Geld mehr machen, unabhängig werden, nicht ewig auf dieselbe Lohnabrechnung schauen. Der Weg dorthin ist nur ein anderer, und er
            ist langweiliger.
          </p>
          <ul>
            <li>
              <strong>Anteile an echten Firmen kaufen und halten.</strong> Der Kuchen wächst, weil die Firmen arbeiten, nicht weil jemand anderes verliert. Geprüfte Anlagen mit Kosten und Prüfstelle stehen in
              der <TL to="/halal-anlagen">Datenbank der Halal-Anlagen</TL>.
            </li>
            <li>
              <strong>Regelmäßig einzahlen statt den richtigen Moment zu suchen.</strong> Wer nicht handelt, kann auch nicht falsch handeln.
            </li>
            <li>
              <strong>Kein Demokonto „nur zum Üben“.</strong> Es ist der Einstieg, den die Anbieter genau dafür anbieten.
            </li>
            <li>
              <strong>Keine Signalgruppen, keine Coachings, keine Kurse, die Trading beibringen.</strong> Dort wird an dir verdient, nicht mit dir.
            </li>
          </ul>
          <p>
            Und wenn schon Geld verloren ist: Das Verlorene ist verloren, das ändert kein weiterer Versuch. Der zweite Einsatz, mit dem man „es zurückholen“ will, ist genau das Muster, an dem Gelehrte den
            Suchtcharakter des Glücksspiels festmachen.
          </p>
          <p>Aufhören ist an der Stelle keine Niederlage, es ist der einzige Zug, der noch etwas rettet.</p>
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

export default TradingForexCfd;
