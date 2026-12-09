import Seo from "@/components/Seo";
import { BIO, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, Video, YOUTUBE } from "@/components/blog/bausteine";
import { Fliesstext, FragenOffen, H2, H3, MATCH_ZIEL, RuhigeTabelle, brotkrumenSchema, faqSchema, topDrei, type Frage, Quellen, quellenZitate } from "@/components/blog/bausteine2";
import {
  Base44Aufruf,
  Base44AufrufRechts,
  Base44Inhalt,
  Base44Kopf,
  Base44Link,
  Base44SatzAufruf,
  Base44Schluss,
  Base44Seite,
  Base44Titelbild,
  PartnerHinweis,
  SELBSTTEST_TEXT,
  type InhaltEintrag,
  selbsttestTitel,
} from "@/components/blog/bestenlisteBase44";
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import { kostenKurz } from "@/data/kostenKurz";
import { TITELBILD_F_JPG } from "@/data/titelbilder";
import { VIDEO_DEPOT_EROEFFNEN } from "@/data/blogVideos";
import {
  DEPOT_HALAL_SATZ,
  anzahl,
  depotAbgeraten,
  depotAnzahl,
  depotGebuehrFrei,
  depotOhneZinsen,
  depotReihe,
  depotSparplanFrei,
  depotSteuerAbgefuehrt,
  depotVorn,
  sparplanStart,
  tradeRepublic,
} from "@/data/depotRatgeber";
import { kreditSache, zinsHinweis } from "@/data/zinsHinweise";
import { FLATEX_RISIKO, istFlatexDepot, istFlatexLink } from "@/data/flatexHinweise";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { beitragName } from "@/data/wissenBeitraege";
import { quellenVon } from "@/data/beitragQuellen";
import { DEPOT_TOP3_AUFRUF, DEPOT_TOP3_RECHTS, PLATZ_EINS_GRUND_DEPOT } from "@/pages/blog/aufrufEnde";

const QUELLEN_LISTE = quellenVon("depot-eroeffnen");

/**
 * /blog/depot-eroeffnen, neu am 08.12.2026 (SEO117 Runde 5, Bau-Helfer A). Elias' Ja: raw/2026-12-08-elias-seo117-21-semrush-ja-kuendigen-in-zwei-tagen.md,
 * Entwurf Vault data/seo/seo117/writer/depot-eroeffnen-fassung.md (Semrush-Rohtext nur als Gerüst, Sätze aus unseren Daten neu).
 * Hauptwort „depot eröffnen“ (Semrush DE 2.400, KD 27). Spur Muslime (Elias SEO117-20 „Vergess aber niemals, dass wir Muslime erreichen wollen“): Kaufwort ohne
 * „halal“, empfiehlt nur Depots, die sich ohne Zinsen nutzen lassen, und sagt je Depot, was du bei der Eröffnung auslässt (Regelbuch seo-und-blog, Grundsatz 27).
 *
 * Kannibalisierung: „depot eröffnen“ gehört ab jetzt dieser Seite. /vergleich/depot behält die H2 „So eröffnest du dein Depot“ (ohne Hauptwort, Test
 * vergleichDepotKopf) und verlinkt mit dem Namen dieser Seite hierher. „depot eröffnen vergleich“ bleibt Nebenwort des Vergleichs, „bestes depot für anfänger“
 * gehört /blog/halal-investieren, die FAQ „islamisches Konto beim Broker“ bleibt auf dem Vergleich.
 *
 * Jede Zahl und jeder Name kommt aus dem Depot-Vergleich (depotRatgeber, zinsHinweise), nichts ist abgetippt. Kein neuer Halal-Satz: der einzige ist DEPOT_HALAL_SATZ.
 * Nicht übernommen, weil ohne Beleg: „rund 15 Minuten“, eine Dauer der Eröffnung, „die Eröffnung kostet nichts“.
 */

const PFAD = "/blog/depot-eroeffnen";
const URL_VOLL = `${SITE}${PFAD}`;
const DEPOT = "/vergleich/depot";
const GIROKONTO = "/vergleich/girokonto";
const KINDERDEPOT = "/blog/kinderdepot";
const RUBRIK = { rubrik: "Depot", ziel: DEPOT };
const VEROEFFENTLICHT = { text: "08.12.2026", iso: "2026-12-08T09:00:00+01:00" };
const AKTUALISIERT = { text: "09.12.2026", iso: "2026-12-09T09:00:00+01:00" };
/** Stand der Vergleichsdaten in den Tabellen. */
const DATEN_STAND = "06.12.2026";
const RECHTSHINWEIS = "Zahlen und Reihenfolge stammen aus unserem Depot-Vergleich.";

const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

/* ------------------------------------------------------------------ */
/* Daten, alle aus dem Depot-Vergleich                                 */
/* ------------------------------------------------------------------ */

const must = <T,>(x: T | null | undefined, was: string): T => {
  if (x == null) throw new Error(`Daten fehlen: ${was}`);
  return x;
};
const platzIm = (a: RohAnbieter) => depotReihe.findIndex((x) => x.id === a.id) + 1;
const euroWert = (s: unknown) => String(s ?? "").replace(/\s?€/g, " €");
const reihe = (teile: string[], und = "und") => (teile.length > 1 ? `${teile.slice(0, -1).join(", ")} ${und} ${teile[teile.length - 1]}` : (teile[0] ?? ""));
/**
 * Kosten ohne Kleingedrucktes: „ab 500 €: 0 €“ wird „von 500 € an kostenlos“. Ein einzelner Preis mit „ab“ behält es (Prüfung R5: flatex „ab 5,90 €“,
 * das Preisverzeichnis ab 20.11.2026 nennt dazu 2,00 € Fremdkostenpauschale an Tradegate, gettex und anderen; „5,90 €“ allein wäre zu wenig).
 */
const sauber = (s: string) =>
  s
    .replace(/\bab ([\d.]+) ?€: ?0 ?€/g, "von $1 € an kostenlos")
    .replace(/(?<!^)\bab ([\d.]+) ?€/g, "von $1 € an");
const order = (a: RohAnbieter) => euroWert(sauber(String(kostenKurz(a.id, "orderkosten") ?? a.werte.orderkosten ?? "")));
const sparrateMin = (a: RohAnbieter) => /^([\d.,]+)\s?€/.exec(String(a.werte.sparrate ?? ""))?.[1] ?? "";
const etfVon = (a: RohAnbieter) => must(anzahl(a, "halalEtfsFonds"), `Halal ETFs ${a.name}`);
const etfPhrase = (a: RohAnbieter) => (etfVon(a).x === etfVon(a).y ? `alle ${etfVon(a).y}` : `${etfVon(a).x} der ${etfVon(a).y}`);
const erster = (s: string | undefined) => (s ?? "").split(/(?<=\.)\s/)[0];
/**
 * Was nach dem ersten Satz des Zins-Satzes kommt: die Handlung („Aktiviere das Tagesgeld nicht.“); fehlt sie, ist nichts einzustellen.
 * Zeigt die Handlung nur mit „es“ oder „sie“ auf den ersten Satz („Eröffne es nicht.“, „Lass sie aus.“), steht der ganze Zins-Satz (Prüfung R5).
 */
const handlung = (a: RohAnbieter) => {
  const ganz = zinsHinweis("depot", a) ?? "";
  const rest = ganz.split(/(?<=\.)\s/).slice(1).join(" ");
  return /^\S+ (es|sie|ihn)\b/.test(rest) ? ganz : rest;
};

const nr1 = topDrei()[0];
const NR_EINS = nr1.anbieter;
const NR_EINS_LOGO = { id: NR_EINS.id, name: NR_EINS.name, domain: NR_EINS.domain };
const nrEinsE = etfVon(NR_EINS);
const tr = must(tradeRepublic as RohAnbieter | undefined, "Trade Republic im Depot-Vergleich");
const TR_PLATZ = platzIm(tr);
const trE = etfVon(tr);
/** Die ersten fünf des Vergleichs (wie die Tabelle auf /vergleich/depot). */
export const VORN: RohAnbieter[] = depotVorn;
const flatex = VORN.find((a) => istFlatexDepot(a.id));
const START = sparplanStart();

/** Kleinste und größte Order der ersten fünf, als Zahl („0,95 €“ wird 0.95; „1 €, von 500 € an kostenlos“ zählt mit 1). */
const orderZahl = (a: RohAnbieter) => Number((order(a).match(/\d+(?:,\d+)?/)?.[0] ?? "NaN").replace(",", "."));
const MIT_ORDER = VORN.filter((a) => Number.isFinite(orderZahl(a)));
const ORDER_MIN = MIT_ORDER.reduce((m, a) => (orderZahl(a) < orderZahl(m) ? a : m), MIT_ORDER[0]);
const ORDER_MAX = MIT_ORDER.reduce((m, a) => (orderZahl(a) > orderZahl(m) ? a : m), MIT_ORDER[0]);

/** Aussagen, die fest im Text stehen und nur gelten, solange die Daten sie tragen (Test depotEroeffnen.test.tsx). */
export const DATEN_AUSSAGEN = {
  /** die ersten fünf lassen sich alle ohne Zinsen nutzen und haben je einen Zins-Satz (was du auslässt) */
  vornOhneZinsen: VORN.length === 5 && VORN.every((a) => a.werte.zinsfreiAbStart === "gut" && Boolean(zinsHinweis("depot", a))),
  /** die Nr. 1 hat einen Partnerlink, 0 % Zinsen und eine Zählung der Halal ETFs */
  nrEinsMitLink: Boolean(NR_EINS.link) && /0 % Zinsen/.test(zinsHinweis("depot", NR_EINS) ?? ""),
  /** „Trade Republic zahlt Zinsen erst, wenn du die Zinsfunktion einschaltest“ */
  trZinsenNurAufWunsch: tr.werte.zinsfreiAbStart === "gut" && Boolean(zinsHinweis("depot", tr)),
  /** Sparplan ab 1 € bei mindestens zwei der ersten fünf */
  sparplanAbEins: START !== null && START.ab === 1 && START.namen.length >= 2,
};

/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

/** H1 und Title beginnen Wort für Wort mit der Adresse (S-TITEL-ADRESSE), Jahr darin, unter 60 Zeichen. */
export const TITEL = "Depot eröffnen 2026: Schritt für Schritt ohne Zinsen";
export const TITLE_TAG = TITEL;
export const META = `Depot eröffnen in fünf Schritten: Was du bei ${VORN[0].name}, ${VORN[1].name} und anderen Depots auslässt, damit dein Guthaben ohne Zinsen bleibt, und was eine Order kostet.`;

const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt: Depot eröffnen" },
  muslim: { id: "depot-eroeffnen-als-muslim", text: "Depot eröffnen als Muslim: Worauf kommt es an?" },
  brauchst: { id: "was-brauchst-du", text: "Was brauchst du, um ein Depot zu eröffnen?" },
  online: { id: "depot-online-eroeffnen", text: "Wie kann ich ein Depot online eröffnen?" },
  auslassen: { id: "was-du-auslaesst", text: "Was lässt du bei der Eröffnung aus?" },
  flatex: { id: "flatex-depot-eroeffnen", text: "flatex Depot eröffnen" },
  kosten: { id: "depot-eroeffnen-kosten", text: "Was kostet es, ein Depot zu eröffnen?" },
  danach: { id: "erster-sparplan", text: "Nach der Eröffnung: dein erster Sparplan" },
  fazit: { id: "fazit", text: "Fazit" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zur Depoteröffnung" },
};

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.muslim.id, titel: H.muslim.text },
  { id: H.brauchst.id, titel: H.brauchst.text },
  { id: H.online.id, titel: H.online.text },
  { id: H.auslassen.id, titel: H.auslassen.text },
  ...(flatex ? [{ id: H.flatex.id, titel: H.flatex.text, tief: true }] : []),
  { id: H.kosten.id, titel: H.kosten.text },
  { id: H.danach.id, titel: H.danach.text },
  { id: H.fazit.id, titel: H.fazit.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

const FRAGEN: Frage[] = [
  ...(DATEN_AUSSAGEN.trZinsenNurAufWunsch
    ? [
        {
          frage: "Trade Republic Depot eröffnen: Worauf achte ich?",
          antwort: [
            `${zinsHinweis("depot", tr)} Dort kaufst du ${trE.x} der ${trE.y} Halal ETFs und Fonds aus unserem Vergleich. Im Vergleich liegt Trade Republic auf Platz ${TR_PLATZ} von ${depotAnzahl}.`,
          ],
        },
      ]
    : []),
  {
    frage: "Welches Depot eröffne ich als Muslim?",
    antwort: [
      `In unserem Vergleich liegt ${NR_EINS.name} auf Platz ${nr1.platz} von ${depotAnzahl}. ${erster(zinsHinweis("depot", NR_EINS))} Dort kaufst du ${etfPhrase(NR_EINS)} Halal ETFs und Fonds, eine Order kostet ${order(NR_EINS)}.`,
    ],
  },
  {
    frage: "Was ist ein Depot?",
    antwort: [
      "Ein Depot ist dein Konto für Wertpapiere wie Aktien und Fonds. Über das Depot kannst du sie kaufen und verkaufen. Auch dein Halal ETF ist ein Fonds und liegt dort.",
    ],
  },
  {
    frage: "Kann ich ein Depot für mein Kind eröffnen?",
    antwort: ["Ja, als Kinderdepot auf den Namen deines Kindes. Eröffnen dürfen es nur die Eltern mit Sorgerecht. Wie das geht, steht im Beitrag zum Kinderdepot."],
  },
  {
    frage: "Was ist ein Verrechnungskonto?",
    antwort: [
      `Das Verrechnungskonto gehört zu deinem Depot. Dorthin überweist du Geld, von dort gehen deine Käufe ab. Bei ${NR_EINS.name} hat es 0 % Zinsen.`,
    ],
  },
  /* SEO117 Runde 9 (Semrush On Page SEO Checker: „gesetzliche einlagensicherung“): Wortlaut wie „Wie sicher ist dein Depot?“ in DepotRatgeber.tsx,
     Quelle dort (Finanzfluss Depot-Ratgeber, § 92 KAGB). Die Einlagensicherung gilt fürs Geld, nicht für die Wertpapiere. */
  {
    frage: "Ist mein Geld im Depot sicher?",
    antwort: [
      "Deine ETFs und Aktien gehören dir, nicht dem Broker. Geht er pleite, ziehst du sie in ein anderes Depot um.",
      "Für das Geld auf deinem Verrechnungskonto gilt die gesetzliche Einlagensicherung: bis 100.000 € wie bei jeder Bank in der EU. Vor fallenden Kursen schützt dich das nicht.",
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
    {
      "@type": "HowTo",
      "@id": `${URL_VOLL}#schritte`,
      name: "Depot online eröffnen",
      step: SCHRITTE.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.titel, text: s.text })),
    },
    faqSchema(FRAGEN, URL_VOLL),
    brotkrumenSchema({ rubrik: RUBRIK.rubrik, rubrikZiel: RUBRIK.ziel, titel: TITEL, url: URL_VOLL, pfadName: "Blog" }),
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
    {
      "@type": "VideoObject",
      "@id": `${URL_VOLL}#video`,
      name: VIDEO_DEPOT_EROEFFNEN.titel,
      description: "Elias zeigt Schritt für Schritt, wie du ein Depot eröffnest.",
      duration: "PT10M",
      thumbnailUrl: `${SITE}${VIDEO_DEPOT_EROEFFNEN.bild}`,
      uploadDate: VIDEO_DEPOT_EROEFFNEN.hochgeladen,
      embedUrl: `https://www.youtube-nocookie.com/embed/${VIDEO_DEPOT_EROEFFNEN.id}`,
      contentUrl: `https://www.youtube.com/watch?v=${VIDEO_DEPOT_EROEFFNEN.id}`,
    },
  ],
});

/** Fünf Schritte, Wortlaut der Schritte 2 bis 4 wie „So eröffnest du dein Depot“ auf /vergleich/depot (DepotRatgeber.tsx). */
export const SCHRITTE: { titel: string; text: string }[] = [
  { titel: "Depot wählen", text: "Schau im Depot-Vergleich, wo deine Halal ETFs kaufbar sind und was eine Order kostet." },
  { titel: "Antrag ausfüllen", text: "Name, Adresse, Steuer-ID und dein Girokonto. Dazu Fragen zu deiner Erfahrung mit Aktien und ETFs. Anfänger ist kein Problem." },
  { titel: "Zinsen und Kredit auslassen", text: "Lehne Zinsen und Kredit ab, wo der Broker sie anbietet. Was das je Depot heißt, zeigt die Tabelle unten." },
  { titel: "Ausweis bestätigen", text: "Bestätige deinen Ausweis per Video oder online." },
  { titel: "Geld überweisen", text: "Überweise per Online-Banking Geld von deinem Girokonto auf dein Verrechnungskonto, stell den Freistellungsauftrag und richte deinen Sparplan ein." },
];

/* ------------------------------------------------------------------ */
/* Schluss                                                             */
/* ------------------------------------------------------------------ */

const SCHLUSS = {
  titel: `Ohne Zinsen und ${nrEinsE.x} von ${nrEinsE.y} Halal ETFs: mein Platz ${nr1.platz} unter ${depotAnzahl} Depots`,
  knopfText: "Ich möchte starten",
  ziel: NR_EINS.link!,
  partner: true,
  // SEO118-09: der Schluss erklärt, warum Platz 1 Platz 1 ist, bevor der Knopf zu ihm führt.
  grund: PLATZ_EINS_GRUND_DEPOT,
};
const NR_EINS_FLATEX = istFlatexLink(NR_EINS.link);
const RISIKO = NR_EINS_FLATEX ? <span data-flatex-risiko>{FLATEX_RISIKO}</span> : undefined;

/** Name im Text als Link: Partnerlink aus den Daten, sonst der Depot-Vergleich. */
const NameLink = ({ a }: { a: RohAnbieter }) =>
  a.link ? (
    <Base44Link href={a.link} partner>
      {a.name}*
    </Base44Link>
  ) : (
    <Base44Link href={DEPOT}>{a.name}</Base44Link>
  );

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const DepotEroeffnen = () => (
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
          rubrik={RUBRIK.rubrik}
          rubrikZiel={RUBRIK.ziel}
        />
      }
      inhalt={<Base44Inhalt eintraege={INHALT} immerKleben />}
      rechts={<Base44AufrufRechts {...DEPOT_TOP3_RECHTS} />}
      schluss={<Base44Schluss {...SCHLUSS} anbieter={NR_EINS.name} logo={NR_EINS_LOGO} hinweis={RISIKO} />}
      fuss={<p className="max-w-[760px] text-[13px] leading-relaxed text-muted-foreground">{RECHTSHINWEIS}</p>}
    >
      <Fliesstext>
        {/* Hook (Elias SEO118-09): der Pain Point der Leser, kein Link, danach „Hier siehst du …“. */}
        <p data-hook="">
          Viele Muslime wollen ein Depot eröffnen und fürchten, dass beim Antrag etwas Zinsen bringt. Hier siehst du die Schritte und welche Häkchen du nicht setzt.
        </p>
        {/* Antwort zuerst: Hauptwort im Satz, was du tust, und was ein Muslim dabei auslässt; Zahlen aus dem Depot-Vergleich. */}
        <p data-antwort-zuerst="">
          Ein Depot eröffnen geht online: Du füllst einen Antrag aus, bestätigst deinen Ausweis per Video oder online und überweist Geld. Als Muslim lässt du dabei alles aus, was Zinsen bringt.
        </p>
        <p>
          {depotOhneZinsen} der {depotAnzahl} Depots in unserem Vergleich kannst du ohne Zinsen nutzen, vorn liegt {NR_EINS.name}. Das beste Depot, um als Muslim langfristig ein
          gutes Portfolio aufzubauen, findest du im <TL to={DEPOT}>Halal Depot Vergleich</TL>.
        </p>
      </Fliesstext>

      {/* SEO118-09: der frühe Block „Meine Top 3“ fällt weg, die Top 3 stehen einmal nach der Erklärung („Entdecke meine Top 3 …“). */}

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul data-liste="kurz-gesagt">
            <li>
              <strong>Du brauchst:</strong> Ausweis, Steuer-ID und ein Girokonto. Das Ganze geht in 5 Schritten online.
            </li>
            <li>
              <strong>Ohne Zinsen:</strong> {depotOhneZinsen} der {depotAnzahl} Depots in unserem Vergleich kannst du ohne Zinsen nutzen.
            </li>
            <li>
              <strong>Vorn:</strong> {NR_EINS.name} mit {nrEinsE.x} der {nrEinsE.y} Halal ETFs und Fonds, Order {order(NR_EINS)}.
            </li>
            <li>
              <strong>Kosten:</strong> Bei {depotGebuehrFrei} der {depotAnzahl} Depots kostet die Depotführung 0 €.
            </li>
            <li>
              <strong>Steuer:</strong> Mit Freistellungsauftrag bleiben 1.000 € Gewinn im Jahr ohne Steuer.
            </li>
          </ul>
        </Fliesstext>
        <div className={TABELLE_KLASSE} data-liste="depot-eroeffnen-vorn">
          <RuhigeTabelle
            merkmalTitel="Depot"
            beschriftung="Die ersten 5 Depots aus unserem Vergleich mit Halal ETFs und Fonds, Kosten je Order und dem, was du bei der Eröffnung auslässt"
            spalten={["Halal ETFs und Fonds", "Order", "Zinsen aufs Guthaben"]}
            zeilen={VORN.map((a) => ({
              schluessel: a.id,
              merkmal: a.name,
              werte: [`${etfVon(a).x} von ${etfVon(a).y}`, order(a), zinsHinweis("depot", a) ?? ""],
            }))}
            quelle={`Die ersten 5 aus unserem Depot-Vergleich, Angaben der Anbieter, Stand ${DATEN_STAND}.`}
          />
        </div>
      </section>

      <Base44Aufruf erster form="match" titel={selbsttestTitel("depot", depotAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL} stelle="text-kurz" />

      <section>
        <H2 id={H.muslim.id}>{H.muslim.text}</H2>
        <Fliesstext>
          <p>Für dich zählen zwei Dinge, bevor du auf „Eröffnen“ tippst: Liegt dein Guthaben ohne Zinsen? Und nutzt du keinen Kredit des Brokers?</p>
          <p>{DEPOT_HALAL_SATZ}</p>
          <p>
            {depotOhneZinsen} der {depotAnzahl} Depots in unserem Vergleich kannst du ohne Zinsen nutzen.
            {depotAbgeraten.length > 0 && ` Bei ${depotAbgeraten.length} zahlt der Anbieter Zinsen, die sich nicht abschalten lassen.`}
          </p>
          <p>Halal allein reicht dir nicht, du willst auch niedrige Kosten. Darum zählen in unserer Note Halal und Kosten je zur Hälfte.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.brauchst.id}>{H.brauchst.text}</H2>
        <Fliesstext>
          <p>Die Voraussetzungen für ein Depot sind schnell erfüllt:</p>
          <ul data-liste="voraussetzungen">
            <li>Personalausweis oder Reisepass</li>
            <li>deine Steuer-ID</li>
            <li>ein Girokonto, von dem du Geld aufs Depot überweist</li>
            <li>ein Handy oder Computer mit Kamera für die Prüfung deines Ausweises</li>
          </ul>
          <p>
            Hast du noch kein Girokonto ohne Zinsen, findest du eins im <TL to={GIROKONTO}>{ANKER_VERGLEICH[GIROKONTO]}</TL>. Für dein Kind eröffnest du ein{" "}
            <TL to={KINDERDEPOT}>Kinderdepot</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.online.id}>{H.online.text}</H2>
        <Fliesstext>
          <ol data-liste="schritte">
            {SCHRITTE.map((s) => (
              <li key={s.titel}>
                <strong>{s.titel}.</strong> {s.text}
              </li>
            ))}
          </ol>
          <p>{NR_EINS.name} und die anderen Online-Depots eröffnest du in der App oder im Browser, eine Filiale brauchst du nicht. Wie das abläuft, zeige ich dir im Video.</p>
        </Fliesstext>
        <Video id={VIDEO_DEPOT_EROEFFNEN.id} titel={VIDEO_DEPOT_EROEFFNEN.titel} bild={VIDEO_DEPOT_EROEFFNEN.bild} />
      </section>

      <section>
        <H2 id={H.auslassen.id}>{H.auslassen.text}</H2>
        <Fliesstext>
          <p>Viele Broker zeigen beim Antrag ein Tagesgeld oder ein Zinskonto. Das ist ein eigenes Konto, du brauchst es für dein Depot nicht. Je Depot heißt das:</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE} data-liste="auslassen">
          <RuhigeTabelle
            merkmalTitel="Depot"
            beschriftung="Was du bei der Eröffnung auslässt, je Depot aus unserem Vergleich, dazu Trade Republic"
            spalten={["Was du tust"]}
            zeilen={[...VORN, tr].map((a) => ({
              schluessel: a.id,
              merkmal: <NameLink a={a} />,
              werte: [[handlung(a) || "Du musst nichts einstellen.", kreditSache(a) ?? ""].filter(Boolean).join(" ")],
            }))}
            quelle={`Zinsseiten und Preisverzeichnisse der Anbieter, Stand ${DATEN_STAND}.`}
          />
        </div>
        {flatex && (
          <>
            <H3 id={H.flatex.id}>{H.flatex.text}</H3>
            <Fliesstext>
              <p>
                {zinsHinweis("depot", flatex)} Bei flatex kaufst du {etfPhrase(flatex)} Halal ETFs und Fonds. In unserem Vergleich liegt flatex auf Platz {platzIm(flatex)} von {depotAnzahl}.
                {kreditSache(flatex) ? ` ${kreditSache(flatex)}` : ""} <span data-flatex-risiko>{FLATEX_RISIKO}</span>
              </p>
              <p>
                Willst du später auch für dein Kind sparen? Ein Kinderdepot bei flatex eröffnest du aus deinem eigenen flatex Depot heraus. Mehr dazu im{" "}
                <TL to={KINDERDEPOT}>Beitrag zum Kinderdepot</TL>.
              </p>
            </Fliesstext>
          </>
        )}
        <Base44SatzAufruf frage={`Willst du alle ${depotAnzahl} Depots nebeneinander sehen?`} linkText={ANKER_VERGLEICH[DEPOT]} ziel={DEPOT} stelle="text-mitte" />
      </section>

      <section>
        <H2 id={H.kosten.id}>{H.kosten.text}</H2>
        <Fliesstext>
          <p>Was zählt, sind die Kosten nach der Eröffnung:</p>
          <ul data-liste="kosten">
            <li>
              <strong>Depotführung:</strong> bei {depotGebuehrFrei} der {depotAnzahl} Depots 0 €.
            </li>
            <li>
              <strong>Order:</strong> unter den ersten fünf zahlst du bei {ORDER_MIN.name} {order(ORDER_MIN)}, bei {ORDER_MAX.name} {order(ORDER_MAX)}.
            </li>
            <li>
              <strong>ETF-Sparplan:</strong> bei {depotSparplanFrei} der {depotAnzahl} Depots ohne Kosten je Ausführung.
            </li>
          </ul>
          <p>Sparst du jeden Monat, schau zuerst auf die Kosten des Sparplans, nicht auf die Order.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.danach.id}>{H.danach.text}</H2>
        <Fliesstext>
          <p>Stell zuerst den Freistellungsauftrag. Dann bleiben 1.000 € Gewinn im Jahr ohne Steuer.</p>
          <p>Bei {depotSteuerAbgefuehrt} der {depotAnzahl} Depots führt der Broker die Steuer für dich ab.</p>
          {DATEN_AUSSAGEN.sparplanAbEins && START && (
            <p>
              Dann suchst du deinen Halal ETF über die ISIN und legst den Sparplan an. Bei {reihe(START.namen)} startet er schon mit {START.ab} € im Monat.
            </p>
          )}
          <p>
            Welche Halal ETFs es gibt und was sie kosten, steht in <TL to="/blog/halal-etf">{beitragName("/blog/halal-etf")}</TL>.
          </p>
        </Fliesstext>
      </section>

      {/* SEO118-09 (Elias: der Aufruf direkt zu Platz 1 in der Mitte ist „kein guter Call to Action“): Top-3-Block statt Platz 1. Der Grund für Platz 1 steht im Schluss. */}
      <Base44Aufruf {...DEPOT_TOP3_AUFRUF} />

      <section>
        <H2 id={H.fazit.id}>{H.fazit.text}</H2>
        <Fliesstext>
          <p>Ein Depot eröffnest du online in fünf Schritten. Wichtig sind nur die Häkchen, die du nicht setzt: kein Zinskonto, kein Tagesgeld, kein Kredit.</p>
          <p>
            Bei <NameLink a={NR_EINS} /> hat dein Guthaben 0 % Zinsen, und du kaufst dort {etfPhrase(NR_EINS)} Halal ETFs und Fonds. Alle {depotAnzahl} Depots nebeneinander:{" "}
            <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>.
          </p>
        </Fliesstext>
      </section>

      <PartnerHinweis />

      <section>
        <H2 id={H.fragen.id}>{H.fragen.text}</H2>
        <FragenOffen fragen={FRAGEN} />
        <Fliesstext>
          <p>
            Mehr zum Kinderdepot: <TL to={KINDERDEPOT}>{beitragName(KINDERDEPOT)}</TL>. Wie du bei Trade Republic die Zinsen ausschaltest:{" "}
            <TL to="/blog/trade-republic-halal">{beitragName("/blog/trade-republic-halal")}</TL>.
          </p>
          {/* SEO117 Runde 8 (interne Links): Kontextlink auf eine schwach verlinkte Geldseite, Linktext = Name aus dem Register (beitragName). */}
          <p>
            Mehr Auswahl als bei Trade Republic: <TL to="/blog/trade-republic-alternative">{beitragName("/blog/trade-republic-alternative")}</TL>.
          </p>
        </Fliesstext>
      </section>
      <Quellen eintraege={QUELLEN_LISTE} />
    </Base44Seite>
  </main>
);

export { PFAD };
export default DepotEroeffnen;
