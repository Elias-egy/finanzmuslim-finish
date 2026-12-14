import type { ReactNode } from "react";
import Seo from "@/components/Seo";
import { BIO, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE } from "@/components/blog/bausteine";
import { Fliesstext, FragenOffen, H2, H3, MATCH_ZIEL, RuhigeTabelle, brotkrumenSchema, faqSchema, topDrei, type Frage, Quellen, quellenZitate } from "@/components/blog/bausteine2";
import {
  Base44Aufruf,
  Base44AufrufRechts,
  Base44Foto,
  Base44Inhalt,
  Base44Kopf,
  Base44Link,
  Base44SatzAufruf,
  Base44Schluss,
  Base44Seite,
  Base44Titelbild,
  PartnerHinweis,
  SELBSTTEST_TEXT,
  type EintragFoto,
  type InhaltEintrag,
  selbsttestTitel,
} from "@/components/blog/bestenlisteBase44";
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import { TITELBILD_F_JPG } from "@/data/titelbilder";
import { depotAnzeige } from "@/data/anzeige/depot";
import { kostenKurz } from "@/data/kostenKurz";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { istFlatexDepot } from "@/data/flatexHinweise";
import { ANLAGE_ZEILE, ANLAGEN_KAUFBAR } from "@/data/anlagenKaufbar";
import { KENNUNGEN } from "@/data/anlageKennungen";
import { halalAnlagen } from "@/data/halalAnlagen";
import { anzahl, depotAnzahl, depotReihe } from "@/data/depotRatgeber";
import { quellenVon } from "@/data/beitragQuellen";
import { beitragName } from "@/data/wissenBeitraege";
import { DEPOT_TOP3_AUFRUF, DEPOT_TOP3_RECHTS, PLATZ_EINS_GRUND_DEPOT } from "./aufrufEnde";

/**
 * /blog/s-broker-erfahrungen (GS1, 13.12.2026), Gameplan-Zeile Nr. 2 (Vault data/seo/seo119/GAMEPLAN-NAECHSTE-WOCHE.md), Art „Anbieter-Beitrag: Erfahrungen“.
 * Hauptwort „s broker erfahrungen“ (480 Suchen, KD 19; Top 10: Finanztip, Reddit, sbroker.de, justETF, kleine Blogs und Foren, also erreichbar).
 * Muslim-Variante geprüft (13.12.2026): „s broker halal“, „s broker haram“, „s broker islamisch“ und „sparkasse broker halal“ haben bei Google keinen Vorschlag und in Semrush
 * keine Zahl; „sparkasse halal etf“ ist ein einzelner Google-Vorschlag ohne Menge und meint die Sparkasse, nicht den S Broker. Darum bleibt das Allgemeinwort mit belegter
 * Chance als Hauptwort, „sparkasse halal etf“ steht als H2 (Monopol), und die Marke der Seite ist die Frage der Muslime: Zinsen auf dem Verrechnungskonto und Halal ETFs.
 *
 * Kein Doppel (D36): „s broker vs trade republic“ und „s broker zinsen“ gehören /blog/s-broker-vs-trade-republic, „trade republic halal“ gehört /blog/trade-republic-halal,
 * „sparkasse alternative“ und „sparkasse halal“ der Karte sparkasse-alternative. Hier steht kein „vs“, keine Trade-Republic-Überschrift und keine Sparkasse-Alternative-Liste.
 * Elias' Maß (SEO118-07, GS1-05): Antwort und Entscheidung früh, ehrlich mit Nachteilen, Aufrufe im ersten Drittel, Muslim-Bezug in jedem Abschnitt, keine Nebensachen.
 * Nie „getestet“, nie „meine Erfahrung“: Ob Elias ein Depot hat, steht hier nicht (memory sag-was-elias-hat-nie-was-nicht). Kein Halal-Urteil über den Broker.
 */

const PFAD = "/blog/s-broker-erfahrungen";
const URL_VOLL = `${SITE}${PFAD}`;
const DEPOT = "/vergleich/depot";
const VERSUS = "/blog/s-broker-vs-trade-republic";
const TR_HALAL = "/blog/trade-republic-halal";
const STAND = "13.12.2026";
const VEROEFFENTLICHT = { text: "13.12.2026", iso: "2026-12-13T09:00:00+01:00" };
const AKTUALISIERT = { text: "13.12.2026", iso: "2026-12-13T09:00:00+01:00" };
export { VEROEFFENTLICHT, AKTUALISIERT };
const RECHTSHINWEIS = `Angaben der Bank und Bewertungen wie am ${STAND} gelesen.`;
const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

/** Quellen im Text, gelesen am 13.12.2026 (Liste unten in beitragQuellen.ts). */
export const SB_QUELLEN = {
  start: "https://www.sbroker.de/",
  preise: "https://www.sbroker.de/handel/preisuebersicht",
  depotSeite: "https://www.sbroker.de/handel/depots-konten/depots-uebersicht/wertpapierdepot",
  depots: "https://www.sbroker.de/node/3",
  depotPlusPreise: "https://www.sbroker.de/fileadmin/redaktion/pdf/DepotPlus/Preisblatt_DepotPlus.pdf",
  depotPlusAgb: "https://www.sbroker.de/fileadmin/redaktion/pdf/DepotPlus/AGB_DepotPlus.pdf",
  uebertrag: "https://sbroker.de/service/leistungen/depotuebertrag",
  finanztip: "https://www.finanztip.de/erfahrungen/s-broker/",
  finanzfluss: "https://www.finanzfluss.de/vergleich/depot/",
  appStore: "https://apps.apple.com/de/app/id6448530718",
} as const;

/** Zahlen der gelesenen Seiten (13.12.2026): Finanztip 11 Berichte, Finanzfluss Note 4,3. */
export const BEWERTUNGEN = {
  finanztip: { berichte: 11, positiv: 73, neutral: 9, negativ: 18 },
  finanzfluss: { note: "4,3", wort: "sehr gut" },
} as const;

/* ------------------------------------------------------------------ */
/* Daten                                                               */
/* ------------------------------------------------------------------ */

const finde = (id: string): RohAnbieter => {
  const a = depotAnzeige.find((x) => x.id === id) as RohAnbieter | undefined;
  if (!a) throw new Error(`${id} fehlt im Depot-Vergleich`);
  return a;
};
const must = <T,>(x: T | null | undefined, was: string): T => {
  if (x == null) throw new Error(`Zählung fehlt: ${was}`);
  return x;
};
export const SB_ID = "s-broker-direkt-depot";
const sb = finde(SB_ID);
const sm = finde("smartbroker-plus-depot");
const SB_PLATZ = depotReihe.findIndex((x) => x.id === SB_ID) + 1;
const SB_LOGO = { id: sb.id, name: sb.name, domain: sb.domain };
const NR_EINS = topDrei()[0].anbieter;
const sbEinsMitLink = NR_EINS.id === SB_ID && Boolean(sb.link);
const sbE = must(anzahl(sb, "halalEtfsFonds"), "S Broker Halal ETFs");
const sbS = must(anzahl(sb, "halalSukuk"), "S Broker Sukuk");
const sbG = must(anzahl(sb, "halalEdelmetalle"), "S Broker ETCs");
const euroWert = (a: RohAnbieter, feld: "depotgebuehr" | "etfSparplanKosten" | "aktienSparplanKosten") => String(a.werte[feld] ?? "").replace(/\s?€$/, " €");
const orderEuro = (a: RohAnbieter) => `${(kostenKurz(a.id, "orderkosten") ?? String(a.werte.orderkosten ?? "")).match(/\d+(?:,\d+)?/)?.[0] ?? ""} €`;
const gratisAb = (a: RohAnbieter) => /ab ([\d.]+)\s?€: 0\s?€/.exec(String(a.werte.orderkosten ?? ""))?.[1] ?? null;
const SM_GRENZE = gratisAb(sm);
const sparrateAb = (a: RohAnbieter) => /^([\d.,]+)\s?€/.exec(String(a.werte.sparrate ?? ""))?.[1] ?? "";
const RHYTHMUS: Record<string, string> = { Woche: "jede Woche", Zweiwöchentlich: "alle 2 Wochen", Monat: "jeden Monat", Zweimonatlich: "alle 2 Monate", Quartal: "jedes Quartal", Halbjahr: "jedes Halbjahr", Jahr: "einmal im Jahr" };
const reihe = (teile: string[]) => (teile.length > 1 ? `${teile.slice(0, -1).join(", ")} und ${teile[teile.length - 1]}` : (teile[0] ?? ""));
const SB_RHYTHMUS = reihe(
  String(sb.werte.intervalle ?? "")
    .split(", ")
    .map((x) => RHYTHMUS[x] ?? x),
);
const appIos = String(sb.werte.appIos ?? "").replace(" / 5", "");
const appAndroid = String(sb.werte.appAndroid ?? "").replace(" / 5", "");
const ZINS_QUELLE = String(sb.quellen?.zinsfreiAbStart?.url ?? SB_QUELLEN.preise);
const ohneZinsen = sb.werte.zinsfreiAbStart === "gut";
/** Nicht-im-Angebot-Teil des Belegs der Halal-ETF-Zeile („Nicht im Angebot: Invesco MSCI ACWI Islamic M-Series.“). */
const HINWEIS_ETF = String(sb.quellen?.halalEtfsFonds?.hinweis ?? "");
const FEHLT_ETF = /Nicht im Angebot: (.*?)\.?$/.exec(HINWEIS_ETF)?.[1] ?? "";
const KAUFBAR_TEILE = (/Kaufbar: (.*?)\.(?: Nicht im Angebot:|$)/.exec(HINWEIS_ETF)?.[1] ?? "").split(", ");

/** „Kaufbar: a, b“ und „Nicht im Angebot: c“ aus dem Beleg einer Zeile (Sukuk, Gold und Silber). */
const teile = (feld: "halalSukuk" | "halalEdelmetalle", art: "Kaufbar" | "Nicht im Angebot"): string[] => {
  const h = String(sb.quellen?.[feld]?.hinweis ?? "");
  const m = art === "Kaufbar" ? /Kaufbar: (.*?)\.(?: Nicht im Angebot:|$)/.exec(h) : /Nicht im Angebot: (.*?)\.?$/.exec(h);
  return m ? m[1].split(", ") : [];
};
const SUKUK = teile("halalSukuk", "Kaufbar");
const SUKUK_FEHLT = teile("halalSukuk", "Nicht im Angebot");
const GOLD = teile("halalEdelmetalle", "Kaufbar");

/** Die Halal ETFs und Fonds aus dem Depot-Vergleich mit ISIN, WKN, Kosten und der Antwort „beim S Broker kaufbar?“ aus den Belegen der Daten. */
type EtfZeile = { name: string; isin: string; wkn: string; kosten: string; kaufbar: boolean; hinweis: string };
export const ETF_ZEILEN: EtfZeile[] = halalAnlagen
  .filter((a) => a.isin && ANLAGE_ZEILE[a.isin] === "halalEtfsFonds")
  .map((a) => {
    const isin = a.isin as string;
    const kaufbar = Boolean(ANLAGEN_KAUFBAR[isin]?.kaufbar.some((k) => k.haus === sb.haus));
    const teil = KAUFBAR_TEILE.find((t) => t.startsWith(a.name) || a.name.startsWith(t.replace(/ \(.*\)$/, ""))) ?? "";
    const hinweis = /\((.*)\)$/.exec(teil)?.[1] ?? "";
    return { name: a.name, isin, wkn: KENNUNGEN[isin]?.wkn ?? "", kosten: a.kostenLabel, kaufbar, hinweis };
  });

/** Aussagen im Text, die fest geschrieben sind und nur stimmen, solange die Daten sie tragen (Test). */
export const DATEN_AUSSAGEN = {
  sbPlatzEins: SB_PLATZ === 1,
  sbEinsMitLink,
  ohneZinsen,
  depotNull: /^0\s?€$/.test(String(sb.werte.depotgebuehr)) && /^0\s?€$/.test(String(sb.werte.etfSparplanKosten)),
  matrixGleichZaehlung: ETF_ZEILEN.filter((z) => z.kaufbar).length === sbE.x && ETF_ZEILEN.length === sbE.y,
  smGratisAb: SM_GRENZE !== null,
  keinWoechentlich: !/Woche/.test(String(sb.werte.intervalle ?? "")) && /Monat/.test(String(sb.werte.intervalle ?? "")),
};

/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

export const TITEL = "S Broker Erfahrungen 2026: was Kunden sagen, was er kostet und welche Halal ETFs du kaufst";
export const TITLE_TAG = "S Broker Erfahrungen 2026: Kosten, Zinsen, Halal ETFs";
export const META = `S Broker Erfahrungen für Muslime: Platz ${SB_PLATZ} von ${depotAnzahl} Depots, was Kunden loben und kritisieren, was er kostet, wie du Zinsen meidest und ${sbE.x} von ${sbE.y} Halal ETFs.`;

/** Foto der Startseite (echt, 1600 × 816, wie auf /blog/s-broker-vs-trade-republic). */
export const FOTO_START: EintragFoto = {
  src: "/blog/versus/s-broker-startseite.jpg",
  alt: "Startseite von S Broker: Logo oben links, darunter Neue Konditionen: Jetzt noch günstiger handeln! und Ab 0,95 € pro Trade",
  breite: 1600,
  hoehe: 816,
};

export const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  kunden: { id: "was-sagen-kunden", text: "Was sagen Kunden über den S Broker?" },
  lob: { id: "was-kunden-loben", text: "Was Kunden loben" },
  kritik: { id: "was-kunden-kritisieren", text: "Was Kunden kritisieren" },
  kosten: { id: "was-kostet-der-s-broker", text: "Was kostet der S Broker?" },
  verrechnung: { id: "verrechnungskonto-und-kontoplus", text: "Wo entstehen beim S Broker Zinsen und was wählst du ab?" },
  etfs: { id: "welche-halal-etfs", text: "Welche Halal ETFs gibt es beim S Broker?" },
  sukukGold: { id: "sukuk-gold-silber", text: "Sukuk, Gold und Silber beim S Broker" },
  sparkasse: { id: "sparkasse-halal-etf", text: "Sparkasse Halal ETF: geht das beim S Broker?" },
  plus: { id: "direkt-depot-oder-depotplus", text: "S Broker DirektDepot oder DepotPlus?" },
  eroeffnen: { id: "depot-eroeffnen", text: "Wie eröffne ich ein Depot beim S Broker?" },
  nachteile: { id: "fuer-wen-passt-er-nicht", text: "Für wen passt der S Broker nicht?" },
  alternativen: { id: "alternativen", text: "Welche Depots gibt es neben dem S Broker?" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.kunden.id, titel: H.kunden.text },
  { id: H.lob.id, titel: H.lob.text, tief: true },
  { id: H.kritik.id, titel: H.kritik.text, tief: true },
  { id: H.kosten.id, titel: H.kosten.text },
  { id: H.verrechnung.id, titel: H.verrechnung.text },
  { id: H.etfs.id, titel: H.etfs.text },
  { id: H.sukukGold.id, titel: H.sukukGold.text, tief: true },
  { id: H.sparkasse.id, titel: H.sparkasse.text, tief: true },
  { id: H.plus.id, titel: H.plus.text },
  { id: H.eroeffnen.id, titel: H.eroeffnen.text },
  { id: H.nachteile.id, titel: H.nachteile.text },
  { id: H.alternativen.id, titel: H.alternativen.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

const QUELLEN_LISTE = quellenVon("s-broker-erfahrungen");
const SCHLUSS = {
  titel: `Bau dein Vermögen halal auf: mein Platz ${SB_PLATZ} unter ${depotAnzahl} Depots`,
  knopfText: "Ich möchte starten",
  ziel: sb.link!,
  partner: true,
  grund: PLATZ_EINS_GRUND_DEPOT,
};

const extern = (href: string, text: ReactNode) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {text}
  </a>
);

/** Name eines Depots im Text: mit Partnerlink und Sternchen, wo die Daten einen haben; flatex nur als Name (Pflichthinweise von flatex gelten an jedem Knopf, flatexHinweise.ts). */
const NameLink = ({ a }: { a: RohAnbieter }) =>
  a.link && !istFlatexDepot(a.id) ? (
    <Base44Link href={a.link} partner>
      {a.name}*
    </Base44Link>
  ) : (
    <>{a.name}</>
  );

const ALT1 = depotReihe[1] as unknown as RohAnbieter;
const ALT2 = depotReihe[2] as unknown as RohAnbieter;
const ALT_PLAETZE = [depotReihe.findIndex((x) => x.id === ALT1.id) + 1, depotReihe.findIndex((x) => x.id === ALT2.id) + 1];

const FRAGEN: Frage[] = [
  {
    frage: "Ist der S Broker seriös?",
    antwort: [
      <>
        Ja. Der S Broker gehört zur Sparkassen-Finanzgruppe, und das Geld auf dem Konto unterliegt der Einlagensicherung der Sparkassen-Finanzgruppe, so steht es auf der Seite {extern(SB_QUELLEN.depots, "Depots beim S Broker")}.
      </>,
    ],
  },
  {
    frage: "Was kostet das Depot beim S Broker?",
    antwort: [
      `Die Depotführung kostet ${euroWert(sb, "depotgebuehr")}, die Ausführung eines ETF-Sparplans ${euroWert(sb, "etfSparplanKosten")} und eine Order über die Sofortorder ${orderEuro(sb)}.`,
      <>
        So steht es in der {extern(SB_QUELLEN.preise, "Preisübersicht")}, Stand {STAND}.
      </>,
    ],
  },
  {
    frage: "Zahlt der S Broker Zinsen auf mein Guthaben?",
    antwort: [
      ohneZinsen
        ? "Das Verrechnungskonto des S Broker zahlt 0,00 % Zinsen. Das Tagesgeldkonto KontoPlus, das bei der Depoteröffnung mit eröffnet wird, zahlt Zinsen: Lege dort nichts an."
        : "Das hängt vom Konto ab.",
    ],
  },
  {
    frage: "Welche Halal ETFs kann ich beim S Broker kaufen?",
    antwort: [`Beim S Broker kaufst du ${sbE.x} der ${sbE.y} Halal ETFs und Fonds aus unserem Vergleich. Mit ISIN steht die ganze Liste oben in der Tabelle.`],
  },
  {
    frage: "Muss ich Sparkassen-Kunde sein, um ein Depot beim S Broker zu eröffnen?",
    antwort: [
      <>
        Nein. Du brauchst nur ein Girokonto bei einer Sparkasse oder Bank, musst mindestens 18 Jahre alt und voll geschäftsfähig sein ({extern(SB_QUELLEN.depotSeite, "Seite Wertpapierdepot")}).
      </>,
    ],
  },
  {
    frage: "Ab welchem Betrag kann ich beim S Broker einen Sparplan starten?",
    antwort: [
      `Ab ${sparrateAb(sb)} € im Monat. Die Ausführung kostet ${euroWert(sb, "etfSparplanKosten")}. Der Sparplan läuft ${SB_RHYTHMUS}.`,
    ],
  },
  {
    frage: "Wie lange dauert der Depotübertrag zum S Broker?",
    antwort: [
      <>
        Die Bank nennt „in der Regel wenige Tage“, ganz oder teilweise möglich. Das Kündigen des alten Depots ist kostenlos, so steht es auf der Seite {extern(SB_QUELLEN.uebertrag, "Depotübertrag")}.
      </>,
    ],
  },
  {
    frage: "Wie gut ist die S Broker App?",
    antwort: [`Im Depot-Vergleich steht die App bei ${appIos} von 5 Sternen im App Store und bei ${appAndroid} von 5 bei Google Play.`],
  },
];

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
      about: { "@type": "Organization", name: "S Broker AG & Co. KG", url: "https://www.sbroker.de/" },
      datePublished: VEROEFFENTLICHT.iso,
      dateModified: AKTUALISIERT.iso,
      inLanguage: "de",
      citation: quellenZitate(QUELLEN_LISTE),
    },
    faqSchema(FRAGEN, URL_VOLL),
    brotkrumenSchema({ rubrik: "", titel: TITEL, url: URL_VOLL, pfadName: "Blog" }),
    {
      "@type": "Person",
      "@id": `${SITE}/ueber-mich#elias`,
      name: "Elias El-Gendy",
      jobTitle: "Gründer von finanzmuslim",
      description: BIO,
      url: `${SITE}/ueber-mich`,
      image: `${SITE}/elias-el-gendy.webp`,
      email: "elias@finanzmuslim.com",
      worksFor: { "@id": `${SITE}/#organization` },
      knowsAbout: ["Halal Investieren", "Islamic Finance", "Halal ETFs", "Depot", "Riba"],
      sameAs: PROFILE,
    },
    {
      "@type": "Organization",
      "@id": `${SITE}/#organization`,
      name: "finanzmuslim",
      url: SITE,
      logo: `${SITE}/apple-touch-icon.png`,
      description: "Bildung für islamkonformes (halal) Investieren: Guides, Rechner und Kriterien-Checks für Muslime in Deutschland.",
      founder: { "@id": `${SITE}/ueber-mich#elias` },
      contactPoint: { "@type": "ContactPoint", email: "elias@finanzmuslim.com", contactType: "customer support" },
      sameAs: [INSTAGRAM, "https://www.tiktok.com/@finanz.muslim", YOUTUBE, LINKEDIN_FIRMA],
    },
  ],
});

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const SBrokerErfahrungen = () => (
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
      schluss={<Base44Schluss {...SCHLUSS} anbieter={sb.name} logo={SB_LOGO} />}
      fuss={<p className="max-w-[760px] text-[13px] leading-relaxed text-muted-foreground">{RECHTSHINWEIS}</p>}
    >
      <Fliesstext>
        <p data-hook="">
          Viele Muslime haben ihr Girokonto bei der Sparkasse und fragen sich, ob der Broker der Sparkasse ohne Zinsen geht. Hier siehst du, was Kunden über den S Broker sagen und welche Halal ETFs du dort kaufst.
        </p>
        <p data-antwort-zuerst="">
          {/* GS2 (14.12.2026): Prüfer-Fund, nie „Hauptwort:“ am Satzanfang (Elias SEO118-09). */}
          Beim S Broker kaufst du {sbE.x} von {sbE.y} Halal ETFs, die Depotführung kostet {euroWert(sb, "depotgebuehr")}, und in meinem Vergleich von {depotAnzahl} Depots liegt er auf
          Platz {SB_PLATZ}.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            <li>
              <strong>Für Muslime:</strong> Platz {SB_PLATZ} von {depotAnzahl} Depots in meinem Vergleich. Allgemein bewertet gibt ihm {extern(SB_QUELLEN.finanzfluss, "Finanzfluss")} die Note {BEWERTUNGEN.finanzfluss.note} (
              {BEWERTUNGEN.finanzfluss.wort}).
            </li>
            <li>
              <strong>Zinsen:</strong> Das Verrechnungskonto zahlt 0,00 %. Das Tagesgeldkonto KontoPlus, das bei der Eröffnung mitkommt, lässt du leer.
            </li>
            <li>
              <strong>Halal ETFs:</strong> {sbE.x} von {sbE.y}, dazu {sbS.x} von {sbS.y} islamische Anleihen und {sbG.x} von {sbG.y} Gold- und Silberprodukte.
            </li>
            <li>
              <strong>Kosten:</strong> {DATEN_AUSSAGEN.depotNull ? `Depot und ETF-Sparplan ${euroWert(sb, "depotgebuehr")}` : `Depot ${euroWert(sb, "depotgebuehr")}`}, Order {orderEuro(sb)}.
            </li>
            <li>
              <strong>Lob:</strong> die neue App und das breite Angebot an Sparplänen.
            </li>
            <li>
              <strong>Kritik:</strong> Die Eröffnung dauert bei manchen Wochen.
            </li>
          </ul>
          <p>
            Alle {depotAnzahl} Depots nebeneinander siehst du hier: <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>.
          </p>
        </Fliesstext>
      </section>

      {/* Block 1: Top 3 früh, direkt nach „Kurz gesagt“ (Elias GS1-05: Aufrufe schon im ersten Drittel). */}
      <Base44Aufruf erster {...DEPOT_TOP3_AUFRUF} stelle="text-frueh" />

      <section>
        <H2 id={H.kunden.id}>{H.kunden.text}</H2>
        <Fliesstext>
          <p>Allgemein bewerten Kunden und Redaktionen den S Broker gut. Die Tabelle zeigt je Quelle die Note, worauf sie beruht und wann ich sie gelesen habe.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Quelle"
            kompakt
            beschriftung="Bewertungen des S Broker nach Quelle: Note, Grundlage und Stand"
            spalten={["Note", "Grundlage", "Stand"]}
            zeilen={[
              {
                schluessel: "finanzmuslim",
                merkmal: <TL to={DEPOT}>finanzmuslim</TL>,
                werte: [`Platz ${SB_PLATZ} von ${depotAnzahl}`, "Für Muslime verglichen: Zinsen, Halal ETFs, Kosten, Sparplan, App und Service", STAND],
              },
              {
                schluessel: "finanzfluss",
                merkmal: extern(SB_QUELLEN.finanzfluss, "Finanzfluss"),
                werte: [`${BEWERTUNGEN.finanzfluss.note} von 5, ${BEWERTUNGEN.finanzfluss.wort}`, "Allgemein bewertet: Direkt-Depot im Depot-Vergleich", STAND],
              },
              {
                schluessel: "finanztip",
                merkmal: extern(SB_QUELLEN.finanztip, "Finanztip"),
                werte: ["keine Gesamtnote", `Allgemein: ${BEWERTUNGEN.finanztip.positiv} % von ${BEWERTUNGEN.finanztip.berichte} Kundenberichten positiv, ${BEWERTUNGEN.finanztip.negativ} % negativ`, STAND],
              },
              {
                schluessel: "app-store",
                merkmal: extern(SB_QUELLEN.appStore, "App Store"),
                werte: [`${appIos} von 5`, "Allgemein: Bewertung der S Broker App", "wie im Depot-Vergleich"],
              },
            ]}
            quelle="Die Note von finanzmuslim kommt aus meinem Depot-Vergleich für Muslime. Die anderen Bewertungen sind allgemein und stehen so auf den verlinkten Seiten."
          />
        </div>

        <H3 id={H.lob.id}>{H.lob.text}</H3>
        <Fliesstext>
          <p>
            Am häufigsten loben Kunden die neue App. Bei {extern(SB_QUELLEN.finanztip, "Finanztip")} nennt sie ein Kunde am 22.07.2025 gelungen, andere finden sie modern und einfach, mit regelmäßigen Updates.
          </p>
          <p>Gelobt werden außerdem der Kundenservice, das kostenlose Aktienmagazin in der App und die Auswahl an Sparplänen.</p>
        </Fliesstext>

        <H3 id={H.kritik.id}>{H.kritik.text}</H3>
        <Fliesstext>
          <p>
            Am häufigsten die Eröffnung. Ein Kunde wartet am 16.11.2025 seit zwei Monaten, ein anderer beklagt am 13.04.2026 unvollständige Unterlagen. Weitere Berichte nennen Login-Probleme.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.kosten.id}>{H.kosten.text}</H2>
        <Base44Foto foto={FOTO_START} />
        <Fliesstext>
          <p>
            Die Depotführung kostet {euroWert(sb, "depotgebuehr")}. Die Bank schreibt in der {extern(SB_QUELLEN.preise, "Preisübersicht")}: „Die Depotführung ist grundsätzlich komplett kostenlos.“
          </p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Merkmal"
            kompakt
            beschriftung="Das Direkt-Depot des S Broker: Depot, Sparplan, Order, App und Handelsplätze"
            spalten={["S Broker"]}
            zeilen={[
              { schluessel: "depot", merkmal: "Depotführung", werte: [euroWert(sb, "depotgebuehr")] },
              { schluessel: "etf-sparplan", merkmal: "ETF-Sparplan, Ausführung", werte: [euroWert(sb, "etfSparplanKosten")] },
              { schluessel: "aktien-sparplan", merkmal: "Aktien-Sparplan, Ausführung", werte: [euroWert(sb, "aktienSparplanKosten")] },
              { schluessel: "order", merkmal: "Order, Sofortorder", werte: [orderEuro(sb)] },
              { schluessel: "sparrate", merkmal: "Sparrate", werte: [String(sb.werte.sparrate ?? "").replace(/(\d)\s?€/g, "$1 €")] },
              { schluessel: "rhythmus", merkmal: "Sparplan läuft", werte: [SB_RHYTHMUS] },
              { schluessel: "handel", merkmal: "Handelsplätze", werte: [String(sb.werte.handelsplaetze ?? "")] },
              { schluessel: "app", merkmal: "App iOS und Android", werte: [`${appIos} und ${appAndroid} von 5`] },
            ]}
            quelle={
              <>
                Angaben der Bank aus meinem Depot-Vergleich, Stand {STAND}. Kosten: {extern(SB_QUELLEN.preise, "Preisübersicht des S Broker")}.
              </>
            }
          />
        </div>
        <Fliesstext>
          <p>
            Wählst du den Handelsplatz selbst, kostet die Order {orderEuro(sb)} plus 0,25 % vom Orderwert, an Xetra und deutschen Parkettbörsen kommen 2,45 € Handelsplatzentgelt dazu. Mit der Sofortorder zahlst du{" "}
            {orderEuro(sb)}.
          </p>
          <p>
            Für deinen Sparplan in Halal ETFs gilt: „Die Ausführung von allen Aktien-, ETF- und Zertifikate-Sparplänen ist komplett kostenlos.“ Die Mindestsparrate beträgt {sparrateAb(sb)} €.
          </p>
        </Fliesstext>
      </section>

      <Base44Aufruf form="match" titel={selbsttestTitel("depot", depotAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL} stelle="text-kurz" />

      <section>
        <H2 id={H.verrechnung.id}>{H.verrechnung.text}</H2>
        <Fliesstext>
          <p>
            Auf dem Verrechnungskonto, über das dein Depot abrechnet, zahlt der S Broker {ohneZinsen ? "0,00 %" : "Zinsen"}: In der {extern(ZINS_QUELLE, "Preisübersicht")} steht „Guthaben auf Verrechnungskonto
            bei S Broker AG & Co. KG: 0,00 % p.a.“ Dort entsteht dir also nichts.
          </p>
          <p>
            Zinsen gibt es auf dem Tagesgeldkonto KontoPlus.</p>
          <p>
            Wählst du ein Verrechnungskonto beim S Broker, wird es, so die Seite {extern(SB_QUELLEN.depotSeite, "Wertpapierdepot")}, bei der Depoteröffnung
            automatisch mit eröffnet. Als Muslim zahlst du dort nichts ein, dann fallen keine Zinsen an.
          </p>
          <p>
            Ob und wie du das KontoPlus nach der Eröffnung schließen kannst, nennt die Bank auf diesen Seiten nicht. Frag dazu direkt beim Kundenservice nach.
          </p>
          <p>
            Zinsen kosten dich außerdem die Überziehung des Verrechnungskontos und der Wertpapierkredit, beide führt die Preisübersicht mit Sollzinsen. Beides brauchst du für einen Sparplan nicht.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.etfs.id}>{H.etfs.text}</H2>
        <Fliesstext>
          <p>
            Beim S Broker kaufst du {sbE.x} der {sbE.y} Halal ETFs und Fonds aus meinem Vergleich. Die Tabelle zeigt jeden mit ISIN. {FEHLT_ETF ? `Es fehlt nur der ${FEHLT_ETF.replace(/\.$/, "")}.` : ""}
          </p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Halal ETF oder Fonds"
            kompakt
            beschriftung="Halal ETFs und Fonds beim S Broker mit ISIN, WKN und Kosten im Jahr"
            spalten={["ISIN", "Kosten", "Beim S Broker"]}
            zeilen={ETF_ZEILEN.map((z) => ({
              schluessel: z.isin,
              merkmal: z.name,
              werte: [z.isin, z.kosten, z.kaufbar ? (z.hinweis ? `Ja, ${z.hinweis}` : "Ja") : "Nein"],
            }))}
            quelle={
              <>
                Welche Papiere kaufbar sind, steht auf der {extern(SB_QUELLEN.start, "Wertpapiersuche des S Broker")}, gelesen am {String(sb.quellen?.halalEtfsFonds?.stand ?? STAND)}. Kosten aus meiner Halal-Anlagen-Datenbank.
              </>
            }
          />
        </div>
        <Fliesstext>
          <p>
            Dazu kaufst du {sbS.x} von {sbS.y} islamischen Anleihen und {sbG.x} von {sbG.y} Gold- und Silberprodukten aus meinem Vergleich. Einen Sparplan richtest du ab {sparrateAb(sb)} € ein, er läuft {SB_RHYTHMUS}.
          </p>
          <p>
            Wie du als Anfänger startest, steht in <TL to="/blog/halal-investieren">{beitragName("/blog/halal-investieren")}</TL>.
          </p>
        </Fliesstext>

        <H3 id={H.sukukGold.id}>{H.sukukGold.text}</H3>
        <Fliesstext>
          <p>
            Islamische Anleihen (Sukuk) kaufst du beim S Broker {sbS.x} von {sbS.y}: {reihe(SUKUK)}. {SUKUK_FEHLT.length ? `Nicht im Angebot ist der ${reihe(SUKUK_FEHLT)}.` : ""}
          </p>
          <p>
            Bei Gold und Silber führt der S Broker alle {sbG.y} Produkte aus meinem Vergleich, zum Beispiel {GOLD[0]} und {GOLD[GOLD.length - 1]}. Das sind Wertpapiere, die du im Depot kaufst, kein Barrengold im Tresor.
          </p>
        </Fliesstext>

        <H3 id={H.sparkasse.id}>{H.sparkasse.text}</H3>
        <Fliesstext>
          <p>
            Ja. Der S Broker ist der Broker der Sparkassen-Finanzgruppe. Du brauchst dafür kein Girokonto bei der Sparkasse, eines bei irgendeiner Sparkasse oder Bank reicht. Die Halal ETFs oben kaufst du dort online.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.plus.id}>{H.plus.text}</H2>
        <Fliesstext>
          <p>
            Beim DirektDepot hast du ein eigenes Verrechnungskonto beim S Broker, und das zahlt keine Zinsen. Beim DepotPlus ist dein Girokonto bei der Sparkasse das Verrechnungskonto,
            so steht es in den {extern(SB_QUELLEN.depotPlusAgb, "Geschäftsbedingungen des DepotPlus")}.
          </p>
          <p>
            Die Depotführung ist ebenfalls entgeltfrei, so steht es in der {extern(SB_QUELLEN.depotPlusPreise, "Preisübersicht des DepotPlus")}. Ob dein Girokonto Zinsen zahlt oder einen Dispo einräumt, steht dort nicht. Prüfe das
            bei deiner Sparkasse, oder nimm das DirektDepot.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.eroeffnen.id}>{H.eroeffnen.text}</H2>
        <Fliesstext>
          <p>
            Du eröffnest das Depot online. Du wählst das Depot, gibst deine Daten ein und weist dich dann aus, online oder in einer Postfiliale.</p>
          <p>
            Die Bank fragt dabei deine Erfahrungen und Kenntnisse ab, das ist gesetzlich
            vorgeschrieben. Voraussetzung ist ein Alter von mindestens 18 Jahren und ein Girokonto bei einer Sparkasse oder Bank.
          </p>
          <p>Achte beim Verrechnungskonto auf den Zinsschritt: Das KontoPlus kommt mit, du zahlst dort nichts ein.</p>
          <p>
            Kommst du von einem anderen Depot, geht der Übertrag online, ganz oder teilweise. Die Bank nennt „in der Regel wenige Tage“ und weist das Kündigen des alten Depots als kostenlos aus.
          </p>
        </Fliesstext>
      </section>

      <Base44SatzAufruf frage={`Willst du alle ${depotAnzahl} Depots nebeneinander sehen?`} linkText={ANKER_VERGLEICH[DEPOT]} ziel={DEPOT} stelle="text-mitte" />

      <section>
        <H2 id={H.nachteile.id}>{H.nachteile.text}</H2>
        <Fliesstext>
          <p>
            Der S Broker passt weniger, wenn dir jede Order nichts kosten soll. Die Sofortorder kostet {orderEuro(sb)}
            {DATEN_AUSSAGEN.smGratisAb ? `, bei Smartbroker+ kostet eine Order ab ${SM_GRENZE} € nichts` : ""}.
          </p>
          <p>Wer die Order selbst an einem Handelsplatz setzt, zahlt mehr als {orderEuro(sb)}. Das Handelsplatzentgelt kommt dazu.</p>
          <p>
            Dein Sparplan läuft höchstens jeden Monat. Wöchentlich sparen geht nicht.
          </p>
          <p>
            Es fehlt {FEHLT_ETF ? `der ${FEHLT_ETF.replace(/\.$/, "")}` : "einer der Halal ETFs"}, und bei den islamischen Anleihen {sbS.x} von {sbS.y}. Die Android App steht im Vergleich bei {appAndroid}, die iOS App bei {appIos}.
          </p>
          <p>
            Die Eröffnung kann dauern: Kunden berichten bei Finanztip von mehreren Wochen. Plane sie früh ein.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.alternativen.id}>{H.alternativen.text}</H2>
        <Fliesstext>
          <p>
            Auf Platz {ALT_PLAETZE[0]} und {ALT_PLAETZE[1]} meines Vergleichs folgen <NameLink a={ALT1} /> und <NameLink a={ALT2} />. Den direkten Vergleich mit Trade Republic findest du hier:{" "}
            <TL to={VERSUS}>{beitragName(VERSUS)}</TL>
          </p>
          <p>
            Hast du Trade Republic schon auf dem Handy? Dann hilft dir <TL to={TR_HALAL}>{beitragName(TR_HALAL)}</TL>.
          </p>
        </Fliesstext>
      </section>

      {/* Block 3: Platz 1 direkt zum S Broker, hier ist er selbst Platz 1; danach kein Aufruf mehr. */}
      {DATEN_AUSSAGEN.sbEinsMitLink && (
        <Base44Aufruf
          form="eins"
          titel={`Platz ${SB_PLATZ} von ${depotAnzahl} Depots: ${sb.name}`}
          satz={`${sbE.x} von ${sbE.y} Halal ETFs, Verrechnungskonto ohne Zinsen, Order für ${orderEuro(sb)}.`}
          knopfText={`Zu ${sb.name}`}
          ziel={sb.link!}
          partner
          logos={[SB_LOGO]}
          stelle="text-nr1"
        />
      )}

      <PartnerHinweis />

      <section>
        <H2 id={H.fragen.id}>{H.fragen.text}</H2>
        <FragenOffen fragen={FRAGEN} />
      </section>
      <Quellen eintraege={QUELLEN_LISTE} />
    </Base44Seite>
  </main>
);

export { PFAD };
export default SBrokerErfahrungen;
