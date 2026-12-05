import Seo from "@/components/Seo";
import { BIO, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE } from "@/components/blog/bausteine";
import { Fliesstext, FragenOffen, H2, H3, MATCH_ZIEL, RuhigeTabelle, TOP3_ZIEL, brotkrumenSchema, faqSchema, topDrei, type Frage } from "@/components/blog/bausteine2";
import {
  Base44Aufruf,
  Base44AufrufRechts,
  Base44Inhalt,
  Base44Kopf,
  Base44Schluss,
  Base44Seite,
  Base44TitelbildFoto,
  PartnerHinweis,
  SELBSTTEST_TEXT,
  type InhaltEintrag,
  selbsttestTitel,
} from "@/components/blog/bestenlisteBase44";
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import { kostenKurz } from "@/data/kostenKurz";
import { TITELBILD } from "@/data/titelbilder";
import { DEPOT_HALAL_SATZ, anzahl, depotAnzahl, depotOhneZinsen, depotReihe, tradeRepublic } from "@/data/depotRatgeber";
import { zinsHinweis } from "@/data/zinsHinweise";
import { DERIVATE, KREDIT_MARGIN, ZINS_RIBA, ZINS_SPENDEN } from "@/data/halalDepotSaetze";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { fotoDa } from "@/lib/blogFotos";

/**
 * C5 „Ist Trade Republic halal? Erfahrungen 2026 mit Zinsen, Kosten und Halal ETFs“, erstes Muster der Art „Erfahrung und Deep Dive“ (SEO103 Nacht, 04.12.2026).
 *
 * Bauvorschrift: ~/Desktop/0_ABLAGE/AgenticOS/AgenticOS/data/seo/ENDSYSTEM.md, Abschnitt 1 und 2.4:
 *  (a) H1 wortgleich die Karte C5 der Themenliste (THEMEN Z. 559). Der Title-Tag ist kürzer (P3: unter 60), beginnt mit der Frage.
 *  (c) Reihenfolge: Kopf, Einstieg, Aufruf 1 (Platz der Marke und Top 3), H2 „Kurz gesagt“ mit kleiner Tabelle, Aufruf 2 (Selbsttest), H2 „Was ist Trade Republic?“,
 *      H2 „Was du bekommst“, [H2 „Was Nutzer sagen“ fehlt: keine echte Quelle], [H2 „Meine Erfahrung“ fehlt: Elias liefert die eigenen App-Bilder erst],
 *      H2 „Passt Trade Republic zu dir als Muslim?“, H2 „Alternativen aus unserem Vergleich“ mit Aufruf 3, H2 „Fazit“, H2 „Häufige Fragen“, Schluss.
 *  (d) Tabelle „Kurz gesagt“: Kosten, Zinsen aufs Guthaben (abschaltbar), Halal-Auswahl, Platz im Vergleich.
 *  (f) Titelbild: Startseite von Trade Republic (Elias' Foto SEO99-11, ohne Zinswerbung) im Rahmen der anderen Titelbilder (20 px Rand am Handy, R1.17).
 *
 * Halal: kein eigenes Urteil. Die Antwort auf die Frage im Titel steht nur aus den Daten des Depot-Vergleichs (zinsfreiAbStart „gut“ mit Beleg der Zinsseite
 * von Trade Republic, Zählungen mit Beleg der Wertpapierliste) und den geprüften Sätzen (DEPOT_HALAL_SATZ, halalDepotSaetze.ts, zinsHinweis). Trade Republic wird
 * nicht schlechtgeredet: Es geht ohne Zinsen, der Haken ist die Auswahl.
 *
 * B1 Paket 1 (Top-Level-Plan v2, 05.12.2026, S/umstellen.tsv Z. 2 und 3): /blog/trade-republic-alternative und diese Seite sind eine Seite.
 * Hauptwort „trade republic halal“ (20), Title „Trade Republic halal? Zinsen abschalten, 6 Alternativen“, H1 nach Plan. H2 nach den gemessenen
 * Wörtern: „Trade Republic Zinsen deaktivieren“ (90), „Trade Republic Alternative“ (1.600), „Ist Trade Republic halal?“ (20) und die KI-Frage
 * „Was ist eine gute Trade Republic Alternative für Muslime?“ mit Antwort-Satz. Der erste Absatz beantwortet die Zinsfrage mit dem Beleg der
 * Zinsseite von Trade Republic (quellen.zinsfreiAbStart.url). Die alte Adresse leitet hierher (routen.ts weiterleitungen, seo: true).
 */

const PFAD = "/blog/trade-republic-halal";
const URL_VOLL = `${SITE}${PFAD}`;
const DEPOT = "/vergleich/depot";
const VEROEFFENTLICHT = { text: "04.12.2026", iso: "2026-12-04T09:00:00+01:00" };
const AKTUALISIERT = { text: "05.12.2026", iso: "2026-12-05T09:00:00+01:00" };
const RECHTSHINWEIS =
  "Dieser Beitrag dient zu Bildungszwecken, ist keine Fatwa und keine Anlageberatung. Zahlen und Reihenfolge stammen aus unserem Depot-Vergleich. Investitionen in Wertpapiere sind mit Risiken verbunden, bis hin zum Totalverlust.";

const TABELLE_KLASSE =
  "[&_tbody_th]:font-extrabold [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

/* ------------------------------------------------------------------ */
/* Daten                                                               */
/* ------------------------------------------------------------------ */

const must = <T,>(x: T | null | undefined, was: string): T => {
  if (x == null) throw new Error(`Daten fehlen: ${was}`);
  return x;
};
export const tr = must(tradeRepublic as RohAnbieter | undefined, "Trade Republic im Depot-Vergleich");
const platz = (a: RohAnbieter) => depotReihe.findIndex((x) => x.id === a.id) + 1;
export const TR_PLATZ = platz(tr);
const trE = must(anzahl(tr, "halalEtfsFonds"), "Halal ETFs Trade Republic");
const trS = must(anzahl(tr, "halalSukuk"), "Sukuk Trade Republic");
const trG = must(anzahl(tr, "halalEdelmetalle"), "ETCs Trade Republic");
const euroWert = (s: unknown) => String(s ?? "").replace(/\s?€/g, " €");
const zinsTr = zinsHinweis("depot", tr) ?? "";
const reihe = (teile: string[], und = "und") => (teile.length > 1 ? `${teile.slice(0, -1).join(", ")} ${und} ${teile[teile.length - 1]}` : (teile[0] ?? ""));

/** „Kaufbar: …“ und „Nicht im Angebot: …“ aus dem Beleg der Wertpapierliste von Trade Republic (quellen.halalEtfsFonds.hinweis). */
const teil = (feld: "halalEtfsFonds" | "halalSukuk", art: "Kaufbar" | "Nicht im Angebot") => {
  const h = String(tr.quellen?.[feld]?.hinweis ?? "");
  const m = art === "Kaufbar" ? /Kaufbar: (.*?)\.(?: Nicht im Angebot:|$)/.exec(h) : /Nicht im Angebot: (.*?)\.?$/.exec(h);
  return m ? m[1].split(", ") : [];
};
export const TR_ETFS = teil("halalEtfsFonds", "Kaufbar");
const TR_FEHLT = teil("halalEtfsFonds", "Nicht im Angebot");
const TR_SUKUK = teil("halalSukuk", "Kaufbar");

const RHYTHMUS: Record<string, string> = { Woche: "jede Woche", Zweiwöchentlich: "alle 2 Wochen", Monat: "jeden Monat", Quartal: "jedes Quartal", Halbjahr: "jedes Halbjahr", Jahr: "einmal im Jahr" };
const rhythmus = reihe(String(tr.werte.intervalle ?? "").split(", ").map((w) => RHYTHMUS[w] ?? w), "oder");
const sparrate = /^([\d.,]+)\s?€ bis ([\d.,]+)\s?€$/.exec(String(tr.werte.sparrate ?? ""));
const sterne = (s: unknown) => String(s ?? "").replace(" / 5", "");

const nr1 = topDrei()[0];
const NR_EINS = nr1.anbieter;
const NR_EINS_LOGO = { id: NR_EINS.id, name: NR_EINS.name, domain: NR_EINS.domain };
const nrEinsE = must(anzahl(NR_EINS, "halalEtfsFonds"), "Halal ETFs der Nr. 1");
const VORAN = depotReihe.slice(0, TR_PLATZ - 1);
/** B1: die sechs Depots vor Trade Republic als „Trade Republic Alternative“ (wie bisher /blog/trade-republic-alternative, MAX_LISTE 6). */
export const MAX_LISTE = 6;
export const ALTERNATIVEN: RohAnbieter[] = VORAN.slice(0, MAX_LISTE);
const N = ALTERNATIVEN.length;
const platzIm = (a: RohAnbieter) => depotReihe.findIndex((x) => x.id === a.id) + 1;
const orderKurz = (a: RohAnbieter) => euroWert(kostenKurz(a.id, "orderkosten") ?? a.werte.orderkosten);
const etfVon = (a: RohAnbieter) => must(anzahl(a, "halalEtfsFonds"), `Halal ETFs ${a.name}`);
/** Beleg der Zinsfrage: Zinsseite von Trade Republic aus dem Depot-Vergleich. */
export const TR_ZINS_QUELLE = String(tr.quellen?.zinsfreiAbStart?.url ?? "");

/** Aussagen, die fest im Text stehen und nur gelten, solange die Daten sie tragen (Test tradeRepublicHalal.test.tsx). */
export const DATEN_AUSSAGEN = {
  /** „Ohne Zinsen nutzbar“: Zins-Ampel grün im Depot-Vergleich */
  ohneZinsen: tr.werte.zinsfreiAbStart === "gut",
  /** „Die Zinsen laufen erst, wenn du sie einschaltest“ (Beleg Zinsseite von Trade Republic) */
  zinsenNurAufWunsch: /Zinsen laufen nicht ohne eigene Aktivierung/.test(String(tr.quellen?.zinsfreiAbStart?.hinweis ?? "")),
  /** Es fehlen die vier HSBC-ETFs, Comgest und Franklin (sechs Namen im Beleg) */
  fehlenVierHsbc: TR_FEHLT.filter((n) => n.startsWith("HSBC")).length === 4 && TR_FEHLT.length === trE.y - trE.x,
  /** Depot und ETF-Sparplan kosten 0 € */
  depotSparplanNull: /^0\s?€$/.test(String(tr.werte.depotgebuehr)) && /^0\s?€$/.test(String(tr.werte.etfSparplanKosten)),
  /** Der Sparplan geht auch jede Woche */
  woechentlich: /Woche/.test(String(tr.werte.intervalle ?? "")),
  /** Die Steuer wird abgeführt */
  steuer: tr.werte.kapest === true,
  /** Die Nr. 1 des Depot-Vergleichs hat mehr Halal ETFs als Trade Republic und einen Partnerlink */
  nrEinsMehrEtfs: nrEinsE.x > trE.x && Boolean(NR_EINS.link),
  /** Trade Republic liegt nicht auf Platz 1 (sonst kein Abschnitt „Alternativen“) */
  nichtPlatzEins: TR_PLATZ > 1,
  /** B1: sechs Alternativen vor Trade Republic, alle mit mehr Halal ETFs und ohne Zinsen nutzbar */
  sechsAlternativen: N === 6 && ALTERNATIVEN.every((a) => etfVon(a).x > trE.x && a.werte.zinsfreiAbStart === "gut"),
};

/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

/** B1 (Plan v2 Abschnitt 9): H1 beginnt wortgleich mit dem Hauptwort „Trade Republic halal“. */
export const TITEL = "Trade Republic halal? Was Muslime bei Zinsen und Depot wissen müssen";
/** Title-Tag unter 60 Zeichen (P1 S1): Hauptwort vorn, dazu „Zinsen abschalten“ und die Alternativen. */
export const TITLE_TAG = `Trade Republic halal? Zinsen abschalten, ${N} Alternativen`;
export const META = `Trade Republic halal? So schaltest du die Zinsen ab, das kostet es, und ${trE.x} von ${trE.y} Halal ETFs kaufst du dort. Dazu ${N} Alternativen aus unserem Vergleich.`;

const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt: Trade Republic für Muslime" },
  was: { id: "was-ist-trade-republic", text: "Was ist Trade Republic?" },
  bekommst: { id: "was-du-bekommst", text: "Was du bei Trade Republic bekommst" },
  etfs: { id: "halal-etfs-bei-trade-republic", text: "Halal ETFs bei Trade Republic" },
  sukukGold: { id: "islamische-anleihen-und-gold", text: "Islamische Anleihen und Gold" },
  sparplan: { id: "sparplan", text: "Sparplan" },
  kosten: { id: "trade-republic-kosten", text: "Trade Republic Kosten" },
  zinsen: { id: "trade-republic-zinsen-deaktivieren", text: "Trade Republic Zinsen deaktivieren" },
  passt: { id: "ist-trade-republic-halal", text: "Ist Trade Republic halal?" },
  kredit: { id: "kredit-und-derivate", text: "Kredit und Derivate" },
  auswahl: { id: "halal-auswahl", text: "Die Halal-Auswahl" },
  alternativen: { id: "trade-republic-alternative", text: "Trade Republic Alternative" },
  kiFrage: { id: "gute-trade-republic-alternative", text: "Was ist eine gute Trade Republic Alternative für Muslime?" },
  fazit: { id: "fazit", text: "Fazit" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zu Trade Republic und halal" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.was.id, titel: H.was.text },
  { id: H.bekommst.id, titel: H.bekommst.text },
  { id: H.etfs.id, titel: H.etfs.text, tief: true },
  { id: H.sukukGold.id, titel: H.sukukGold.text, tief: true },
  { id: H.sparplan.id, titel: H.sparplan.text, tief: true },
  { id: H.kosten.id, titel: H.kosten.text, tief: true },
  { id: H.zinsen.id, titel: H.zinsen.text },
  { id: H.passt.id, titel: H.passt.text },
  { id: H.kredit.id, titel: H.kredit.text, tief: true },
  { id: H.auswahl.id, titel: H.auswahl.text, tief: true },
  ...(DATEN_AUSSAGEN.nichtPlatzEins
    ? [
        { id: H.alternativen.id, titel: H.alternativen.text },
        { id: H.kiFrage.id, titel: H.kiFrage.text },
      ]
    : []),
  { id: H.fazit.id, titel: H.fazit.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

const ZINS_AUS_SCHRITTE = "Öffne in der App den Tab „Cash“, tippe auf die Kachel „Zinsen“, dann auf „Verwalten“ und „Deaktivieren“.";

const FRAGEN: Frage[] = [
  {
    frage: "Ist Trade Republic halal?",
    antwort: [
      DEPOT_HALAL_SATZ,
      `${DATEN_AUSSAGEN.ohneZinsen ? "Trade Republic kannst du ohne Zinsen nutzen, wenn die Zinsfunktion in der App aus ist. " : ""}Dort kaufst du ${trE.x} der ${trE.y} Halal ETFs und Fonds aus unserem Vergleich.`,
    ],
  },
  {
    frage: "Wie schalte ich bei Trade Republic die Zinsen ab?",
    antwort: [`${ZINS_AUS_SCHRITTE} Danach bekommst du auf Geld, das nicht angelegt ist, keine Zinsen mehr.`],
  },
  {
    frage: "Welche Halal ETFs gibt es bei Trade Republic?",
    antwort: [
      `Du kaufst dort ${trE.x} der ${trE.y} Halal ETFs und Fonds aus unserem Vergleich.`,
      `Es sind ${reihe(TR_ETFS)}.`,
      <>
        Was sie kosten, steht unter <TL to="/blog/halal-etf">Beste Halal ETFs 2026</TL>.
      </>,
    ],
  },
  {
    frage: "Ist Trade Republic kostenlos?",
    antwort: [
      DATEN_AUSSAGEN.depotSparplanNull
        ? `Fast. Das Depot und der ETF-Sparplan kosten 0 €, eine einzelne Order ${euroWert(tr.werte.orderkosten)}.`
        : `Das Depot kostet ${euroWert(tr.werte.depotgebuehr)}, eine Order ${euroWert(tr.werte.orderkosten)}.`,
    ],
  },
  {
    frage: "Reicht es, die Zinsen von Trade Republic zu spenden?",
    antwort: [`${ZINS_SPENDEN} Lass die Zinsfunktion aus.`],
  },
];

/* ------------------------------------------------------------------ */
/* Schema                                                              */
/* ------------------------------------------------------------------ */

const TITELBILD_DATEI = TITELBILD.erfahrungTradeRepublic;

const graph = () => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": `${URL_VOLL}#beitrag`,
      headline: TITEL,
      description: META,
      image: `${SITE}${TITELBILD_DATEI.src}`,
      mainEntityOfPage: URL_VOLL,
      url: URL_VOLL,
      author: { "@id": `${SITE}/ueber-mich#elias` },
      publisher: { "@id": `${SITE}/#organization` },
      isPartOf: { "@type": "Blog", "@id": `${SITE}/blog#blog`, name: "finanzmuslim Blog", url: `${SITE}/blog` },
      about: { "@type": "Organization", name: "Trade Republic", url: "https://traderepublic.com" },
      datePublished: VEROEFFENTLICHT.iso,
      dateModified: AKTUALISIERT.iso,
      inLanguage: "de-DE",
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
      worksFor: { "@id": `${SITE}/#organization` },
      knowsAbout: ["Halal Investieren", "Islamic Finance", "ETF", "Depot", "Riba"],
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

/* ------------------------------------------------------------------ */
/* Titelbild, Schluss                                                  */
/* ------------------------------------------------------------------ */

const SCHLUSS = {
  titel: `${nrEinsE.x} von ${nrEinsE.y} Halal ETFs, ohne Zinsen aufs Guthaben`,
  knopfText: "Ich möchte starten",
  ziel: NR_EINS.link!,
  partner: true,
};
const SCHLUSS_BILD =
  NR_EINS.id === "s-broker-direkt-depot" && fotoDa("/blog/versus/s-broker-startseite.jpg")
    ? { src: "/blog/versus/s-broker-startseite.jpg", alt: "Bildschirmfoto der Startseite von S Broker", breite: 1600, hoehe: 816 }
    : undefined;

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const TradeRepublicHalal = () => (
  <main className="bg-background">
    <Seo title={TITLE_TAG} description={META} path={PFAD} image={`${SITE}${TITELBILD_DATEI.src}`} jsonLd={graph()} />
    <Base44Seite
      kopf={
        <Base44Kopf
          titel={TITEL}
          // SEO104 (Elias SEO103-01/-05/-06/-10): Erfahrung bekommt das Erfahrungsbild, EIN Querformat-Bild wie bei Base44 (Marke in der Mitte, vier Gesichter, Körper im Vordergrund, leichtes Muster).
          // Hinweis: Die Gesichter sind Fotos von Trade Republics Startseite (fremde Gesichter), bis Elias' eigene App-Bilder da sind (ENDSYSTEM B8).
          bild={<Base44TitelbildFoto {...TITELBILD_DATEI} />}
          veroeffentlicht={VEROEFFENTLICHT}
          aktualisiert={AKTUALISIERT}
          url={URL_VOLL}
        />
      }
      inhalt={<Base44Inhalt eintraege={INHALT} immerKleben />}
      rechts={<Base44AufrufRechts {...SCHLUSS} logo={NR_EINS_LOGO} />}
      schluss={<Base44Schluss {...SCHLUSS} anbieter={NR_EINS.name} bild={SCHLUSS_BILD} logo={SCHLUSS_BILD ? undefined : NR_EINS_LOGO} />}
      fuss={<p className="max-w-[760px] text-[13px] leading-relaxed text-muted-foreground">{RECHTSHINWEIS}</p>}
    >
      <Fliesstext>
        {/* B1 (Hebel 3, Antwort zuerst): der erste Absatz beantwortet die Zinsfrage mit Hauptwort, Zahl und dem Beleg von Trade Republic. */}
        <p>
          {DATEN_AUSSAGEN.zinsenNurAufWunsch
            ? "Bei Trade Republic laufen Zinsen erst, wenn du sie selbst einschaltest, und du kannst sie in der App deaktivieren: So steht es auf der "
            : "Wie Trade Republic Zinsen auf dein Guthaben zahlt, steht auf der "}
          <a href={TR_ZINS_QUELLE} target="_blank" rel="noopener noreferrer">
            Zinsseite von Trade Republic
          </a>
          . Dort kaufst du {trE.x} der {trE.y} Halal ETFs und Fonds aus unserem Vergleich.
        </p>
        <p>Du hast Trade Republic auf dem Handy und fragst dich, ob du das als Muslim nutzen darfst. Hier steht, was das für dich heißt.</p>
      </Fliesstext>

      {/* Aufruf 1 (ENDSYSTEM 2.4 c Nr. 3): Platz der Marke im Vergleich und die Top 3; Ziel das Top-3-Freebie (R1.43). */}
      <Base44Aufruf
        erster
        form="top3"
        titel={`Meine Top 3 Halal-Depots aus ${depotAnzahl}`}
        knopfText="Zu meiner Top 3"
        ziel={TOP3_ZIEL}
        stelle="text-vorn"
      />

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel=""
            beschriftung="Trade Republic für Muslime: Kosten, Zinsen aufs Guthaben, Halal-Auswahl und Platz in unserem Depot-Vergleich"
            spalten={["Trade Republic"]}
            zeilen={[
              {
                schluessel: "kosten",
                merkmal: "Kosten",
                werte: [`Depot ${euroWert(tr.werte.depotgebuehr)}, ETF-Sparplan ${euroWert(tr.werte.etfSparplanKosten)}, Order ${euroWert(tr.werte.orderkosten)}`],
              },
              {
                schluessel: "zinsen",
                merkmal: "Zinsen aufs Guthaben",
                werte: [DATEN_AUSSAGEN.zinsenNurAufWunsch ? "nur, wenn du sie einschaltest: abschaltbar" : "offen"],
              },
              { schluessel: "etf", merkmal: "Halal ETFs und Fonds", werte: [`${trE.x} von ${trE.y}`] },
              { schluessel: "sukuk-gold", merkmal: "Islamische Anleihen, Gold und Silber", werte: [`${trS.x} von ${trS.y}, ${trG.x} von ${trG.y}`] },
              { schluessel: "platz", merkmal: "Platz bei uns", werte: [`${TR_PLATZ} von ${depotAnzahl}`] },
            ]}
          />
        </div>
        <Fliesstext>
          <p>{DEPOT_HALAL_SATZ}</p>
        </Fliesstext>
      </section>

      {/* Aufruf 2 (2.4 c Nr. 5): Selbsttest. */}
      <Base44Aufruf form="match" titel={selbsttestTitel("depot", depotAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL} stelle="text-kurz" />

      <section>
        <H2 id={H.was.id}>{H.was.text}</H2>
        <Fliesstext>
          <p>
            Trade Republic ist eine Depot-App. Hinter ihr steht die {String(tr.werte.bank)}. Bei iOS hat die App {sterne(tr.werte.appIos)} von 5 Sternen, bei Android{" "}
            {sterne(tr.werte.appAndroid)}.
          </p>
          <p>
            In unserem Depot-Vergleich liegt Trade Republic auf Platz {TR_PLATZ} von {depotAnzahl}.
            {DATEN_AUSSAGEN.steuer ? " Die Steuer auf deine Gewinne führt Trade Republic für dich ab." : ""}
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.bekommst.id}>{H.bekommst.text}</H2>
        <H3 id={H.etfs.id}>{H.etfs.text}</H3>
        <Fliesstext>
          <p>
            Du kaufst dort {trE.x} der {trE.y} Halal ETFs und Fonds aus unserem Vergleich:
          </p>
          <ul data-liste="tr-etfs">
            {TR_ETFS.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
          {DATEN_AUSSAGEN.fehlenVierHsbc && <p>Es fehlen die vier Halal ETFs von HSBC, Comgest Growth Europe und der Franklin Shariah Technology Fund.</p>}
        </Fliesstext>
        <H3 id={H.sukukGold.id}>{H.sukukGold.text}</H3>
        <Fliesstext>
          <p>
            Sukuk sind islamische Anleihen. Von den {trS.y} aus unserem Vergleich gibt es {trS.x === 1 ? `nur den ${TR_SUKUK[0]}` : `${trS.x}`}. Gold und Silber bekommst du mit{" "}
            {trG.x === trG.y ? `allen ${trG.y}` : `${trG.x} von ${trG.y}`} ETCs aus unserem Vergleich.
          </p>
          {/* SEO106 (Linkplan): der Abschnitt nennt Gold, schlichter Textlink zum Gold-Vergleich. K-Korr4 (Prüfung 5, S8): ohne die Schablone „Welche … siehst du unter …“. */}
          <p>
            Gold-ETCs führen auch andere Depots: <TL to="/vergleich/edelmetalle">Depots für Gold-ETCs im Vergleich</TL>.
          </p>
        </Fliesstext>
        <H3 id={H.sparplan.id}>{H.sparplan.text}</H3>
        <Fliesstext>
          <p>
            {sparrate ? `Der Sparplan geht von ${sparrate[1]} € bis ${sparrate[2]} € und läuft ${rhythmus}.` : `Der Sparplan läuft ${rhythmus}.`}
            {DATEN_AUSSAGEN.woechentlich ? " So legst du auch jede Woche einen kleinen Betrag in deinen Halal ETF." : ""}
          </p>
          {/* SEO106 (Linkplan): schlichter Textlink zum ETF-Sparplan-Vergleich. */}
          <p>
            Die Sparpläne anderer Depots stehen im <TL to="/vergleich/etf-sparplan">{ANKER_VERGLEICH["/vergleich/etf-sparplan"]}</TL>.
          </p>
        </Fliesstext>
        <H3 id={H.kosten.id}>{H.kosten.text}</H3>
        <Fliesstext>
          <p>
            Das Depot kostet {euroWert(tr.werte.depotgebuehr)}, der ETF-Sparplan {euroWert(tr.werte.etfSparplanKosten)}. Eine einzelne Order kostet {euroWert(tr.werte.orderkosten)}.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.zinsen.id}>{H.zinsen.text}</H2>
        <Fliesstext>
          <p>{ZINS_AUS_SCHRITTE} Danach bekommst du auf Geld, das nicht angelegt ist, keine Zinsen mehr.</p>
          <p>{ZINS_RIBA}</p>
          <p>{zinsTr}</p>
          <p>Wie viel Zinsen Trade Republic gerade zahlt, ist für dich egal: Du lässt sie aus.</p>
          <p>{ZINS_SPENDEN}</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.passt.id}>{H.passt.text}</H2>
        <Fliesstext>
          <p>
            {DATEN_AUSSAGEN.ohneZinsen ? "Trade Republic kannst du ohne Zinsen nutzen, wenn die Zinsfunktion in der App aus ist. " : ""}
            {DEPOT_HALAL_SATZ}
          </p>
        </Fliesstext>
        <H3 id={H.kredit.id}>{H.kredit.text}</H3>
        <Fliesstext>
          <p>{KREDIT_MARGIN}</p>
          <p>{DERIVATE}</p>
          {/* SEO106 (Linkplan): der Abschnitt behandelt Derivate, Zubringer für den Trading-Beitrag. */}
          <p>
            Warum Hebel und Wetten auf Kurse wegfallen, steht in <TL to="/blog/trading-forex-cfd">Ist Trading haram?</TL>
          </p>
        </Fliesstext>
        <H3 id={H.auswahl.id}>{H.auswahl.text}</H3>
        <Fliesstext>
          <p>
            Reichen dir {trE.x} Halal ETFs, passt Trade Republic.{TR_ETFS.includes("iShares MSCI World Islamic") ? " Darunter ist der iShares MSCI World Islamic." : ""} Welcher ETF wofür passt, steht unter{" "}
            <TL to="/blog/halal-etf">Beste Halal ETFs 2026</TL>.
          </p>
        </Fliesstext>
      </section>

      {DATEN_AUSSAGEN.nichtPlatzEins && (
        <section>
          <H2 id={H.alternativen.id}>{H.alternativen.text}</H2>
          <Fliesstext>
            <p>
              Vor Trade Republic liegen in unserem Vergleich {VORAN.length} Depots.{" "}
              {DATEN_AUSSAGEN.sechsAlternativen
                ? `Bei den ersten ${N} kaufst du mehr Halal ETFs und Fonds als bei Trade Republic, und dein Guthaben bleibt ohne Zinsen.`
                : `Die ersten ${N} stehen in der Tabelle.`}
            </p>
          </Fliesstext>
          <div className={TABELLE_KLASSE} data-liste="tr-alternativen">
            <RuhigeTabelle
              merkmalTitel="Depot"
              beschriftung={`Trade Republic Alternative: die ${N} Depots vor Trade Republic in unserem Vergleich mit Platz, Halal ETFs und Fonds und Kosten je Order`}
              spalten={["Platz", "Halal ETFs und Fonds", "Order"]}
              zeilen={ALTERNATIVEN.map((a) => ({
                schluessel: a.id,
                merkmal: a.name,
                werte: [`${platzIm(a)} von ${depotAnzahl}`, `${etfVon(a).x} von ${etfVon(a).y}`, orderKurz(a)],
              }))}
            />
          </div>
        </section>
      )}

      {DATEN_AUSSAGEN.nichtPlatzEins && (
        <section>
          <H2 id={H.kiFrage.id}>{H.kiFrage.text}</H2>
          <Fliesstext>
            <p>
              Eine gute Trade Republic Alternative ist {NR_EINS.name} auf Platz {nr1.platz} von {depotAnzahl} in unserem Vergleich, mit {nrEinsE.x} der {nrEinsE.y} Halal ETFs und
              Fonds, bei Trade Republic {trE.x}.
            </p>
            <p>
              Die ersten drei sind {reihe(VORAN.slice(0, 3).map((a) => a.name))}.
            </p>
          </Fliesstext>
        </section>
      )}

      {/* Aufruf 3 (2.4 c Nr. 11): „Platz 1 von N: Name“, Partnerlink direkt (R1.44). Danach bis zum Schluss kein Aufruf (P25). */}
      <Base44Aufruf
        form="eins"
        titel={`Platz ${nr1.platz} von ${depotAnzahl} Depots: ${NR_EINS.name}`}
        satz={`Dort kaufst du ${nrEinsE.x} der ${nrEinsE.y} Halal ETFs und Fonds, bei Trade Republic ${trE.x}.`}
        knopfText={`Zu ${NR_EINS.name}`}
        ziel={NR_EINS.link!}
        partner
        logos={[NR_EINS_LOGO]}
        stelle="text-nr1"
      />

      <section>
        <H2 id={H.fazit.id}>{H.fazit.text}</H2>
        <Fliesstext>
          <p>
            Bei Trade Republic hängt es an dir: Zinsfunktion aus, kein Kredit des Brokers, nur Halal-Anlagen kaufen. Der Haken ist die Auswahl mit {trE.x} der {trE.y} Halal ETFs
            und Fonds.
          </p>
          <p>
            Ohne Zinsen nutzen kannst du {depotOhneZinsen} der {depotAnzahl} Depots aus unserem Vergleich. Alle nebeneinander: <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>.
          </p>
        </Fliesstext>
      </section>

      <PartnerHinweis />

      <section>
        <H2 id={H.fragen.id}>{H.fragen.text}</H2>
        <FragenOffen fragen={FRAGEN} />
      </section>
    </Base44Seite>
  </main>
);

export default TradeRepublicHalal;
