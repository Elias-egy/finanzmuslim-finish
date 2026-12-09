import Seo from "@/components/Seo";
import { BIO, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE } from "@/components/blog/bausteine";
import { Fliesstext, FragenOffen, H2, MATCH_ZIEL, RuhigeTabelle, TOP3_ZIEL, brotkrumenSchema, faqSchema, topDrei, type Frage, Quellen, quellenZitate } from "@/components/blog/bausteine2";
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
import { kursFuerKrypto, kursStand, renditeText } from "@/lib/kurse";
import { beitragName } from "@/data/wissenBeitraege";
import { quellenVon } from "@/data/beitragQuellen";
import { DepotBruecke } from "@/pages/blog/GiroBruecke";
import { DEPOT_TOP3_RECHTS, PLATZ_EINS_GRUND_DEPOT } from "@/pages/blog/aufrufEnde";
import { halalAnlagen } from "@/data/halalAnlagen";

const QUELLEN_LISTE = quellenVon("ist-bitcoin-halal");

/**
 * /blog/ist-bitcoin-halal, Umbau in die Form „Wissensbeitrag und Erklärer“ (SEO107 Nacht, 06.12.2026, Bau-Helfer W4, Zeile L30 der Bauliste,
 * Blatt 05-system.md Abschnitt 3.4 und 4): Hauptwort „ist krypto haram“ (50 Suchen, Bauliste) wortgleich vorn in Title, H1 und erstem Satz,
 * Nebenwörter „bitcoin halal“, „ist krypto halal“, „krypto islam“ (je 20) und „ist bitcoin haram“ (60) als Frage-H2 und im Text, die Frage
 * „Ist Bitcoin halal und wo kaufen Muslime Krypto?“ wortgleich als H2. Gleiche Datei, gleicher Default-Export, gleiche Adresse.
 * Die drei Aufrufe gehen zum Depot-Vergleich (Regelbuch seo-und-blog Nie: keine Werbung für Krypto; 03-regeln H6: Krypto nie als Hauptaufruf).
 * Zum Krypto Börsen Vergleich führen nur zwei Textlinks wie auf der Live-Seite (Bauliste „Verweis: /vergleich/krypto (2x)“), keiner neu.
 * Religiöse Aussagen sind die des alten Beitrags in der Sache gleich (Prüfbericht SEO93/SEO94), je mit ihrer Quelle in
 * docs/blog/pruefer-seo106/ist-bitcoin-halal.txt.belege.md; neu ist keine. Notiz: Vault data/seo/nacht-2026-12-06/bau-w4.md.
 */

const PFAD = "/blog/ist-bitcoin-halal";
const URL_VOLL = `${SITE}${PFAD}`;
const DEPOT = "/vergleich/depot";
const KRYPTO = "/vergleich/krypto";
const VEROEFFENTLICHT = { text: "15.08.2026", iso: "2026-08-15T09:00:00+02:00" };
const AKTUALISIERT = { text: "08.12.2026", iso: "2026-12-08T09:00:00+01:00" }; // SEO117 Runde 3

/* ------------------------------------------------------------------ */
/* Daten                                                               */
/* ------------------------------------------------------------------ */

/** Nr. 1 des Depot-Vergleichs (S Broker), Name, Partnerlink und Platz kommen aus den Daten. */
const nr1 = topDrei()[0];
const NR_EINS = nr1.anbieter;
const NR_EINS_LOGO = { id: NR_EINS.id, name: NR_EINS.name, domain: NR_EINS.domain };

/** Bitcoin in Euro aus src/data/kurse.json (Yahoo Finance), Rendite wie die Anlagen-Datenbank. */
const BTC = kursFuerKrypto("Bitcoin");

/** Aussagen, die fest im Text stehen und nur gelten, solange die Daten sie tragen (Test istBitcoinHalal.test.tsx). */
export const DATEN_AUSSAGEN = {
  /** Die Nr. 1 des Depot-Vergleichs hat Partnerlink (Block 3, Karte rechts, Schluss) */
  nrEinsMitLink: Boolean(NR_EINS.link),
  /** Der Antwortsatz nennt eine Zahl der Depots ohne Zinsen laut Anbieter */
  depotZahlDa: depotOhneZinsen > 0 && depotOhneZinsen <= depotAnzahl,
  /** Die Kurstabelle hat ihre drei Werte aus kurse.json */
  kursDa: Boolean(BTC && BTC.r6m != null && BTC.r1j != null && BTC.r5j != null),
};

/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

/**
 * H1: Hauptwort „Ist Krypto haram?“ wortgleich vorn (Bauliste L30), nur eine Frage (P2b B2: „Ist Bitcoin halal?“ greift L26 an), danach das Jahr (05-system Regel 4: Muslim-Thema,
 * Jahr nur in der H1). Das Wort „für Muslime“ hängt nicht an (Regel 3), „Beleg“ und Co. stehen nicht darin (Regel 32).
 */
/**
 * SEO117 R4 (08.12.2026, Vault data/seo/seo117/funnel-landkarte.md Rang 15, Abschnitt 4 Variante 1): Title „Ist Krypto haram? Bitcoin halal oder haram 2026“ (47), H1 mit „was 2026 gilt“.
 * Vorn bei Google stehen Titel mit „halal oder haram“ und „Bitcoin“ wortgleich (zinsfrei.de, inaia); das Hauptwort „Ist Krypto haram?“ (40) bleibt vorn, eine Frage im Titel (P2b B2).
 * Kein Titel-Entscheid von Elias dagegen. Die alte H1 trug eine Dreierreihe (Bitcoin, Ether und Meme-Coins).
 */
export const TITEL = "Ist Krypto haram? Bitcoin halal oder haram, was 2026 gilt";
/** Title-Tag unter 60 Zeichen, nicht gleich der H1 (SEO117 R2 P6, Semrush „Title gleich H1“). */
export const TITLE_TAG = "Ist Krypto haram? Bitcoin halal oder haram 2026";
export const META =
  "Ist Krypto haram? Ob Bitcoin halal oder haram ist, sehen Gelehrte verschieden. Eine Sharia-Analyse fand keinen Einwand. Sieh, was wegfällt und was offen ist.";

const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  krypto: { id: "ist-krypto-haram", text: "Ist Krypto haram?" },
  bitcoin: { id: "ist-bitcoin-haram", text: "Ist Bitcoin haram?" },
  arten: { id: "arten-von-krypto", text: "Welche Arten von Krypto gibt es?" },
  /** SEO117 Runde 3 (wettbewerb-runde3.md, halal krypto Punkt 1): Coin-Tabelle. „halal krypto“ gehört der Karte vergleich-krypto, darum hier ohne das Wort in der H2. */
  coins: { id: "welche-coins-sind-geprueft", text: "Welche Coins sind geprüft?" },
  waehrung: { id: "waehrung-oder-ware", text: "Ist Bitcoin eine Währung oder eine Ware?" },
  kaufen: { id: "bitcoin-halal-und-kaufen", text: "Ist Bitcoin halal und wo kaufen Muslime Krypto?" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zu Krypto im Islam" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.krypto.id, titel: H.krypto.text },
  { id: H.bitcoin.id, titel: H.bitcoin.text },
  { id: H.arten.id, titel: H.arten.text },
  { id: H.coins.id, titel: H.coins.text },
  { id: H.waehrung.id, titel: H.waehrung.text },
  { id: H.kaufen.id, titel: H.kaufen.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

/* ------------------------------------------------------------------ */
/* Tabellen                                                            */
/* ------------------------------------------------------------------ */

const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

/** Vier Stimmen zu Bitcoin, je Zeile wortgleich die Sätze aus dem Halal-Prüfbericht SEO93. */
const STIMMEN: { wer: string; wie: string; warum: string }[] = [
  {
    wer: "Shariyah Review Bureau, Bahrain",
    wie: "kein Einwand",
    warum:
      "Drei Gelehrte für das Shariyah Review Bureau aus Bahrain haben Bitcoin geprüft und nach ihren Maßstäben nichts gefunden, was gegen die Scharia spricht. Sie nennen es selbst eine vorläufige Analyse, keine Fatwa.",
  },
  { wer: "Einzelne Gelehrte und ein Gremium", wie: "erlauben", warum: "Es gibt auch Gelehrte und ein Gremium, die Bitcoin erlauben." },
  {
    wer: "Fatwa-Räte in Ägypten und der Türkei",
    wie: "verbieten",
    warum: "Fatwa-Räte in einigen Ländern, etwa in Ägypten und der Türkei, haben Krypto verboten.",
  },
  {
    wer: "Andere Gelehrte",
    wie: "raten ab",
    warum: "Andere Gelehrte raten ab. Ein Gelehrter zählt Bitcoin zu den zweifelhaften Dingen, bis ein großes Gremium endgültig entschieden hat.",
  },
  {
    wer: "Internationales Fiqh-Gremium",
    wie: "noch offen",
    warum: "Das große internationale Fiqh-Gremium hatte sich nach Aussage eines Gelehrten (Stand Januar 2026) noch nicht dazu geäußert.",
  },
];

/** Was du mit Bitcoin machst. Einordnung je Zeile aus dem Prüfbericht (ilmCast Ep. 17). */
const TUN: { tun: string; wie: string; warum: string }[] = [
  {
    tun: "Bitcoin kaufen und behalten",
    wie: "je nach Gelehrtem",
    warum: "Es gibt Gelehrte, die es erlauben, und Gremien, die es verbieten.",
  },
  {
    tun: "Mit Hebel handeln",
    wie: "fällt weg",
    warum:
      "Der Hebel ist ein Darlehen vom Broker. Ein Gelehrter nennt das haram, egal in welcher Form. Beim Devisenhandel spricht er sogar von Einstimmigkeit der Gelehrten.",
  },
  { tun: "CFDs auf den Bitcoin-Kurs", wie: "fällt weg", warum: "Ein CFD ist eine Wette auf den Kurs, ein Coin gehört dir dabei nie." },
  { tun: "Meme-Coins kaufen", wie: "fällt weg", warum: "Kein Projekt dahinter, nur die Hoffnung, dass nach dir jemand mehr zahlt." },
];

/**
 * Coins mit Sharia-Analyse (SEO117 Runde 3): Bitcoin, Ether, XRP und Chainlink aus der Datenbank (halalAnlagen.ts, Kategorie krypto, Prüfer und Link dort, Wortlaut gelesen
 * 19.11.2026). Stellar neu nach der Seite des Shariyah Review Bureau https://shariyah.net/cryptocurrencies/stellar/ (gelesen 08.12.2026): „nothing has come to our attention that
 * causes us to believe that Lumens are in breach of Sharia principles“, mit dem Satz „non-compliant transactions on Stellar will be deemed as a breach of Sharia guidelines“; wie bei
 * allen Analysen dort „preliminary Sharia research and is by no means a fatwa“. Meme-Coins: keine Prüfung gefunden (Tabelle der Arten). Kein eigenes Urteil, kein „halal“ in den Zellen.
 */
const COIN_ERGEBNIS: Record<string, string> = {
  bitcoin: "kein Einwand gefunden",
  ether: "kein Einwand gefunden, dazu ein Shariah White Paper von Amanie Advisors",
  xrp: "kein Einwand gefunden",
  chainlink: "kein Einwand, wenn du den Token selbst zulässig einsetzt",
};
export const STELLAR_QUELLE = "https://shariyah.net/cryptocurrencies/stellar/";
export const COIN_ZEILEN: { coin: string; pruefer: string; ergebnis: string }[] = [
  ...halalAnlagen
    .filter((a) => a.kategorie === "krypto" && COIN_ERGEBNIS[a.slug])
    .map((a) => ({ coin: `${a.name} (${a.kuerzel})`, pruefer: a.zertifizierer, ergebnis: COIN_ERGEBNIS[a.slug] })),
  { coin: "Stellar (XLM)", pruefer: "Shariyah Review Bureau, Bahrain", ergebnis: "kein Einwand, solange keine verbotenen Geschäfte darüber laufen" },
  { coin: "Meme-Coins", pruefer: "keine Prüfung gefunden", ergebnis: "fällt weg (siehe Arten oben)" },
];

/** Drei Arten von Krypto (ilmCast Ep. 17, 00:49:31 bis 00:53:16). */
const ARTEN: { art: string; wie: string; was: string; warum: string }[] = [
  {
    art: "Bitcoin und Ether",
    wie: "je nach Gelehrtem",
    was: "Die großen, bekannten Coins mit hohem Marktwert",
    warum: "Eine Sharia-Analyse findet keinen Einwand, Gremien sind trotzdem uneins.",
  },
  {
    art: "Meme-Coins",
    wie: "fällt weg",
    was: "Coins ohne Projekt dahinter, oft aus Spaß gestartet",
    warum: "Eine Wette auf die Nachfrage. Der eine gewinnt, was der andere verliert.",
  },
  {
    art: "Digitales Zentralbankgeld",
    wie: "klar erlaubt",
    was: "Ein digitaler Euro oder Dollar, ausgegeben von einer Zentralbank",
    warum: "Der Staat steht für den Wert, also gelten die Regeln für Geld.",
  },
];

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

export const FRAGEN: Frage[] = [
  {
    frage: "Ist Bitcoin halal oder haram?",
    antwort:
      "Beides wird vertreten. Eine Sharia-Analyse aus Bahrain findet keinen Einwand gegen Bitcoin, einige Fatwa-Räte verbieten es. Ein Gelehrter zählt es zu den zweifelhaften Dingen, bis ein großes Gremium endgültig entschieden hat.",
  },
  {
    frage: "Ist Krypto verboten?",
    antwort:
      "Nicht nach allen Gelehrten. Fatwa-Räte in einigen Ländern, etwa in Ägypten und der Türkei, haben Krypto verboten. Das große internationale Fiqh-Gremium hatte sich nach Aussage eines Gelehrten (Stand Januar 2026) noch nicht dazu geäußert.",
  },
  {
    frage: "Ist Krypto halal?",
    antwort: [
      "Das ist offen. Drei Argumente hörst du oft. Die Schwankung zählt nicht, die fehlende Deckung nur, wenn man Bitcoin als Währung sieht.",
      <>
        <strong>Die Schwankung.</strong> Bitcoin schwankt heftig, das stimmt. Das macht es nicht haram, denn etwas Erlaubtes kann genauso schwanken wie etwas Verbotenes.
      </>,
      <>
        <strong>Keine Deckung, kein Staat.</strong> Auch Papiergeld ist nicht durch einen echten Wert gedeckt. Gegen Bitcoin als Ware ist das kein starkes Argument.
      </>,
      <>
        <strong>Wohin es führt.</strong> Das ist der Einwand mit Gewicht. Die Sorge: Gilt Bitcoin als erlaubt, greifen viele bald zu jeder Krypto bis zu den Meme-Coins.
      </>,
    ],
  },
  {
    frage: "Ist Ethereum halal?",
    antwort:
      "Ether steht in derselben Gruppe wie Bitcoin. Die Gelehrten desselben Prüfbüros aus Bahrain haben auch Ethereum geprüft und nach ihren Maßstäben keinen Einwand gefunden. Unter Gelehrten ist die Frage aber genauso offen.",
  },
  {
    frage: "Sind Meme-Coins halal?",
    antwort: [
      "Nein. Hinter ihnen steht kein Projekt, der Preis hängt nur daran, ob nach dir noch jemand kauft.",
      "Ein Gelehrter nennt das eine Wette, bei der die einen durch den Verlust der anderen gewinnen, und damit haram. Nach seinen Worten nennen die Gelehrten Meme-Coins generell haram.",
    ],
  },
  /*
   * SEO117 Runde 3 (wettbewerb-runde3.md, halal krypto Punkt 2): drei Fragen, Antwort nur aus Belegen. Zu Staking, Stablecoins und Krypto-Sparplan gibt es in der Quellenliste
   * (Hourani krypto.md, Analysen des Shariyah Review Bureau) kein eigenes Urteil; die Antworten sagen das und nennen nur Belegtes: die Beschreibung des Stakings in der Ether-Analyse
   * des Büros (https://shariyah.net/cryptocurrencies/ethereum/, gelesen 08.12.2026: „validators earn ETH as a reward“), die Coins der Tabelle oben und den Hebel aus „Was du mit Bitcoin
   * machst“. Kein eigenes Halal-Urteil.
   */
  {
    frage: "Ist Staking halal?",
    antwort: [
      "Ein Urteil zum Staking habe ich in meinen Quellen nicht gefunden. Beim Staking sperrst du Coins, damit das Netz Zahlungen prüft, und bekommst dafür neue Coins.",
      "So beschreibt es das Prüfbüro aus Bahrain in seiner Analyse zu Ether, ein Urteil zum Staking selbst gibt es dort nicht.",
    ],
  },
  {
    frage: "Sind Stablecoins halal?",
    antwort: [
      "Eine Prüfung eines Stablecoins habe ich in meinen Quellen nicht gefunden.",
      "In der Tabelle oben stehen die Coins mit Prüfung: Bitcoin, Ether, XRP, Chainlink und Stellar.",
    ],
  },
  {
    frage: "Ist ein Krypto-Sparplan halal?",
    antwort: [
      "Ein Urteil zum Krypto-Sparplan selbst habe ich in meinen Quellen nicht gefunden. Der Sparplan kauft jeden Monat für einen festen Betrag den Coin, den du wählst.",
      "Welche Coins geprüft sind, zeigt die Tabelle oben. Was mit Hebel wegfällt, steht unter „Ist Bitcoin haram?“.",
    ],
  },
  {
    frage: "Ist Bitcoin eine Aktie?",
    antwort: [
      "Nein. Mit einer Aktie kaufst du einen Teil einer Firma, hinter Bitcoin steht keine Firma.",
      <>
        Wann Aktien halal sind, steht unter <TL to="/blog/sind-aktien-haram">{beitragName("/blog/sind-aktien-haram")}</TL>.
      </>,
    ],
  },
  {
    frage: "Muss ich auf Bitcoin Zakat zahlen?",
    antwort: [
      "Ja. Krypto zählt zur Zakat, mit 2,5 Prozent, egal ob man Bitcoin als Währung oder als Ware sieht.",
      <>
        Rechne es mit dem <TL to="/zakat-rechner">Zakat Rechner</TL> aus. Wie Zakat auf dein Depot geht, steht unter{" "}
        <TL to="/blog/zakat-auf-aktien-etf-krypto">{beitragName("/blog/zakat-auf-aktien-etf-krypto")}</TL>.
      </>,
    ],
  },
  {
    frage: "Wo kann ich als Muslim Krypto kaufen?",
    antwort: [
      <>
        Eine Übersicht der Börsen steht unter <TL to={KRYPTO}>Krypto Börsen Vergleich</TL>.
      </>,
      "Kauf dort echte Coins statt CFDs und lass den Hebel weg.",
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
      knowsAbout: ["Krypto im Islam", "Bitcoin halal", "Islamic Finance", "Halal Investieren", "Depot"],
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

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const IstBitcoinHalal = () => (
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
    >
      {/* Antwort zuerst (P2b B3): die Frage des Hauptworts wird beantwortet, mit den alten Aussagen der Stimmen-Tabelle. Name des Prüfbüros und Zahl stehen im ersten Absatz; Depot und Zahl der Depots im zweiten. */}
      <Fliesstext>
        {/* Hook (Elias SEO118-09): der Pain Point der Leser, kein Link, danach „Hier siehst du …“. */}
        <p data-hook="">
          Viele Muslime fragen sich, ob sie Bitcoin kaufen dürfen, und hören von jedem etwas anderes. Hier siehst du, was die Gelehrten sagen und worauf du beim Kauf achtest.
        </p>
        <p data-antwort-zuerst="">
          Ist Krypto haram? Die Gelehrten sind uneins. 3 Gelehrte des Shariyah Review Bureau fanden bei Bitcoin keinen Einwand. Fatwa-Räte in Ägypten und der Türkei verbieten Krypto. Hebel und
          Meme-Coins fallen sicher weg.
        </p>
        <p>
          Als Fundament dient ein Depot. {depotOhneZinsen} von {depotAnzahl} Depots nutzt du ohne Zinsen. Welche Depots das sind, steht unter{" "}
          <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            <li>
              <strong>Für Bitcoin gibt es eine Sharia-Analyse.</strong> Drei Gelehrte eines Prüfbüros aus Bahrain haben nach ihren eigenen Maßstäben nichts gefunden, was gegen die
              Scharia spricht.
            </li>
            <li>
              <strong>Die Gelehrten sind trotzdem uneins.</strong> Manche erlauben Bitcoin, einige Fatwa-Räte verbieten es.
            </li>
            <li>
              <strong>Die Schwankung ist kein Grund.</strong> Etwas Erlaubtes kann genauso schwanken wie etwas Verbotenes.
            </li>
            <li>
              <strong>Hebel und Meme-Coins fallen weg.</strong> Den Hebel nennt ein Gelehrter haram, weil der Broker dir Geld leiht. Meme-Coins sieht er als Wette.
            </li>
            <li>
              <strong>Erst das Depot, dann Krypto.</strong> Krypto schwankt am stärksten. Fang mit einem Sparplan an und misch Bitcoin höchstens dazu.
            </li>
          </ul>
        </Fliesstext>
      </section>

      {/* Aufruf 1 (05-system Regel 15 a): Top 3 der Depots, führt zum Freebie. */}
      <Base44Aufruf erster form="top3" titel={`Meine Top 3 Halal-Depots aus ${depotAnzahl}`} knopfText="Zu meiner Top 3" ziel={TOP3_ZIEL} stelle="text-vorn" />

      <section>
        <H2 id={H.krypto.id}>{H.krypto.text}</H2>
        <Fliesstext>
          {/* SEO117 R4: Nebenwort „kryptowährung halal oder haram“ (20) wortgleich, Aussage wie vorher (Stimmen-Tabelle darunter). */}
          <p>Beides wird vertreten. Ob eine Kryptowährung halal oder haram ist, sehen Gelehrte verschieden: Manche erlauben Bitcoin, einige Fatwa-Räte verbieten Krypto. Eine Antwort, die für alle gilt, gibt es heute nicht.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Wer"
            beschriftung="Stimmen zu Bitcoin: Shariyah Review Bureau, einzelne Gelehrte und ein Gremium, Fatwa-Räte in Ägypten und der Türkei, andere Gelehrte und das internationale Fiqh-Gremium"
            spalten={["Einordnung", "Warum"]}
            zeilen={STIMMEN.map((z) => ({ schluessel: z.wer, merkmal: z.wer, werte: [z.wie, z.warum] }))}
          />
        </div>
        <Fliesstext>
          <p>
            <strong>Darum gibt es heute keine Antwort, die für alle gilt.</strong>
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.bitcoin.id}>{H.bitcoin.text}</H2>
        <Fliesstext>
          <p>Bei Bitcoin zählt, was du damit machst. Beim Kaufen sind die Gelehrten uneins, einiges andere fällt sicher weg.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Was du machst"
            beschriftung="Was du mit Bitcoin machst und wie es eingeordnet wird: kaufen und behalten, mit Hebel handeln, CFDs auf den Kurs, Meme-Coins kaufen"
            spalten={["Einordnung", "Warum"]}
            zeilen={TUN.map((t) => ({ schluessel: t.tun, merkmal: t.tun, werte: [t.wie, t.warum] }))}
          />
        </div>
        <Fliesstext>
          <p>
            <strong>Ob Bitcoin erlaubt ist, ist offen. Dass Hebel und Wetten wegfallen, ist es nicht.</strong>
          </p>
          <p>
            Warum Wetten wegfallen, steht unter <TL to="/blog/maysir">{beitragName("/blog/maysir")}</TL>. Wie es bei Hebel, Swap und Short aussieht, steht unter{" "}
            <TL to="/blog/ist-trading-haram">{beitragName("/blog/ist-trading-haram")}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.arten.id}>{H.arten.text}</H2>
        <Fliesstext>
          <p>Es gibt drei Arten von Krypto: Bitcoin und Ether, Meme-Coins und digitales Zentralbankgeld.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Art"
            beschriftung="Drei Arten von Krypto: Bitcoin und Ether, Meme-Coins und digitales Zentralbankgeld mit Einordnung, Beschreibung und Grund"
            spalten={["Einordnung", "Was es ist", "Warum"]}
            zeilen={ARTEN.map((a) => ({ schluessel: a.art, merkmal: a.art, werte: [a.wie, a.was, a.warum] }))}
          />
        </div>
      </section>

      <section>
        <H2 id={H.coins.id}>{H.coins.text}</H2>
        <Fliesstext>
          <p>
            Geprüft hat einzelne Coins vor allem das Shariyah Review Bureau in Bahrain. Es fand bei Bitcoin, Ether, XRP, Chainlink und Stellar keinen Einwand, bei Chainlink und Stellar
            mit einer Bedingung.
          </p>
          <p>Das Büro nennt das selbst eine vorläufige Recherche, keine Fatwa.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Coin"
            beschriftung="Coins mit Sharia-Analyse: wer geprüft hat und was gefunden wurde"
            spalten={["Wer geprüft hat", "Was gefunden wurde"]}
            zeilen={COIN_ZEILEN.map((z) => ({ schluessel: z.coin, merkmal: z.coin, werte: [z.pruefer, z.ergebnis] }))}
            quelle={
              <>
                Analysen des Shariyah Review Bureau, je Coin in unserer <TL to="/halal-anlagen">Datenbank der Halal-Anlagen</TL>, Stellar auf der{" "}
                <a href={STELLAR_QUELLE} target="_blank" rel="noopener noreferrer">
                  Seite des Büros
                </a>
                , gelesen am 08.12.2026.
              </>
            }
          />
        </div>
        {/* Kein dritter Link zum Krypto-Vergleich (Test: genau zwei Textlinks); der Weg dorthin steht unter „Ist Bitcoin halal und wo kaufen Muslime Krypto?“. */}
      </section>

      {/* Aufruf 2: Selbsttest der Depots (05-system Regel 15 b). */}
      <Base44Aufruf form="match" titel={selbsttestTitel("depot", depotAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL} stelle="text-kurz" />

      <section>
        <H2 id={H.waehrung.id}>{H.waehrung.text}</H2>
        <Fliesstext>
          <p>
            <strong>Eher eine Währung.</strong> Ein großer Gelehrter tendiert dazu, dass Bitcoin einer Währung am nächsten ist. Nur hat es kaum ein Land als Geld anerkannt.
          </p>
          <p>
            <strong>Eher eine Ware.</strong> Andere große Gelehrte tendieren dazu, dass Bitcoin eine virtuelle Handelsware ist, also eine Ware und kein Geld.
          </p>
          <p>Klar ist der Fall beim digitalen Zentralbankgeld. Der Staat steht für den Wert, also gelten die Regeln für Geld.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.kaufen.id}>{H.kaufen.text}</H2>
        <Fliesstext>
          <p>Ob Bitcoin halal ist, ist offen. Wenn du kaufen willst, zählen drei Dinge.</p>
          <p>
            <strong>Kauf echte Coins.</strong> Bei einem CFD wettest du nur auf den Kurs, ein Coin gehört dir nie.
          </p>
          <p>
            <strong>Lass den Hebel weg.</strong> Er ist ein Darlehen vom Broker und damit raus, egal wie Bitcoin selbst eingeordnet wird.
          </p>
          <p>
            <strong>Nur Geld, das du lange nicht brauchst.</strong> Krypto schwankt am stärksten. Steht dein Depot noch nicht, fang dort an.
          </p>
          <p>
            Eine Übersicht der Börsen steht unter <TL to={KRYPTO}>Krypto Börsen Vergleich</TL>. Kurs und Sharia-Analyse findest du unter{" "}
            <TL to="/halal-anlagen/bitcoin">Bitcoin in der Anlagen-Datenbank</TL>.
          </p>
        </Fliesstext>
        {BTC && (
          <div className={TABELLE_KLASSE}>
            <RuhigeTabelle
              merkmalTitel="Kurs"
              beschriftung={`Kursänderung von Bitcoin in Euro über 6 Monate, 1 Jahr und 5 Jahre, Yahoo Finance, Stand ${kursStand}`}
              spalten={["6 Monate", "1 Jahr", "5 Jahre"]}
              zeilen={[{ schluessel: "bitcoin", merkmal: "Bitcoin in Euro", werte: [BTC.r6m, BTC.r1j, BTC.r5j].map((w) => renditeText(w) ?? "keine Angabe") }]}
            />
          </div>
        )}
        <Fliesstext>
          <p>Quelle: Yahoo Finance, Kurse in Euro, Stand {kursStand}.</p>
        </Fliesstext>
      </section>

      {/* Brücke zum Depot (SEO118-09, Elias: bei fernen Themen vom Zinsproblem des Themas zum eigenen Depot, danach der Top-3-Block). Kein Name von Platz 1 im Text. Der Grund für Platz 1 steht im Schluss. */}
      <DepotBruecke>
        <p>Der Hebel zeigt, wo bei Krypto Zinsen stecken: Er ist ein Darlehen vom Broker, und ein Darlehen kostet Zinsen.</p>
        <p>Auch auf dem Guthaben im Depot können Zinsen laufen. {depotOhneZinsen} von {depotAnzahl} Depots nutzt du ohne Zinsen.</p>
      </DepotBruecke>

      <PartnerHinweis />

      <section id="faq">
        <H2 id={H.fragen.id}>{H.fragen.text}</H2>
        <FragenOffen fragen={FRAGEN} />
      </section>
      <Quellen eintraege={QUELLEN_LISTE} />
    </Base44Seite>
  </main>
);

export default IstBitcoinHalal;
