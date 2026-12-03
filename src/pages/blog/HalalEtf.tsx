import { Fragment } from "react";
import { Link } from "react-router-dom";
import Seo from "@/components/Seo";
import { cn } from "@/lib/utils";
import {
  BIO,
  INSTAGRAM,
  LINKEDIN_FIRMA,
  PROFILE,
  SITE,
  TL,
  YOUTUBE,
} from "@/components/blog/bausteine";
import {
  Fliesstext,
  FragenOffen,
  H2,
  H3,
  GoogleKastenRuhig,
  MATCH_ZIEL,
  RuhigeTabelle,
  TitelbildStartseiten,
  brotkrumenSchema,
  faqSchema,
  topDrei,
  type Frage,
} from "@/components/blog/bausteine2";
import {
  Base44Aufruf,
  Base44AufrufRechts,
  Base44Eintrag,
  Base44Inhalt,
  Base44Kopf,
  Base44Liste,
  Base44Schluss,
  Base44Seite,
  DEPOT_AUFRUF_ZIEL,
  PartnerHinweis,
  type EintragFoto,
  type InhaltEintrag,
} from "@/components/blog/bestenlisteBase44";
import { kursFuerIsin } from "@/lib/kurse";
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import { depotAnzahl, depotOhneZinsen } from "@/data/depotRatgeber";
import { halalAnlagen } from "@/data/halalAnlagen";
import { fotoDa } from "@/lib/blogFotos";
import {
  anker,
  anlageVon,
  etfListe,
  etfsBei,
  etfsMitSpendeBeleg,
  gepruefteDepots,
  kaufbarBei,
  sparplanAnzahl,
  type EtfEintrag,
} from "@/data/halalEtfListe";

/**
 * „Halal ETF 2026: die 8 besten im ganzen Überblick“, Umbau SEO100 am 03.12.2026: die Bestenliste eins zu eins nach
 * base44.com/guides/best-ai-website-builders (Prüfliste B1 bis B24 in ~/.claude/handoffs/seo100-setup/pruefliste-bestenliste-base44.md,
 * Baubericht bau-bestenliste.md). Elias SEO99-18: „Entweder machst du die da nach dem Beispiel oder gar nicht. Mach keine eigenen Sachen.“
 * Die Bausteine stehen in bestenlisteBase44.tsx. Texte, Zahlen und Halal-Sätze kommen aus dem Beitrag vor dem Umbau (Fassung SEO99, a4bf845)
 * und aus src/data/halalEtfListe.ts, nie von Hand; neue Sätze nur dort, wo die Prüfliste eine Stelle verlangt (B8, B10, B11, B15).
 * Nacharbeit (03.12.2026, B16): Renditerechner und Video sind raus, weil Base44 beides nicht hat; Rendite und „Wo kaufen“ stehen in den
 * Abschnitten „Weitere Halal ETFs“, „So wählst du den passenden Halal ETF“ und „Was einen guten Halal ETF ausmacht“.
 * Runde 2 (Elias SEO100-06, 03.12.2026): Kopf mit Rubrik-Pille, weiße Mitte, Inhalt links mit allen Einträgen, Aufruf rechts, vier blaue
 * Aufrufe (R6), Fotos nur von Anbieterseiten (R8), Text rund ein Drittel kürzer (R9: höchstens zwei kurze Absätze je Eintrag, drei Punkte).
 * Kein Halal-Satz und keine Zahl ist weggefallen (Vergleich gegen HEAD 9827199 in ~/.claude/handoffs/seo100-setup/bau-runde2.md).
 * Runde 3 (Elias SEO100-09, SEO101-01, 03.12.2026): Titelbild als Podest mit den echten Anbieter-Fotos der ersten drei Plätze (nur, wo die Datei
 * liegt), Depot-Aufrufe mit der Rangfolge und dem Ziel des Depot-Vergleichs (S Broker vorn), kein Etikett „Werbung“ mehr (ein Hinweis unten über den
 * Fragen), Google-Kasten oben, Aufrufe mit wechselnden Titeln und Knöpfen, Fotos der vier neuen ETFs, sobald die Dateien da sind.
 */

/* Titel wörtlich nach B3: Hauptwort vorn, Doppelpunkt (Elias SEO99-17), die Zahl ist die der ETFs, die der Beitrag wirklich listet. */
const PFAD = "/blog/halal-etf";
const URL_VOLL = `${SITE}${PFAD}`;
const TITEL = `Halal ETF 2026: die ${etfListe.length} besten im ganzen Überblick`;
const META = `${etfListe.length} Halal ETFs im Vergleich: Kosten in Euro bei 10.000 €, Fondsgröße, Rendite über 1, 3 und 5 Jahre und bei wie vielen Depots du jeden ETF kaufen kannst.`;
const TITELBILD = "/bilder/blog/halal-etf/beste-halal-etfs-2026.jpg";
const VEROEFFENTLICHT = { text: "16.08.2026", iso: "2026-08-16T09:00:00+02:00" };
const AKTUALISIERT = { text: "02.12.2026", iso: "2026-12-02T09:00:00+01:00" };


/** Tabellen in der weißen Karte (R7, Base44: „das Schwarz ist dicker“): Namen in der ersten Spalte fett und dunkel, Unterzeile lesbar. */
const TABELLE_KLASSE =
  "[&_tbody_th]:font-extrabold [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

const RECHTSHINWEIS =
  "Dieser Beitrag dient zu Bildungszwecken, ist keine Fatwa und keine Anlageberatung. Die Reihenfolge folgt den genannten Kriterien und ersetzt keine Prüfung deiner eigenen Lage. Investitionen in Wertpapiere sind mit Risiken verbunden, bis hin zum Totalverlust. Vergangene Renditen sind kein Versprechen für die Zukunft.";

/* ------------------------------------------------------------------ */
/* Zahlen und Namen aus den Daten                                       */
/* ------------------------------------------------------------------ */

const euro = (n: number) => `${Math.round(n).toLocaleString("de-DE")} €`;
const prozent = (r: string) => Number(r.replace(/[^\d,-]/g, "").replace(",", ".")) / 100;
/** Fondsgröße kurz: ab 1.000 Mio. in Mrd. mit einer Stelle. */
const groesseKurz = (mio: number) =>
  mio >= 1000 ? `${(mio / 1000).toLocaleString("de-DE", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} Mrd. €` : `${mio.toLocaleString("de-DE")} Mio. €`;
const MONATE_LANG = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
/** „07.12.2007“ wird „Dezember 2007“. */
const monatJahr = (datum: string) => {
  const [, m, j] = datum.split(".").map(Number);
  return `${MONATE_LANG[m - 1]} ${j}`;
};
const ZAHLWORT = ["null", "ein", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf"];
const zahlWort = (n: number) => ZAHLWORT[n] ?? String(n);
const aufzaehlungOder = (teile: string[]) => teile.join(" oder ");
const aufzaehlung = (teile: string[]) => (teile.length > 1 ? `${teile.slice(0, -1).join(", ")} und ${teile[teile.length - 1]}` : (teile[0] ?? ""));
const platzVon = (n: number) => etfListe.find((e) => e.platz === n)!;
const kosten = (e: EtfEintrag) => anlageVon(e.isin).kosten;
const kostenEuro = (e: EtfEintrag) => euro(kosten(e) * 100);
const zahlDe = (n: number) => n.toLocaleString("de-DE");
/** Kosten als „0,30“ (zwei Stellen, Komma), aus der Zahl des Datenfelds. */
const prozentZahl = (n: number) => n.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const anlageNachSlug = (slug: string) => {
  const a = halalAnlagen.find((x) => x.slug === slug);
  if (!a) throw new Error(`Anlage ${slug} fehlt in halalAnlagen`);
  return a;
};

const PLATZ_EINS = platzVon(1);
const kostenMin = Math.min(...etfListe.map(kosten));
const kostenMax = Math.max(...etfListe.map(kosten));
const guenstigste = etfListe.filter((e) => kosten(e) === kostenMin);
const teuerster = etfListe.filter((e) => kosten(e) === kostenMax)[0];
const ohneTeuersten = etfListe.filter((e) => e !== teuerster);
const tradeRepublicZahl = etfListe.filter((e) => kaufbarBei(e.isin).includes("Trade Republic")).length;
const ohneTradeRepublic = etfListe.filter((e) => !kaufbarBei(e.isin).includes("Trade Republic")).map((e) => e.name);
const depots = gepruefteDepots();
const alleAnbieter = [...new Set(etfListe.flatMap((e) => kaufbarBei(e.isin)))];
const alleAcht = alleAnbieter.filter((d) => etfsBei(d) === etfListe.length).sort((x, y) => x.localeCompare(y, "de"));
const anbieterName = (e: EtfEintrag) => e.kurz ?? e.name;
/** Zwei Depots, die alle ETFs der Liste führen, als Beispiel (Traders Place und Consorsbank, wenn die Daten sie dort führen, sonst die ersten zwei). */
const beispielDepots = aufzaehlungOder(
  ["Traders Place", "Consorsbank"].filter((d) => alleAcht.includes(d)).length === 2 ? ["Traders Place", "Consorsbank"] : alleAcht.slice(0, 2),
);

/**
 * „Weitere Halal ETFs“ (Abschnitt unter der Liste): was es in Deutschland außer den Einträgen der Liste noch gibt. Die Gesamtzahl „in Deutschland“ ist
 * Liste plus diese Zeilen, überall im Beitrag dieselbe Zahl (Nacharbeit N8: vorher stand im Einstieg „alle acht“, in den Fragen „12“).
 */
const WEITERE = [
  { slug: "hsbc-msci-usa-islamic-screened", name: "HSBC MSCI USA Islamic Screened" },
  { slug: "hsbc-msci-europe-islamic-screened", name: "HSBC MSCI Europe Islamic Screened" },
  { slug: "hsbc-msci-emerging-markets-islamic-screened-capped", name: "HSBC MSCI Emerging Markets Islamic Screened" },
  { slug: "xtrackers-ii-salam-usd-global-aggregate-sukuk", name: "Xtrackers Salam Sukuk" },
];
export const GESAMT_DE = etfListe.length + WEITERE.length;
const hsbcKosten = WEITERE.filter((w) => w.slug.startsWith("hsbc-")).map((w) => anlageNachSlug(w.slug).kosten);
/** „0,30 bis 0,35 %“ der drei HSBC-ETFs unter „Weitere“, aus den Daten. */
const hsbcSpanne = `${prozentZahl(Math.min(...hsbcKosten))} bis ${prozentZahl(Math.max(...hsbcKosten))}\u00a0%`;
/** Der aktive Shariah-Fonds aus der Datenbank (Franklin Shariah Technology Fund): Kosten im Jahr und einmaliger Ausgabeaufschlag, aus halalAnlagen. */
const AKTIV_FONDS = halalAnlagen.find((a) => a.isin === "LU2458330086")!;
const aktivFondsAufschlag = /^([\d,]+)\s?%/.exec(AKTIV_FONDS.ausgabeaufschlag ?? "")?.[1] ?? null;
/**
 * Die ETFs, bei denen laut Verkaufsprospekt der Fonds den unreinen Anteil selbst spendet (SEO102 O4): nur die mit Datenfeld `spendeBeleg`, nicht „vier iShares“
 * von Hand. Ohne Beleg sagt der Beitrag zur Spende eines ETFs nichts.
 */
const spendeEtfs = etfsMitSpendeBeleg();
const spendeZahl = spendeEtfs.length;
const spendeNurIShares = spendeEtfs.every((e) => e.name.startsWith("iShares"));
const SPENDE_FONDS_SATZ =
  spendeZahl > 0
    ? ` Bei ${spendeNurIShares ? `den ${zahlWort(spendeZahl)} iShares-ETFs` : `${zahlWort(spendeZahl)} ETFs`} dieser Liste spendet ihn laut Verkaufsprospekt der Fonds.`
    : "";
/** Wie viele ETFs der Liste das vorderste Depot des Depot-Vergleichs führt (N9), aus anlagenKaufbar.ts über etfsBei. */
const vornDepot = topDrei()[0].anbieter.name;
const vornFuehrt = etfsBei(vornDepot);
export const VORN_SATZ = vornFuehrt > 0 ? `${vornDepot} führt ${vornFuehrt === etfListe.length ? "alle" : vornFuehrt} ${vornFuehrt === etfListe.length ? etfListe.length : `der ${etfListe.length}`} ETFs dieser Liste.` : null;

/**
 * „Passt zu …“ je Platz, Elias SEO99-11: „USA Islamic, Komma am besten für einen Fokus auf USA? Oder haben die es anders gemacht?“
 * Base44 (best-ai-website-builders, gelesen 02.12.2026) setzt in die H3 nur Nummer und Namen („01. Base44“); das „Best for“ steht in
 * der TL;DR-Liste („Base44: Best overall for …“), in der Tabelle und im Eintrag als eigene Zeile („Ideal for: …“). Bei uns steht die
 * Zeile direkt unter der Überschrift. Der Inhalt ist `amBestenFuer` aus halalEtfListe.ts, nur in den Dativ gesetzt, den „passt zu“
 * verlangt; ändert sich das Datenfeld, schlägt der Test „Passt zu“ an.
 */
const PASST_ZU: Record<number, { daten: string; satz: string }> = {
  1: { daten: "den Einstieg mit einem ETF", satz: "zum Einstieg mit einem ETF" },
  2: { daten: "Gewinne, die im Fonds bleiben", satz: "zu Gewinnen, die im Fonds bleiben" },
  3: { daten: "einen Fokus auf die USA", satz: "zu einem Fokus auf die USA" },
  4: { daten: "Schwellenländer als Beimischung", satz: "zu Schwellenländern als Beimischung" },
  5: { daten: "eine Einmalanlage ohne Ausschüttung", satz: "zu einer Einmalanlage ohne Ausschüttung" },
  6: { daten: "Welt und Schwellenländer in einem ETF", satz: "zu Welt und Schwellenländern in einem ETF" },
  7: { daten: "aktive Auswahl statt Index", satz: "zu aktiver Auswahl statt Index" },
  8: { daten: "einen Teil ohne Aktien", satz: "zu einem Teil ohne Aktien" },
};
const passtZu = (e: EtfEintrag) => {
  const p = PASST_ZU[e.platz];
  return p && p.daten === e.amBestenFuer ? `Passt ${p.satz}` : `Am besten für ${e.amBestenFuer}`;
};


/* ------------------------------------------------------------------ */
/* Überschriften und Inhalt                                             */
/* ------------------------------------------------------------------ */

/** Die Überschriften stehen hier einmal, im Text und im Inhaltsverzeichnis (B17: ganze Überschriften, wie bei Base44). */
const H = {
  verglichen: { id: "so-haben-wir-verglichen", text: "So haben wir verglichen" },
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt: die besten Halal ETFs" },
  tabelle: { id: "vergleichstabelle", text: "Vergleichstabelle" },
  liste: { id: "die-besten-halal-etfs", text: `Die ${etfListe.length} besten Halal ETFs` },
  weitere: { id: "weitere-halal-etfs", text: "Weitere Halal ETFs, die man kennen sollte" },
  welcher: { id: "welcher-passt", text: "So wählst du den passenden Halal ETF" },
  rendite: { id: "rendite", text: "Rendite über 1, 3 und 5 Jahre" },
  ausmacht: { id: "was-macht-gute-halal-etfs-aus", text: "Was einen guten Halal ETF ausmacht" },
  merkmale: { id: "darauf-achten", text: "Darauf achten" },
  was: { id: "was-ist-ein-halal-etf", text: "Was ist ein Halal ETF?" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zu Halal ETFs" },
} as const;

const nummer = (e: EtfEintrag) => String(e.platz).padStart(2, "0");

/**
 * Inhaltsverzeichnis wie bei Base44 (R5): alle H2, die H3 „Vergleichstabelle“ und „Darauf achten“ und die acht Einträge (H3 „01. …“),
 * so lang wie bei Base44; die Spalte darf über die Seite laufen und scrollt mit.
 */
const INHALT: InhaltEintrag[] = [
  { id: H.verglichen.id, titel: H.verglichen.text },
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.tabelle.id, titel: H.tabelle.text, tief: true },
  { id: H.liste.id, titel: H.liste.text },
  ...etfListe.map((e) => ({ id: anker(e), titel: `${String(e.platz).padStart(2, "0")}. ${e.kurz ?? e.name}`, tief: true })),
  { id: H.weitere.id, titel: H.weitere.text },
  { id: H.welcher.id, titel: H.welcher.text },
  { id: H.ausmacht.id, titel: H.ausmacht.text },
  { id: H.merkmale.id, titel: H.merkmale.text, tief: true },
  { id: H.was.id, titel: H.was.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

/**
 * Fragen mit Links im Antworttext (FragenOffen aus bausteine2.tsx); das FAQ-Schema bekommt daraus den reinen Text.
 * Jede Antwort steht in zwei kurzen Absätzen, am Handy je höchstens sechs Zeilen (Prüfer Muster 3, S7; Leser-Skill Regel 16).
 * Halal-Sätze stehen wortgleich wie in der Fassung vor dem Umbau (a4bf845).
 */
const FRAGEN: Frage[] = [
  {
    frage: "Ist ein ETF halal oder haram?",
    antwort: [
      "Ein normaler ETF kauft auch Banken und Versicherungen. Ein Islamic ETF kauft nur Aktien oder Sukuk, die eine Shariah-Prüfung bestehen.",
      <>
        Raus fliegt auch, wer zu viele Schulden auf Zinsen hat. Welche Grenzen gelten, steht im Beitrag <TL to="/blog/sind-aktien-haram">Sind Aktien halal?</TL>
      </>,
    ],
  },
  {
    frage: "Welche Halal ETFs gibt es bei Trade Republic?",
    antwort: [
      `Laut Wertpapiersuche von Trade Republic kannst du ${tradeRepublicZahl} der ${etfListe.length} ETFs dieser Liste kaufen, alle außer ${ohneTradeRepublic.join(", ")}.`,
      <>
        {ohneTradeRepublic.length === 1 ? "Den" : "Sie"} bekommst du zum Beispiel bei {beispielDepots}, die alle {zahlWort(etfListe.length)} führen.{" "}
        <TL to="/vergleich/depot">{ANKER_VERGLEICH["/vergleich/depot"]}</TL>
      </>,
    ],
  },
  {
    frage: "Ist der MSCI World halal?",
    antwort: [
      "Der normale MSCI World filtert nicht nach islamischen Regeln. Die geprüfte Fassung ist der MSCI World Islamic, den du mit Platz 1 kaufst.",
      <>
        <TL to={`/halal-anlagen/${anker(PLATZ_EINS)}`}>{PLATZ_EINS.name} ansehen</TL>
      </>,
    ],
  },
  {
    frage: "Welche ETFs sind scharia-konform?",
    antwort: [
      `So nennen sich ETFs mit Islamic oder Shariah im Namen. Alle ${zahlWort(etfListe.length)} in dieser Liste kaufen nur, was eine Shariah-Prüfung besteht.`,
      `In Deutschland habe ich ${GESAMT_DE} gefunden, die du kaufen kannst, ${zahlWort(etfListe.length)} davon stehen hier.`,
    ],
  },
  {
    frage: "Wie prüfe ich, ob ein ETF halal ist?",
    antwort: [
      <>
        Such die ISIN, nicht den Namen, in unserer Datenbank. Dort steht bei jeder Anlage, wer sie prüft.{" "}
        <TL to="/halal-anlagen">Zur Datenbank der Halal-Anlagen</TL>
      </>,
      `Bei Platz 1 ist das ${PLATZ_EINS.isin}.`,
    ],
  },
  {
    frage: "Was kostet ein Halal ETF im Jahr?",
    antwort: [
      `Auf dieser Liste ${anlageVon(guenstigste[0].isin).kostenLabel.replace(/\s*%$/, "")} bis ${anlageVon(teuerster.isin).kostenLabel} im Jahr, bei 10.000 € also ${zahlDe(kostenMin * 100)} bis ${kostenEuro(teuerster)}. Dazu kommen die Gebühren deines Depots, bei vielen ab 0\u00a0€.`,
      `Ein aktiver Shariah-Fonds aus unserer Datenbank kostet ${AKTIV_FONDS.kostenLabel} im Jahr, bei 10.000 € also ${euro(AKTIV_FONDS.kosten * 100)}. Am günstigsten sind hier ${aufzaehlung(guenstigste.map((e) => `Platz ${e.platz}`))} mit je ${anlageVon(guenstigste[0].isin).kostenLabel}.`,
    ],
  },
  {
    frage: "Muss ich die Erträge eines Halal ETFs reinigen?",
    antwort: [
      `Ja, den kleinen unreinen Anteil gibst du als Spende weiter, wenn der Fonds es nicht selbst tut.${SPENDE_FONDS_SATZ}`,
      <>
        Bei den anderen sieh im Verkaufsprospekt nach, ob der Fonds spendet. Wenn nicht, gibst du den Anteil selbst weiter.{" "}
        <TL to="/blog/ertraege-reinigen">So rechnest du die Reinigung</TL>
      </>,
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Schema als ein @graph                                                */
/* ------------------------------------------------------------------ */

const graph = () => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": `${URL_VOLL}#beitrag`,
      headline: TITEL,
      description: META,
      image: `${SITE}${TITELBILD}`,
      mainEntityOfPage: URL_VOLL,
      url: URL_VOLL,
      author: { "@id": `${SITE}/ueber-mich#elias` },
      publisher: { "@id": `${SITE}/#organization` },
      isPartOf: { "@type": "Blog", "@id": `${SITE}/blog#blog`, name: "finanzmuslim Blog", url: `${SITE}/blog` },
      datePublished: VEROEFFENTLICHT.iso,
      dateModified: AKTUALISIERT.iso,
      inLanguage: "de-DE",
    },
    {
      "@type": "ItemList",
      "@id": `${URL_VOLL}#liste`,
      name: "Die besten Halal ETFs 2026",
      numberOfItems: etfListe.length,
      itemListOrder: "https://schema.org/ItemListOrderAscending",
      itemListElement: etfListe.map((e) => ({
        "@type": "ListItem",
        position: e.platz,
        name: e.name,
        url: `${URL_VOLL}#${anker(e)}`,
      })),
    },
    faqSchema(FRAGEN, URL_VOLL),
    // Dieselben Stufen wie der Pfad über dem Titel: „Blog / Titel“ (B1, keine Rubrik).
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
      knowsAbout: ["Halal Investieren", "Islamic Finance", "ETF", "Sukuk", "Riba"],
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
/* Einträge                                                             */
/* ------------------------------------------------------------------ */

/**
 * Echte Bildschirmfotos der Produktseite (Elias SEO99-13: „die Bilder müssen echte Screenshots sein“), Runde 2 (Elias SEO100-06: „Es sollen
 * einfach diese Haupt-Screenshots sein, die bei iShares sind schon gut. Der justETF-Screenshot macht keinen Sinn“): nur die Hauptseite des
 * Anbieters. Alle Fotos sind unverändert, aufgenommen in Elias' Chrome am 02.12.2026 bei 1470 px Breite, nichts ausgeblendet oder überdeckt,
 * nur zugeschnitten (16:9, 1280 × 720). Keine Unterzeile.
 * Ein Foto steht nur, wenn die Datei in public/blog/halal-etf liegt (D11, `fotoDa`). Stand Nacharbeit Runde 3: Es fehlt nur HSBC (Platz 5,
 * IE000X9FTI22: assetmanagement.hsbc.de ist in Chrome gesperrt); die Fotos von Invesco und HANetf liegen unter den festen Namen unten. Alle sind echte
 * Seiten der Anbieter, keine justETF-Fotos.
 */
const ANBIETER_BILD: Record<string, { datei: string; quelle: string }> = {
  IE00B27YCN58: { datei: "ishares-msci-world-islamic", quelle: "iShares" },
  IE00B296QM64: { datei: "ishares-msci-usa-islamic", quelle: "iShares" },
  IE00B27YCP72: { datei: "ishares-msci-em-islamic", quelle: "iShares" },
  IE000929U2U9: { datei: "ishares-usd-sukuk", quelle: "iShares" },
  /* Runde 3 (D11): Fotos, die ein zweiter Helfer unter diesen Namen ablegt. Ein Eintrag greift nur, wenn die Datei wirklich in
     public/blog/halal-etf liegt (fotoDa); bis dahin bleibt die Stelle leer. */
  IE000UOXRAM8: { datei: "invesco-dow-jones-islamic", quelle: "Invesco" },
  IE000LFC57H7: { datei: "invesco-msci-acwi-islamic", quelle: "Invesco" },
  IE00BMYMHS24: { datei: "hanetf-saturna-al-kawthar", quelle: "HANetf" },
  IE000X9FTI22: { datei: "hsbc-msci-world-islamic", quelle: "HSBC" },
};
export const fotoAdresse = (isin: string): string | null => {
  const b = ANBIETER_BILD[isin];
  const src = b ? `/blog/halal-etf/${b.datei}.jpg` : null;
  return src && fotoDa(src) ? src : null;
};
const fotoVon = (e: EtfEintrag): EintragFoto | null => {
  const src = fotoAdresse(e.isin);
  return src ? { src, alt: `Bildschirmfoto der Seite des ${e.name} auf ${ANBIETER_BILD[e.isin].quelle}`, breite: 1280, hoehe: 720 } : null;
};

/**
 * Titelbild als Podest (D10, Elias SEO100-09: „Ich finde, dass das Bild passt nicht. Da kannst du auch ein passendes Bild nehmen“): dieselben
 * Fotos wie in den Einträgen, die ersten drei der Liste, zu denen ein Foto in public/blog/halal-etf liegt. Platz 1 steht in der Mitte. Fehlt das
 * Foto eines Platzes (Stand Nacharbeit Runde 3: nur HSBC auf Platz 5 fehlt, die Plätze 1 bis 3 haben Fotos), rückt der nächste mit Foto auf.
 */
export const podestEtfs = (): EtfEintrag[] =>
  [...etfListe]
    .sort((a, b) => a.platz - b.platz)
    .filter((e) => fotoAdresse(e.isin))
    .slice(0, 3);
/**
 * Zuschnitt je Foto im Podest (Nacharbeit N10, nur per CSS, die Datei bleibt unverändert; `oben` ist der Anteil der Bildhöhe, der oben wegfällt): Die
 * iShares-Seiten beginnen mit einem weißen Streifen und einer grauen Linie (bei etwa 13,5 % der Höhe), der Zuschnitt beginnt darunter. Bei Invesco liegt das
 * Logo in der weißen Kopfleiste ganz oben, dort wird nichts abgeschnitten.
 */
const PODEST_ZUSCHNITT: Record<string, { oben: number; ausschnitt?: string }> = {
  IE00B27YCN58: { oben: 0.15 },
  IE00B296QM64: { oben: 0.15 },
  IE00B27YCP72: { oben: 0.15 },
  IE000929U2U9: { oben: 0.15 },
  IE000UOXRAM8: { oben: 0 },
  IE000LFC57H7: { oben: 0 },
};
const podestBilder = () =>
  podestEtfs().map((e) => {
    const z = PODEST_ZUSCHNITT[e.isin] ?? { oben: 0 };
    return { src: fotoAdresse(e.isin)!, name: anbieterName(e), ausschnitt: z.ausschnitt ?? "0%", oben: z.oben };
  });

/**
 * Text hinter „Passt zu:“ im Dativ („dem Einstieg mit einem ETF“, „Gewinnen, die im Fonds bleiben“), aus derselben Zeile wie „passt zu …“
 * in der Liste oben (PASST_ZU, Kern ist das Datenfeld amBestenFuer); ändert sich das Datenfeld, fällt der Text auf das Datenfeld zurück.
 */
const passtZuSatz = (e: EtfEintrag) => {
  const p = PASST_ZU[e.platz];
  return p && p.daten === e.amBestenFuer ? p.satz.replace(/^zum /, "dem ").replace(/^zur /, "der ").replace(/^zu /, "") : e.amBestenFuer;
};

/**
 * Text je Eintrag nach Base44 (B15): zwei Absätze, „Passt zu“, drei bis vier Punkte „Das Wichtigste“, „Kosten“. Alle Sätze stammen
 * wortgleich aus dem Beitrag vor dem Umbau (Halal-Sätze eingeschlossen), nur gekürzt und umgeordnet; jede Zahl kommt aus den Daten.
 */
const eintragsText = (e: EtfEintrag): { absaetze: string[]; punkte: string[] } => {
  const a = anlageVon(e.isin);
  const gr = groesseKurz(e.groesseMio);
  const pos = zahlDe(e.positionen);
  const spar = sparplanAnzahl(e);
  const seit = monatJahr(a.auflage!);
  const sparSatz = `Einen Sparplan bieten ${spar} Depots.`;
  const groesseSeit = `Er ist seit ${seit} am Markt und ${gr} groß.`;
  switch (e.platz) {
    case 1:
      return {
        absaetze: [e.absaetze[0], `Seit ${seit} am Markt, mit ${gr} der größte Fonds dieser Liste.`],
        punkte: [
          `Einen Sparplan darauf bieten ${spar} Depots, so viele wie bei keinem anderen ETF hier.`,
          "Er schüttet zweimal im Jahr aus.",
          e.spendeBeleg ? "Ein eigenes Gremium bei iShares prüft ihn, den kleinen unreinen Anteil spendet der Fonds selbst." : "Ein eigenes Gremium bei iShares prüft ihn.",
        ],
      };
    case 2:
      return {
        absaetze: [e.absaetze[0], "Er schüttet nicht aus, Gewinne bleiben im Fonds."],
        punkte: [
          `Mit ${pos} Aktien hält er mehr als jeder andere ETF der Liste.`,
          `Mit ${gr} der zweitgrößte Fonds der Liste, am Markt seit ${seit}. ${sparSatz}`,
          "Sein Shariah-Zertifikat gilt für genau diesen ETF. Letztes Zertifikat gilt für 2023.",
        ],
      };
    case 3:
      return {
        absaetze: [`${e.absaetze[0]} ${groesseSeit}`, "Alles steckt in einem Land. Läuft es in den USA schlecht, trifft es den ganzen Fonds."],
        punkte: [
          sparSatz,
          "Er schüttet aus, das Geld legst du selbst wieder an.",
          `Über 5 Jahre hat er mit ${e.rendite5J} am meisten gebracht, für den Platz zählt das nicht.`,
        ],
      };
    case 4:
      return {
        absaetze: [e.absaetze[0], e.absaetze[1]],
        punkte: [groesseSeit, sparSatz, "Er schüttet aus, und allein deckt er nur einen Teil der Welt ab."],
      };
    case 5:
      return {
        absaetze: [
          "Er kauft wie Platz 1 Firmen aus Industrieländern nach islamischen Regeln und kostet genauso viel.",
          "Anders als Platz 1 schüttet er nicht aus, Gewinne bleiben im Fonds. Ein Shariah-Ausschuss bei HSBC prüft den Fonds selbst.",
        ],
        punkte: [
          groesseSeit,
          `In 3 Jahren steht er bei ${e.rendite3J}, Platz 1 bei ${PLATZ_EINS.rendite3J}.`,
          "Trade Republic führt ihn als einzigen ETF dieser Liste nicht. Zusammen mit Platz 6 ist er am seltensten zu haben.",
        ],
      };
    case 6:
      return {
        absaetze: [
          `ACWI heißt All Country World, also die ganze Welt. Der ETF nimmt Industrie- und Schwellenländer zusammen, du brauchst keinen zweiten ETF dafür. Drin stecken ${pos} Aktien.`,
          `Er ist der jüngste der Liste, aufgelegt im ${seit}. Seitdem steht er bei plus ${e.seitAuflage!.replace(/^\+/, "")}, für 1, 3 oder 5 Jahre gibt es noch keine Zahlen.`,
        ],
        punkte: ["Er schüttet nicht aus.", "Zertifiziert ist die Firmenliste, der er folgt, nicht der Fonds selbst.", `Er ist ${gr} groß.`],
      };
    case 7:
      return {
        absaetze: [
          `Der volle Name ist ${e.name}. Dieser ETF ist aktiv: Ein Fondsmanagement wählt die Firmen selbst aus, statt einem Index zu folgen.`,
          `Das hat seinen Preis: ${a.kostenLabel.replace(" %", "\u00a0%")} im Jahr. Mit ${gr} ist er außerdem der kleinste Fonds der Liste.`,
        ],
        punkte: [`Er hält nur ${pos} Aktien.`, `Am Markt seit ${seit}, sein Shariah-Zertifikat gilt für 2025.`, sparSatz],
      };
    default:
      return {
        absaetze: [
          "Sukuk sind das islamische Gegenstück zu Anleihen. Statt Zinsen bekommst du einen Anteil an Erträgen aus echten Werten.",
          "Er kauft in US-Dollar. Darum schwankt sein Wert in Euro mit dem Dollarkurs, 2025 lag er bei minus 5,04 %.",
        ],
        punkte: [
          `Der ETF hält ${pos} Sukuk und schüttet jedes Quartal aus.`,
          "Ein eigenes Sukuk-Gremium bei iShares prüft ihn.",
          `${groesseSeit} ${sparSatz}`,
        ],
      };
  }
};

const EintragBlock = ({ e }: { e: EtfEintrag }) => {
  const a = anlageVon(e.isin);
  const t = eintragsText(e);
  // Geschütztes Leerzeichen, damit „0,40“ und „%“ nicht über zwei Zeilen brechen.
  const k = a.kostenLabel.replace(" %", "\u00a0%");
  return (
    <Base44Eintrag
      id={anker(e)}
      nummer={e.platz}
      name={anbieterName(e)}
      foto={fotoVon(e)}
      absaetze={t.absaetze}
      passtZu={passtZuSatz(e)}
      punkte={t.punkte}
      kosten={
        <>
          {k} im Jahr, bei 10.000 € also {kostenEuro(e)}. Kaufbar bei {kaufbarBei(e.isin).length} Depots. ISIN{" "}
          <Link to={`/halal-anlagen/${a.slug}`} className="font-medium text-primary hover:underline">
            {e.isin}
          </Link>
        </>
      }
    />
  );
};

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

/**
 * Rechnung im Einstieg (B8): 100 € jeden Monat über 5 Jahre in Platz 1, je Monatskurs eine Rate (die letzten 60 Einträge der Kursreihe).
 * Der Rechner mit Kurve ist seit der Nacharbeit zu B16 raus (Base44 hat keinen); die Zahl kommt weiter aus derselben Kursreihe.
 */
const startwertMonat = (e: EtfEintrag, betrag: number, jahre: number) => {
  const reihe = kursFuerIsin(e.isin)?.reihe ?? [];
  const n = jahre * 12;
  if (reihe.length < n) return null;
  let anteile = 0;
  for (const [, kurs] of reihe.slice(-n)) anteile += betrag / kurs;
  return { eingezahlt: n * betrag, wert: anteile * reihe[reihe.length - 1][1] };
};

const HalalEtf = () => {
  /*
   * Einstieg wie Base44 (B8): erste Zeile fett mit Link, dann der Hook-Absatz („Jeder macht gerade …“, Leser-Skill; Elias: „Ah, ich habe
   * auch nur 100 Euro“) und die Rechnung des Rechners weiter unten mit seinen Startwerten (100 € im Monat, Platz 1, 5 Jahre), also immer
   * dieselbe Zahl wie dort.
   */
  const startwert = startwertMonat(PLATZ_EINS, 100, 5);
  /** „Platz 1 passt, wenn …“ statt Befehlsform (Nacharbeit N12; Leser-Skill: kein Produkt wird „das beste für dich“). */
  const passtWenn = (platz: number, rest: string) => `Platz ${platz} (${anbieterName(platzVon(platz))}) passt, ${rest}`;
  const kostenOhneTeuersten = `${zahlDe(Math.round(Math.min(...ohneTeuersten.map(kosten)) * 100))} bis ${euro(Math.max(...ohneTeuersten.map(kosten)) * 100)}`;
  const links = "underline decoration-primary/40 underline-offset-4 hover:decoration-primary";

  return (
    <main className="bg-background">
      <Seo title={TITEL} description={META} path={PFAD} image={`${SITE}${TITELBILD}`} jsonLd={graph()} />
      <Base44Seite
        kopf={
          <Base44Kopf
            titel={TITEL}
            rubrik="Halal ETF"
            bild={<TitelbildStartseiten bilder={podestBilder()} alt={`Die Seiten der besten Halal ETFs als Podest: ${podestEtfs().map((e) => anbieterName(e)).join(", ")}`} />}
            veroeffentlicht={VEROEFFENTLICHT}
            aktualisiert={AKTUALISIERT}
            url={URL_VOLL}
          />
        }
        inhalt={<Base44Inhalt eintraege={INHALT} />}
        rechts={<Base44AufrufRechts titel={`Die besten Halal Depots aus ${depotAnzahl}`} knopfText="Vergleich öffnen" />}
        schluss={
          <Base44Schluss
            titel="Das beste Depot, um als Muslim langfristig ein gutes Portfolio aufzubauen"
            knopfText="Zum Depot-Vergleich für Muslime"
            ziel="/vergleich/depot"
          />
        }
        fuss={<p className="max-w-[760px] text-[13px] leading-relaxed text-muted-foreground">{RECHTSHINWEIS}</p>}
      >
        <Fliesstext>
          <p>
            <strong>
              Willst du gleich die Top 3 Depots für Muslime sehen?{" "}
              <Link to={DEPOT_AUFRUF_ZIEL} className={links}>
                Zu den Top 3 →
              </Link>
            </strong>
          </p>
          <p>Jeder legt gerade Geld an, auch mit nur 100 € im Monat. Die Frage ist, in welchen Halal ETF.</p>
          <p>
            {startwert ? (
              <>
                Hättest du vor fünf Jahren mit 100 € im Monat im {PLATZ_EINS.name} angefangen, wären aus {euro(startwert.eingezahlt)} heute{" "}
                {euro(startwert.wert)} geworden.{" "}
              </>
            ) : null}
            In Deutschland kannst du {GESAMT_DE} Halal ETFs kaufen. Hier stehen die {zahlWort(etfListe.length)} aus unserer Liste.
          </p>
          <p>
            Mehr dazu: <TL to="/blog/sind-aktien-haram">Sind Aktien halal?</TL> und <TL to="/blog/ertraege-reinigen">Erträge reinigen</TL>.
          </p>
        </Fliesstext>

        {/* D7: die Google-Quelle weit oben, nach dem ersten Abschnitt und vor dem ersten blauen Aufruf, am Handy volle Textbreite. */}
        <GoogleKastenRuhig />

        {/* Aufruf 1 (D9): früh, die Frage, die der Leser nach den ETFs hat. */}
        <Base44Aufruf form="top3" titel="Wo kaufst du diese ETFs?" satz={VORN_SATZ ?? undefined} knopfText="Finde einen passenden Broker" stelle="text-frueh" />

        {/*
          SEO102 O3: No sentence says what orders the eight places. The places are set by hand (`platz` in halalEtfListe.ts, "Vorschlag SEO23" in
          BESTE-HALAL-ETFS-INHALT.md); no sort or rule in the code produces them, and the order is not a plain sort by any single criterion (cost, size,
          certificate type), so any such sentence would be unsupported. Reported in bau-seo102-offen.md for the main session.
        */}
        <section>
          <H2 id={H.verglichen.id}>{H.verglichen.text}</H2>
          <Fliesstext>
            <p>
              Verglichen habe ich, was du beim Kauf merkst: die Kosten im Jahr in Prozent und in Euro bei 10.000 €, die Größe des Fonds, die Zahl der
              Aktien und bei wie vielen von {depots} Depots du den ETF kaufen kannst.
            </p>
            <p>
              Die {zahlWort(etfListe.length)} ETFs hier kaufen nur, was eine Shariah-Prüfung besteht. Wie ich prüfe, steht in der{" "}
              <TL to="/vergleiche/methodik">Methodik</TL>.
            </p>
            <p>
              Die Rendite entscheidet nicht über den Platz, vergangene Rendite ist kein Versprechen für die Zukunft. Darum steht sie in einer eigenen Tabelle
              weiter unten.
            </p>
          </Fliesstext>
        </section>

        <section>
          <H2 id={H.kurz.id}>{H.kurz.text}</H2>
          <Fliesstext>
            <p>
              Hier siehst du in einer Zeile, wozu jeder der {zahlWort(etfListe.length)} Halal ETFs passt. Kosten und Größe stehen in der Tabelle darunter.
            </p>
            {/* Wie die TL;DR-Liste bei Base44 („Base44: Best overall for …“): je ETF der Kurzname fett und wozu er passt. */}
            <ul data-liste="kurz-ueberblick">
              {etfListe.map((e) => (
                <li key={e.isin}>
                  <a href={`#${anker(e)}`} className="font-semibold text-foreground hover:text-primary">
                    {anbieterName(e)}:
                  </a>{" "}
                  {passtZu(e).replace(/^Passt/, "passt").replace(/^Am /, "am ")}
                </li>
              ))}
            </ul>
          </Fliesstext>
          <H3 id={H.tabelle.id}>{H.tabelle.text}</H3>
          <div className={TABELLE_KLASSE}>
            <RuhigeTabelle
              merkmalTitel="Name"
              beschriftung="Die acht Halal ETFs mit Kosten im Jahr und Größe des Fonds"
              spalten={["Kosten¹", "Größe"]}
              zeilen={etfListe.map((e) => ({
                schluessel: e.isin,
                merkmal: (
                  <a href={`#${anker(e)}`} className="block hover:text-primary">
                    {anbieterName(e)}
                  </a>
                ),
                werte: [`${anlageVon(e.isin).kostenLabel} · ${kostenEuro(e)}`, groesseKurz(e.groesseMio)],
              }))}
              quelle="¹ Die Kosten gelten im Jahr, in Prozent und in Euro bei 10.000 €."
            />
          </div>
        </section>

        <section>
          <H2 id={H.liste.id}>{H.liste.text}</H2>
          <Base44Liste namen={etfListe.map((e) => ({ id: anker(e), text: anbieterName(e) }))} />
          {etfListe.map((e) => (
            <Fragment key={e.isin}>
              <EintragBlock e={e} />
              {/* Aufruf 2 (D9): in der Mitte „Finde dein Match“, anderer Text und andere Anordnung. */}
              {e.platz === 4 && (
                <Base44Aufruf
                  form="match"
                  titel="Welches Depot passt zu dir?"
                  satz="Ein kurzer Check, dann siehst du, welches Depot zu dir passt."
                  knopfText="Finde dein Match"
                  ziel={MATCH_ZIEL}
                  stelle="text-mitte"
                />
              )}
            </Fragment>
          ))}
        </section>

        <section>
          <H2 id={H.weitere.id}>{H.weitere.text}</H2>
          <Fliesstext>
            <p>
              Außerdem in Deutschland zu haben sind der <TL to={`/halal-anlagen/${WEITERE[0].slug}`}>{WEITERE[0].name}</TL>, der{" "}
              <TL to={`/halal-anlagen/${WEITERE[1].slug}`}>{WEITERE[1].name}</TL> und der <TL to={`/halal-anlagen/${WEITERE[2].slug}`}>{WEITERE[2].name}</TL>, je{" "}
              {hsbcSpanne} im Jahr, dazu der <TL to={`/halal-anlagen/${WEITERE[3].slug}`}>{WEITERE[3].name}</TL>.
            </p>
          </Fliesstext>
        </section>

        <section>
          <H2 id={H.welcher.id}>{H.welcher.text}</H2>
          <Fliesstext>
            <p>
              Für die meisten reicht ein einziger ETF. {passtWenn(1, "wenn du mit einem Sparplan anfängst.")} Wozu die anderen passen, steht oben in der Liste.
            </p>
            <p>
              Die Rendite über 1, 3 und 5 Jahre steht in der Tabelle darunter. Sie entscheidet nicht über den Platz.
            </p>
          </Fliesstext>
          <div id={H.rendite.id} className={cn("scroll-mt-24", TABELLE_KLASSE)}>
            <RuhigeTabelle
              merkmalTitel="Name"
              beschriftung="Rendite der acht Halal ETFs über 1, 3 und 5 Jahre"
              spalten={["1 Jahr", "3 Jahre", "5 Jahre"]}
              zeilen={etfListe.map((e) => ({
                schluessel: e.isin,
                merkmal: (
                  <a href={`#${anker(e)}`} className="block hover:text-primary">
                    {anbieterName(e)}
                  </a>
                ),
                werte: [e.rendite1J, e.rendite3J, e.rendite5J].map((r) => r ?? "–"),
              }))}
              quelle="In Euro mit Ausschüttungen. Ein Strich heißt: So lange gibt es den Fonds noch nicht. Vergangene Rendite ist kein Versprechen."
            />
          </div>
        </section>

        {/* Aufruf 3 (D9): hinten die Frage nach der Nummer 1 aus den Daten, die Logos als Zeilen. */}
        <Base44Aufruf
          form="top3-zwei"
          titel={`Warum ${topDrei()[0].anbieter.name} vorn liegt`}
          satz={`${depotOhneZinsen} der ${depotAnzahl} Depots kannst du ohne Zinsen nutzen. Im Vergleich siehst du, was den Unterschied macht.`}
          knopfText="Unterschiede ansehen"
          stelle="text-hinten"
        />

        <section>
          <H2 id={H.ausmacht.id}>{H.ausmacht.text}</H2>
          <H3 id={H.merkmale.id}>{H.merkmale.text}</H3>
          {/* Wie „Key qualities to look for“ bei Base44: fette Punkte. */}
          <Fliesstext>
            <ul>
              <li>
                <strong>Kosten:</strong> Am teuersten ist Platz {teuerster.platz} mit {kostenEuro(teuerster)} im Jahr, er ist aktiv. Die anderen folgen einem
                Index, also einer festen Firmenliste, und kosten {kostenOhneTeuersten} im Jahr.
              </li>
              <li>
                <strong>ETF oder Fonds:</strong> Ein Halal Fonds wird meist aktiv gemanagt, ein Team wählt die Firmen aus. Ein aktiver Shariah-Fonds aus unserer
                Datenbank kostet {AKTIV_FONDS.kostenLabel} im Jahr, bei 10.000 € also {euro(AKTIV_FONDS.kosten * 100)}. Platz 1 kostet {kostenEuro(PLATZ_EINS)}.
              </li>
              {aktivFondsAufschlag && (
                <li>
                  <strong>Ausgabeaufschlag:</strong> Kaufst du so einen Fonds direkt bei der Fondsgesellschaft, zahlst du beim Kauf einmal {aktivFondsAufschlag} % dazu.
                </li>
              )}
              <li>
                <strong>Kein Nachhaltigkeitsfonds:</strong> Nachhaltige Fonds (ESG) lassen oft Waffen und Tabak weg, nach islamischen Regeln filtern sie aber nicht.
              </li>
              <li>
                <strong>Verlust möglich:</strong> Ein Halal ETF ist nicht sicher. Halal heißt erlaubt. Er schwankt wie jeder Aktienfonds, ein Verlust ist
                jederzeit möglich.
              </li>
              <li>
                <strong>Wo du kaufen kannst:</strong> Für die {zahlWort(etfListe.length)} ETFs habe ich bei {depots} Depots nachgesehen.{" "}
                {alleAcht.length > 0
                  ? `Alle ${zahlWort(etfListe.length)} gibt es bei ${zahlWort(alleAcht.length)} Depots.`
                  : `Kein Depot führt alle ${zahlWort(etfListe.length)}.`}{" "}
                Trade Republic führt {tradeRepublicZahl} von {etfListe.length}, es fehlt der {ohneTradeRepublic.join(", ")}.
              </li>
              <li>
                <strong>Das Depot:</strong> Schau auch, ob dein Depot Zinsen aufs Guthaben zahlt. Unter{" "}
                <TL to="/vergleich/depot">{ANKER_VERGLEICH["/vergleich/depot"]}</TL> siehst du je Depot, welche Halal ETFs es hat und wie es mit Zinsen umgeht.
              </li>
            </ul>
          </Fliesstext>
        </section>

        <section>
          <H2 id={H.was.id}>{H.was.text}</H2>
          <Fliesstext>
            <p>
              Ein Halal ETF ist ein Fonds, der nur Aktien oder Sukuk kauft, die eine Shariah-Prüfung bestehen. Andere Namen dafür sind islamische ETFs, auf
              Englisch Islamic ETF. Wie jeder ETF wird er an der Börse gehandelt.
            </p>
            <p>
              Raus fliegt, womit eine Firma ihr Geld nicht verdienen darf: Banken, Versicherungen, Alkohol, Glücksspiel. Raus fliegt auch, wer zu viele
              Schulden auf Zinsen hat. Welche Grenzen gelten, steht im Beitrag <TL to="/blog/sind-aktien-haram">Sind Aktien halal?</TL>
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
};

export default HalalEtf;
