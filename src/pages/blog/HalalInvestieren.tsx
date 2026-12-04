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
  TitelbildStartseiten,
  brotkrumenSchema,
  faqSchema,
  topDrei,
  type Frage,
} from "@/components/blog/bausteine2";
import {
  Base44Aufruf,
  Base44AufrufRechts,
  Base44Inhalt,
  Base44Kopf,
  Base44Link,
  Base44Schluss,
  Base44Seite,
  Base44Titelbild,
  PartnerHinweis,
  SELBSTTEST_TEXT,
  type InhaltEintrag,
} from "@/components/blog/bestenlisteBase44";
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import { halalAnlagen } from "@/data/halalAnlagen";
import { etfListe as etfListeAlle, etfsMitSpendeBeleg, anlageVon } from "@/data/halalEtfListe";
import { DEPOT_HALAL_SATZ, anzahl, depotAnzahl, depotGebuehrFrei, depotOhneZinsen, depotReihe, depotSparplanFrei, sparplanStart } from "@/data/depotRatgeber";
import { zinsHinweis } from "@/data/zinsHinweise";
import { DERIVATE, KAUF_FINANZEN, KAUF_GESCHAEFT, KREDIT_MARGIN, ZINS_RIBA, ZINS_SPENDEN } from "@/data/halalDepotSaetze";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { fotoDa } from "@/lib/blogFotos";

/**
 * D7 „Halal investieren in 2026: der komplette Guide für Anfänger“, erstes Muster der Art „Kompletter Guide“ (SEO103 Nacht, 04.12.2026).
 * Anlass: Elias, raw/2026-12-04-elias-seo102-18 Z. 6: „du hast einfach 4 SEO-Beiträge oder so aus einem Stil genommen … aber keinen einzigen kompletter Guide.“
 *
 * Bauvorschrift: ~/Desktop/0_ABLAGE/AgenticOS/AgenticOS/data/seo/ENDSYSTEM.md, Abschnitt 1 (alle Arten) und 2.5 Vorlage 1 (Grundthema):
 *  (a) Titel wortgleich die Karte D7 der Themenliste (THEMEN Z. 673); „für Muslime“ entfällt, weil „halal“ vorn steht.
 *  (c) Reihenfolge: Kopf, Einstieg, H2 „Kurz gesagt“, Aufruf 1 (Top 3 Depots, gehört zum Thema, R1.51), H2 „Auf einen Blick“ mit Tabelle, Aufruf 2 (Selbsttest),
 *      H2 „Was ist X und warum es dich als Muslim betrifft“, H2 „So fängst du an“, H2 je Unterthema mit Link in den passenden Beitrag („ETF für Anfänger“ und
 *      „Aktien für Anfänger“ werden H2, D1 geht in D7 auf), Aufruf 3 „Platz 1 von N“, H2 „Checkliste“, H2 „Was du noch wissen musst“, H2 „Häufige Fragen“, Schluss.
 *  (d) Tabelle „Auf einen Blick“: Kosten zuerst (Prozent, darunter Euro bei 10.000 €), Auswahl, Passt zu (R1.33).
 *  (f) Titelbild: Bildart B1 „die drei nebeneinander“ mit Platz 1 bis 3 des Depot-Vergleichs (Auftrag SEO103 Nacht, F3 offen). Von Platz 2 und 3 (Smartbroker+,
 *      flatex) liegt noch kein Startseiten-Foto im Repo; smartbrokerplus.de ist in Chrome gesperrt. Darum steht das F-Bild (B3, ENDSYSTEM 2.5 f erlaubt es),
 *      bis beide Dateien liegen; dann schaltet die Seite von selbst auf B1 um (fotoDa).
 *
 * Jede Zahl kommt aus den Daten des Depot-Vergleichs (depotRatgeber.ts) oder der Halal-Anlagen (halalAnlagen.ts, halalEtfListe.ts). Halal-Sätze nur aus
 * halalDepotSaetze.ts (Belege Hourani dort), DEPOT_HALAL_SATZ und den geprüften Sätzen aus /blog/halal-etf. Kein eigenes Halal-Urteil, keine Anlageberatung.
 */

const PFAD = "/blog/halal-investieren";
const URL_VOLL = `${SITE}${PFAD}`;
const DEPOT = "/vergleich/depot";
const VEROEFFENTLICHT = { text: "04.12.2026", iso: "2026-12-04T09:00:00+01:00" };
const AKTUALISIERT = { text: "04.12.2026", iso: "2026-12-04T09:00:00+01:00" };
const RECHTSHINWEIS =
  "Dieser Beitrag dient zu Bildungszwecken, ist keine Fatwa und keine Anlageberatung. Zahlen und Reihenfolge stammen aus unseren Vergleichen. Investitionen in Wertpapiere sind mit Risiken verbunden, bis hin zum Totalverlust.";

const TABELLE_KLASSE =
  "[&_tbody_th]:font-extrabold [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

/* ------------------------------------------------------------------ */
/* Daten                                                               */
/* ------------------------------------------------------------------ */

const must = <T,>(x: T | null | undefined, was: string): T => {
  if (x == null) throw new Error(`Daten fehlen: ${was}`);
  return x;
};

/** Die Liste von /blog/halal-etf: die Aktien-ETFs ohne den Sukuk-ETF (wie dort, NICHT_IM_BEITRAG). */
export const ETFS = etfListeAlle.filter((e) => anlageVon(e.isin).kategorie === "aktien");
const SUKUK = halalAnlagen.filter((a) => a.kategorie === "sukuk");
const GOLD = halalAnlagen.filter((a) => a.kategorie === "gold");

const pz = (n: number) => `${n.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} %`;
const euro = (n: number) => `${(Math.round(n * 100) / 100).toLocaleString("de-DE", { minimumFractionDigits: 0, maximumFractionDigits: 2 })} €`;
/** Kosten bei 10.000 € im Jahr: Prozent mal 100. */
const bei10000 = (p: number) => euro(p * 100);
const spanne = (werte: number[]) => ({ min: Math.min(...werte), max: Math.max(...werte) });
const etfK = spanne(ETFS.map((e) => anlageVon(e.isin).kosten));
const sukukK = spanne(SUKUK.map((a) => a.kosten));
const goldK = spanne(GOLD.map((a) => a.kosten));
const ZAHLWORT = ["null", "ein", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf"];
const zahlWort = (n: number) => ZAHLWORT[n] ?? String(n);
const reihe = (teile: string[]) => (teile.length > 1 ? `${teile.slice(0, -1).join(", ")} und ${teile[teile.length - 1]}` : (teile[0] ?? ""));

/** Günstigster ETF der Liste (Platz in der Liste kleinster), als Beispiel für die Kosten in Euro. */
const BEISPIEL_ETF = [...ETFS].sort((a, b) => anlageVon(a.isin).kosten - anlageVon(b.isin).kosten || a.platz - b.platz)[0];
const beispielKosten = anlageVon(BEISPIEL_ETF.isin).kosten;
/** Beispiel 100 € im Monat: nach einem Jahr 1.200 € angelegt, Kosten des ETFs darauf im Jahr. */
const SPARRATE_BEISPIEL = 100;
const jahresSumme = SPARRATE_BEISPIEL * 12;
const kostenBeispielJahr = euro((jahresSumme * beispielKosten) / 100);

const spendeEtfs = etfsMitSpendeBeleg(ETFS);
const spendeNurIShares = spendeEtfs.length > 0 && spendeEtfs.every((e) => e.name.startsWith("iShares"));

const nr1 = topDrei()[0];
const NR_EINS = nr1.anbieter;
const NR_EINS_LOGO = { id: NR_EINS.id, name: NR_EINS.name, domain: NR_EINS.domain };
const nrEinsEtf = must(anzahl(NR_EINS, "halalEtfsFonds"), "Halal ETFs der Nr. 1");
const orderNrEins = String(NR_EINS.werte.orderkosten ?? "").replace(/\s?€$/, " €");
const zinsNrEins = zinsHinweis("depot", NR_EINS) ?? "";
const start = sparplanStart();
const platz = (a: RohAnbieter) => depotReihe.findIndex((x) => x.id === a.id) + 1;

/** Aussagen, die fest im Text stehen und nur gelten, solange die Daten sie tragen (Test halalInvestieren.test.tsx). */
export const DATEN_AUSSAGEN = {
  /** „Bei der Nr. 1 hat dein Guthaben 0 % Zinsen“ (Schritt 2) */
  nrEinsNullZins: /0 % Zinsen/.test(zinsNrEins),
  /** Die Nr. 1 des Depot-Vergleichs ist S Broker mit Partnerlink (Aufruf 3, Schluss, Karte rechts) */
  nrEinsMitLink: Boolean(NR_EINS.link),
  /** Der Sparplan startet bei einigen Depots schon mit 1 € */
  sparplanAbEins: start?.ab === 1,
  /** „Bei den drei iShares-ETFs spendet laut Verkaufsprospekt der Fonds den unreinen Anteil“ */
  spendeIShares: spendeNurIShares,
  /** Die Nr. 1 ist ohne Zinsen nutzbar (Zins-Ampel grün) */
  nrEinsOhneZinsen: NR_EINS.werte.zinsfreiAbStart === "gut",
};

/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

/** H1 wortgleich die Karte D7 (THEMEN Z. 673, ENDSYSTEM 2.5 a). 59 Zeichen, darum ist der Title-Tag gleich der H1 (P3: unter 60, beginnt mit „Halal investieren“). */
export const TITEL = "Halal investieren in 2026: der komplette Guide für Anfänger";
export const TITLE_TAG = TITEL;
export const META = `Halal investieren als Anfänger in vier Schritten: Depot ohne Zinsen, Halal ETF und Sparplan ab ${start?.ab ?? 1} €. Mit Kosten in Euro, Checkliste und Platz 1 aus ${depotAnzahl} Depots.`;

const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  blick: { id: "auf-einen-blick", text: "Halal investieren auf einen Blick" },
  was: { id: "was-ist-halal-investieren", text: "Was ist halal investieren und warum es dich als Muslim betrifft" },
  start: { id: "so-faengst-du-an", text: "So fängst du an: halal investieren in vier Schritten" },
  s1: { id: "schritt-depot", text: "1. Depot ohne Zinsen eröffnen" },
  s2: { id: "schritt-zinsen", text: "2. Zinsen aufs Guthaben auslassen" },
  s3: { id: "schritt-etf", text: "3. Halal ETF wählen" },
  s4: { id: "schritt-sparplan", text: "4. Sparplan einrichten" },
  etf: { id: "etf-fuer-anfaenger", text: "ETF für Anfänger: so funktioniert ein Halal ETF" },
  etfWas: { id: "was-ist-ein-etf", text: "Was ein ETF ist" },
  etfHalal: { id: "was-einen-etf-halal-macht", text: "Was einen ETF halal macht" },
  etfKosten: { id: "was-ein-halal-etf-kostet", text: "Was ein Halal ETF kostet" },
  aktien: { id: "aktien-fuer-anfaenger", text: "Aktien für Anfänger: einzelne Halal-Aktien" },
  gold: { id: "gold-und-sukuk", text: "Gold und islamische Anleihen als Beimischung" },
  depot: { id: "depot-fuer-anfaenger", text: "Das passende Depot für Anfänger" },
  check: { id: "checkliste", text: "Checkliste: bevor du anfängst" },
  wissen: { id: "was-du-noch-wissen-musst", text: "Was du noch wissen musst" },
  reinigen: { id: "ertraege-reinigen", text: "Erträge reinigen" },
  zakat: { id: "zakat", text: "Zakat auf deine Anlagen" },
  kredit: { id: "kredit-und-derivate", text: "Kredit des Brokers und Derivate" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zu halal investieren" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.blick.id, titel: H.blick.text },
  { id: H.was.id, titel: H.was.text },
  { id: H.start.id, titel: H.start.text },
  { id: H.s1.id, titel: H.s1.text, tief: true },
  { id: H.s2.id, titel: H.s2.text, tief: true },
  { id: H.s3.id, titel: H.s3.text, tief: true },
  { id: H.s4.id, titel: H.s4.text, tief: true },
  { id: H.etf.id, titel: H.etf.text },
  { id: H.aktien.id, titel: H.aktien.text },
  { id: H.gold.id, titel: H.gold.text },
  { id: H.depot.id, titel: H.depot.text },
  { id: H.check.id, titel: H.check.text },
  { id: H.wissen.id, titel: H.wissen.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

const FRAGEN: Frage[] = [
  {
    frage: "Ist investieren haram?",
    antwort: [`Es kommt darauf an, worin du investierst. ${KAUF_GESCHAEFT}`, KAUF_FINANZEN],
  },
  {
    frage: "Wie kann ich als Muslim Geld anlegen?",
    antwort: [
      `Du brauchst ein Depot, in dem dein Guthaben keine Zinsen bringt, und eine Anlage, die eine Shariah-Prüfung besteht. Für Anfänger ist das meist ein Halal ETF mit Sparplan.`,
      <>
        Welche Depots ohne Zinsen gehen, steht unter <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>.
      </>,
    ],
  },
  {
    frage: "Was ist ein Halal Investment?",
    antwort: [
      "Eine Geldanlage, die nach islamischen Regeln erlaubt ist. Zum Beispiel Halal ETFs, islamische Anleihen (Sukuk) oder Gold-ETCs, die eine Shariah-Prüfung bestehen.",
    ],
  },
  {
    frage: "Wie viel Geld brauche ich zum Start?",
    antwort: [
      DATEN_AUSSAGEN.sparplanAbEins && start
        ? `Bei ${reihe(start.namen)} startet der Sparplan schon mit ${start.ab} €. Bei ${NR_EINS.name} geht es ab ${String(NR_EINS.werte.sparrate ?? "").match(/^[\d.,]+/)?.[0] ?? ""} € im Monat.`
        : `Bei ${NR_EINS.name} geht es ab ${String(NR_EINS.werte.sparrate ?? "").match(/^[\d.,]+/)?.[0] ?? ""} € im Monat.`,
    ],
  },
  {
    frage: "Ist ein ETF halal oder haram?",
    antwort: [
      "Ein normaler ETF kauft auch Banken und Versicherungen. Ein Islamic ETF kauft nur Aktien oder Sukuk, die eine Shariah-Prüfung bestehen.",
      <>
        Welche es gibt und was sie kosten, steht unter <TL to="/blog/halal-etf">Beste Halal ETFs 2026</TL>.
      </>,
    ],
  },
  {
    frage: "Muss ich die Zinsen spenden, wenn mein Depot welche zahlt?",
    antwort: [`${ZINS_SPENDEN} Lass die Zinsen von Anfang an aus.`],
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

/**
 * B1 „die drei nebeneinander“: Platz 1 bis 3 des Depot-Vergleichs (topDrei) mit ihrer Startseite. Die Dateinamen sind dieselben, die /blog/trade-republic-alternative
 * erwartet. Fehlt eine Datei, steht das F-Bild (B3).
 */
const STARTSEITE: Record<string, { src: string; ausschnitt?: string; oben?: number; unten?: number }> = {
  "s-broker-direkt-depot": { src: "/blog/versus/s-broker-startseite.jpg", ausschnitt: "64%", oben: 0.125, unten: 0.09 },
  "smartbroker-plus-depot": { src: "/blog/versus/smartbroker-plus-startseite.jpg" },
  "flatex-depot": { src: "/blog/depot/flatex-startseite.jpg" },
  "traders-place-depot": { src: "/blog/depot/traders-place-startseite.jpg" },
  "trading-212-depot": { src: "/blog/depot/trading-212-startseite.jpg" },
  "scalable-capital-free-broker": { src: "/blog/versus/scalable-capital-startseite.jpg", ausschnitt: "54%" },
};
export const TITELBILD_DREI = topDrei().map(({ anbieter: a, platz: p }) => {
  const s = STARTSEITE[a.id];
  return s && fotoDa(s.src) ? { ...s, name: a.name, domain: a.domain, platz: p } : null;
});
export const TITELBILD_B1 = TITELBILD_DREI.every(Boolean);

const SCHLUSS = {
  titel: "Dein erstes Halal-Depot, ohne Zinsen aufs Guthaben",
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

const HalalInvestieren = () => (
  <main className="bg-background">
    <Seo title={TITLE_TAG} description={META} path={PFAD} jsonLd={graph()} />
    <Base44Seite
      kopf={
        <Base44Kopf
          titel={TITEL}
          rubrik="Investieren"
          bild={
            TITELBILD_B1 ? (
              <TitelbildStartseiten
                bilder={TITELBILD_DREI.filter((b): b is NonNullable<typeof b> => b !== null)}
                alt={`Die Startseiten von ${topDrei().map((t) => t.anbieter.name).join(", ")}, Platz 1 bis 3 in unserem Vergleich von ${depotAnzahl} Depots`}
              />
            ) : (
              // R1.17, P13: Rand in der Hintergrundfarbe, am Handy 20 px links und rechts wie der Text (Base44Kopf zieht das Bild sonst auf volle Breite).
              <div data-vorlage="titelbild-rahmen" className="px-5 md:px-0">
                <Base44Titelbild alt="Das Zeichen von finanzmuslim auf blauer Fläche" />
              </div>
            )
          }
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
        <p>Jeder Ratgeber erklärt dir ETFs und Depots. Als Muslim brauchst du zwei Antworten mehr: Liegt dein Geld ohne Zinsen, und ist die Anlage erlaubt?</p>
        <p>
          Für den Anfang reichen drei Dinge: ein Depot ohne Zinsen, eine geprüfte Anlage und ein Sparplan. Hier steht alles der Reihe nach, mit Kosten in Euro.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            <li>
              <strong>Depot:</strong> {depotOhneZinsen} der {depotAnzahl} Depots in unserem Vergleich kannst du ohne Zinsen nutzen.
            </li>
            <li>
              <strong>Anlage:</strong> Für den Anfang reicht ein Halal ETF. Er kostet {pz(etfK.min)} bis {pz(etfK.max)} im Jahr, bei 10.000&nbsp;€ also {bei10000(etfK.min)} bis{" "}
              {bei10000(etfK.max)}.
            </li>
            <li>
              <strong>Sparplan:</strong> Bei {depotSparplanFrei} der {depotAnzahl} Depots kostet der ETF-Sparplan 0&nbsp;€
              {DATEN_AUSSAGEN.sparplanAbEins ? `, bei manchen startest du mit ${start!.ab} €` : ""}.
            </li>
            <li>
              <strong>Kein Kredit, keine Derivate:</strong> Leih dir kein Geld vom Broker und lass Optionen und Futures weg.
            </li>
            <li>
              <strong>Platz 1:</strong> In unserem Depot-Vergleich liegt {NR_EINS.name} vorn, mit {nrEinsEtf.x} von {nrEinsEtf.y} Halal ETFs und Fonds.
            </li>
          </ul>
        </Fliesstext>
      </section>

      {/* Aufruf 1 (ENDSYSTEM 2.5 c Nr. 4, R1.51: beim Investieren die Top 3 Depots; R1.43: Top 3 führen zum Top-3-Freebie). */}
      <Base44Aufruf form="top3" titel={`Die besten 3 Halal Depots aus ${depotAnzahl}`} knopfText="Zeig mir den Vergleich" ziel={TOP3_ZIEL} stelle="text-vorn" />

      <section>
        <H2 id={H.blick.id}>{H.blick.text}</H2>
        <Fliesstext>
          <p>Diese drei Anlagen kaufst du im Depot. Daneben stehen die Kosten im Jahr, bei 10.000&nbsp;€ in Euro.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Anlage"
            beschriftung="Halal ETF, islamische Anleihen und Gold im Vergleich: Kosten im Jahr, Auswahl und wozu sie passen"
            spalten={["Kosten im Jahr", "Zur Auswahl", "Passt zu"]}
            zeilen={[
              {
                schluessel: "etf",
                merkmal: "Halal ETF",
                werte: [`${pz(etfK.min)} bis ${pz(etfK.max)}, ${bei10000(etfK.min)} bis ${bei10000(etfK.max)}`, `${ETFS.length} ETFs`, BEISPIEL_ETF.amBestenFuer],
              },
              {
                schluessel: "sukuk",
                merkmal: "Islamische Anleihen (Sukuk)",
                werte: [`${pz(sukukK.min)} bis ${pz(sukukK.max)}, ${bei10000(sukukK.min)} bis ${bei10000(sukukK.max)}`, `${SUKUK.length} Fonds`, "einen Teil ohne Aktien"],
              },
              {
                schluessel: "gold",
                merkmal: "Gold-ETC",
                werte: [`${pz(goldK.min)} bis ${pz(goldK.max)}, ${bei10000(goldK.min)} bis ${bei10000(goldK.max)}`, `${GOLD.length} ETCs`, "Gold im selben Depot"],
              },
            ]}
          />
        </div>
        <Fliesstext>
          <p>
            Dazu kommen die Kosten des Depots. Bei {depotGebuehrFrei} der {depotAnzahl} Depots in unserem Vergleich kostet das Depot selbst 0&nbsp;€.
          </p>
        </Fliesstext>
      </section>

      {/* Aufruf 2 (2.5 c Nr. 6): Selbsttest. */}
      <Base44Aufruf form="match" titel={`Noch unsicher, welches der ${depotAnzahl} Depots passt?`} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL} stelle="text-kurz" />

      <section>
        <H2 id={H.was.id}>{H.was.text}</H2>
        <Fliesstext>
          <p>
            Halal investieren heißt: Du legst dein Geld so an, wie es der Islam erlaubt. Manche sagen islamkonform investieren oder islamisch investieren, gemeint ist dasselbe.
          </p>
          <p>{KAUF_GESCHAEFT}</p>
          <p>{KAUF_FINANZEN}</p>
          <p>{ZINS_RIBA} Darum zählt auch, wo dein Geld liegt, solange es noch nicht angelegt ist.</p>
          <p>{DEPOT_HALAL_SATZ}</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.start.id}>{H.start.text}</H2>
        <H3 id={H.s1.id}>{H.s1.text}</H3>
        <Fliesstext>
          <p>
            Ein Depot ist dein Konto für Wertpapiere. {depotOhneZinsen} der {depotAnzahl} Depots aus unserem Vergleich kannst du ohne Zinsen nutzen.
          </p>
        </Fliesstext>
        <H3 id={H.s2.id}>{H.s2.text}</H3>
        <Fliesstext>
          <p>
            Viele Depots haben ein Tagesgeld oder eine Zinsfunktion. Aktiviere sie nicht.
            {DATEN_AUSSAGEN.nrEinsNullZins ? ` Bei ${NR_EINS.name} gilt: ${zinsNrEins}` : ""}
          </p>
        </Fliesstext>
        <H3 id={H.s3.id}>{H.s3.text}</H3>
        <Fliesstext>
          <p>
            Ein Halal ETF kauft viele geprüfte Aktien auf einmal. In unserer Liste stehen {zahlWort(ETFS.length)}, der günstigste kostet {pz(beispielKosten)} im Jahr. Welcher zu dir
            passt, steht unter <TL to="/blog/halal-etf">Beste Halal ETFs 2026</TL>.
          </p>
        </Fliesstext>
        <H3 id={H.s4.id}>{H.s4.text}</H3>
        <Fliesstext>
          <p>
            Mit einem Sparplan kauft dein Depot jeden Monat für einen festen Betrag. Ein Beispiel: {SPARRATE_BEISPIEL}&nbsp;€ im Monat sind nach einem Jahr {euro(jahresSumme)}. Bei
            einem ETF mit {pz(beispielKosten)} kostet das {kostenBeispielJahr} im Jahr.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.etf.id}>{H.etf.text}</H2>
        <H3 id={H.etfWas.id}>{H.etfWas.text}</H3>
        <Fliesstext>
          <p>
            Ein ETF ist ein Fonds, den du an der Börse kaufst wie eine Aktie. Er hält viele Firmen auf einmal. Läuft eine schlecht, tragen die anderen mit. Darum passt er gut zum
            Einstieg.
          </p>
        </Fliesstext>
        <H3 id={H.etfHalal.id}>{H.etfHalal.text}</H3>
        <Fliesstext>
          <p>
            Ein normaler ETF kauft auch Banken und Versicherungen. Ein Islamic ETF kauft nur Aktien oder Sukuk, die eine Shariah-Prüfung bestehen. Du erkennst ihn meist an
            „Islamic“ im Namen.
          </p>
        </Fliesstext>
        <H3 id={H.etfKosten.id}>{H.etfKosten.text}</H3>
        <Fliesstext>
          <p>
            Die {zahlWort(ETFS.length)} Halal ETFs unserer Liste kosten {pz(etfK.min)} bis {pz(etfK.max)} im Jahr. Bei 10.000&nbsp;€ sind das {bei10000(etfK.min)} bis{" "}
            {bei10000(etfK.max)}. Alle {zahlWort(ETFS.length)} mit Kosten, Größe und Rendite findest du unter <TL to="/blog/halal-etf">Beste Halal ETFs 2026</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.aktien.id}>{H.aktien.text}</H2>
        <Fliesstext>
          <p>Statt eines ETFs kannst du auch einzelne Aktien kaufen. Dann prüfst du jede Firma selbst, in zwei Schritten:</p>
          <ul>
            <li>{KAUF_GESCHAEFT}</li>
            <li>{KAUF_FINANZEN}</li>
          </ul>
          <p>
            Wie du eine Aktie prüfst, steht unter <TL to="/blog/sind-aktien-haram">Sind Aktien haram?</TL> Geprüfte Fonds findest du in der{" "}
            <TL to="/halal-anlagen">Datenbank der Halal-Anlagen</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.gold.id}>{H.gold.text}</H2>
        <Fliesstext>
          <p>
            Sukuk sind islamische Anleihen. Sie kosten in unserer Datenbank {pz(sukukK.min)} bis {pz(sukukK.max)} im Jahr. Mehr dazu unter <TL to="/blog/sukuk">Sukuk</TL>.
          </p>
          <p>
            Gold kaufst du im Depot als ETC. ETCs sind Wertpapiere auf Gold oder Silber, die du wie ETFs kaufst. Die {zahlWort(GOLD.length)} Gold-ETCs unserer Datenbank kosten {pz(goldK.min)} bis {pz(goldK.max)} im Jahr.
            Mehr dazu unter <TL to="/blog/halal-gold-kaufen">Halal Gold kaufen</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.depot.id}>{H.depot.text}</H2>
        <Fliesstext>
          <p>Ein Depot für Anfänger braucht drei Dinge:</p>
          <ul>
            <li>Dein Guthaben bekommt keine Zinsen.</li>
            <li>Du kaufst dort die Halal ETFs, die du willst.</li>
            <li>Der Sparplan kostet nichts.</li>
          </ul>
          <p>
            {NR_EINS.name} liegt in unserem Vergleich auf Platz {platz(NR_EINS)} von {depotAnzahl}. Dort kaufst du {nrEinsEtf.x} der {nrEinsEtf.y} Halal ETFs und Fonds, eine Order
            kostet {orderNrEins}.
          </p>
          <p>
            Alle Depots nebeneinander siehst du unter <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>. Zwei bekannte Apps im Vergleich:{" "}
            <TL to="/blog/scalable-capital-vs-trade-republic">Scalable Capital vs Trade Republic</TL>.
          </p>
        </Fliesstext>
      </section>

      {/* Aufruf 3 (2.5 c Nr. 10): Platz 1 des Depot-Vergleichs, Partnerlink direkt (R1.44). Danach bis zum Schluss kein Aufruf (P25). */}
      <Base44Aufruf
        form="eins"
        titel={`Platz ${nr1.platz} von ${depotAnzahl} Depots: ${NR_EINS.name}`}
        satz={`${nrEinsEtf.x} von ${nrEinsEtf.y} Halal ETFs und Fonds, die Order für ${orderNrEins}.`}
        knopfText={`Zu ${NR_EINS.name}`}
        ziel={NR_EINS.link!}
        partner
        logos={[NR_EINS_LOGO]}
        stelle="text-nr1"
      />

      <section>
        <H2 id={H.check.id}>{H.check.text}</H2>
        <Fliesstext>
          <ul data-liste="checkliste">
            <li>Depot ohne Zinsen aufs Guthaben gewählt</li>
            <li>Tagesgeld und Zinsfunktion bleiben aus</li>
            <li>Halal ETF aus unserer Liste ausgesucht</li>
            <li>Sparplan mit einem Betrag, der dir nicht wehtut</li>
            <li>Kein Kredit vom Broker, keine Optionen und Futures</li>
            <li>Notiert, ob dein Fonds den unreinen Anteil selbst spendet</li>
          </ul>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.wissen.id}>{H.wissen.text}</H2>
        <H3 id={H.reinigen.id}>{H.reinigen.text}</H3>
        <Fliesstext>
          <p>
            Den kleinen unreinen Anteil gibst du als Spende weiter, wenn der Fonds es nicht selbst tut.
            {DATEN_AUSSAGEN.spendeIShares ? ` Bei den ${zahlWort(spendeEtfs.length)} iShares-ETFs unserer Liste spendet ihn laut Verkaufsprospekt der Fonds.` : ""} Wie du rechnest,
            steht unter <TL to="/blog/ertraege-reinigen">Dividenden reinigen</TL>.
          </p>
        </Fliesstext>
        <H3 id={H.zakat.id}>{H.zakat.text}</H3>
        <Fliesstext>
          <p>
            Auch auf Aktien und ETFs kann Zakat fallen. Wie du das rechnest, steht unter <TL to="/blog/zakat-auf-aktien-etf-krypto">Zakat auf Aktien und ETFs</TL>.
          </p>
        </Fliesstext>
        <H3 id={H.kredit.id}>{H.kredit.text}</H3>
        <Fliesstext>
          <p>{KREDIT_MARGIN}</p>
          <p>{DERIVATE}</p>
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

export default HalalInvestieren;
