import Seo from "@/components/Seo";
import { BIO, ExternLink, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE } from "@/components/blog/bausteine";
import { Fliesstext, FragenOffen, H2, H3, RuhigeTabelle, brotkrumenSchema, faqSchema, Quellen, quellenZitate, type Frage } from "@/components/blog/bausteine2";
import {
  Base44Aufruf,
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
import { anzahl, depotAnzahl, depotReihe } from "@/data/depotRatgeber";
import { zinsHinweis } from "@/data/zinsHinweise";
import { ZINS_SPENDEN } from "@/data/halalDepotSaetze";
import { KONTOPREISE } from "@/data/kontopreise";
import { GIRO_EINLAGEN } from "@/data/giroEinlagensicherung";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { beitragName } from "@/data/wissenBeitraege";
import { quellenVon } from "@/data/beitragQuellen";
import { GIRO_ENDE, GIRO_TOP3_AUFRUF, GIRO_TOP3_RECHTS } from "@/pages/blog/aufrufEnde";
import { ANKER_GIRO, GIRO, NR_EINS, artikel, daten as giroDaten, giroAnzahl, giroReihe, hatGirocard, nennen, platzVon as giroPlatzVon } from "./bankDaten";

const QUELLEN_LISTE = quellenVon("n26-halal");

/**
 * GS1 Nr. 5 (13.12.2026, Vault data/seo/seo119/GAMEPLAN-NAECHSTE-WOCHE.md Abschnitt 3 Zeile 5): neue Seite „N26 halal“, Muster /blog/revolut-halal (Zweig gs1-revolut) und
 * /blog/trade-republic-halal mit der Bauart der Bank-Seiten (Rubrik Girokonto, Brücke zum Girokonto-Vergleich).
 *
 * Adresse: „n26 halal“ gegen „n26 haram“. Google-Vorschlag am 13.12.2026 (suggestqueries, hl=de): „n26 halal“ wird als eigene Abfrage vorgeschlagen, „n26 haram“ und „ist n26 halal“
 * liefern keinen Vorschlag; Semrush hat für beide keine Zahl (kwo-muslim-varianten-2026-12-09.tsv, google-vorschlaege-muslim-varianten-2026-12-09.txt: „n26 halal => … n26 haram …“).
 * Darum Adresse /blog/n26-halal, „n26 haram“ als Secondary in der Box (FAQ „Ist N26 haram?“).
 * Kannibalisierung (D36): „n26 halal“ und „ist n26 halal“ ziehen von der Karte n26-alternative auf diese Seite um, dazu die Zins-, Tagesgeld-, Dispo- und Spaces-Wörter
 * („n26 zinsen“ 350 Ahrefs, „n26 ohne zinsen“, „n26 tagesgeld“, „n26 dispo“); „n26 alternative“ (390, KD 18) bleibt dort. Es gibt keine Seite /blog/n26-alternative im Repo,
 * darum steht hier kein Link dorthin.
 *
 * Halal: kein eigenes Urteil. Jede Aussage zu N26 steht nur, wo sie in den Daten des Vergleichs (Ampel mit Beleg) oder in den Unterlagen von N26 steht (Hilfe zum Tagesgeldkonto,
 * Hilfe zum Dispokredit, Entgeltinformation Girokonto, Preis- und Leistungsverzeichnis, Seiten zu Aktien und ETFs, Krypto und Spaces, alle in der Quellenliste, gelesen 13.12.2026).
 * Nichts, was Zinsen oder Hebel hat, wird beworben: kein Partnerlink zu N26, die Aufrufe führen zu den Top 3 und zu Platz 1 des Girokonto-Vergleichs.
 */

const PFAD = "/blog/n26-halal";
const URL_VOLL = `${SITE}${PFAD}`;
const VEROEFFENTLICHT = { text: "13.12.2026", iso: "2026-12-13T10:00:00+01:00" };
const AKTUALISIERT = { text: "13.12.2026", iso: "2026-12-13T10:00:00+01:00" };
const RECHTSHINWEIS = "Zahlen und Reihenfolge stammen aus unserem Girokonto-Vergleich und Depot-Vergleich. Die Aussagen zu N26 stehen in den Unterlagen von N26, die unten verlinkt sind.";
const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

/* ------------------------------------------------------------------ */
/* Daten                                                               */
/* ------------------------------------------------------------------ */

const must = <T,>(x: T | null | undefined, was: string): T => {
  if (x == null) throw new Error(`Daten fehlen: ${was}`);
  return x;
};
/** N26 Standard im Girokonto-Vergleich (Zins- und Dispo-Beleg in vergleichKorrekturenDaten.ts). */
export const N26_ID = "n26-standard";
const n26 = giroDaten(N26_ID);
export const N26_PLATZ = giroPlatzVon(N26_ID);
/** N26 im Depot-Vergleich (Zeile n26-standard-depot aus brokerVergleich.ts). */
const DEPOT_ID = "n26-standard-depot";
const n26Depot = must(depotReihe.find((a) => a.id === DEPOT_ID) as RohAnbieter | undefined, "N26 im Depot-Vergleich");
const N26_DEPOT_PLATZ = depotReihe.findIndex((a) => a.id === DEPOT_ID) + 1;
const depotEins = depotReihe[0] as unknown as RohAnbieter;
const depotEinsE = must(anzahl(depotEins, "halalEtfsFonds"), "Halal ETFs von Platz 1 im Depot-Vergleich");
const n26E = must(anzahl(n26Depot, "halalEtfsFonds"), "Halal ETFs von N26 im Depot-Vergleich");
const wN26 = (feld: string) => String((n26.werte as Record<string, unknown>)[feld] ?? "");
const euroWert = (s: unknown) => String(s ?? "").replace(/\s?€/g, " €");
const KONTO_PREIS = euroWert(wN26("kontofuehrung"));
const ORDER = euroWert(n26Depot.werte.orderkosten);
const SPARPLAN = euroWert(n26Depot.werte.etfSparplanKosten);
const DEPOTGEBUEHR = euroWert(n26Depot.werte.depotgebuehr);
const EINLAGEN = GIRO_EINLAGEN["n26"];
const euroZahl = (n: number) => `${n.toFixed(2).replace(".", ",").replace(",00", "")} €`;
const ABO_PREISE = ["n26-smart", "n26-go", "n26-metal"].map((id) => KONTOPREISE[id]?.aktiv).filter((x): x is number => typeof x === "number");
const TOP3_NAMEN = giroReihe.slice(0, 3).map((a) => a.name);
/** Die fünf kaufbaren Halal ETFs und Fonds aus dem Beleg der Datenzeile (Seite „Aktien und ETFs“ von N26, Stand in der Quelle). */
const ETF_HINWEIS = String(n26Depot.quellen?.halalEtfsFonds?.hinweis ?? "");
const KAUFBAR = (/^Kaufbar: (.*?)\. Nicht im Angebot/.exec(ETF_HINWEIS)?.[1] ?? "").split(", ").filter(Boolean);
const ETF_STAND = String(n26Depot.quellen?.halalEtfsFonds?.stand ?? "");
/** Sollzins der eingeräumten und der geduldeten Überziehung, Entgeltinformation Girokonto der N26 Bank SE, Datum 19.11.2026, gelesen 13.12.2026 (je „13,4 % p.a.“). */
export const DISPO_ZINS = "13,4 %";

/** Quellen aus den Unterlagen von N26, am 13.12.2026 gelesen; die Adresse der Entgeltinformation steht auch als Beleg in den Daten (vergleichKorrekturenDaten.ts). */
export const N26_QUELLEN = {
  tagesgeld: "https://support.n26.com/de-de/app-und-produkte/savings-und-invest/was-ist-das-n26-tagesgeldkonto-de-iban",
  entgelt: String(n26.quellen?.kontofuehrung?.url ?? ""),
  dispo: "https://support.n26.com/de-de/app-und-produkte/dispokredit-und-kredit/wie-bekomme-ich-einen-dispokredit",
  aktien: String(n26Depot.quellen?.halalEtfsFonds?.url ?? ""),
  krypto: "https://n26.com/de-de/krypto",
  spaces: "https://n26.com/de-de/spaces",
  preisliste: "https://docs.n26.com/legal/01+DE/01+Account/de/13account-pricelist-de.pdf",
};

/** Aussagen, die fest im Text stehen und nur gelten, solange die Daten sie tragen (Test n26Halal.test.tsx). */
export const DATEN_AUSSAGEN = {
  /** „Das Hauptkonto zahlt keine Zinsen“: Ampel grün, Beleg die Hilfe von N26 zum Tagesgeldkonto */
  hauptkontoOhneZinsen: n26.werte.zinsfreiAbStart === "gut" && /Tagesgeldkonto/.test(String(n26.quellen?.zinsfreiAbStart?.hinweis ?? "")) && /Zinsen gibt es nur dort/.test(String(n26.quellen?.zinsfreiAbStart?.hinweis ?? "")),
  /** „Kein Dispo ab Start“: Ampel grün, Beleg die Hilfe von N26 („nur in der mobilen N26-App beantragen“) */
  keinDispo: n26.werte.keinDispoAbStart === "gut" && /nur in der mobilen N26-App beantragen/.test(String(n26.quellen?.keinDispoAbStart?.hinweis ?? "")),
  /** Kontoführung 0 € */
  kontoNull: /^0\s?€$/.test(String(n26.werte.kontofuehrung).trim()),
  /** „Keine Girocard“ und „Bargeld einzahlen nur über Handelspartner mit Gebühr“ */
  keineGirocard: !hatGirocard(N26_ID) && /Handelspartnern/.test(wN26("bargeldEinzahlen")),
  /** Depot: Gebühr, Order und Sparplan aus den Daten des Depot-Vergleichs gelesen */
  depotGelesen: /\d/.test(ORDER) && /\d/.test(SPARPLAN) && /\d/.test(DEPOTGEBUEHR),
  /** Fünf kaufbare Halal ETFs mit Namen aus dem Beleg, Zahl passt zur Zählung */
  etfNamen: KAUFBAR.length === n26E.x && n26E.x > 0,
  /** N26 liegt im Girokonto-Vergleich nicht auf Platz 1, vorn liegt ein Konto ohne Zinsen und ohne Dispo, mit Partnerlink */
  nichtPlatzEins: N26_PLATZ > 1 && NR_EINS.werte.zinsfreiAbStart === "gut" && NR_EINS.werte.keinDispoAbStart === "gut" && Boolean(NR_EINS.link),
  /** Das Konto auf Platz 1 hat eine Girocard */
  eins_girocard: hatGirocard(NR_EINS.id),
  /** Platz 1 im Depot-Vergleich hat einen Partnerlink und Halal ETFs gezählt */
  depotEins: Boolean(depotEins.link) && depotEinsE.y > 0,
  /** Einlagensicherung: Mitglied der Entschädigungseinrichtung deutscher Banken, bis 100.000 € (Beleg edb-banken.de in giroEinlagensicherung.ts) */
  einlagen: EINLAGEN?.wert === "Deutschland, bis 100.000 €" && ABO_PREISE.length === 3,
  /** Die ersten drei Girokonten zahlen keine Zinsen und räumen ab Start keinen Dispo ein */
  top3OhneZinsUndDispo: giroReihe.slice(0, 3).every((a) => a.werte.zinsfreiAbStart === "gut" && a.werte.keinDispoAbStart === "gut"),
  /** Zins-Satz der Seite „Zinsen“ in den Daten spricht vom Tagesgeldkonto */
  zinsSatz: /Tagesgeldkonto/.test(zinsHinweis("girokonto", n26 as unknown as RohAnbieter) ?? ""),
};

/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

/** Title und H1 beginnen mit dem Namen der Adresse „n26 halal“ (Elias SEO69); „Zinsen“, „Spaces“ und „Dispo“ folgen aus den Google-Wörtern. */
export const TITEL = "N26 halal? Zinsen, Tagesgeld, Spaces, Dispo und Aktien 2026";
export const TITLE_TAG = "N26 halal? Zinsen, Dispo und Aktien im Check 2026";
export const META =
  "N26 halal? Das Hauptkonto zahlt keine Zinsen. Hier siehst du, wo bei N26 Zinsen und Dispo stecken, was du auslässt und welches Girokonto ganz ohne Zinsen geht.";

const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt: N26 für Muslime" },
  zinsen: { id: "n26-zinsen", text: "Zahlt N26 Zinsen auf dein Guthaben?" },
  deaktivieren: { id: "n26-zinsen-abwaehlen", text: "N26 Zinsen abwählen: was stellst du ab?" },
  spaces: { id: "n26-spaces-zinsen", text: "N26 Zinsen auf Spaces: was steht bei N26?" },
  dispo: { id: "n26-dispo", text: "Gibt es bei N26 einen Dispo?" },
  investieren: { id: "n26-halal-investieren", text: "Ist N26 halal zum Investieren?" },
  krypto: { id: "n26-krypto", text: "Krypto bei N26" },
  nutzen: { id: "n26-ohne-zinsen", text: "Wie nutzt du N26 ohne Zinsen?" },
  alltag: { id: "n26-alltag", text: "Wie ist N26 im Alltag?" },
  ohneZinsen: { id: "girokonto-ohne-zinsen", text: "Welches Girokonto passt, wenn du ganz ohne Zinsen willst?" },
  fazit: { id: "fazit", text: "Fazit" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zu N26 und halal" },
};

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.zinsen.id, titel: H.zinsen.text },
  { id: H.deaktivieren.id, titel: H.deaktivieren.text, tief: true },
  { id: H.spaces.id, titel: H.spaces.text, tief: true },
  { id: H.dispo.id, titel: H.dispo.text },
  { id: H.investieren.id, titel: H.investieren.text },
  { id: H.krypto.id, titel: H.krypto.text, tief: true },
  { id: H.nutzen.id, titel: H.nutzen.text },
  { id: H.alltag.id, titel: H.alltag.text },
  { id: H.ohneZinsen.id, titel: H.ohneZinsen.text },
  { id: H.fazit.id, titel: H.fazit.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

const TAGESGELD_SATZ = "Zinsen gibt es nur im Tagesgeldkonto, das du in der App selbst eröffnest. Eröffne es nicht.";

const FRAGEN: Frage[] = [
  {
    frage: "Ist N26 halal?",
    antwort: [
      `Das hängt an dem, was du bei N26 einschaltest. ${DATEN_AUSSAGEN.hauptkontoOhneZinsen ? "Das Hauptkonto zahlt keine Zinsen. " : ""}${TAGESGELD_SATZ}`,
      "Dazu kommt der Dispo, den du nur auf Antrag bekommst und nicht beantragst.",
    ],
  },
  {
    frage: "Ist N26 halal oder haram?",
    antwort: [
      "Die App hat mehrere Produkte, darum gibt es keine Antwort für alles auf einmal: Hauptkonto, Tagesgeld, Dispo, Aktien und ETFs, Krypto.",
      "Die Tabelle oben zeigt je Produkt, was N26 selbst schreibt.",
    ],
  },
  {
    frage: "Ist N26 haram?",
    antwort: [
      "Haram sind Zinsen und ein Kredit mit Zinsen. Bei N26 stecken sie im Tagesgeldkonto und im Dispo.",
      `${DATEN_AUSSAGEN.hauptkontoOhneZinsen ? "Das Hauptkonto zahlt keine Zinsen" : "Wie das Hauptkonto bei Zinsen steht, siehst du im Vergleich"}${DATEN_AUSSAGEN.keinDispo ? " und einen Dispo gibt es nur auf Antrag." : "."}`,
    ],
  },
  {
    frage: "Ist es halal, N26 zu benutzen?",
    antwort: [
      "Du nutzt N26 ohne Zinsen, wenn du das Tagesgeldkonto nicht eröffnest und keinen Dispo beantragst.",
      `Das Hauptkonto kostet ${KONTO_PREIS} und zahlt keine Zinsen.`,
    ],
  },
  {
    frage: "Kann ich bei N26 die Zinsen abwählen?",
    antwort: [
      "Am Hauptkonto musst du nichts abwählen, weil dort keine Zinsen laufen. Das Tagesgeldkonto eröffnest du nicht.",
      "Den Dispo richtest du nicht ein, und ein vorhandener lässt sich in der App jederzeit kündigen.",
    ],
  },
  {
    frage: "Gibt es bei N26 Halal ETFs?",
    antwort: [
      n26E.x > 0
        ? `In unserem Vergleich kaufst du bei N26 ${n26E.x} von ${n26E.y} Halal ETFs und Fonds. Ob ein ETF halal ist, prüfst du vor dem Kauf an seiner ISIN.`
        : "Ob ein ETF halal ist, prüfst du vor dem Kauf an seiner ISIN, unabhängig vom Anbieter.",
      <>
        Unsere Halal ETFs mit ISIN stehen unter <TL to="/blog/halal-etf">{beitragName("/blog/halal-etf")}</TL>. In welchem Depot du sie kaufst, zeigt der <TL to="/vergleich/depot">{ANKER_VERGLEICH["/vergleich/depot"]}</TL>.
      </>,
    ],
  },
  {
    frage: "Reicht es, die Zinsen von N26 zu spenden?",
    antwort: [`${ZINS_SPENDEN} Eröffne das Tagesgeldkonto nicht.`],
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
      about: { "@type": "Organization", name: "N26", url: "https://n26.com" },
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
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const SCHLUSS = GIRO_ENDE.aufruf;

const N26Halal = () => (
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
      schluss={<Base44Schluss {...SCHLUSS} anbieter={GIRO_ENDE.anbieter.name} logo={GIRO_ENDE.logo} />}
      fuss={<p className="max-w-[760px] text-[13px] leading-relaxed text-muted-foreground">{RECHTSHINWEIS}</p>}
    >
      <Fliesstext>
        {/* Hook (SEO118-09): der Pain Point, kein Link, danach „Hier siehst du …“. */}
        <p data-hook="">
          Du hast N26 auf dem Handy oder willst es holen und fragst dich, ob du es als Muslim nutzen darfst. Hier siehst du, wo bei N26 Zinsen stecken und was du auslässt.
        </p>
        {/* Antwort zuerst: Hauptwort, Zahl, Name; die Aussage zu den Zinsen hängt an der Hilfe von N26, ohne Halal-Urteil und ohne „laut“. */}
        <p data-antwort-zuerst="">
          Ob N26 halal ist, hängt an dem, was du einschaltest. Das Hauptkonto kostet {KONTO_PREIS} und zahlt keine Zinsen, Zinsen gibt es nur im Tagesgeldkonto (<a href={N26_QUELLEN.tagesgeld} target="_blank" rel="noopener noreferrer">
            Hilfe von N26
          </a>
          ).
        </p>
        {/* Die Lösung früh: Girokonto Platz 1 mit dem Weg in den Vergleich (Gameplan Nr. 5). */}
        <p>
          Ein Girokonto ganz ohne Zinsen und ohne Dispo findest du im <TL to={GIRO}>{ANKER_GIRO}</TL>. Platz 1 von {giroAnzahl} ist {artikel(NR_EINS.name)}.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel=""
            beschriftung="N26 für Muslime: Kontoführung, Zinsen, Dispo, Aktien, Krypto und Einlagensicherung nach den Unterlagen von N26"
            spalten={["N26"]}
            zeilen={[
              { schluessel: "kosten", merkmal: "Kontoführung", werte: [`${KONTO_PREIS} im Standard-Konto`] },
              { schluessel: "zinsen", merkmal: "Zinsen aufs Hauptkonto", werte: [DATEN_AUSSAGEN.hauptkontoOhneZinsen ? "keine" : "offen"] },
              { schluessel: "tagesgeld", merkmal: "Tagesgeldkonto", werte: ["Zinsen, nur wenn du es selbst eröffnest"] },
              { schluessel: "dispo", merkmal: "Dispo", werte: [DATEN_AUSSAGEN.keinDispo ? "nur auf Antrag in der App" : "offen"] },
              { schluessel: "aktien", merkmal: "Aktien und ETFs", werte: [`Order ${ORDER}`] },
              { schluessel: "krypto", merkmal: "Krypto", werte: ["Handel in der App"] },
              { schluessel: "einlagen", merkmal: "Einlagensicherung", werte: [DATEN_AUSSAGEN.einlagen ? "Deutschland, bis 100.000 €" : "offen"] },
            ]}
            quelle={
              <>
                Stand 13.12.2026. <ExternLink href={N26_QUELLEN.tagesgeld}>Hilfe zum Tagesgeldkonto</ExternLink>, <ExternLink href={N26_QUELLEN.entgelt}>Entgeltinformation Girokonto</ExternLink>,{" "}
                <ExternLink href={N26_QUELLEN.dispo}>Hilfe zum Dispokredit</ExternLink>, <ExternLink href={N26_QUELLEN.aktien}>Aktien und ETFs</ExternLink>,{" "}
                <ExternLink href={N26_QUELLEN.krypto}>Krypto</ExternLink>, <ExternLink href={N26_QUELLEN.preisliste}>Preis- und Leistungsverzeichnis</ExternLink>.
              </>
            }
          />
        </div>
      </section>

      {/* Top 3 früh (Muster Bank-Seiten, Block 1): die Lösung für alle, die ganz ohne Zinsen wollen. */}
      <Base44Aufruf erster {...GIRO_TOP3_AUFRUF} stelle="text-frueh" />

      <section>
        <H2 id={H.zinsen.id}>{H.zinsen.text}</H2>
        <Fliesstext>
          <p>Auf das Hauptkonto nicht. In der Hilfe von N26 steht: „Die Zinsen werden nur auf dein Guthaben auf diesem separaten Tagesgeldkonto gezahlt.“</p>
          <p>Das Tagesgeldkonto ist ein eigenes Konto. Du brauchst zuerst ein N26 Konto und eröffnest das Tagesgeldkonto danach selbst in der App.</p>
          <p>Zinsen sind Riba. Eröffne das Tagesgeldkonto darum nicht und zahl dort nichts ein.</p>
        </Fliesstext>
        <H3 id={H.deaktivieren.id}>{H.deaktivieren.text}</H3>
        <Fliesstext>
          <p>Am Hauptkonto stellst du nichts ab. Du musst nur das Tagesgeldkonto auslassen.</p>
          <p>
            Hast du schon Zinsen bekommen, steht in <TL to="/blog/zinsen-im-islam">{beitragName("/blog/zinsen-im-islam")}</TL>, was du damit machst.
          </p>
        </Fliesstext>
        <H3 id={H.spaces.id}>{H.spaces.text}</H3>
        <Fliesstext>
          <p>N26 schreibt: „N26 Spaces sind Unterkonten, die parallel zu deinem Hauptkonto existieren.“</p>
          <p>Zinsen nennt N26 auf der Seite zu den Spaces nicht, sondern beim Tagesgeldkonto. Schau in der App bei deinem Space nach und nutze ihn nur, wenn dort keine Zinsen stehen.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.dispo.id}>{H.dispo.text}</H2>
        <Fliesstext>
          <p>
            Nur auf Antrag. In der Hilfe von N26 steht: „Du kannst einen Dispokredit nur in der mobilen N26-App beantragen.“
          </p>
          <p>
            In der Entgeltinformation nennt N26 für die eingeräumte und für die geduldete Kontoüberziehung je {DISPO_ZINS} im Jahr. Beantrage den Dispo nicht und lass das Konto nicht ins Minus laufen.
          </p>
          <p>Hast du ihn schon, kündigst du ihn in der App jederzeit. Betrag und Zinsen sind dann sofort fällig.</p>
          <p>
            Warum ein Dispo ein Kredit mit Zinsen ist, steht in <TL to="/blog/dispo-und-schulden">{beitragName("/blog/dispo-und-schulden")}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.investieren.id}>{H.investieren.text}</H2>
        <Fliesstext>
          <p>Das hängt an dem, was du kaufst. N26 schreibt: „Wähle aus dem regulären Aktienmarkt, beliebten ETFs und ausgewählten ETCs.“</p>
          <p>
            Das Depot kostet {DEPOTGEBUEHR}. Eine Order kostet {ORDER}. Der ETF-Sparplan kostet {SPARPLAN}.
          </p>
          <p>
            Im Depot-Vergleich liegt N26 auf Platz {N26_DEPOT_PLATZ} von {depotAnzahl}. Bei Platz 1 kaufst du {depotEinsE.x} von {depotEinsE.y} Halal ETFs und Fonds aus unserem Vergleich, bei N26 sind es {n26E.x}.
          </p>
          {DATEN_AUSSAGEN.etfNamen && (
            <p>
              Das sind bei N26 (Stand {ETF_STAND}): {nennen(KAUFBAR)}.
            </p>
          )}
          <p>
            Alle Depots nebeneinander: <TL to="/vergleich/depot">{ANKER_VERGLEICH["/vergleich/depot"]}</TL>. Welcher ETF halal ist, steht unter{" "}
            <TL to="/blog/halal-etf">{beitragName("/blog/halal-etf")}</TL>.
          </p>
        </Fliesstext>
        <H3 id={H.krypto.id}>{H.krypto.text}</H3>
        <Fliesstext>
          <p>Krypto kaufst, verkaufst und tauschst du bei N26 in der App. N26 warnt: „Eine Wertminderung oder ein Totalverlust sind jederzeit möglich.“</p>
          <p>
            Zum Krypto-Handel bei N26 habe ich in meinen Quellen kein Urteil. Was zu Krypto in meinen Quellen steht, findest du in <TL to="/blog/ist-bitcoin-halal">{beitragName("/blog/ist-bitcoin-halal")}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.nutzen.id}>{H.nutzen.text}</H2>
        <Fliesstext>
          <p>Vier Dinge, die du bei N26 tust oder lässt:</p>
          <ul data-liste="n26-ohne-zinsen">
            <li>Das Tagesgeldkonto nicht eröffnen.</li>
            <li>Keinen Dispo beantragen und das Konto nicht überziehen.</li>
            <li>Bei den Spaces nachsehen, dass dort keine Zinsen stehen.</li>
            <li>Beim Investieren nur kaufen, was du vorher geprüft hast.</li>
          </ul>
          <p>Mehr ist es nicht. Das Hauptkonto selbst kostet {KONTO_PREIS} und braucht keine Einstellung.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.alltag.id}>{H.alltag.text}</H2>
        <Fliesstext>
          <p>
            {DATEN_AUSSAGEN.keineGirocard
              ? "N26 gibt dir keine Girocard, sondern eine Mastercard als Debitkarte. Bargeld einzahlen geht nur bei Handelspartnern und kostet dort eine Gebühr."
              : "Karte und Bargeld stehen im Girokonto-Vergleich."}
          </p>
          {DATEN_AUSSAGEN.einlagen && (
            <p>
              N26 schreibt: „Im Falle einer Insolvenz von N26 werden deine Einlagen in jedem Fall bis zu 100.000,00 EUR erstattet.“ Die N26 Bank SE ist Mitglied der{" "}
              <ExternLink href={EINLAGEN!.url}>Entschädigungseinrichtung deutscher Banken</ExternLink>.
            </p>
          )}
          {DATEN_AUSSAGEN.einlagen && (
            <p>
              Die bezahlten Stufen Smart, Go und Metal kosten zwischen {euroZahl(Math.min(...ABO_PREISE))} und {euroZahl(Math.max(...ABO_PREISE))} im Monat. Für ein Konto ohne Zinsen reicht Standard.
            </p>
          )}
          <p>
            N26 liegt in meinem Vergleich für Muslime auf Platz {N26_PLATZ} von {giroAnzahl}.
            {DATEN_AUSSAGEN.eins_girocard ? ` Platz 1 hat eine Girocard.` : ""}
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.ohneZinsen.id}>{H.ohneZinsen.text}</H2>
        <Fliesstext>
          <p>
            Meine Top 3 im <TL to={GIRO}>{ANKER_GIRO}</TL> sind {nennen(TOP3_NAMEN)}.{DATEN_AUSSAGEN.top3OhneZinsUndDispo ? " Alle drei zahlen keine Zinsen aufs Guthaben, und nach der Eröffnung wird dir kein Dispo eingeräumt." : ""}
          </p>
          <p>Bei Banken, die zum Girokonto ein Tagesgeld anbieten, lässt du das Tagesgeld leer.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.fazit.id}>{H.fazit.text}</H2>
        <Fliesstext>
          <p>
            Bei N26 hängt es an dir: Tagesgeldkonto nicht eröffnen, keinen Dispo beantragen, bei den Spaces auf Zinsen achten. Das Hauptkonto zahlt keine Zinsen.
          </p>
          <p>
            Willst du es ganz ohne diese Fragen, nimm eines der Top 3 aus dem <TL to={GIRO}>{ANKER_GIRO}</TL>.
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

export default N26Halal;
