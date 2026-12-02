import { useState } from "react";
import { Link } from "react-router-dom";
import { Play } from "lucide-react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import Seo from "@/components/Seo";
import {
  BIO,
  Etikett,
  INSTAGRAM,
  LINKEDIN_FIRMA,
  PROFILE,
  SITE,
  TL,
  YOUTUBE,
  gross,
} from "@/components/blog/bausteine";
import {
  AufrufBlock,
  AutorKasten,
  BeitragsKopf,
  BeitragsRahmen,
  brotkrumenSchema,
  BildMitUnterzeile,
  DasWichtigsteListe,
  Fliesstext,
  FragenOffen,
  GoogleKastenRuhig,
  H2,
  H3,
  InhaltLinks,
  RuhigeTabelle,
  SchlussAufruf,
  SchrittKopf,
  TitelbildBlau,
  faqSchema,
  type Eintrag as InhaltEintrag,
  type Frage,
} from "@/components/blog/bausteine2";
import { kursFuerIsin, kursStand } from "@/lib/kurse";
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import { depotAnzeige } from "@/data/anzeige/depot";
import { depotOhneZinsen } from "@/data/depotRatgeber";
import {
  RENDITE_STAND,
  anker,
  anlageVon,
  etfListe,
  etfsBei,
  gepruefteDepots,
  kaufbarBei,
  sparplanAnzahl,
  type EtfEintrag,
} from "@/data/halalEtfListe";

/**
 * „Beste Halal ETFs 2026 im Vergleich“, Umbau SEO99 am 02.12.2026 (Muster 3, Bestenliste) in den neuen, ruhigen Aufbau mit den
 * Bausteinen aus bausteine2.tsx. Der Text steht wortgleich in ~/.claude/handoffs/seo99-setup/text-muster-3-bestenliste.md. Alle
 * Zahlen, Namen, ISINs, Kosten, „Kaufbar bei N Depots“ und die Logos kommen weiter aus src/data/halalEtfListe.ts und den Daten dahinter,
 * nie von Hand. Der Renditerechner mit Kurve bleibt unverändert, das Video steht im Abschnitt zur Halal-Prüfung.
 */

/*
 * Titel nach Elias' Wahl SEO99-13 (02.12.2026): Hauptwort vorn, dahinter ein kurzer Zusatz, was der Leser bekommt, wie Base44
 * („7 best AI website builders for 2026: the full round-up“). Drei Fassungen, Elias entscheidet, ob der Doppelpunkt jetzt gilt
 * (03.11.: „Titel nie mit Doppelpunkt“):
 *   A mit Doppelpunkt wie das Vorbild: „Beste Halal ETFs 2026: alle 8 im Vergleich“
 *   B ohne, gesetzt:                   „Beste Halal ETFs 2026, alle 8 mit Kosten und Rendite“ (52 Zeichen)
 *   C ohne:                            „Beste Halal ETFs 2026 im Vergleich mit Kosten und Rendite“
 * B nennt die Zahl wie das Vorbild und die zwei Dinge, die Leser wirklich vergleichen (Leser-Skill: Kosten in Euro, Rendite über 1, 3
 * und 5 Jahre); das Komma ersetzt den Doppelpunkt wie bei den H3 („beim ersten ETF direkt Komma“). Jahr bleibt, wie bei Base44 in der
 * Bestenliste („for 2026“).
 */
const PFAD = "/blog/halal-etf";
const URL_VOLL = `${SITE}${PFAD}`;
const TITEL = "Beste Halal ETFs 2026, alle 8 mit Kosten und Rendite";
/** Rubrik im Pfad „Finanzmuslim Blog / Halal ETFs / Titel“ und in der Marke über dem Titel. */
const RUBRIK = "Halal ETFs";
const META =
  "8 Halal ETFs im Vergleich: Kosten in Euro bei 10.000 €, Fondsgröße, Rendite über 1, 3 und 5 Jahre und bei wie vielen Depots du jeden ETF kaufen kannst.";
const TITELBILD = "/bilder/blog/halal-etf/beste-halal-etfs-2026.jpg";
const VEROEFFENTLICHT = { text: "16.08.2026", iso: "2026-08-16T09:00:00+02:00" };
const AKTUALISIERT = { text: "02.12.2026", iso: "2026-12-02T09:00:00+01:00" };
const ROLLE = "Gründer von finanzmuslim";
/** Lesedauer in Minuten: Wörter im Beitrag (innerText von main bei 1440) durch 200, aufgerundet. */
const LESEZEIT = 19;

/** Stand der Kursreihe ist der Abruftag; fällt er aufs Wochenende, gilt der Freitag davor. */
function letzterHandelstag(stand: string): string {
  const [t, m, j] = stand.split(".").map(Number);
  const d = new Date(Date.UTC(j, m - 1, t));
  while (d.getUTCDay() === 0 || d.getUTCDay() === 6) d.setUTCDate(d.getUTCDate() - 1);
  return `${String(d.getUTCDate()).padStart(2, "0")}.${String(d.getUTCMonth() + 1).padStart(2, "0")}.${d.getUTCFullYear()}`;
}

const VIDEO_ID = "uO0ZnlaFolw";
/* Echte Werte von der YouTube-Seite des Videos (watch?v=uO0ZnlaFolw, abgerufen 25.11.2026): Titel, Länge, Hochladedatum, Vorschaubild. */
const VIDEO_NAME = "Sind ETFs Halal oder Haram? I Was du unbedingt berücksichtigen musst!";
const VIDEO_BESCHREIBUNG = "Im Video erkläre ich, woran du erkennst, ob ein ETF halal ist.";
const VIDEO_HOCHGELADEN = "2026-05-19T11:56:22-07:00";
const VIDEO_DAUER = "PT10M0S";
/* Eigenes Vorschaubild (Tor S-VIDEO-BILD: kein i.ytimg.com im HTML), aus maxresdefault am 25.11.2026 auf 960x540 WebP gebracht (SEO82). */
const VIDEO_VORSCHAU = "https://finanzmuslim.com/bilder/blog/halal-etf/video-etfs-halal-oder-haram.webp";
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
const ohneAnbieter = (e: EtfEintrag) => (e.kurz ?? e.name).replace(new RegExp(`^${e.anbieter} `), "");
const MONATE_LANG = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
/** „07.12.2007“ wird „Dezember 2007“. */
const monatJahr = (datum: string) => {
  const [, m, j] = datum.split(".").map(Number);
  return `${MONATE_LANG[m - 1]} ${j}`;
};
const ZAHLWORT = ["null", "ein", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf"];
const zahlWort = (n: number) => ZAHLWORT[n] ?? String(n);
const aufzaehlung = (teile: string[]) => (teile.length > 1 ? `${teile.slice(0, -1).join(", ")} und ${teile[teile.length - 1]}` : (teile[0] ?? ""));
const platzVon = (n: number) => etfListe.find((e) => e.platz === n)!;
const kosten = (e: EtfEintrag) => anlageVon(e.isin).kosten;
const kostenEuro = (e: EtfEintrag) => euro(kosten(e) * 100);
const zahlDe = (n: number) => n.toLocaleString("de-DE");

const PLATZ_EINS = platzVon(1);
const PLATZ_EINS_KAUFBAR = kaufbarBei(PLATZ_EINS.isin).length;
const PLATZ_EINS_SPARPLAN = sparplanAnzahl(PLATZ_EINS);
const kostenMin = Math.min(...etfListe.map(kosten));
const kostenMax = Math.max(...etfListe.map(kosten));
const guenstigste = etfListe.filter((e) => kosten(e) === kostenMin);
const teuerster = etfListe.filter((e) => kosten(e) === kostenMax)[0];
const ohneTeuersten = etfListe.filter((e) => e !== teuerster);
const meistePositionen = [...etfListe].sort((x, y) => y.positionen - x.positionen)[0];
const minPositionen = [...etfListe].sort((x, y) => x.positionen - y.positionen)[0];
const sukuk = etfListe.find((e) => anlageVon(e.isin).kategorie === "sukuk")!;
const tradeRepublicZahl = etfListe.filter((e) => kaufbarBei(e.isin).includes("Trade Republic")).length;
const ohneTradeRepublic = etfListe.filter((e) => !kaufbarBei(e.isin).includes("Trade Republic")).map((e) => e.name);
const depots = gepruefteDepots();
const alleAnbieter = [...new Set(etfListe.flatMap((e) => kaufbarBei(e.isin)))];
const alleAcht = alleAnbieter.filter((d) => etfsBei(d) === etfListe.length).sort((x, y) => x.localeCompare(y, "de"));
const wenigsteDepots = Math.min(...etfListe.map((e) => kaufbarBei(e.isin).length));
const seltenste = etfListe.filter((e) => kaufbarBei(e.isin).length === wenigsteDepots);
const besterZeitraum = (feld: "rendite1J" | "rendite3J" | "rendite5J") =>
  [...etfListe].filter((e) => e[feld]).sort((x, y) => prozent(y[feld]!) - prozent(x[feld]!))[0];
const rendite1 = besterZeitraum("rendite1J");
const rendite3 = besterZeitraum("rendite3J");
const rendite5 = besterZeitraum("rendite5J");
const mitSeitAuflage = etfListe.find((e) => e.seitAuflage)!;
const anbieterName = (e: EtfEintrag) => e.kurz ?? e.name;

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
/* Inhalt                                                              */
/* ------------------------------------------------------------------ */

/**
 * Inhaltsverzeichnis mit den vollen Überschriften (Elias SEO99-11: „bei denen sind es ja wirklich Sätze“): jeder Eintrag trägt die H2
 * wortgleich. Die acht Einträge „01. …“ stehen nicht drin: InhaltLinks blendet H3 ab 13 Einträgen aus, und eine ausgeblendete Kennung
 * nähme beim Lesen der Einträge die Markierung weg.
 */
const EINTRAEGE: InhaltEintrag[] = [
  { id: "das-wichtigste", titel: "Das Wichtigste" },
  { id: "halal-etf-liste", titel: "Welche Halal ETFs gibt es in Deutschland?" },
  { id: "so-vergleichen-wir", titel: "So vergleichen wir" },
  { id: "rechner", titel: "Was aus deinem Geld geworden wäre" },
  { id: "die-besten-halal-etfs", titel: "Die besten Halal ETFs 2026" },
  { id: "rendite", titel: "Was die acht ETFs gebracht haben" },
  { id: "welcher-passt", titel: "Welcher passt zu dir?" },
  { id: "was-ist-ein-halal-etf", titel: "Was ein Halal ETF ist und was nicht" },
  { id: "halal-etf-oder-fonds", titel: "Halal ETF oder Halal Fonds" },
  { id: "wo-kaufen", titel: "Wo du die acht ETFs kaufen kannst" },
  { id: "haeufige-fragen", titel: "Häufige Fragen" },
];

const WICHTIGSTES: { lead: string; text: string }[] = [
  {
    lead: "Acht Halal ETFs im Vergleich, alle in Deutschland zu kaufen.",
    text: `Der bekannteste ist der ${PLATZ_EINS.name}, seit ${anlageVon(PLATZ_EINS.isin).auflage?.slice(-4)} am Markt und bei ${PLATZ_EINS_KAUFBAR} Depots zu haben.`,
  },
  {
    lead: `Sie kosten ${zahlDe(kostenMin * 100)} bis ${euro(kostenMax * 100)} im Jahr bei 10.000 €.`.replace(`${zahlDe(kostenMin * 100)} bis `, `${zahlDe(kostenMin * 100)} bis `),
    text: `Platz 1 liegt mit ${anlageVon(PLATZ_EINS.isin).kostenLabel} am unteren Ende. Dazu kommen nur die Gebühren deines Depots, bei vielen 0\u00a0€.`,
  },
  {
    lead: "Banken und Versicherungen fliegen raus.",
    text: "Ein normaler ETF wie der MSCI World kauft sie mit. Ein Halal ETF lässt sie weg, ebenso Firmen mit zu vielen Schulden auf Zinsen.",
  },
  {
    lead: `Alle acht bekommst du bei ${zahlWort(alleAcht.length)} Depots.`,
    text: `Darunter sind Traders Place und Consorsbank. Trade Republic führt ${tradeRepublicZahl} von ${etfListe.length}.`,
  },
  {
    lead: "Auch beim Depot zählen die Zinsen.",
    text: "Viele Depots zahlen Zinsen auf das Geld, das dort liegt. Traders Place und Scalable zahlen 0 %, Smartbroker+ zahlt Zinsen nur auf ein eigenes Zinskonto.",
  },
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
      "Der normale MSCI World enthält Banken und Versicherungen. Die acht ETFs hier kaufen nur, was eine Shariah-Prüfung besteht. Raus fliegt auch, wer zu viele Schulden auf Zinsen hat.",
    ],
  },
  {
    frage: "Welche Halal ETFs gibt es bei Trade Republic?",
    antwort: [
      `Laut Wertpapiersuche von Trade Republic kannst du ${tradeRepublicZahl} der ${etfListe.length} ETFs dieser Liste kaufen, alle außer ${ohneTradeRepublic.join(", ")}.`,
      <>
        Den bekommst du zum Beispiel bei Traders Place oder Consorsbank, die alle acht führen.{" "}
        <TL to="/vergleich/depot">{ANKER_VERGLEICH["/vergleich/depot"]}</TL>
      </>,
    ],
  },
  {
    frage: "Ist der MSCI World halal?",
    antwort: [
      "Der normale MSCI World filtert nicht nach islamischen Regeln und enthält Banken und Versicherungen. Die geprüfte Fassung ist der MSCI World Islamic, den du mit Platz 1 kaufst.",
      <>
        Er kostet {anlageVon(PLATZ_EINS.isin).kostenLabel} im Jahr, bei 10.000 € also {kostenEuro(PLATZ_EINS)}, und ist seit{" "}
        {monatJahr(anlageVon(PLATZ_EINS.isin).auflage!)} am Markt. <TL to={`/halal-anlagen/${anker(PLATZ_EINS)}`}>{PLATZ_EINS.name} ansehen</TL>
      </>,
    ],
  },
  {
    frage: "Welche ETFs sind scharia-konform?",
    antwort: [
      "So nennen sich ETFs mit Islamic oder Shariah im Namen. Alle acht in dieser Liste kaufen nur, was eine Shariah-Prüfung besteht.",
      "Andere Namen dafür sind islamische ETFs, auf Englisch Islamic ETF. In Deutschland habe ich 12 gefunden, die du kaufen kannst, acht davon stehen hier.",
    ],
  },
  {
    frage: "Wie prüfe ich, ob ein ETF halal ist?",
    antwort: [
      <>
        Such die ISIN, nicht den Namen, in unserer Datenbank. Dort steht bei jeder Anlage, wer sie prüft.{" "}
        <TL to="/halal-anlagen">Zur Datenbank der Halal-Anlagen</TL>
      </>,
      `Die ISIN ist die Nummer, an der du ein Wertpapier eindeutig erkennst, bei Platz 1 ist das ${PLATZ_EINS.isin}.`,
    ],
  },
  {
    frage: "Was kostet ein Halal ETF im Jahr?",
    antwort: [
      `Auf dieser Liste ${anlageVon(guenstigste[0].isin).kostenLabel.replace(/\s*%$/, "")} bis ${anlageVon(teuerster.isin).kostenLabel} im Jahr, bei 10.000 € also ${zahlDe(kostenMin * 100)} bis ${kostenEuro(teuerster)}. Dazu kommen die Gebühren deines Depots, bei vielen ab 0\u00a0€.`,
      `Ein aktiver Shariah-Fonds aus unserer Datenbank kostet 1,81 % im Jahr, bei 10.000 € also 181 €. Am günstigsten sind hier ${aufzaehlung(guenstigste.map((e) => `Platz ${e.platz}`))} mit je ${anlageVon(guenstigste[0].isin).kostenLabel}.`,
    ],
  },
  {
    frage: "Muss ich die Erträge eines Halal ETFs reinigen?",
    antwort: [
      "Ja, den kleinen unreinen Anteil gibst du als Spende weiter, wenn der Fonds es nicht selbst tut. Bei den vier iShares-ETFs dieser Liste spendet ihn laut Verkaufsprospekt der Fonds.",
      <>
        Bei den anderen sieh im Verkaufsprospekt nach, ob der Fonds spendet. Wenn nicht, gibst du den Anteil selbst weiter.{" "}
        <TL to="/blog/ertraege-reinigen">So rechnest du die Reinigung</TL>
      </>,
    ],
  },
];

const PASST_DAZU: { to: string; name: string; text: string }[] = [
  { to: "/blog/girokonto-ohne-zinsen", name: "Girokonto ohne Zinsen", text: "Dein Konto zinsfrei in sechs Handgriffen." },
  { to: "/blog/halal-gold-kaufen", name: "Halal Gold kaufen", text: "Wo du Gold kaufst und worauf du achtest." },
  { to: "/blog/sind-aktien-haram", name: "Sind Aktien halal?", text: "Welche Firmen ein Halal ETF weglässt." },
  { to: "/blog/ertraege-reinigen", name: "Aktienbereinigung", text: "Rechne aus, welchen Anteil du weitergibst." },
  { to: "/halal-anlagen", name: "Halal-Anlagen-Datenbank", text: "Jede Anlage mit ISIN, Kosten und dem Nachweis der Prüfstelle." },
  { to: "/blog/sukuk", name: "Sukuk", text: "Was hinter islamischen Anleihen steckt." },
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
      video: { "@id": `${URL_VOLL}#video` },
    },
    {
      "@type": "VideoObject",
      "@id": `${URL_VOLL}#video`,
      name: VIDEO_NAME,
      description: VIDEO_BESCHREIBUNG,
      thumbnailUrl: [VIDEO_VORSCHAU],
      uploadDate: VIDEO_HOCHGELADEN,
      duration: VIDEO_DAUER,
      contentUrl: `https://www.youtube.com/watch?v=${VIDEO_ID}`,
      embedUrl: `https://www.youtube.com/embed/${VIDEO_ID}`,
      inLanguage: "de-DE",
      publisher: { "@id": `${SITE}/#organization` },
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
    // Dieselben Stufen wie der Pfad über dem Titel; die Rubrik hat noch keine eigene Seite und steht darum nur sichtbar (Baustein).
    brotkrumenSchema({ rubrik: RUBRIK, titel: TITEL, url: URL_VOLL }),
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
/* Video, Fragen, Logos                                                 */
/* ------------------------------------------------------------------ */

/** YouTube erst nach dem Klick laden: vorher kein Kontakt zu Google. */
const Video = () => {
  const [an, setAn] = useState(false);
  return (
    <figure className="mt-5 max-w-[760px]">
      <div className="relative aspect-video overflow-hidden rounded-lg bg-black">
        {an ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0`}
            title="Sind ETFs Halal oder Haram? Video von Finanz Muslim"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setAn(true)}
            className="group absolute inset-0 h-full w-full"
            aria-label="Video abspielen: Sind ETFs Halal oder Haram?"
          >
            <img
              src="/bilder/blog/halal-etf/video-etfs-halal-oder-haram.webp"
              alt="Vorschaubild des Videos Sind ETFs Halal oder Haram"
              width={960}
              height={540}
              loading="lazy"
              className="h-full w-full object-cover opacity-90"
            />
            <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 shadow-lg transition-transform group-hover:scale-105">
              <Play className="ml-1 h-7 w-7 fill-primary text-primary" aria-hidden />
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 text-[16px] italic leading-6 text-foreground">
        <a href={`https://www.youtube.com/watch?v=${VIDEO_ID}`} className="underline" target="_blank" rel="noopener noreferrer">
          Video auf YouTube
        </a>
        , 10 Minuten.
      </figcaption>
    </figure>
  );
};

/** Depot-Logos neben „Kaufbar bei“ (Elias SEO31): diese zuerst, wenn der ETF dort kaufbar ist. */
const DEPOT_LOGOS: [string, string][] = [
  ["Traders Place", "tradersplace.de.png"],
  ["Smartbroker+", "smartbrokerplus.de.png"],
  ["Scalable Capital", "scalable.capital.png"],
  ["Trade Republic", "traderepublic.com.png"],
  ["XTB", "xtb.com.png"],
];
const depotLogos = (isin: string) => {
  const bei = kaufbarBei(isin);
  return DEPOT_LOGOS.filter(([name]) => bei.includes(name)).slice(0, 3);
};

/* ------------------------------------------------------------------ */
/* Einträge                                                             */
/* ------------------------------------------------------------------ */

/**
 * Echte Bildschirmfotos der Produktseite (Elias SEO99-13: „die Bilder müssen echte Screenshots sein … Keine Karten, keine KI animierten
 * Videos“, „Guck mal, Teamtown. Die screenshotten ja einfach alles“; SEO99-11: „die achten darauf, dass es auch geile Screenshots sind“).
 * Alle Fotos sind unverändert: aufgenommen in Elias' Chrome am 02.12.2026 bei 1470 px Breite, nichts auf der Seite ausgeblendet oder
 * überdeckt, nur zugeschnitten (16:9, 1280 × 720). iShares: erster Bildschirm der Produktseite (Menüleiste, Name, Kürzel, Kurs und
 * die Kacheln der Seite, so wie sie dort stehen). justETF: der Abschnitt „Chart“ der Fondsseite (Kursverlauf ein Jahr), weil im
 * ersten Bildschirm dort Werbung zwischen Name und Eckdaten steht.
 * Quelle: iShares für die vier iShares-ETFs, justETF für Platz 2, 6 und 7, weil die Anbieterseiten in Chrome gesperrt sind
 * (invesco.com, etf.invesco.com, assetmanagement.hsbc.de: „Navigation to this domain is not allowed“) oder vor dem Fonds Land und
 * Zustimmung zu Nutzungsbedingungen verlangen (hanetf.com); umgangen oder zugestimmt wurde nichts.
 * Platz 5 (HSBC, IE000X9FTI22): image pending, justETF shows a distribution notice for Germany, to be clarified
 * (Beleg: ~/.claude/handoffs/seo99-setup/fund-hsbc-etf-vertrieb.md).
 */
const ANBIETER_BILD: Record<string, { datei: string; quelle: string }> = {
  IE00B27YCN58: { datei: "ishares-msci-world-islamic", quelle: "iShares" },
  IE000UOXRAM8: { datei: "invesco-dow-jones-islamic", quelle: "justETF" },
  IE00B296QM64: { datei: "ishares-msci-usa-islamic", quelle: "iShares" },
  IE00B27YCP72: { datei: "ishares-msci-em-islamic", quelle: "iShares" },
  // IE000X9FTI22: image pending, justETF shows a distribution notice for Germany, to be clarified.
  IE000LFC57H7: { datei: "invesco-msci-acwi-islamic", quelle: "justETF" },
  IE00BMYMHS24: { datei: "hanetf-saturna-al-kawthar", quelle: "justETF" },
  IE000929U2U9: { datei: "ishares-usd-sukuk", quelle: "iShares" },
};
const BILD_STAND = "Dezember 2026";

/** Absätze je Eintrag wortgleich aus dem Text; jede Zahl kommt aus den Daten (Kosten, Größe, Aktien, Sparplan, Auflage, Rendite). */
const absaetzeVon = (e: EtfEintrag): string[] => {
  const a = anlageVon(e.isin);
  // Geschütztes Leerzeichen, damit „0,40“ und „%“ nicht über zwei Zeilen brechen.
  const k = a.kostenLabel.replace(" %", "\u00a0%");
  const ke = kostenEuro(e);
  const gr = groesseKurz(e.groesseMio);
  const pos = zahlDe(e.positionen);
  const spar = sparplanAnzahl(e);
  const seit = monatJahr(a.auflage!);
  switch (e.platz) {
    case 1:
      return [
        e.absaetze[0],
        e.absaetze[1],
        `Er kostet ${k} im Jahr, bei 10.000 € also ${ke}. Einen Sparplan darauf bieten ${spar} Depots, so viele wie bei keinem anderen ETF hier.`,
        "Er schüttet zweimal im Jahr aus. Ein eigenes Gremium bei iShares prüft ihn, den kleinen unreinen Anteil spendet der Fonds selbst.",
      ];
    case 2:
      return [
        e.absaetze[0],
        `Er schüttet nicht aus. Gewinne bleiben im Fonds und arbeiten weiter, du musst nichts selbst neu anlegen. Mit ${pos} Aktien hält er mehr als jeder andere ETF der Liste.`,
        `Mit ${gr} ist er der zweitgrößte Fonds der Liste, am Markt seit ${seit}. Er kostet ${k} im Jahr, also ${ke} bei 10.000 €. Einen Sparplan bieten ${spar} Depots. Sein Shariah-Zertifikat gilt für genau diesen ETF.`,
      ];
    case 3:
      return [
        `${e.absaetze[0]} Er ist seit ${seit} am Markt und ${gr} groß.`,
        `Er kostet ${k} im Jahr, also ${ke} bei 10.000 €. Einen Sparplan bieten ${spar} Depots. Er schüttet aus, das Geld legst du selbst wieder an.`,
        `Alles steckt in einem Land. Läuft es in den USA schlecht, trifft es den ganzen Fonds. Über 5 Jahre hat er mit ${e.rendite5J} am meisten gebracht, für den Platz zählt das nicht.`,
      ];
    case 4:
      return [
        e.absaetze[0],
        e.absaetze[1],
        `Er ist seit ${seit} am Markt und ${gr} groß. Er kostet ${k} im Jahr, also ${ke} bei 10.000 €. Einen Sparplan bieten ${spar} Depots. Er schüttet aus, und allein deckt er nur einen Teil der Welt ab.`,
      ];
    case 5:
      return [
        `Er kauft wie Platz 1 Firmen aus Industrieländern nach islamischen Regeln und kostet genauso ${k} im Jahr, also ${ke} bei 10.000 €. Er ist seit ${seit} am Markt und ${gr} groß.`,
        `Anders als Platz 1 schüttet er nicht aus, Gewinne bleiben im Fonds. Ein Shariah-Ausschuss bei HSBC prüft den Fonds selbst. In 3 Jahren steht er bei ${e.rendite3J}, Platz 1 bei ${PLATZ_EINS.rendite3J}.`,
        `Trade Republic führt ihn als einzigen ETF dieser Liste nicht. Zusammen mit Platz 6 ist er am seltensten zu haben.`,
      ];
    case 6:
      return [
        `ACWI heißt All Country World, also die ganze Welt. Der ETF nimmt Industrie- und Schwellenländer zusammen, du brauchst keinen zweiten ETF dafür. Drin stecken ${pos} Aktien.`,
        `Er ist der jüngste der Liste, aufgelegt im ${seit}. Seitdem steht er bei plus ${e.seitAuflage!.replace(/^\+/, "")}, für 1, 3 oder 5 Jahre gibt es noch keine Zahlen.`,
        `Er kostet ${k} im Jahr, also ${ke} bei 10.000 €, und schüttet nicht aus. Zertifiziert ist die Firmenliste, der er folgt, nicht der Fonds selbst. Er ist ${gr} groß.`,
      ];
    case 7:
      return [
        `Der volle Name ist ${e.name}. Dieser ETF ist aktiv. Ein Fondsmanagement wählt die Firmen selbst aus, statt einem Index zu folgen, und hält nur ${pos} Aktien. Gehandelt wird er trotzdem an der Börse wie jeder ETF.`,
        `Das hat seinen Preis: ${k} im Jahr, also ${ke} bei 10.000 €. Mit ${gr} ist er außerdem der kleinste Fonds der Liste. Am Markt seit ${seit}, sein Shariah-Zertifikat gilt für 2025. Einen Sparplan bieten ${spar} Depots.`,
      ];
    default:
      return [
        `Sukuk sind das islamische Gegenstück zu Anleihen. Statt Zinsen bekommst du einen Anteil an Erträgen aus echten Werten. Der ETF hält ${pos} Sukuk und schüttet jedes Quartal aus.`,
        `Er kauft in US-Dollar. Darum schwankt sein Wert in Euro mit dem Dollarkurs, 2025 lag er bei minus 5,04 %. Ein eigenes Sukuk-Gremium bei iShares prüft ihn.`,
        `Er ist seit ${seit} am Markt und ${gr} groß. Er kostet ${k} im Jahr, also ${ke} bei 10.000 €. Einen Sparplan bieten ${spar} Depots.`,
      ];
  }
};

const EintragBlock = ({ e }: { e: EtfEintrag }) => {
  const a = anlageVon(e.isin);
  const logos = depotLogos(e.isin);
  const bild = ANBIETER_BILD[e.isin];
  // Kurzname ohne Anbieter, wenn die Seite vom Anbieter selbst ist („MSCI World Islamic auf iShares“), sonst mit („Invesco Dow Jones Islamic auf justETF“).
  const kurzname = bild?.quelle === e.anbieter ? ohneAnbieter(e) : anbieterName(e);
  const beschriftung = bild
    ? `Bildschirmfoto der Seite des ${e.name} auf ${bild.quelle}`
    : "";
  const unterzeile = bild ? `${kurzname} auf ${bild.quelle}, Stand ${BILD_STAND}` : "";
  const absaetze = absaetzeVon(e);
  return (
    <article id={anker(e)} className="scroll-mt-24">
      {/* Wie Base44 („01. Base44“): Nummer und Kurzname, darunter eine eigene kurze Zeile, wozu er passt. */}
      <SchrittKopf nummer={e.platz} titel={anbieterName(e)} />
      <p data-zeile="passt-zu" className="-mt-1 mb-2 text-[18px] font-semibold leading-[28px] text-primary">
        {passtZu(e)}
      </p>
      {bild && <BildMitUnterzeile src={`/blog/halal-etf/${bild.datei}.jpg`} alt={beschriftung} breite={1280} hoehe={720} unterzeile={unterzeile} />}
      <Fliesstext>
        {absaetze.map((t) => (
          <p key={t}>{t}</p>
        ))}
      </Fliesstext>
      <Fliesstext className="mt-6 space-y-2">
        <p>
          <strong className="font-semibold">Darauf achten:</strong> {e.dagegen.join(" ")}
        </p>
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <strong className="font-semibold">Kaufbar bei {kaufbarBei(e.isin).length} Depots</strong>
          <span className="flex items-center">
            {logos.map(([name, datei]) => (
              <img
                key={name}
                src={`/guides/assets/logos/${datei}`}
                alt={name}
                title={name}
                width={26}
                height={26}
                loading="lazy"
                className="-ml-1 h-[26px] w-[26px] rounded-full border-2 border-background bg-background object-contain first:ml-0"
              />
            ))}
            <span className="ml-1.5 text-[16px]" aria-hidden="true">
              …
            </span>
          </span>
        </p>
      </Fliesstext>
      <p className="mt-4 text-[17px] leading-7">
        <Link to={`/halal-anlagen/${a.slug}`} className="font-medium text-primary hover:underline">
          Alle Daten zu {e.name} →
        </Link>
      </p>
      {/* Schmaler Link am Ende des Eintrags (wie Base44 „Learn more“ im eigenen Eintrag): hier will der Leser den ETF kaufen. */}
      <p className="mt-1 text-[17px] leading-7">
        <Link to="/vergleich/depot" className="font-medium text-primary hover:underline" data-aufruf="eintrag-depot-vergleich">
          Zum Depot-Vergleich →
        </Link>
      </p>
    </article>
  );
};

/* ------------------------------------------------------------------ */
/* Rechner (unverändert)                                                */
/* ------------------------------------------------------------------ */

const logoPfad = (datei: string) => `/bilder/blog/halal-etf/logos/${datei.includes(".") ? datei : `${datei}.webp`}`;

const ZEITRAEUME = [
  { jahre: 1, feld: "rendite1J" },
  { jahre: 3, feld: "rendite3J" },
  { jahre: 5, feld: "rendite5J" },
] as const;

type Punkt = { x: string; t: number; eingezahlt: number; wert: number };
type Ergebnis = { eingezahlt: number; wert: number; kurve: Punkt[] } | null;
type Feld = (typeof ZEITRAEUME)[number]["feld"];

const MONATE = ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"];
const monatKurz = (ym: string) => {
  const [j, m] = ym.split("-").map(Number);
  return `${MONATE[m - 1]} ${String(j).slice(2)}`;
};
const vorJahren = (j: number) => (j === 0 ? "heute" : `vor ${j} J.`);

/**
 * Rechner (Elias SEO31, Kurve zurück SEO32-01): Betrag monatlich oder einmalig, Ergebnis nach 1, 3 und 5 Jahren,
 * ETF über Logos. Eingezahlt ist je Zeitraum bei allen ETFs gleich. Die Kachel wählt den Zeitraum der Kurve,
 * der letzte Punkt der Kurve ist immer die Zahl der Kachel.
 * Einmalig: Rendite von justETF mit Ausschüttungen (dieselben Werte wie in den Karten und der Tabelle). Die Kurve
 * nimmt nur diese Werte: Wert vor k Jahren = Endwert geteilt durch das Wachstum der letzten k Jahre. Die Kursreihe
 * weicht von justETF ab (Börsenplatz, Ausschüttungen), darum nicht für Einmalig.
 * Monatlich: je Monatskurs eine Rate, die letzten 12, 36 oder 60 Einträge der Reihe; der letzte Eintrag ist der Kurs
 * vom Stand der Kursdatei. Ist die Reihe kürzer, gibt es den ETF noch nicht so lange: Strich.
 */
const rechnen = (e: EtfEintrag, betrag: number, art: "monat" | "einmal", jahre: number, feld: Feld): Ergebnis => {
  if (art === "einmal") {
    const r = e[feld];
    if (!r) return null;
    const ende = betrag * (1 + prozent(r));
    const stuetzen = ZEITRAEUME.filter((z) => z.jahre < jahre && e[z.feld]).map((z) => ({
      jahre: z.jahre,
      wert: ende / (1 + prozent(e[z.feld]!)),
    }));
    const kurve: Punkt[] = [
      { x: vorJahren(jahre), t: -jahre, eingezahlt: betrag, wert: betrag },
      ...stuetzen.sort((a, b) => b.jahre - a.jahre).map((p) => ({ x: vorJahren(p.jahre), t: -p.jahre, eingezahlt: betrag, wert: p.wert })),
      { x: vorJahren(0), t: 0, eingezahlt: betrag, wert: ende },
    ];
    return { eingezahlt: betrag, wert: ende, kurve };
  }
  const reihe = kursFuerIsin(e.isin)?.reihe ?? [];
  const n = jahre * 12;
  if (reihe.length < n) return null;
  let anteile = 0;
  const kurve = reihe.slice(-n).map(([monat, kurs], i) => {
    anteile += betrag / kurs;
    return { x: monat, t: i, eingezahlt: (i + 1) * betrag, wert: anteile * kurs };
  });
  const letzter = reihe[reihe.length - 1][1];
  return { eingezahlt: n * betrag, wert: anteile * letzter, kurve };
};

const achseEuro = (v: number) =>
  v >= 10_000 ? `${(v / 1000).toLocaleString("de-DE", { maximumFractionDigits: 0 })} Tsd.` : Math.round(v).toLocaleString("de-DE");

const Kurve = ({ erg, art }: { erg: NonNullable<Ergebnis>; art: "monat" | "einmal" }) => {
  const daten = erg.kurve.map((p) => ({ ...p, wert: Math.round(p.wert) }));
  const monatlich = art === "monat";
  // Monatlich: eine Kategorie je Monat. Einmalig: Zeitachse in Jahren, damit „vor 1 J.“ bis „heute“ halb so breit ist wie „vor 3 J.“ bis „vor 1 J.“.
  const ticks = monatlich
    ? daten.filter((d, i) => (daten.length <= 12 ? i % 3 === 0 : d.x.endsWith("-01"))).map((d) => d.x)
    : daten.map((d) => d.t);
  const farbe = erg.wert >= erg.eingezahlt ? "gain" : "loss";
  return (
    <div className="mt-5 border border-border bg-background px-2 pb-2 pt-3 sm:px-3">
      <div className="flex flex-wrap gap-x-5 gap-y-1 px-1 text-[13px] text-muted-foreground" aria-hidden>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/70" /> Eingezahlt
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className={`h-2.5 w-2.5 rounded-full ${farbe === "gain" ? "bg-gain" : "bg-loss"}`} /> Wert
        </span>
      </div>
      <div
        className="mt-2 h-[180px] sm:h-[220px]"
        role="img"
        aria-label={`Verlauf über ${daten.length > 1 ? "den gewählten Zeitraum" : "den Zeitraum"}: eingezahlt ${euro(erg.eingezahlt)}, heute wert ${euro(erg.wert)}`}
      >
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={daten} margin={{ top: 6, right: monatlich ? 8 : 22, bottom: 0, left: 0 }}>
            <CartesianGrid stroke="hsl(var(--border))" vertical={false} />
            <XAxis
              dataKey={monatlich ? "x" : "t"}
              type={monatlich ? "category" : "number"}
              domain={monatlich ? undefined : ["dataMin", "dataMax"]}
              ticks={ticks}
              interval={0}
              tickFormatter={(x: string | number) =>
                monatlich ? (daten.length <= 12 ? monatKurz(String(x)) : String(x).slice(0, 4)) : vorJahren(-Number(x))
              }
              tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              width={50}
              tickFormatter={achseEuro}
              tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
              axisLine={false}
              tickLine={false}
              domain={[0, "auto"]}
            />
            <Tooltip
              formatter={(v: number, n: string) => [euro(v), n === "wert" ? "Wert" : "Eingezahlt"]}
              labelFormatter={(x: string | number) => (monatlich ? monatKurz(String(x)) : vorJahren(-Number(x)))}
              contentStyle={{ fontSize: 13, borderRadius: 4 }}
            />
            <Area
              type={monatlich ? "monotone" : "linear"}
              dataKey="eingezahlt"
              stroke="hsl(var(--muted-foreground))"
              fill="hsl(var(--muted))"
              strokeWidth={1.5}
              isAnimationActive={false}
            />
            <Area
              type={monatlich ? "monotone" : "linear"}
              dataKey="wert"
              stroke={`hsl(var(--${farbe}))`}
              fill={`hsl(var(--${farbe}-soft))`}
              fillOpacity={0.7}
              strokeWidth={2}
              dot={monatlich ? false : { r: 3, fill: `hsl(var(--${farbe}))`, strokeWidth: 0 }}
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

const Rechner = () => {
  const [isin, setIsin] = useState(etfListe[0].isin);
  const [eingabe, setEingabe] = useState("100");
  const [art, setArt] = useState<"monat" | "einmal">("monat");
  const [gewaehlt, setGewaehlt] = useState(5);
  const e = etfListe.find((x) => x.isin === isin)!;
  const betrag = Math.min(Math.max(Number(eingabe.replace(/\D/g, "")) || 0, 0), 1_000_000);
  const ergebnisse = ZEITRAEUME.map(({ jahre, feld }) => ({ jahre, erg: rechnen(e, betrag, art, jahre, feld) }));
  // Gibt es den gewählten Zeitraum für diesen ETF nicht, zeigt die Kurve den längsten, den es gibt.
  const aktiv =
    ergebnisse.find((x) => x.jahre === gewaehlt && x.erg) ?? [...ergebnisse].reverse().find((x) => x.erg) ?? null;
  const schalter = (an: boolean) =>
    `flex-1 px-3 py-2.5 text-[15px] font-semibold transition-colors ${an ? "bg-foreground text-background" : "bg-background text-foreground hover:bg-muted"}`;
  return (
    <div className="mt-5 border border-border bg-card p-4 md:p-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="rechner-betrag" className="block">
              <Etikett>Betrag</Etikett>
            </label>
            <div className="mt-1.5 flex items-center border border-border bg-background focus-within:border-foreground">
              <input
                id="rechner-betrag"
                inputMode="numeric"
                value={eingabe}
                onChange={(x) => setEingabe(x.target.value.replace(/[^\d.]/g, ""))}
                className="w-full bg-transparent px-3 py-2.5 text-[16px] tabular-nums text-foreground outline-none"
              />
              <span className="pr-3 text-[16px] text-muted-foreground">€</span>
            </div>
          </div>
          <div>
            <Etikett>Wie oft</Etikett>
            <div className="mt-1.5 flex border border-border" role="group" aria-label="Wie oft du einzahlst">
              <button type="button" aria-pressed={art === "monat"} onClick={() => setArt("monat")} className={schalter(art === "monat")}>
                Jeden Monat
              </button>
              <button type="button" aria-pressed={art === "einmal"} onClick={() => setArt("einmal")} className={`border-l border-border ${schalter(art === "einmal")}`}>
                Einmalig
              </button>
            </div>
          </div>
        </div>

        <Etikett className="mt-5">ETF</Etikett>
        {/* Am Handy eine Reihe zum Wischen statt vier Zeilen Kacheln, bündig mit Betrag und Ergebnis (Elias SEO35), ab sm das Raster */}
        <div
          className="mt-1.5 flex snap-x gap-2 overflow-x-auto pb-1 [scrollbar-width:none] sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 md:grid-cols-4 [&::-webkit-scrollbar]:hidden"
          role="group"
          aria-label="ETF wählen"
        >
          {etfListe.map((x) => {
            const an = x.isin === isin;
            const voll = x.kurz ?? x.name;
            const kurz = voll.startsWith(`${x.anbieter} `) ? voll.slice(x.anbieter.length + 1) : voll;
            return (
              <button
                key={x.isin}
                type="button"
                aria-pressed={an}
                onClick={() => setIsin(x.isin)}
                className={`flex min-h-[52px] w-[140px] shrink-0 snap-start items-center gap-2 border px-2.5 py-2 text-left transition-colors sm:w-auto ${
                  an ? "border-foreground bg-background shadow-[inset_0_0_0_1px_hsl(var(--foreground))]" : "border-border bg-background hover:border-foreground/50"
                }`}
              >
                <img src={logoPfad(x.logo)} alt="" aria-hidden="true" width={24} height={24} className="h-6 w-6 shrink-0 object-contain" />
                <span className="min-w-0 text-[13px] leading-tight text-foreground">
                  <span className="font-mono text-[12px] text-muted-foreground">{String(x.platz).padStart(2, "0")}</span> {kurz}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2 sm:mt-5" aria-live="polite">
          {ergebnisse.map(({ jahre, erg }) => {
            const an = aktiv?.jahre === jahre;
            return (
              <button
                key={jahre}
                type="button"
                disabled={!erg}
                aria-pressed={an}
                onClick={() => setGewaehlt(jahre)}
                className={`flex min-w-0 flex-col justify-start border px-2.5 py-2.5 text-left transition-colors disabled:cursor-default sm:block sm:px-4 sm:py-3.5 ${
                  an ? "border-foreground bg-background shadow-[inset_0_0_0_1px_hsl(var(--foreground))]" : "border-border bg-background enabled:hover:border-foreground/50"
                }`}
              >
                {/* Am Handy drei Kacheln in einer Reihe (Elias SEO35): Zeitraum, Wert, eingezahlt untereinander über `order`;
                    ab sm wie bisher Zeitraum, Eingezahlt, Wert */}
                <span className="contents sm:block sm:min-w-0">
                  <span className="order-1 block font-mono text-[12px] uppercase tracking-[0.04em] text-muted-foreground sm:tracking-[0.14em]">
                    Vor {jahre === 1 ? "1 Jahr" : `${jahre} Jahren`}
                    <span className="hidden sm:inline"> angefangen</span>
                  </span>
                  <span className="order-3 mt-0.5 block text-[12px] leading-snug text-muted-foreground sm:mt-2 sm:text-[14px]">
                    {erg ? (
                      <>
                        <span className="sm:hidden">von </span>
                        <span className="hidden sm:inline">Eingezahlt </span>
                        <span className="tabular-nums text-foreground">{euro(erg.eingezahlt)}</span>
                      </>
                    ) : (
                      "Den ETF gibt es noch nicht so lange."
                    )}
                  </span>
                </span>
                {erg ? (
                  <span className="order-2 mt-1 block sm:mt-0">
                    <span className={`block text-[17px] font-semibold tabular-nums [overflow-wrap:anywhere] sm:mt-0.5 sm:text-[24px] ${erg.wert >= erg.eingezahlt ? "text-gain" : "text-loss"}`}>
                      {euro(erg.wert)}
                    </span>
                    <span className="hidden text-[13px] text-muted-foreground sm:block">heute wert</span>
                  </span>
                ) : (
                  <span className="order-2 mt-1 block text-[17px] font-semibold text-muted-foreground sm:mt-0.5 sm:text-[24px]">–</span>
                )}
              </button>
            );
          })}
        </div>

        {aktiv?.erg && <Kurve erg={aktiv.erg} art={art} />}

        <p className="mt-4 text-[13px] leading-relaxed text-muted-foreground">
          {art === "einmal"
            ? `Renditen von justETF bis ${RENDITE_STAND}, mit Ausschüttungen, ohne Depotkosten.`
            : `Monatskurse bis ${letzterHandelstag(kursStand)} (Yahoo Finance), ohne Ausschüttungen und Depotkosten.`}{" "}
          Vergangene Rendite ist kein Versprechen.
        </p>
      </div>
  );
};

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const namenZelle = (e: EtfEintrag) => (
  <>
    <a href={`#${anker(e)}`} className="block hover:text-primary">
      {ohneAnbieter(e)}
    </a>
    <span className="mt-0.5 block text-[15px] font-normal leading-5 text-foreground">
      Platz {e.platz} · {e.anbieter}
    </span>
  </>
);

const HalalEtf = () => {
  /*
   * Einstieg direkt unter dem Kopf (Elias SEO99-13: „Immer ein Einleitungssatz“; Base44 „Learning how to build an internal tool without
   * coding takes an afternoon now“). Der Betrag ist die Rechnung des Rechners weiter unten mit seinen Startwerten (100 € im Monat,
   * Platz 1, 5 Jahre), also immer dieselbe Zahl wie dort; Leser-Skill: „Ah, ich habe auch nur 100 Euro“, Rendite über fünf Jahre.
   */
  const startwert = rechnen(PLATZ_EINS, 100, "monat", 5, "rendite5J");
  const einstieg = (
    <>
      {startwert ? (
        <>
          Hättest du vor fünf Jahren mit 100 € im Monat im {PLATZ_EINS.name} angefangen, wären aus {euro(startwert.eingezahlt)} heute{" "}
          {euro(startwert.wert)} geworden.{" "}
        </>
      ) : null}
      Hier sind alle acht, die du in Deutschland kaufen kannst, mit Kosten in Euro und den Depots, die sie führen.
    </>
  );
  const nimm = (platz: number, rest: string) => (
    <li key={platz}>
      Nimm Platz {platz}, den {anbieterName(platzVon(platz))}, {rest}
    </li>
  );

  return (
    <main className="bg-background">
      <Seo title={TITEL} description={META} path={PFAD} image={`${SITE}${TITELBILD}`} jsonLd={graph()} />
      <BeitragsRahmen
        kopf={
          <BeitragsKopf
            variante="bild-rechts"
            rubrik={RUBRIK}
            titel={TITEL}
            bild={<TitelbildBlau themenwort="Halal ETFs" alt="Titelbild zum Thema Halal ETFs" />}
            veroeffentlicht={VEROEFFENTLICHT}
            aktualisiert={AKTUALISIERT}
            lesezeit={LESEZEIT}
            rolle={ROLLE}
            url={URL_VOLL}
          />
        }
        einstieg={einstieg}
        leiste={
          /* Seitenkarte R2 (Top 3, führt auf die Top-3-Seite) nach Elias' Wahl SEO99-13; Ring P2 mit derselben Lesezeit wie im Kopf. */
          <InhaltLinks eintraege={EINTRAEGE} karte="r2" lesezeit={LESEZEIT} />
        }
        schluss={
          <>
            <SchlussAufruf
              oberzeile="Dein nächster Schritt"
              titel="Das beste Depot, um als Muslim langfristig ein gutes Portfolio aufzubauen"
              satz="Neben dem ETF zählt das Depot. Im Vergleich siehst du, welches deinen ETF als Sparplan führt."
              kacheln={false}
              knopfText="Zum Depot-Vergleich für Muslime"
              ziel="/vergleich/depot"
            />
            <footer className="mx-auto mt-8 max-w-[760px] space-y-2 xl:mx-0 xl:ml-[390px]">
              {/* Kein Werbe-Satz mehr: Der Aufruf C3 führt auf die Top-3-Seite, im Beitrag steht kein Partnerlink mehr. */}
              <p className="text-[13px] leading-relaxed text-muted-foreground">{RECHTSHINWEIS}</p>
            </footer>
          </>
        }
      >
        <DasWichtigsteListe punkte={WICHTIGSTES} />

        <Fliesstext>
          <p>
            Für den Anfang mit einem einzigen ETF passt der {PLATZ_EINS.name}. Er kostet {anlageVon(PLATZ_EINS.isin).kostenLabel} im Jahr, bei 10.000 € also{" "}
            {kostenEuro(PLATZ_EINS)}, und läuft bei {PLATZ_EINS_SPARPLAN} Depots als Sparplan, bei keinem anderen ETF hier so oft.
          </p>
          <p>
            Sollen Gewinne im Fonds bleiben, passt Platz 2 von {platzVon(2).anbieter}. Für Schwellenländer als Beimischung gibt es Platz 4, für einen Teil
            ohne Aktien den Sukuk-ETF auf Platz 8. Was du wann nimmst, steht weiter unten unter „Welcher passt zu dir?“.
          </p>
        </Fliesstext>

        <section>
          <H2 id="halal-etf-liste">Welche Halal ETFs gibt es in Deutschland?</H2>
          {/* Wie die TL;DR-Liste bei Base44 („Base44: Best overall for …“): je ETF der Kurzname und wozu er passt. */}
          <Fliesstext>
            <ul data-liste="kurz-ueberblick">
              {etfListe.map((e) => (
                <li key={e.isin}>
                  <a href={`#${anker(e)}`} className="font-semibold text-foreground hover:text-primary">
                    {anbieterName(e)}
                  </a>
                  , {passtZu(e).replace(/^Passt/, "passt")}
                </li>
              ))}
            </ul>
            <p>
              Die Tabelle zeigt alle acht auf einen Blick. Die Kosten stehen im Jahr, in Prozent und in Euro bei 10.000 €. Ein Klick auf den Namen
              führt zum Eintrag weiter unten.
            </p>
          </Fliesstext>
          <RuhigeTabelle
            merkmalTitel="ETF"
            beschriftung="Die acht Halal ETFs mit Kosten, Größe, Zahl der Aktien und wofür sie passen"
            spalten={["Kosten im Jahr", "Größe", "Aktien", "Passt zu"]}
            zeilen={etfListe.map((e) => ({
              schluessel: e.isin,
              merkmal: namenZelle(e),
              werte: [
                `${anlageVon(e.isin).kostenLabel} · ${kostenEuro(e)}`,
                groesseKurz(e.groesseMio),
                anlageVon(e.isin).kategorie === "sukuk" ? `${zahlDe(e.positionen)} Sukuk` : zahlDe(e.positionen),
                gross(e.amBestenFuer),
              ],
            }))}
          />
          <Fliesstext>
            <p>
              Platz 1 kostet {kostenEuro(PLATZ_EINS)} im Jahr bei 10.000 € und läuft bei {PLATZ_EINS_SPARPLAN} Depots als Sparplan, bei keinem anderen ETF
              hier so oft. Mit {groesseKurz(PLATZ_EINS.groesseMio)} ist er außerdem der größte Fonds der Liste.
            </p>
          </Fliesstext>
          {/* Google-Kasten weit oben, direkt nach dem Text zur Überblick-Tabelle (Elias SEO99-11: „das mit Google auch deutlich weiter oben“). */}
          <GoogleKastenRuhig />
          <H3>Was kosten die acht im Jahr?</H3>
          <Fliesstext>
            <p>
              Am teuersten ist Platz {teuerster.platz} mit {kostenEuro(teuerster)} im Jahr. Er ist aktiv, ein Fondsmanagement wählt die Firmen selbst aus. Die
              anderen folgen meist einem Index, also einer festen Firmenliste, und kosten {zahlDe(Math.round(Math.min(...ohneTeuersten.map(kosten)) * 100))} bis{" "}
              {euro(Math.max(...ohneTeuersten.map(kosten)) * 100)} im Jahr.
            </p>
          </Fliesstext>
          <H3>Wie viele Aktien stecken drin?</H3>
          <Fliesstext>
            <p>
              Bei der Zahl der Aktien liegen die acht weit auseinander. Platz {meistePositionen.platz} hält {zahlDe(meistePositionen.positionen)} Aktien, mehr
              als jeder andere ETF der Liste, Platz {minPositionen.platz} nur {zahlDe(minPositionen.positionen)}. Beim Sukuk-ETF auf Platz {sukuk.platz} stehen statt
              Aktien {zahlDe(sukuk.positionen)} Sukuk in der Spalte.
            </p>
          </Fliesstext>
          <H3>Welcher nimmt Schwellenländer mit?</H3>
          <Fliesstext>
            <p>
              Willst du mehr als Firmen aus Industrieländern, schau in der letzten Spalte auf Platz 4 und Platz 6. Beide nehmen Schwellenländer mit auf, Platz 4
              nur sie, Platz 6 zusammen mit den Industrieländern.
            </p>
          </Fliesstext>
        </section>

        <section>
          <H2 id="so-vergleichen-wir">So vergleichen wir</H2>
          <Fliesstext>
            <p>
              Ich habe 12 Halal ETFs gefunden, die du in Deutschland kaufen kannst. Acht stehen in dieser Liste, die übrigen vier nenne ich unter der
              Renditetabelle. Für die acht habe ich bei {depots} Depots nachgesehen, ob du sie dort kaufen kannst.
            </p>
          </Fliesstext>
          <H3>Worauf kommt es beim Vergleich an?</H3>
          <Fliesstext>
            <p>
              Verglichen habe ich, was du beim Kauf wirklich merkst. Das sind die Kosten im Jahr in Prozent und in Euro bei 10.000 €, die Größe des Fonds und
              die Zahl der Aktien darin. Dazu kommt, bei wie vielen Depots es den ETF gibt.
            </p>
            <p>
              Die acht ETFs hier kaufen nur, was eine Shariah-Prüfung besteht. Wie ich prüfe, steht in der{" "}
              <TL to="/vergleiche/methodik">Methodik</TL>.
            </p>
          </Fliesstext>
          <H3>Zählt die Rendite für den Platz?</H3>
          <Fliesstext>
            <p>
              Die Rendite entscheidet nicht über den Platz. Vergangene Rendite ist kein Versprechen für die Zukunft. Darum steht sie getrennt von der Liste,
              im Rechner und in einer eigenen Tabelle weiter unten.
            </p>
          </Fliesstext>
        </section>

        <section>
          <H2 id="rechner">Was aus deinem Geld geworden wäre</H2>
          <Fliesstext>
            <p>Gib einen Betrag ein und wähl einen ETF. Du siehst, was daraus geworden wäre, wenn du vor 1, 3 oder 5 Jahren angefangen hättest.</p>
          </Fliesstext>
          <Rechner />
          <Fliesstext>
            <p>
              Wie dein Sparplan ab heute weiter wachsen kann, rechnet der <TL to="/renditerechner">Renditerechner</TL> aus. Dort setzt du ein, was du
              schon hast und was du jeden Monat sparst.
            </p>
          </Fliesstext>
        </section>

        {/* Aufruf im Text, Fassung C3 nach Elias' Wahl SEO99-13 („Mir gefällt auf unseren Depotvergleich mit 70 Depots. C3 gefällt mir.“,
            „Die Top 3 sollte auf unsere Top 3 Liste führen … nicht auf den kompletten Vergleich“): Oberzeile wie bisher, Ziel ist die
            Top-3-Seite (TOP3_ZIEL aus dem Baustein, `ziel` weggelassen), keine Zeile „Öffnet …“ mehr. Zahlen aus dem Depot-Vergleich
            (depotAnzeige, depotOhneZinsen). */}
        <AufrufBlock
          variante="c3"
          stelle="text-25"
          oberzeile={`Top 3 aus ${depotAnzeige.length} Depots für Muslime`}
          titel="Die besten Depots für deine Halal ETFs"
          satz={`${depotOhneZinsen} der ${depotAnzeige.length} Depots kannst du ohne Zinsen nutzen. Welche drei für Muslime vorn liegen, siehst du auf einer Seite.`}
          knopfText="Zeig mir die Top 3 Depots für Muslime"
        />

        <section>
          <H2 id="die-besten-halal-etfs">Die besten Halal ETFs 2026</H2>
          <Fliesstext>
            <p>
              Hier kommen die acht ETFs einzeln, in der Reihenfolge der Tabelle. Unter dem Namen steht, wozu er passt. Danach liest du, was er kauft und was
              er kostet.
            </p>
            <p>
              Das Bild zeigt jeweils die Seite des ETFs, so wie du sie selbst findest, beim Fondsanbieter oder bei justETF. Unter dem Text steht, bei wie
              vielen Depots du ihn kaufen kannst.
            </p>
            <p>
              Die Logos daneben zeigen drei davon. Darunter öffnet ein Link alle Daten zum ETF in unserer Datenbank, mit ISIN und Kosten. Der letzte Link führt
              in den Depot-Vergleich.
            </p>
          </Fliesstext>
          {etfListe.map((e) => (
            <EintragBlock key={e.isin} e={e} />
          ))}
        </section>

        <section>
          <H2 id="rendite">Was die acht ETFs gebracht haben</H2>
          <Fliesstext>
            <p>
              Am meisten gebracht hat in 1 und in 3 Jahren Platz {rendite1.platz}, mit {rendite1.rendite1J} und {rendite3.rendite3J}. Genau dieser ETF lag 2024
              bei minus 2,06 %. Über 5 Jahre liegt Platz {rendite5.platz} vorn, mit {rendite5.rendite5J}.
            </p>
            <p>
              Platz 1 kommt auf {PLATZ_EINS.rendite1J} in einem Jahr, {PLATZ_EINS.rendite3J} in drei und {PLATZ_EINS.rendite5J} in fünf Jahren. Bei jungen
              Fonds fehlen die längeren Zeiträume, dort steht ein Strich. Gerechnet ist in Euro, mit Ausschüttungen.
            </p>
          </Fliesstext>
          <RuhigeTabelle
            merkmalTitel="ETF"
            beschriftung="Rendite der acht Halal ETFs über 1, 3 und 5 Jahre"
            spalten={["1 Jahr", "3 Jahre", "5 Jahre"]}
            zeilen={etfListe.map((e) => ({
              schluessel: e.isin,
              merkmal: namenZelle(e),
              werte: [e.rendite1J, e.rendite3J, e.rendite5J].map((r, i) => (
                <span key={i} className={r ? (r.startsWith("-") ? "text-loss" : "text-gain") : undefined}>
                  {r ?? "–"}
                </span>
              )),
            }))}
            quelle={
              <>
                Quelle: justETF, in Euro mit Ausschüttungen, {RENDITE_STAND}. Ein Strich heißt: So lange gibt es den Fonds noch nicht. Platz {mitSeitAuflage.platz}{" "}
                steht seit {monatJahr(anlageVon(mitSeitAuflage.isin).auflage!)} bei {mitSeitAuflage.seitAuflage}.
              </>
            }
          />
          <H3>Welche gibt es außerdem?</H3>
          <Fliesstext>
            <p>
              Außerdem in Deutschland zu haben sind der <TL to="/halal-anlagen/hsbc-msci-usa-islamic-screened">HSBC MSCI USA Islamic Screened</TL>, der{" "}
              <TL to="/halal-anlagen/hsbc-msci-europe-islamic-screened">HSBC MSCI Europe Islamic Screened</TL> und der{" "}
              <TL to="/halal-anlagen/hsbc-msci-emerging-markets-islamic-screened-capped">HSBC MSCI Emerging Markets Islamic Screened</TL>, je 0,30 bis 0,35 % im
              Jahr, dazu der <TL to="/halal-anlagen/xtrackers-ii-salam-usd-global-aggregate-sukuk">Xtrackers Salam Sukuk</TL>.
            </p>
          </Fliesstext>
        </section>

        <section>
          <H2 id="welcher-passt">Welcher passt zu dir?</H2>
          <Fliesstext>
            <p>Für die meisten reicht ein einziger ETF. Welcher das ist, hängt davon ab, wie du anlegst und was drin sein soll.</p>
          </Fliesstext>
          <H3>Nach der Art, wie du anlegst</H3>
          <Fliesstext>
            <ul>
              {nimm(1, "wenn du mit einem Sparplan anfängst. Achte auf den Sparplan bei deinem Depot.")}
              {nimm(2, "wenn Gewinne im Fonds bleiben sollen. Er ist thesaurierend, also ohne Ausschüttung.")}
              {nimm(5, "wenn du einmal anlegst und nichts ausgeschüttet haben willst.")}
              {nimm(7, "wenn du einem Fondsmanagement mehr vertraust als einem Index.")}
            </ul>
          </Fliesstext>
          <H3>Nach dem, was drin sein soll</H3>
          <Fliesstext>
            <ul>
              {nimm(6, "wenn du die ganze Welt in einem ETF willst und mit wenig Geschichte leben kannst.")}
              {nimm(3, "wenn du gezielt auf die USA setzen willst.")}
              {nimm(4, "wenn du Schwellenländer dazu willst, nur als kleinen Teil neben Platz 1.")}
              {nimm(8, "wenn ein Teil nicht in Aktien liegen soll. Der Kurs des Dollars wirkt mit.")}
            </ul>
          </Fliesstext>
        </section>

        <section>
          <H2 id="was-ist-ein-halal-etf">Was ein Halal ETF ist und was nicht</H2>
          <Fliesstext>
            <p>
              Ein Halal ETF ist ein Fonds, der nur Aktien oder Sukuk kauft, die eine Shariah-Prüfung bestehen. Andere Namen dafür sind islamische ETFs, auf
              Englisch Islamic ETF. Wie jeder ETF wird er an der Börse gehandelt.
            </p>
            <p>
              Raus fliegt, womit eine Firma ihr Geld nicht verdienen darf: Banken, Versicherungen, Alkohol, Glücksspiel. Raus fliegt auch, wer zu viele
              Schulden auf Zinsen hat. Welche Grenzen gelten, steht im Beitrag <TL to="/blog/sind-aktien-haram">Sind Aktien halal?</TL>
            </p>
            <p>Lieber hören als lesen? Im Video erkläre ich, woran du erkennst, ob ein ETF halal ist.</p>
          </Fliesstext>
          <Video />
          <H3>Ist das dasselbe wie nachhaltig?</H3>
          <Fliesstext>
            <p>
              Ein Halal ETF ist kein Nachhaltigkeitsfonds. Nachhaltige Fonds (ESG) lassen oft Waffen und Tabak weg, Banken und Versicherungen haben sie aber
              häufig drin.
            </p>
          </Fliesstext>
          <H3>Kann ich damit Geld verlieren?</H3>
          <Fliesstext>
            <p>Und ein Halal ETF ist nicht sicher. Halal heißt erlaubt. Er schwankt wie jeder Aktienfonds, ein Verlust ist jederzeit möglich.</p>
          </Fliesstext>
        </section>

        <section>
          <H2 id="halal-etf-oder-fonds">Halal ETF oder Halal Fonds</H2>
          <Fliesstext>
            <p>
              Ein Halal ETF folgt meist einem Index, also einer festen Firmenliste, und wird an der Börse gehandelt. Du zahlst beim Kauf nur die Ordergebühr
              deines Depots.
            </p>
          </Fliesstext>
          <H3>Was kostet ein aktiver Fonds?</H3>
          <Fliesstext>
            <p>
              Ein Halal Fonds wird meist aktiv gemanagt, ein Team wählt die Firmen aus. Ein aktiver Shariah-Fonds aus unserer Datenbank kostet 1,81 % im Jahr, bei
              10.000 € also 181 €. Platz 1 kostet {kostenEuro(PLATZ_EINS)}.
            </p>
            <p>
              Kaufst du so einen Fonds direkt bei der Fondsgesellschaft, zahlst du beim Kauf einmal 5,54 % dazu. Platz {teuerster.platz} liegt dazwischen. Er ist
              aktiv ausgewählt, wird aber an der Börse gehandelt wie ein ETF.
            </p>
          </Fliesstext>
        </section>

        <section>
          <H2 id="wo-kaufen">Wo du die acht ETFs kaufen kannst</H2>
          <Fliesstext>
            <p>
              Für die acht ETFs habe ich bei {depots} Depots nachgesehen, ob du sie kaufen kannst.{" "}
              {alleAcht.length > 0
                ? `Alle acht gibt es bei ${zahlWort(alleAcht.length)} Depots: ${aufzaehlung(alleAcht)}.`
                : "Kein Depot führt alle acht."}
            </p>
          </Fliesstext>
          <H3>Was ist mit Trade Republic?</H3>
          <Fliesstext>
            <p>
              Trade Republic führt {tradeRepublicZahl} von {etfListe.length}, es fehlt der {ohneTradeRepublic.join(", ")}. Am seltensten zu haben{" "}
              {seltenste.length > 1
                ? `sind ${aufzaehlung(seltenste.map((e) => `Platz ${e.platz}`))}, mit je ${wenigsteDepots} Depots`
                : `ist Platz ${seltenste[0].platz}, mit ${wenigsteDepots} Depots`}
              . Platz 1 bekommst du bei {PLATZ_EINS_KAUFBAR}.
            </p>
          </Fliesstext>
          <H3>Worauf achte ich beim Depot?</H3>
          <Fliesstext>
            <p>
              Neben dem ETF zählt das Depot. Es sollte deinen ETF als Sparplan führen. Schau auch, ob es dir Zinsen aufs Guthaben zahlt. Unter{" "}
              <TL to="/vergleich/depot">{ANKER_VERGLEICH["/vergleich/depot"]}</TL> siehst du je Depot, welche Halal ETFs es hat und wie es mit Zinsen umgeht.
            </p>
          </Fliesstext>
        </section>

        <section>
          <H2 id="haeufige-fragen">Häufige Fragen</H2>
          <FragenOffen fragen={FRAGEN} />
        </section>

        <AutorKasten />

        <aside className="mt-10" aria-labelledby="passt-dazu">
          <p id="passt-dazu" className="font-titel text-[22px] text-foreground">
            Passt dazu
          </p>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {PASST_DAZU.map((p) => (
              <li key={p.to}>
                <Link to={p.to} className="block h-full border border-border p-4 transition-colors hover:border-primary">
                  <span className="block text-[16px] font-semibold text-foreground">{p.name}</span>
                  <span className="mt-1 block text-[15px] text-foreground">{p.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </BeitragsRahmen>
    </main>
  );
};

export default HalalEtf;
