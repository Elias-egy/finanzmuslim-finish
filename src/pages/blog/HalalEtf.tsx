import { Link } from "react-router-dom";
import Seo from "@/components/Seo";
import {
  BIO,
  INSTAGRAM,
  LINKEDIN_FIRMA,
  PROFILE,
  SITE,
  TL,
  YOUTUBE,
  gross,
} from "@/components/blog/bausteine";
import {
  Fliesstext,
  FragenOffen,
  H2,
  H3,
  RuhigeTabelle,
  TOP3_ZIEL,
  brotkrumenSchema,
  faqSchema,
  type Frage,
} from "@/components/blog/bausteine2";
import {
  Base44Aufruf,
  Base44Eintrag,
  Base44Inhalt,
  Base44Kopf,
  Base44Liste,
  Base44Schluss,
  Base44Seite,
  Base44Titelbild,
  WerbungEtikett,
  fragenOhneEtikett,
  type EintragFoto,
  type InhaltEintrag,
} from "@/components/blog/bestenlisteBase44";
import { kursFuerIsin } from "@/lib/kurse";
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import { depotAnzeige } from "@/data/anzeige/depot";
import {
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
 * „Halal ETF 2026: die 8 besten im ganzen Überblick“, Umbau SEO100 am 03.12.2026: die Bestenliste eins zu eins nach
 * base44.com/guides/best-ai-website-builders (Prüfliste B1 bis B24 in ~/.claude/handoffs/seo100-setup/pruefliste-bestenliste-base44.md,
 * Baubericht bau-bestenliste.md). Elias SEO99-18: „Entweder machst du die da nach dem Beispiel oder gar nicht. Mach keine eigenen Sachen.“
 * Die Bausteine stehen in bestenlisteBase44.tsx. Texte, Zahlen und Halal-Sätze kommen aus dem Beitrag vor dem Umbau (Fassung SEO99, a4bf845)
 * und aus src/data/halalEtfListe.ts, nie von Hand; neue Sätze nur dort, wo die Prüfliste eine Stelle verlangt (B8, B10, B11, B15).
 * Nacharbeit (03.12.2026, B16): Renditerechner und Video sind raus, weil Base44 beides nicht hat; Rendite und „Wo kaufen“ stehen in den
 * Abschnitten „Weitere Halal ETFs“, „So wählst du den passenden Halal ETF“ und „Was einen guten Halal ETF ausmacht“.
 */

/* Titel wörtlich nach B3: Hauptwort vorn, Doppelpunkt (Elias SEO99-17), die Zahl ist die der ETFs, die der Beitrag wirklich listet. */
const PFAD = "/blog/halal-etf";
const URL_VOLL = `${SITE}${PFAD}`;
const TITEL = `Halal ETF 2026: die ${etfListe.length} besten im ganzen Überblick`;
const META =
  "8 Halal ETFs im Vergleich: Kosten in Euro bei 10.000 €, Fondsgröße, Rendite über 1, 3 und 5 Jahre und bei wie vielen Depots du jeden ETF kaufen kannst.";
const TITELBILD = "/bilder/blog/halal-etf/beste-halal-etfs-2026.jpg";
const VEROEFFENTLICHT = { text: "16.08.2026", iso: "2026-08-16T09:00:00+02:00" };
const AKTUALISIERT = { text: "02.12.2026", iso: "2026-12-02T09:00:00+01:00" };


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
 * Inhaltsverzeichnis wie bei Base44: alle H2 und zwei H3 (Tabelle, Darauf achten). Die acht Einträge (H3) stehen nicht drin, sie haben die
 * nummerierte Liste unter „Die 8 besten Halal ETFs“ als Sprungliste; sonst passt das Verzeichnis bei 1440 × 779 nicht ganz in den Bildschirm (B17).
 */
const INHALT: InhaltEintrag[] = [
  { id: H.verglichen.id, titel: H.verglichen.text },
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.tabelle.id, titel: H.tabelle.text, tief: true },
  { id: H.liste.id, titel: H.liste.text },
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
      "Der normale MSCI World enthält Banken und Versicherungen. Die acht ETFs hier kaufen nur, was eine Shariah-Prüfung besteht. Raus fliegt auch, wer zu viele Schulden auf Zinsen hat.",
    ],
  },
  {
    frage: "Welche Halal ETFs gibt es bei Trade Republic?",
    antwort: [
      `Laut Wertpapiersuche von Trade Republic kannst du ${tradeRepublicZahl} der ${etfListe.length} ETFs dieser Liste kaufen, alle außer ${ohneTradeRepublic.join(", ")}.`,
      <>
        Den bekommst du zum Beispiel bei Traders Place oder Consorsbank, die alle acht führen.{" "}
        <TL to="/vergleich/depot">{ANKER_VERGLEICH["/vergleich/depot"]}</TL> <WerbungEtikett />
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
    faqSchema(fragenOhneEtikett(FRAGEN), URL_VOLL),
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
 * Echte Bildschirmfotos der Produktseite (Elias SEO99-13: „die Bilder müssen echte Screenshots sein … Keine Karten, keine KI animierten
 * Videos“). Alle Fotos sind unverändert: aufgenommen in Elias' Chrome am 02.12.2026 bei 1470 px Breite, nichts ausgeblendet oder
 * überdeckt, nur zugeschnitten (16:9, 1280 × 720). iShares: erster Bildschirm der Produktseite. justETF (Platz 2, 6, 7): der Abschnitt
 * „Chart“ der Fondsseite, weil die Anbieterseiten von Invesco und HANetf in Chrome gesperrt sind oder vor dem Fonds Land und Zustimmung
 * verlangen; umgangen oder zugestimmt wurde nichts. Keine Unterzeile (Base44 hat keine, Elias SEO99-18).
 * Platz 5 (HSBC, IE000X9FTI22): FOTO fehlt, https://www.assetmanagement.hsbc.de/ (Fondsseite, ISIN IE000X9FTI22); justETF zeigt dort
 * für Deutschland den Hinweis zur Vertriebszulassung (Beleg: ~/.claude/handoffs/seo99-setup/fund-hsbc-etf-vertrieb.md).
 */
const ANBIETER_BILD: Record<string, { datei: string; quelle: string }> = {
  IE00B27YCN58: { datei: "ishares-msci-world-islamic", quelle: "iShares" },
  IE000UOXRAM8: { datei: "invesco-dow-jones-islamic", quelle: "justETF" },
  IE00B296QM64: { datei: "ishares-msci-usa-islamic", quelle: "iShares" },
  IE00B27YCP72: { datei: "ishares-msci-em-islamic", quelle: "iShares" },
  // IE000X9FTI22: FOTO: https://www.assetmanagement.hsbc.de/ (noch nicht aufgenommen, siehe oben)
  IE000LFC57H7: { datei: "invesco-msci-acwi-islamic", quelle: "justETF" },
  IE00BMYMHS24: { datei: "hanetf-saturna-al-kawthar", quelle: "justETF" },
  IE000929U2U9: { datei: "ishares-usd-sukuk", quelle: "iShares" },
};
const fotoVon = (e: EtfEintrag): EintragFoto | null => {
  const b = ANBIETER_BILD[e.isin];
  return b ? { src: `/blog/halal-etf/${b.datei}.jpg`, alt: `Bildschirmfoto der Seite des ${e.name} auf ${b.quelle}`, breite: 1280, hoehe: 720 } : null;
};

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
        absaetze: [e.absaetze[0], e.absaetze[1]],
        punkte: [
          `Einen Sparplan darauf bieten ${spar} Depots, so viele wie bei keinem anderen ETF hier.`,
          "Er schüttet zweimal im Jahr aus.",
          "Ein eigenes Gremium bei iShares prüft ihn, den kleinen unreinen Anteil spendet der Fonds selbst.",
        ],
      };
    case 2:
      return {
        absaetze: [e.absaetze[0], "Er schüttet nicht aus. Gewinne bleiben im Fonds und arbeiten weiter, du musst nichts selbst neu anlegen."],
        punkte: [
          `Mit ${pos} Aktien hält er mehr als jeder andere ETF der Liste.`,
          `Mit ${gr} ist er der zweitgrößte Fonds der Liste, am Markt seit ${seit}.`,
          sparSatz,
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
          "Trade Republic führt ihn als einzigen ETF dieser Liste nicht.",
          "Zusammen mit Platz 6 ist er am seltensten zu haben.",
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
          `Der volle Name ist ${e.name}. Dieser ETF ist aktiv. Ein Fondsmanagement wählt die Firmen selbst aus, statt einem Index zu folgen. Gehandelt wird er trotzdem an der Börse wie jeder ETF.`,
          `Das hat seinen Preis. Mit ${gr} ist er außerdem der kleinste Fonds der Liste.`,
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
          groesseSeit,
          sparSatz,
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
  const nimm = (platz: number, rest: string) => `Nimm Platz ${platz}, den ${anbieterName(platzVon(platz))}, ${rest}`;
  const kostenOhneTeuersten = `${zahlDe(Math.round(Math.min(...ohneTeuersten.map(kosten)) * 100))} bis ${euro(Math.max(...ohneTeuersten.map(kosten)) * 100)}`;
  const nachGroesse = [...etfListe].sort((x, y) => y.groesseMio - x.groesseMio);
  const links = "underline decoration-primary/40 underline-offset-4 hover:decoration-primary";

  return (
    <main className="bg-background">
      <Seo title={TITEL} description={META} path={PFAD} image={`${SITE}${TITELBILD}`} jsonLd={graph()} />
      <Base44Seite
        kopf={
          <Base44Kopf
            titel={TITEL}
            bild={<Base44Titelbild alt="Titelbild zum Thema Halal ETFs" />}
            veroeffentlicht={VEROEFFENTLICHT}
            aktualisiert={AKTUALISIERT}
            url={URL_VOLL}
          />
        }
        inhalt={<Base44Inhalt eintraege={INHALT} karte={{ titel: "Die Top 3 Depots für Muslime", knopfText: "Zu den Top 3" }} />}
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
              <Link to={TOP3_ZIEL} className={links}>
                Zu den Top 3 →
              </Link>
            </strong>{" "}
            <WerbungEtikett />
          </p>
          <p>Jeder legt gerade Geld an, auch mit nur 100 € im Monat. Die Frage ist, in welchen Halal ETF.</p>
          <p>
            {startwert ? (
              <>
                Hättest du vor fünf Jahren mit 100 € im Monat im {PLATZ_EINS.name} angefangen, wären aus {euro(startwert.eingezahlt)} heute{" "}
                {euro(startwert.wert)} geworden.{" "}
              </>
            ) : null}
            Hier sind alle acht, die du in Deutschland kaufen kannst, mit Kosten in Euro und den Depots, die sie führen.
          </p>
          <p>
            Mehr dazu: <TL to="/blog/sind-aktien-haram">Sind Aktien halal?</TL> und <TL to="/blog/ertraege-reinigen">Erträge reinigen</TL>.
          </p>
          <p>
            <strong>
              Neben dem ETF zählt das Depot. Welches deinen ETF als Sparplan führt, zeigt dir <TL to="/vergleich/depot">{ANKER_VERGLEICH["/vergleich/depot"]}</TL>.
            </strong>{" "}
            <WerbungEtikett />
          </p>
        </Fliesstext>

        {/* Der eine Aufruf im Text, Fassung C3 (B9, Elias SEO99-16: „Die Top 3 Depots für Muslime aus 70 gut“): Ziel ist die Top-3-Seite. */}
        <Base44Aufruf
          titel={`Die Top 3 Depots für Muslime aus ${depotAnzeige.length}`}
          knopfText="Zeig mir die Top 3 Depots für Muslime"
        />

        <section>
          <H2 id={H.verglichen.id}>{H.verglichen.text}</H2>
          <Fliesstext>
            <p>
              Verglichen habe ich, was du beim Kauf wirklich merkst: die Kosten im Jahr in Prozent und in Euro bei 10.000 €, die Größe des Fonds und die
              Zahl der Aktien darin. Dazu kommt, bei wie vielen von {depots} Depots du den ETF kaufen kannst.
            </p>
            <p>
              Die acht ETFs hier kaufen nur, was eine Shariah-Prüfung besteht. Wie ich prüfe, steht in der <TL to="/vergleiche/methodik">Methodik</TL>.
            </p>
            <p>
              Die Rendite entscheidet nicht über den Platz. Vergangene Rendite ist kein Versprechen für die Zukunft. Darum steht sie getrennt von der Liste,
              in einer eigenen Tabelle weiter unten.
            </p>
          </Fliesstext>
        </section>

        <section>
          <H2 id={H.kurz.id}>{H.kurz.text}</H2>
          <Fliesstext>
            <p>
              Acht Halal ETFs, alle in Deutschland zu kaufen. Der bekannteste ist der {PLATZ_EINS.name}, seit {anlageVon(PLATZ_EINS.isin).auflage?.slice(-4)} am
              Markt und bei {PLATZ_EINS_KAUFBAR} Depots zu haben. Sie kosten {zahlDe(kostenMin * 100)} bis {euro(kostenMax * 100)} im Jahr bei 10.000 €, dazu
              kommen nur die Gebühren deines Depots, bei vielen 0&nbsp;€.
            </p>
            <p>
              Banken und Versicherungen fliegen raus. Ein normaler ETF wie der MSCI World kauft sie mit. Ein Halal ETF lässt sie weg, ebenso Firmen mit zu
              vielen Schulden auf Zinsen.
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
          <div className="[&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]">
            <RuhigeTabelle
              merkmalTitel="Name"
              beschriftung="Die acht Halal ETFs mit Kosten, Größe und wofür sie passen"
              spalten={["Passt zu", "Kosten", "Größe"]}
              zeilen={etfListe.map((e) => ({
                schluessel: e.isin,
                merkmal: (
                  <a href={`#${anker(e)}`} className="block hover:text-primary">
                    {anbieterName(e)}
                  </a>
                ),
                werte: [gross(e.amBestenFuer), `${anlageVon(e.isin).kostenLabel} · ${kostenEuro(e)}`, groesseKurz(e.groesseMio)],
              }))}
              quelle="*Die Kosten gelten im Jahr, in Prozent und in Euro bei 10.000 €."
            />
          </div>
        </section>

        <section>
          <H2 id={H.liste.id}>{H.liste.text}</H2>
          <Base44Liste namen={etfListe.map((e) => ({ id: anker(e), text: anbieterName(e) }))} />
          {etfListe.map((e) => (
            <EintragBlock key={e.isin} e={e} />
          ))}
        </section>

        <section>
          <H2 id={H.weitere.id}>{H.weitere.text}</H2>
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
          <H2 id={H.welcher.id}>{H.welcher.text}</H2>
          <Fliesstext>
            <p>Für die meisten reicht ein einziger ETF. Welcher das ist, hängt davon ab, wie du anlegst und was drin sein soll.</p>
          </Fliesstext>
          <Fliesstext>
            <p>
              {nimm(1, "wenn du mit einem Sparplan anfängst.")} Achte auf den Sparplan bei deinem Depot.{" "}
              {nimm(2, "wenn Gewinne im Fonds bleiben sollen.")} Er ist thesaurierend, also ohne Ausschüttung.
            </p>
            <p>
              {nimm(5, "wenn du einmal anlegst und nichts ausgeschüttet haben willst.")}{" "}
              {nimm(7, "wenn du einem Fondsmanagement mehr vertraust als einem Index.")}
            </p>
            <p>
              {nimm(6, "wenn du die ganze Welt in einem ETF willst und mit wenig Geschichte leben kannst.")}{" "}
              {nimm(3, "wenn du gezielt auf die USA setzen willst.")}
            </p>
            <p>
              {nimm(4, "wenn du Schwellenländer dazu willst, nur als kleinen Teil neben Platz 1.")}{" "}
              {nimm(8, "wenn ein Teil nicht in Aktien liegen soll.")} Der Kurs des Dollars wirkt mit.
            </p>
            <p>
              Die Rendite über 1, 3 und 5 Jahre steht in der Tabelle darunter. Am meisten gebracht hat in 1 und in 3 Jahren Platz {rendite1.platz}, mit{" "}
              {rendite1.rendite1J} und {rendite3.rendite3J}. Genau dieser ETF lag 2024 bei minus 2,06 %. Über 5 Jahre liegt Platz {rendite5.platz} vorn, mit{" "}
              {rendite5.rendite5J}.
            </p>
          </Fliesstext>
          <div
            id={H.rendite.id}
            className="scroll-mt-24 [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]"
          >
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

        <section>
          <H2 id={H.ausmacht.id}>{H.ausmacht.text}</H2>
          <H3 id={H.merkmale.id}>{H.merkmale.text}</H3>
          {/* Wie „Key qualities to look for“ bei Base44: fette Punkte. Die Sätze stammen aus den kleinen Abschnitten des Beitrags davor. */}
          <Fliesstext>
            <ul>
              <li>
                <strong>Kosten:</strong> Am teuersten ist Platz {teuerster.platz} mit {kostenEuro(teuerster)} im Jahr. Er ist aktiv, ein Fondsmanagement wählt
                die Firmen selbst aus. Die anderen folgen meist einem Index, also einer festen Firmenliste, und kosten {kostenOhneTeuersten} im Jahr.
              </li>
              <li>
                <strong>Größe:</strong> Mit {groesseKurz(nachGroesse[0].groesseMio)} ist Platz {nachGroesse[0].platz} der größte Fonds der Liste, Platz{" "}
                {nachGroesse[nachGroesse.length - 1].platz} mit {groesseKurz(nachGroesse[nachGroesse.length - 1].groesseMio)} der kleinste.
              </li>
              <li>
                <strong>Zahl der Aktien:</strong> Platz {meistePositionen.platz} hält {zahlDe(meistePositionen.positionen)} Aktien, mehr als jeder andere ETF der
                Liste, Platz {minPositionen.platz} nur {zahlDe(minPositionen.positionen)}. Beim Sukuk-ETF auf Platz {sukuk.platz} stehen statt Aktien{" "}
                {zahlDe(sukuk.positionen)} Sukuk in der Tabelle.
              </li>
              <li>
                <strong>Sparplan:</strong> Platz 1 läuft bei {PLATZ_EINS_SPARPLAN} Depots als Sparplan, bei keinem anderen ETF hier so oft.
              </li>
              <li>
                <strong>Schwellenländer:</strong> Willst du mehr als Firmen aus Industrieländern, schau auf Platz 4 und Platz 6. Beide nehmen Schwellenländer
                mit auf, Platz 4 nur sie, Platz 6 zusammen mit den Industrieländern.
              </li>
              <li>
                <strong>ETF oder Fonds:</strong> Ein Halal Fonds wird meist aktiv gemanagt, ein Team wählt die Firmen aus. Ein aktiver Shariah-Fonds aus unserer
                Datenbank kostet 1,81 % im Jahr, bei 10.000 € also 181 €. Platz 1 kostet {kostenEuro(PLATZ_EINS)}. Kaufst du so einen Fonds direkt bei der
                Fondsgesellschaft, zahlst du beim Kauf einmal 5,54 % dazu.
              </li>
              <li>
                <strong>Kein Nachhaltigkeitsfonds:</strong> Nachhaltige Fonds (ESG) lassen oft Waffen und Tabak weg, Banken und Versicherungen haben sie aber
                häufig drin.
              </li>
              <li>
                <strong>Verlust möglich:</strong> Ein Halal ETF ist nicht sicher. Halal heißt erlaubt. Er schwankt wie jeder Aktienfonds, ein Verlust ist
                jederzeit möglich.
              </li>
              <li>
                <strong>Wo du kaufen kannst:</strong> Für die acht ETFs habe ich bei {depots} Depots nachgesehen.{" "}
                {alleAcht.length > 0
                  ? `Alle acht gibt es bei ${zahlWort(alleAcht.length)} Depots: ${aufzaehlung(alleAcht)}.`
                  : "Kein Depot führt alle acht."}{" "}
                Trade Republic führt {tradeRepublicZahl} von {etfListe.length}, es fehlt der {ohneTradeRepublic.join(", ")}. Am seltensten zu haben{" "}
                {seltenste.length > 1
                  ? `sind ${aufzaehlung(seltenste.map((e) => `Platz ${e.platz}`))}, mit je ${wenigsteDepots} Depots`
                  : `ist Platz ${seltenste[0].platz}, mit ${wenigsteDepots} Depots`}
                . Platz 1 bekommst du bei {PLATZ_EINS_KAUFBAR}.
              </li>
              <li>
                <strong>Das Depot:</strong> Neben dem ETF zählt das Depot. Es sollte deinen ETF als Sparplan führen. Schau auch, ob es dir Zinsen aufs Guthaben
                zahlt. Viele Depots zahlen Zinsen auf das Geld, das dort liegt. Traders Place und Scalable zahlen 0 %, Smartbroker+ zahlt Zinsen nur auf ein
                eigenes Zinskonto. Unter <TL to="/vergleich/depot">{ANKER_VERGLEICH["/vergleich/depot"]}</TL> siehst du je Depot, welche Halal ETFs es hat und
                wie es mit Zinsen umgeht. <WerbungEtikett />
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

        <section>
          <H2 id={H.fragen.id}>{H.fragen.text}</H2>
          <FragenOffen fragen={FRAGEN} />
        </section>
      </Base44Seite>
    </main>
  );
};

export default HalalEtf;
