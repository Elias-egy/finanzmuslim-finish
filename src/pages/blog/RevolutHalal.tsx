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
import { BESONDERS_JE_PRODUKT } from "@/data/girokontoBesondersDaten";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { beitragName } from "@/data/wissenBeitraege";
import { quellenVon } from "@/data/beitragQuellen";
import { GIRO_ENDE, GIRO_TOP3_AUFRUF, GIRO_TOP3_RECHTS } from "@/pages/blog/aufrufEnde";
import { ANKER_GIRO, GIRO, NR_EINS, artikel, daten as giroDaten, giroAnzahl, giroReihe, hatGirocard, nennen, platzVon as giroPlatzVon } from "./bankDaten";

const QUELLEN_LISTE = quellenVon("revolut-halal");

/**
 * GS1 Nr. 4 (13.12.2026, Vault data/seo/seo119/GAMEPLAN-NAECHSTE-WOCHE.md Abschnitt 3 Zeile 4): neue Seite „Revolut halal“, Muster /blog/trade-republic-halal mit der Bauart
 * der Bank-Seiten (Rubrik Girokonto, Brücke zum Girokonto-Vergleich).
 *
 * Hauptwort „revolut halal“ (Semrush 20; Google schlägt „revolut halal investment“, „revolut halal or haram“, „revolut halal etf“, „revolut bank halal“,
 * „is using revolut halal“, „revolut haram“ vor; „ist revolut halal“ ohne Zahl). Die Schreibweise mit mehr Treffern wird Adresse (D49, J7): „revolut halal“ (20) gegen
 * „ist revolut halal“ (keine Zahl) und gegen die Google-Familie, die alle mit „revolut halal“ beginnt.
 * Kannibalisierung (D36): „revolut halal“ und „ist revolut halal“ ziehen von der Karte revolut-alternative auf diese Seite um, dazu die Zins- und Dispo-Wörter
 * („revolut zinsen“, „revolut zinsen deaktivieren“, „revolut ohne zinsen“, „revolut dispo“, „revolut überziehung“); „revolut alternative“ (1.000, KD 20) bleibt dort.
 * Es gibt noch keine Seite /blog/revolut-alternative im Repo (Karte ohne Seite, Gameplan E3), darum steht hier kein Link dorthin.
 *
 * Halal: kein eigenes Urteil. Jede Aussage zu Revolut steht nur, wo sie in den Daten des Vergleichs (zinsfreiAbStart und keinDispoAbStart mit Beleg) oder in den Unterlagen von
 * Revolut steht (Entgeltinformation Girokonto, Bedingungen für Tagesgeldkonten, CFD-Trading-Bedingungen, Hilfe zum Staking, alle in der Quellenliste). Nichts, was Zinsen oder
 * Hebel hat, wird beworben: kein Partnerlink zu Revolut, die Aufrufe führen zu den Top 3 und zu Platz 1 des Girokonto-Vergleichs.
 */

const PFAD = "/blog/revolut-halal";
const URL_VOLL = `${SITE}${PFAD}`;
const VEROEFFENTLICHT = { text: "13.12.2026", iso: "2026-12-13T09:00:00+01:00" };
const AKTUALISIERT = { text: "13.12.2026", iso: "2026-12-13T09:00:00+01:00" };
const RECHTSHINWEIS = "Zahlen und Reihenfolge stammen aus unserem Girokonto-Vergleich und Depot-Vergleich. Die Aussagen zu Revolut stehen in den Unterlagen von Revolut, die unten verlinkt sind.";
const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

/* ------------------------------------------------------------------ */
/* Daten                                                               */
/* ------------------------------------------------------------------ */

const must = <T,>(x: T | null | undefined, was: string): T => {
  if (x == null) throw new Error(`Daten fehlen: ${was}`);
  return x;
};
/** Revolut Standard im Girokonto-Vergleich (Zeile revolut-standard, Zins- und Dispo-Beleg in vergleichKorrekturenDaten.ts). */
export const REV_ID = "revolut-standard";
const rev = giroDaten(REV_ID);
export const REV_PLATZ = giroPlatzVon(REV_ID);
/** Revolut im Depot-Vergleich (dieselbe Kennung, Zeile aus brokerVergleich.ts). */
const revDepot = must(depotReihe.find((a) => a.id === REV_ID) as RohAnbieter | undefined, "Revolut im Depot-Vergleich");
const REV_DEPOT_PLATZ = depotReihe.findIndex((a) => a.id === REV_ID) + 1;
const depotEins = depotReihe[0] as unknown as RohAnbieter;
const depotEinsE = must(anzahl(depotEins, "halalEtfsFonds"), "Halal ETFs von Platz 1 im Depot-Vergleich");
const wRev = (feld: string) => String((rev.werte as Record<string, unknown>)[feld] ?? "");
const euroWert = (s: unknown) => String(s ?? "").replace(/\s?€/g, " €");
const KONTO_PREIS = euroWert(wRev("kontofuehrung"));
/** „0,25% (min. 1€), eine Order im Monat ohne Gebühr“ aus brokerVergleich.ts und vergleichKorrekturenDaten.ts in einen lesbaren Satzteil. */
const ORDER = (() => {
  const m = /^([\d,]+)\s?% \(min\. ([\d,]+)\s?€\)(, eine Order im Monat ohne Gebühr)?$/.exec(String(revDepot.werte.orderkosten ?? ""));
  return m ? `${m[1]} % vom Orderbetrag, mindestens ${m[2]} €${m[3] ? ", eine Order im Monat ist ohne Gebühr" : ""}` : euroWert(revDepot.werte.orderkosten);
})();
const SPARPLAN = String(revDepot.werte.etfSparplanKosten ?? "").replace(/\s?%/, " %");
const ZINS_REVOLUT = zinsHinweis("girokonto", rev as unknown as RohAnbieter) ?? "";
const EINLAGEN = GIRO_EINLAGEN["revolut"];
const euroZahl = (n: number) => `${n.toFixed(2).replace(".", ",").replace(",00", "")} €`;
const ABO_PREISE = ["revolut-plus", "revolut-premium", "revolut-metal", "revolut-ultra"].map((id) => KONTOPREISE[id]?.aktiv).filter((x): x is number => typeof x === "number");
const WAEHRUNGEN = BESONDERS_JE_PRODUKT["Revolut Standard"]?.find((x) => /Währungskonten in über 30/.test(x));
const TOP3_NAMEN = giroReihe.slice(0, 3).map((a) => a.name);

/** Quellen aus den Unterlagen von Revolut; die zwei ersten Adressen stammen aus den Belegen des Vergleichs (vergleichKorrekturenDaten.ts), die anderen sind am 13.12.2026 gelesen. */
export const REV_QUELLEN = {
  agb: String(rev.quellen?.zinsfreiAbStart?.url ?? ""),
  entgelt: String(rev.quellen?.kontofuehrung?.url ?? ""),
  tagesgeld: "https://cdn.revolut.com/terms_and_conditions/pdf/bedingungen_f_r_tagesgeldkonten_429da2d7_1.0.0_1748330745_de.pdf",
  cfd: "https://cdn.revolut.com/terms_and_conditions/pdf/trading_bedingungen_f_r_differenzkontrakte_f530a9c3_1.1.0_1766044704_de.pdf",
  staking: "https://help.revolut.com/en-DE/help/wealth/cryptocurrencies/crypto-staking/auto-staking/",
  order: String(revDepot.quellen?.orderkosten?.url ?? ""),
};

/** Aussagen, die fest im Text stehen und nur gelten, solange die Daten sie tragen (Test revolutHalal.test.tsx). */
export const DATEN_AUSSAGEN = {
  /** „Das Hauptkonto zahlt keine Zinsen“: Ampel grün, Beleg die AGB von Revolut */
  hauptkontoOhneZinsen: rev.werte.zinsfreiAbStart === "gut" && /Wir zahlen keine Zinsen auf die Einlagen auf deinem Girokonto/.test(String(rev.quellen?.zinsfreiAbStart?.hinweis ?? "")),
  /** „Kein Dispo“: Ampel grün, Beleg die Hilfe von Revolut zur Überziehung */
  keinDispo: rev.werte.keinDispoAbStart === "gut" && /keinen Überziehungsdienst/.test(String(rev.quellen?.keinDispoAbStart?.hinweis ?? "")),
  /** Kontoführung 0 € */
  kontoNull: /^0\s?€$/.test(String(rev.werte.kontofuehrung).trim()),
  /** „Keine Girocard“ und „Bargeld einzahlen geht nicht“ */
  keineGirocard: !hatGirocard(REV_ID) && /nicht möglich/.test(wRev("bargeldEinzahlen")),
  /** Order und Sparplan aus den Daten des Depot-Vergleichs gelesen (sonst steht dort der Rohwert) */
  orderGelesen: /Orderbetrag, mindestens/.test(ORDER) && /\d/.test(SPARPLAN),
  /** Revolut liegt im Girokonto-Vergleich nicht auf Platz 1, vorn liegt ein Konto ohne Zinsen und ohne Dispo, mit Partnerlink */
  nichtPlatzEins: REV_PLATZ > 1 && NR_EINS.werte.zinsfreiAbStart === "gut" && NR_EINS.werte.keinDispoAbStart === "gut" && Boolean(NR_EINS.link),
  /** Das Konto auf Platz 1 hat eine Girocard */
  eins_girocard: hatGirocard(NR_EINS.id),
  /** Platz 1 im Depot-Vergleich hat einen Partnerlink und Halal ETFs gezählt */
  depotEins: Boolean(depotEins.link) && depotEinsE.y > 0,
  /** Revolut Bank in Litauen, Einlagensicherung bis 100.000 € (Beleg iidraudimas.lt in giroEinlagensicherung.ts) */
  einlagen: EINLAGEN?.wert === "Litauen, bis 100.000 €" && ABO_PREISE.length === 4,
  /** Währungskonten in über 30 Währungen (Beleg im Vergleich) */
  waehrungen: Boolean(WAEHRUNGEN),
  /** Die ersten drei Girokonten zahlen keine Zinsen und räumen ab Start keinen Dispo ein */
  top3OhneZinsUndDispo: giroReihe.slice(0, 3).every((a) => a.werte.zinsfreiAbStart === "gut" && a.werte.keinDispoAbStart === "gut"),
  /** Revolut zahlt Zinsen nur im Tagesgeld (Satz aus zinsHinweise.ts) */
  zinsSatz: /Tagesgeldkonto/.test(ZINS_REVOLUT),
};

/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

/** Title und H1 beginnen mit dem Namen der Adresse „revolut halal“ (Elias SEO69), „Zinsen“ und „Staking“ folgen aus den Google-Wörtern. */
export const TITEL = "Revolut halal? Zinsen, Tagesgeld, Staking und Aktien 2026";
export const TITLE_TAG = "Revolut halal? Zinsen, Staking und Aktien im Check 2026";
export const META =
  "Revolut halal? Das Hauptkonto zahlt keine Zinsen und hat keinen Dispo. Hier siehst du, wo Zinsen und Hebel stecken und welches Girokonto ganz ohne Zinsen geht.";

const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt: Revolut für Muslime" },
  zinsen: { id: "revolut-zinsen", text: "Zahlt Revolut Zinsen auf dein Guthaben?" },
  deaktivieren: { id: "revolut-zinsen-deaktivieren", text: "Revolut Zinsen deaktivieren: was stellst du ab?" },
  dispo: { id: "revolut-dispo", text: "Gibt es bei Revolut einen Dispo?" },
  investieren: { id: "revolut-halal-investieren", text: "Ist Revolut halal zum Investieren?" },
  cfd: { id: "revolut-cfd", text: "CFDs und Hebel bei Revolut" },
  krypto: { id: "revolut-krypto-staking", text: "Krypto und Staking bei Revolut" },
  alltag: { id: "revolut-alltag", text: "Wie ist Revolut im Alltag?" },
  nutzen: { id: "revolut-ohne-zinsen", text: "Wie nutzt du Revolut ohne Zinsen?" },
  ohneZinsen: { id: "girokonto-ohne-zinsen", text: "Welches Girokonto passt, wenn du ganz ohne Zinsen willst?" },
  fazit: { id: "fazit", text: "Fazit" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zu Revolut und halal" },
};

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.zinsen.id, titel: H.zinsen.text },
  { id: H.deaktivieren.id, titel: H.deaktivieren.text, tief: true },
  { id: H.dispo.id, titel: H.dispo.text },
  { id: H.investieren.id, titel: H.investieren.text },
  { id: H.cfd.id, titel: H.cfd.text, tief: true },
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

const TAGESGELD_SATZ = "Zinsen gibt es nur im Tagesgeld, einem Unterkonto, das du selbst eröffnest. Eröffne es nicht.";

const FRAGEN: Frage[] = [
  {
    frage: "Ist Revolut halal?",
    antwort: [
      `Das hängt an dem, was du bei Revolut einschaltest. ${DATEN_AUSSAGEN.hauptkontoOhneZinsen ? "Das Hauptkonto zahlt keine Zinsen. " : ""}${TAGESGELD_SATZ}`,
      "Dazu kommen CFDs mit Hebel, die du auslässt. Zum Krypto-Staking liegt mir kein Urteil vor; willst du sicher gehen, schaltest du das automatische Staking aus.", // GS2: Prüfer-Fund, kein eigenes Urteil zu Staking
    ],
  },
  {
    frage: "Ist Revolut halal oder haram?",
    antwort: [
      "Die App hat mehrere Produkte, darum gibt es keine Antwort für alles auf einmal: Hauptkonto, Tagesgeld, Aktien und ETFs, Krypto, CFDs.",
      "Die Tabelle oben zeigt je Produkt, was Revolut selbst schreibt.",
    ],
  },
  {
    frage: "Ist Revolut haram?",
    antwort: [
      "Haram sind Zinsen, ein Kredit mit Zinsen und Wetten auf Kurse mit Hebel. Bei Revolut stecken sie im Tagesgeld und bei den CFDs.",
      `${DATEN_AUSSAGEN.hauptkontoOhneZinsen ? "Das Hauptkonto zahlt keine Zinsen" : "Wie das Hauptkonto bei Zinsen steht, siehst du im Vergleich"}${DATEN_AUSSAGEN.keinDispo ? " und räumt keinen Dispo ein." : "."}`,
    ],
  },
  {
    frage: "Ist Revolut Bank halal?",
    antwort: [
      `${DATEN_AUSSAGEN.hauptkontoOhneZinsen ? "Das Girokonto bei der Revolut Bank zahlt keine Zinsen" : "Wie das Girokonto der Revolut Bank bei Zinsen steht, siehst du im Vergleich"}${DATEN_AUSSAGEN.keinDispo ? " und räumt keinen Dispo ein" : ""}. Zinsen gibt es nur im Tagesgeld.`,
      <>
        Alle Girokonten nebeneinander: <TL to={GIRO}>{ANKER_GIRO}</TL>.
      </>,
    ],
  },
  {
    frage: "Ist es halal, Revolut zu benutzen?",
    antwort: [
      "Du nutzt Revolut ohne Zinsen, wenn du das Tagesgeld nicht eröffnest und keine CFDs handelst. Zum Staking liegt mir kein Urteil vor; wer sicher gehen will, schaltet das automatische Staking aus.",
      `Das Hauptkonto kostet ${KONTO_PREIS} und zahlt keine Zinsen.`,
    ],
  },
  {
    frage: "Kann ich bei Revolut die Zinsen ausschalten?",
    antwort: [
      "Am Hauptkonto musst du nichts ausschalten, weil dort keine Zinsen laufen. Das Tagesgeld eröffnest du nicht, und ein vorhandenes kannst du jederzeit kündigen.",
      "Beim Staking schaltest du „Automatisch verdienen“ aus.",
    ],
  },
  {
    frage: "Gibt es bei Revolut Halal ETFs?",
    antwort: [
      "Ob ein ETF halal ist, prüfst du vor dem Kauf an seiner ISIN, unabhängig vom Anbieter.",
      <>
        Unsere Halal ETFs mit ISIN stehen unter <TL to="/blog/halal-etf">{beitragName("/blog/halal-etf")}</TL>. In welchem Depot du sie kaufst, zeigt der <TL to="/vergleich/depot">{ANKER_VERGLEICH["/vergleich/depot"]}</TL>.
      </>,
    ],
  },
  {
    frage: "Reicht es, die Zinsen von Revolut zu spenden?",
    antwort: [`${ZINS_SPENDEN} Eröffne das Tagesgeld nicht.`],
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
      about: { "@type": "Organization", name: "Revolut", url: "https://www.revolut.com" },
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

const RevolutHalal = () => (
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
          Du hast Revolut auf dem Handy oder willst es holen und fragst dich, ob du es als Muslim nutzen darfst. Hier siehst du, wo bei Revolut Zinsen und Hebel stecken und was du auslässt.
        </p>
        {/* Antwort zuerst: Hauptwort, Zahl, Name; die Aussage zu den Zinsen hängt an den AGB von Revolut, ohne Halal-Urteil und ohne „laut“. */}
        <p data-antwort-zuerst="">
          Ob Revolut halal ist, hängt an dem, was du einschaltest. Das Hauptkonto kostet {KONTO_PREIS} und zahlt keine Zinsen (<a href={REV_QUELLEN.agb} target="_blank" rel="noopener noreferrer">
            AGB von Revolut
          </a>
          ), Zinsen gibt es nur im Tagesgeld.
        </p>
        {/* Die Lösung früh: Girokonto Platz 1 mit dem Weg in den Vergleich (Gameplan Nr. 4). */}
        <p>
          Ein Girokonto ganz ohne Zinsen und ohne Dispo findest du im <TL to={GIRO}>{ANKER_GIRO}</TL>. Platz 1 von {giroAnzahl} ist {artikel(NR_EINS.name)}.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel=""
            beschriftung="Revolut für Muslime: Kontoführung, Zinsen, Überziehung, Staking und Hebel nach den Unterlagen von Revolut"
            spalten={["Revolut"]}
            zeilen={[
              { schluessel: "kosten", merkmal: "Kontoführung", werte: [`${KONTO_PREIS} im Standard-Konto`] },
              { schluessel: "zinsen", merkmal: "Zinsen aufs Hauptkonto", werte: [DATEN_AUSSAGEN.hauptkontoOhneZinsen ? "keine" : "offen"] },
              { schluessel: "dispo", merkmal: "Dispo", werte: [DATEN_AUSSAGEN.keinDispo ? "nicht verfügbar" : "offen"] },
              { schluessel: "tagesgeld", merkmal: "Tagesgeld", werte: ["Zinsen, nur wenn du es selbst eröffnest"] },
              { schluessel: "staking", merkmal: "Krypto-Staking", werte: ["läuft automatisch, abschaltbar"] },
              { schluessel: "cfd", merkmal: "CFDs", werte: ["gehebelte Verträge"] },
            ]}
            quelle={
              <>
                Stand 13.12.2026. <ExternLink href={REV_QUELLEN.agb}>AGB von Revolut</ExternLink>, <ExternLink href={REV_QUELLEN.entgelt}>Entgeltinformation Girokonto</ExternLink>,{" "}
                <ExternLink href={REV_QUELLEN.tagesgeld}>Bedingungen für Tagesgeldkonten</ExternLink>, <ExternLink href={REV_QUELLEN.staking}>Hilfe zum Staking</ExternLink>,{" "}
                <ExternLink href={REV_QUELLEN.cfd}>CFD-Trading-Bedingungen</ExternLink>.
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
          <p>
            Auf das Hauptkonto nicht. In den AGB von Revolut steht: „Wir zahlen keine Zinsen auf die Einlagen auf deinem Girokonto.“
          </p>
          <p>Zinsen entstehen im Tagesgeld. Das ist ein Unterkonto deines Hauptkontos, das du selbst eröffnest und mit Geld füllst.</p>
          <p>Zinsen sind Riba. Eröffne das Tagesgeld darum nicht und zahl dort nichts ein.</p>
        </Fliesstext>
        <H3 id={H.deaktivieren.id}>{H.deaktivieren.text}</H3>
        <Fliesstext>
          <p>Am Hauptkonto stellst du nichts ab. Hast du schon ein Tagesgeld, kannst du es jederzeit kündigen. So steht es in den Bedingungen für Tagesgeldkonten.</p>
          <p>Beim Schließen überweist Revolut das Guthaben und die aufgelaufenen Zinsen zurück auf dein Hauptkonto.</p>
          <p>
            Was du mit bereits erhaltenen Zinsen machst, steht in <TL to="/blog/zinsen-im-islam">{beitragName("/blog/zinsen-im-islam")}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.dispo.id}>{H.dispo.text}</H2>
        <Fliesstext>
          <p>
            Nein. In der Entgeltinformation von Revolut steht bei der eingeräumten und bei der geduldeten Kontoüberziehung „Nicht verfügbar“.
          </p>
          <p>
            Ein Dispo ist ein Kredit mit Zinsen. Wie teuer er bei anderen Banken ist, steht in <TL to="/blog/dispo-und-schulden">{beitragName("/blog/dispo-und-schulden")}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.investieren.id}>{H.investieren.text}</H2>
        <Fliesstext>
          <p>Das hängt an dem, was du kaufst und wie du es kaufst. Revolut bietet Aktien, ETFs, Krypto und CFDs an.</p>
          <p>
            Das Depot kostet {euroWert(revDepot.werte.depotgebuehr)}. Eine Order kostet {ORDER}. Der ETF-Sparplan kostet {SPARPLAN}.
          </p>
          <p>
            Im Depot-Vergleich liegt Revolut auf Platz {REV_DEPOT_PLATZ} von {depotAnzahl}. Bei Platz 1 kaufst du {depotEinsE.x} von {depotEinsE.y} Halal ETFs und Fonds aus unserem Vergleich.
          </p>
          <p>
            Alle Depots nebeneinander: <TL to="/vergleich/depot">{ANKER_VERGLEICH["/vergleich/depot"]}</TL>. Welcher ETF halal ist, steht unter{" "}
            <TL to="/blog/halal-etf">{beitragName("/blog/halal-etf")}</TL>.
          </p>
        </Fliesstext>
        <H3 id={H.cfd.id}>{H.cfd.text}</H3>
        <Fliesstext>
          <p>Revolut bietet auch CFDs an. Das sind gehebelte Verträge auf Kurse.</p>
          <p>In den CFD-Trading-Bedingungen steht: „CFD sind komplexe Finanzinstrumente und bergen aufgrund der Hebelwirkung ein hohes Risiko, schnell Geld zu verlieren.“</p>
          <p>
            Als Muslim lässt du die CFDs aus. Warum Hebel und Wetten auf Kurse wegfallen, steht in <TL to="/blog/ist-trading-haram">{beitragName("/blog/ist-trading-haram")}</TL>.
          </p>
        </Fliesstext>
        <H3 id={H.krypto.id}>{H.krypto.text}</H3>
        <Fliesstext>
          <p>Krypto kaufst du bei Revolut auch. Das Staking läuft nach dem Kauf automatisch und bringt dir Belohnungen.</p>
          <p>Du schaltest es in der App aus: Tippe bei deinem Token auf den Schalter „Automatisch verdienen“, auf Englisch „Auto-earn“.</p>
          <p>
            Zum Staking habe ich in meinen Quellen kein Urteil. Was zu Krypto in meinen Quellen steht, findest du in <TL to="/blog/ist-bitcoin-halal">{beitragName("/blog/ist-bitcoin-halal")}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.nutzen.id}>{H.nutzen.text}</H2>
        <Fliesstext>
          <p>Vier Dinge, die du bei Revolut tust oder lässt:</p>
          <ul data-liste="revolut-ohne-zinsen">
            <li>Das Tagesgeld nicht eröffnen und ein vorhandenes kündigen.</li>
            <li>Beim Krypto-Staking „Automatisch verdienen“ ausschalten.</li>
            <li>Keine CFDs handeln.</li>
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
              ? "Revolut gibt dir keine Girocard, sondern eine Mastercard als Debitkarte, und Bargeld einzahlen geht nicht."
              : "Karte und Bargeld stehen im Girokonto-Vergleich."}
          </p>
          {DATEN_AUSSAGEN.einlagen && (
            <p>
              Hinter dem Konto steht die Revolut Bank in Litauen. Deine Einlagen sind bis 100.000 € über die{" "}
              <ExternLink href={EINLAGEN!.url}>litauische Einlagensicherung</ExternLink> gesichert.
            </p>
          )}
          {DATEN_AUSSAGEN.waehrungen && <p>Für Reisen und Geld in Fremdwährung bietet Revolut Währungskonten in über 30 Währungen.</p>}
          {DATEN_AUSSAGEN.einlagen && (
            <p>
              Die bezahlten Stufen Plus, Premium, Metal und Ultra kosten zwischen {euroZahl(Math.min(...ABO_PREISE))} und {euroZahl(Math.max(...ABO_PREISE))} im Monat. Für ein Konto ohne Zinsen reicht Standard.
            </p>
          )}
          <p>
            Revolut liegt in meinem Vergleich für Muslime auf Platz {REV_PLATZ} von {giroAnzahl}.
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
            Bei Revolut hängt es an dir: Tagesgeld nicht eröffnen, „Automatisch verdienen“ ausschalten, keine CFDs handeln. Das Hauptkonto zahlt keine Zinsen und räumt keinen Dispo ein.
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

export default RevolutHalal;
