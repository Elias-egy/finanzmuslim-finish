import { Fragment, type ReactNode } from "react";
import { Link } from "react-router-dom";
import Seo from "@/components/Seo";
import { BIO, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE } from "@/components/blog/bausteine";
import { Fliesstext, FragenOffen, H2, H3, RuhigeTabelle, brotkrumenSchema, faqSchema, type Frage } from "@/components/blog/bausteine2";
import {
  Base44Aufruf,
  Base44AufrufRechts,
  Base44Eintrag,
  Base44Inhalt,
  Base44Kopf,
  Base44Link,
  Base44Liste,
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
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { giroAnzahl, giroOhneZinsen, giroReihe, giroTop3, kontofuehrung } from "@/data/giroRatgeber";
import { fotoDa } from "@/lib/blogFotos";
import { TOP3_ZIEL_KONTO } from "@/config/top3Ziel";

/**
 * „Bestes Bankkonto für Muslime 2026: der komplette Überblick“ (vor Runde 4: „KT Bank und 6 weitere im Überblick“), Bau SEO100 am 03.12.2026, Runde 2 am selben Tag: die zweite Bestenliste
 * eins zu eins nach base44.com/guides/best-ai-website-builders (Prüfliste B1 bis B24 in ~/.claude/handoffs/seo100-setup/pruefliste-bestenliste-base44.md),
 * gleicher Aufbau und gleiche Bausteine wie /blog/halal-etf (bestenlisteBase44.tsx). Oberste Regel (Elias SEO99-18): „Entweder machst du
 * die da nach dem Beispiel oder gar nicht. Mach keine eigenen Sachen.“ Was Base44 an einer Stelle nicht hat, hat der Beitrag dort nicht.
 *
 * Runde 2 (Elias SEO100-06): Titel „Bestes Bankkonto für Muslime“ statt „Islamische Bank in Deutschland“, Adresse /blog/bestes-bankkonto-fuer-muslime
 * („Man darf nicht die anderen als islamische Bank bezeichnen. Es gibt nur eine islamische Bank“: nur die KT Bank heißt hier islamische Bank,
 * die sechs anderen heißen Konten). Fotos: Trade Republic wie im Versus (Elias' Foto), Norisbank eine Seite ohne Zins-Werbung. Alle Aufrufe blau
 * (R6), Text kürzer (R9).
 * Runde 3 (Elias SEO100-09, SEO101-01, 03.12.2026): kein Etikett „Werbung“ mehr (ein Hinweis unten über den Fragen), Google-Kasten oben,
 * Aufrufe mit wechselnden Titeln und Knöpfen in Girokonto-Wörtern, Platz-Ziffern ohne Kreis, Foto der Consorsbank, sobald die Datei da ist.
 * Das Titelbild bleibt, wie es war (Elias: nur Versus und Halal ETF bekommen das Podest).
 *
 * Text und Quellen: ~/.claude/handoffs/seo100-setup/text-islamische-bank.md (Quellen-Spalte dort). Entscheidungen der Hauptsitzung gehen dem Text
 * vor: An Stelle 01 die KT Bank (die einzige Bank im Girokonto-Vergleich mit Islamic-Konto, kein Rang, ihr Platz im
 * Vergleich wird nicht genannt), danach die sechs Konten in der Reihenfolge des Girokonto-Vergleichs; Liste und Tabelle gleich geordnet.
 * Halal-Sätze stehen nicht an den Banken: Es steht nur, was die Bank oder unsere Daten zu Zinsen, Dispo und Karte sagen.
 * Runde 4 (Elias SEO102-02, 03.12.2026, B1 bis B4, A1 bis A5): Titel „Bestes Bankkonto für Muslime 2026: der komplette Überblick“ (KT Bank nur im Text), im ganzen Beitrag
 * „Bankkonto“ und nie „Girokonto“ (Elias: „Wenn du schon Bankkonto-Titel benutzt, dann benutzt Bankkonto unten“), die Vergleichstabelle mit fünf Merkmalen (Kontoführung
 * mit Bedingung, Karte, Abheben, Bargeld einzahlen, Apple Pay) statt zwei, aus den Daten, je Konto „liegt in unserem Vergleich auf Platz N“ aus giroReihe, bei der KT Bank
 * mit den Minuspunkten aus den Daten, der frühe Aufruf „Top 3 Bankkonten“ bleibt (gleiches Thema), der Schluss und die Karte rechts führen zur Nr. 1, der Norisbank (Partnerlink aus den Daten).
 */

const PFAD = "/blog/bestes-bankkonto-fuer-muslime";
const URL_VOLL = `${SITE}${PFAD}`;
const GIRO = "/vergleich/girokonto";
/** Linktext zum Vergleich, im Beitrag steht überall „Bankkonto“ (B2). */
const ANKER_BANKKONTO = "Die besten Bankkonten für Muslime im Vergleich";
/** Die Nr. 1 des Vergleichs (Norisbank, aus giroReihe) mit Partnerlink (/out/…) für „Entdecke unsere Nr. 1“ und den Schluss (A4). */
const NR_EINS = giroReihe[0];
const NR_EINS_LOGO = { id: NR_EINS.id, name: NR_EINS.name, domain: NR_EINS.domain };
/** „Ohne Zinsen, ohne Dispo“ am Block der Nr. 1 nur, wenn der Vergleich beides grün führt (zinsfreiAbStart, keinDispoAbStart). */
const NR_EINS_OHNE_ZINS_DISPO = NR_EINS.werte.zinsfreiAbStart === "gut" && NR_EINS.werte.keinDispoAbStart === "gut";
/** Schluss (A3, A4, M2): Knopf mit dem Namen der Nr. 1 aus den Daten. Die Karte rechts wiederholt ihn wie bei Base44 (Runde 5). */
const SCHLUSS = {
  titel: "Ein Bankkonto für Muslime, ohne Zinsen und ohne Dispo",
  // Runde 5 (Elias SEO102-14: „Ich möchte ein Konto ohne Zinsen bei der Norisbank. Das ist zu lang … Ich möchte starten oder so“).
  knopfText: "Ich möchte starten",
  ziel: NR_EINS.link!,
  partner: true,
};
/** Ziel des Selbsttests für das Bankkonto (Check Bankkonto, MATCH_TITEL.konto in bausteine.tsx). */
const MATCH_ZIEL_KONTO = "/check?art=konto";

/** Tabellen in der weißen Karte (R7, Base44: „das Schwarz ist dicker“): Namen in der ersten Spalte fett und dunkel, Unterzeile lesbar. */
const TABELLE_KLASSE =
  "[&_tbody_th]:font-extrabold [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";
const DEPOT = "/vergleich/depot";
/** Linktext zum Depot-Vergleich, wie in den anderen Beiträgen aus ankertexte.ts. */
const ANKER_DEPOT = ANKER_VERGLEICH[DEPOT];

/** Die Top 3 des Girokonto-Vergleichs in dessen Reihenfolge, für die Logos im Block und im Schluss (Ziel ist der Girokonto-Vergleich, nicht die Depot-Top-3). */
const GIRO_LOGOS = giroTop3.map(({ id, name, domain }) => ({ id, name, domain }));

type Konto = { id: string; name: string; foto: EintragFoto | null; datenId: string };

/** Ein Foto greift nur, wenn die Datei unter public/blog liegt (Runde 3, D11); sonst bleibt die Stelle leer, nie ein kaputtes Bild. */
const foto = (src: string, alt: string, breite: number, hoehe: number): EintragFoto | null => (fotoDa(src) ? { src, alt, breite, hoehe } : null);

/** Reihenfolge: KT Bank zuerst, danach die sechs aus dem Girokonto-Vergleich (Hauptsitzung SEO100). Fotos: siehe Kommentar unten. */
const KONTEN: Konto[] = [
  { id: "kt-bank", name: "KT Bank", datenId: "kt-bank-girokonto", foto: foto("/blog/islamische-bank/kt-bank.jpg", "Bildschirmfoto der Startseite der KT Bank", 1456, 818) },
  {
    id: "norisbank",
    name: "Norisbank",
    datenId: "norisbank-top-girokonto",
    foto: foto("/blog/islamische-bank/norisbank-ohne-zins.jpg", "Bildschirmfoto der Seite der Norisbank mit den Bankkonten im Überblick", 1456, 827),
  },
  {
    id: "bbbank",
    name: "BBBank",
    datenId: "bbbank-bettersmart",
    foto: foto("/blog/islamische-bank/bbbank-girokonto.jpg", "Bildschirmfoto der Seite „Unsere Karten“ zum Bankkonto der BBBank", 1280, 720),
  },
  { id: "consorsbank", name: "Consorsbank", datenId: "consorsbank-girokonto", foto: foto("/blog/islamische-bank/consorsbank.jpg", "Bildschirmfoto der Bankkonto-Seite der Consorsbank", 1280, 720) },
  {
    id: "trade-republic",
    name: "Trade Republic",
    datenId: "trade-republic-girokonto",
    foto: foto("/blog/versus/trade-republic-startseite.jpg", "Bildschirmfoto der Startseite von Trade Republic: ein Mann mit Zeitschrift vor einem Weihnachtsbaum", 1600, 816),
  },
  { id: "dkb", name: "DKB", datenId: "dkb-girokonto", foto: foto("/blog/islamische-bank/dkb-girokonto.jpg", "Bildschirmfoto der Bankkonto-Seite der DKB", 1440, 721) },
  {
    id: "revolut",
    name: "Revolut",
    datenId: "revolut-standard",
    foto: foto("/blog/islamische-bank/revolut-girokonto.jpg", "Bildschirmfoto der Bankkonto-Seite von Revolut", 1440, 721),
  },
];
const ANDERE = KONTEN.length - 1;

/**
 * Titel (B1, Elias SEO102-02: „Dieses KT-Bank und 6 weiteren Überblick macht keinen Sinn. Dann lieber Bestes Bankkonto für Muslime. 2026. Der komplette Überblick … Du baust
 * dein KT-Bank in den Text ein“; A1: höchstens drei Zeilen): Hauptwort vorn, Doppelpunkt, die KT Bank steht nur im Text. Title-Tag unter 60 Zeichen, gleich der H1.
 * Durchgang 2 (R5, Elias VG24-05: „Ein Bankkonto für Muslime ohne Zinsen, ohne Dispo … ein bisschen mehr zeigen, wie krass das ist“): der Zusatz heißt „ohne Zinsen,
 * ohne Dispo“ (am Handy zwei Zeilen); die Zahl der geprüften Konten und die Top 3 stehen im Titelbild.
 */
export const TITEL = `${KONTEN.length} beste Konten für Muslime in 2026: der komplette Vergleich`;
/** SEO103 Nacht Schritt 2 (titel-korrektur.tsv, A1): H1 = Karte A1, Title-Tag kürzer, unter 60 Zeichen (56); N ist die Zahl der Konten der Liste. */
export const TITLE_TAG = `Bestes Konto für Muslime 2026: die ${KONTEN.length} besten im Vergleich`;
// 03.12.2026 (SEO103-8, Tor S-META): vorher 139 Zeichen („… Kosten, Karte und Bargeld im ganzen Überblick.“), jetzt 159; hinten „vorn die Norisbank“ aus giroReihe (NR_EINS).
export const META = `Bestes Bankkonto für Muslime: ${KONTEN.length} Bankkonten, die du ohne Zinsen und ohne Dispo nutzen kannst. Kosten, Karte und Bargeld im ganzen Überblick, vorn die ${NR_EINS.name}.`;
const VEROEFFENTLICHT = { text: "03.12.2026", iso: "2026-12-03T09:00:00+01:00" };
const AKTUALISIERT = { text: "04.12.2026", iso: "2026-12-04T09:00:00+01:00" };
const RECHTSHINWEIS =
  "Dieser Beitrag dient zu Bildungszwecken, ist keine Fatwa und keine Bankberatung. Die Reihenfolge folgt unserem Bankkonto-Vergleich. Preise und Bedingungen kann die Bank ändern, maßgeblich sind ihre Angaben.";

const H = {
  verglichen: { id: "so-haben-wir-verglichen", text: "So haben wir verglichen" },
  kurz: { id: "kurz-gesagt", text: `Kurz gesagt: die ${KONTEN.length} Konten ohne Zinsen` },
  tabelle: { id: "vergleichstabelle", text: "Vergleichstabelle" },
  liste: { id: "die-konten-ohne-zinsen", text: `Die ${KONTEN.length} Konten ohne Zinsen` },
  weitere: { id: "weitere-konten-ohne-zinsen", text: "Weitere Konten ohne Zinsen" },
  welches: { id: "welches-konto-passt", text: "Welches Konto passt zu dir?" },
  ausmacht: { id: "was-macht-ein-gutes-konto-aus", text: "Was ein gutes Konto für Muslime ausmacht" },
  merkmale: { id: "worauf-es-ankommt", text: "Worauf es ankommt" },
  was: { id: "was-ist-eine-islamische-bank", text: "Was ist eine islamische Bank?" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zum Bankkonto für Muslime" },
} as const;

/**
 * Inhaltsverzeichnis wie bei Base44 (R5): alle H2, die H3 „Vergleichstabelle“ und „Worauf es ankommt“ und die sieben Einträge (H3 „01. …“).
 */
const INHALT: InhaltEintrag[] = [
  { id: H.verglichen.id, titel: H.verglichen.text },
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.tabelle.id, titel: H.tabelle.text, tief: true },
  { id: H.liste.id, titel: H.liste.text },
  ...KONTEN.map((k, i) => ({ id: k.id, titel: `${String(i + 1).padStart(2, "0")}. ${k.name}`, tief: true })),
  { id: H.weitere.id, titel: H.weitere.text },
  { id: H.welches.id, titel: H.welches.text },
  { id: H.ausmacht.id, titel: H.ausmacht.text },
  { id: H.merkmale.id, titel: H.merkmale.text, tief: true },
  { id: H.was.id, titel: H.was.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

const FRAGEN: Frage[] = [
  {
    frage: "Gibt es eine islamische Bank in Deutschland?",
    antwort: [
      "Ja. Die KT Bank nennt sich die erste Bank in Deutschland, die nach den Grundsätzen des islamischen Bankwesens arbeitet. Sie hat ein Bankkonto für 0 € ohne Zinsen und ohne Dispo.",
      <>
        Daneben kannst du viele normale Bankkonten ohne Zinsen nutzen. Du findest sie unter <TL to={GIRO}>{ANKER_BANKKONTO}</TL>.
      </>,
    ],
  },
  {
    frage: "Ist die KT Bank seriös?",
    antwort: [
      "Die KT Bank AG sitzt in Frankfurt und gehört zur Kuveyt Türk Beteiligungsbank, deren Hauptgesellschafter das Kuwait Finance House ist.",
      // SEO106 K-Korr3: Ethikrat im Wortlaut der Bank (kt-bank.de/ueber-uns/ethikrat/, 05.12.2026); „Die Gutachten dazu stehen auf ihrer Seite.“ gestrichen,
      // die Zertifikat-Liste der Bank nennt kein eigenes Dokument für das GiroKonto (belege/kt-bank-erfahrungen.md Nr. 8).
      "Laut Bank überprüft und überwacht ihr Ethikrat aus Islamgelehrten, ob sie die Grundsätze des islamischen Bankwesens einhält.",
    ],
  },
  {
    frage: "Kann ich die KT Bank als Hauptkonto nutzen?",
    antwort: [
      "Ja, aber mit Einschränkungen im Alltag. Bargeld einzahlen geht nicht, Geld kommt nur per Überweisung aufs Konto. Die Karte kostet 30 € im Jahr.",
      "Die KT Bank schreibt selbst, dass du ihr Konto kostenlos als Zweitkonto führen kannst.",
    ],
  },
  {
    frage: "Muss ich das Tagesgeld nutzen, das mit dem Konto kommt?",
    antwort: [
      "Nein. Manche Banken legen mit dem Bankkonto ein Tagesgeld an, etwa die Norisbank.",
      "Zinsen gibt es nur auf Geld, das du dort einzahlst. Zahl dort nichts ein.",
    ],
  },
  {
    frage: "Gibt es bei der KT Bank eine Finanzierung ohne Zinsen?",
    antwort: [
      "Die KT Bank bietet Finanzierungen für Haus, Auto und Konsum an, nach eigener Angabe über Kauf und Weiterverkauf statt über Zinsen.",
      "So beschreibt es die Bank auf ihrer Seite zum Islamic Banking. Ein Urteil dazu gebe ich hier nicht ab.",
    ],
  },
  {
    frage: "Wo lege ich Geld an, wenn das Konto keine Zinsen bringt?",
    antwort: [
      <>
        Dein Bankkonto ist zum Bezahlen da. Vermehren kannst du dein Geld zum Beispiel mit einem <TL to="/blog/halal-etf">Halal ETF</TL> in einem Depot.
        Ersparnisse in Gold findest du unter <TL to="/blog/halal-gold-kaufen">Gold kaufen halal</TL>.
      </>,
      <>
        Welches Depot zu dir passt, zeigt dir <TL to={DEPOT}>{ANKER_DEPOT}</TL>.
      </>,
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Schema als ein @graph                                               */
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
      inLanguage: "de-DE",
    },
    {
      "@type": "ItemList",
      "@id": `${URL_VOLL}#liste`,
      name: "Bankkonten für Muslime 2026: KT Bank und Konten ohne Zinsen",
      numberOfItems: KONTEN.length,
      // Nacharbeit N13: Die KT Bank steht an Stelle 01, ohne dass das ein Rang ist; die Liste ist darum nicht als Rangliste ausgezeichnet.
      itemListOrder: "https://schema.org/ItemListUnordered",
      itemListElement: KONTEN.map((k, i) => ({ "@type": "ListItem", position: i + 1, name: k.name, url: `${URL_VOLL}#${k.id}` })),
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
      knowsAbout: ["Halal Investieren", "Islamic Finance", "Islamic Banking", "Bankkonto", "Riba"],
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
/* Einträge                                                            */
/* ------------------------------------------------------------------ */

/**
 * Echte Bildschirmfotos, unverändert, nichts bearbeitet, keine Unterzeile (Base44 hat keine, Elias SEO99-18). Wo die Startseite der Bank mit
 * Zinsen oder Krediten wirbt (BBBank, DKB, Revolut), steht die Girokonto-Seite der Bank (Elias' Chrome am 03.12.2026, 1440 × 721, kein
 * Cookie-Banner sichtbar). Runde 2 (Elias SEO100-06): Trade Republic „nimm lieber das, was ich hatte, … das mit Brad Pitt“, also dasselbe Foto
 * wie im Versus (public/blog/versus/trade-republic-startseite.jpg, 1600 × 816); Norisbank „nicht das mit Zinsen nehmen“: die Seite „Girokonten im
 * Überblick“ (norisbank.de/girokonto/privatkunden.html, Elias' Chrome am 03.12.2026, 1456 × 827, Cookies keine Frage), die ohne Zins-Werbung
 * beginnt. KT Bank: Startseite (02.12.2026, 1456 × 818, Cookies nur notwendige).
 * BBBank (Nacharbeit N15, Prüfer: das alte Foto zeigte „Tagesgeld inklusive“): die Seite „Unsere Karten“ zum Girokonto (bbbank.de/privatkunden/girokonto/karten.html),
 * Elias' Chrome am 03.12.2026, ohne Zins-, Tagesgeld- oder Kredit-Werbung im Bild, links angeschnitten auf 16 : 9 (1280 × 720).
 * Consorsbank: Runde 3 (D11) erwartet public/blog/islamische-bank/consorsbank.jpg (legt ein zweiter Helfer ab); der Eintrag zeigt es nur, wenn die Datei da ist.
 */
type EintragsText = { absaetze: ReactNode[]; passtZu: string; punkte: string[]; kosten: string };

/**
 * KT Bank aus den Vergleichsdaten (Nacharbeit N13, Prüfer: die Euronet-Zahl hatte keine Datenquelle, das Warum „meist nur ein Zweitkonto“ fehlte): Abheben im
 * Ausland so, wie es dort steht (`abhebungen`, `auslandAbheben` im Euro-Raum, `auslandFremdAbheben`), das Warum nur aus dem, was die Daten belegen
 * (`applePay`, `bargeldEinzahlen`; `appAndroid` seit SEO106 K-Korr3 nicht mehr, die Sterne sind veraltet).
 */
const kt = girokontoAnzeige.find((a) => a.id === "kt-bank-girokonto");
const ktWert = (feld: string) => String(kt?.werte[feld] ?? "").replace(/\s?€/g, "\u00a0€");
const ktAbheben = kt
  ? `${ktWert("abhebungen")} kostenlose Abhebungen im Monat, im Euro-Raum ${ktWert("auslandAbheben")}, in Fremdwährung ${ktWert("auslandFremdAbheben").replace(" + ", " plus ")}`
  : "";
/** Platz des Kontos in unserem Vergleich, aus `giroReihe` (B4); 0, wenn das Konto dort nicht steht. */
const platzIm = (k: Konto) => giroReihe.findIndex((a) => a.id === k.datenId) + 1;
const SATZ_PLATZ = (k: Konto, wer = k.name) => `${wer} liegt in unserem Vergleich auf Platz ${platzIm(k)} von ${giroAnzahl}.`;
const kontoVon = (id: string) => KONTEN.find((k) => k.id === id)!;

/**
 * KT Bank, Pluspunkt und Minuspunkte (B4, Elias SEO102-02: „KT-Bank steht im Vergleich auf Platz … und dann auch direkt immer die Negativpunkte auch sagen. Hat zwar das und das,
 * aber … taugt für viele Muslime nicht als Hauptkonto“): nur aus den Daten (`kontofuehrung`, `keinDispoAbStart`, `applePay`, `bargeldEinzahlen`). Sagen die Daten ein
 * Minus nicht, steht es nicht da.
 */
const ktPlus = kt && kt.werte.kontofuehrung === "0 €" && kt.werte.keinDispoAbStart === "gut" ? "Das Bankkonto kostet 0 €, ohne Mindesteingang und ohne Dispo." : "";
const ktMinusTeile = [
  kt?.werte.applePay === false ? "kein Apple Pay" : "",
  kt?.werte.bargeldEinzahlen === "nicht möglich" ? "Bargeld einzahlen geht nicht" : "",
  // SEO106 K-Korr3: die App-Sterne (Finanzfluss 09/2026) sind veraltet, die Bank hat seit 05.11.2026 eine neue App (belege/kt-bank-erfahrungen.md Nr. 27); erst nach neuem Lesen im Store wieder.
].filter(Boolean);
const ktMinus =
  ktMinusTeile.length > 0
    ? `Minus: ${ktMinusTeile.join(", ")}. Darum taugt sie für viele nicht als Hauptkonto, wohl aber als Zweitkonto.`
    : "";

const TEXTE: Record<string, EintragsText> = {
  "kt-bank": {
    absaetze: [
      `${SATZ_PLATZ(kontoVon("kt-bank"), "Die KT Bank")} ${ktPlus}`.trim(),
      ktMinus,
      // SEO106 K-Korr3: „verzichtet … auf Zinsen“ und „ihre Produkte prüft ein Ethikrat“ auf den Wortlaut der Bank zurückgeführt (kt-bank.de/ueber-uns/islamic-banking/
      // „konsequenter Verzicht auf verzinslichen Geldverleih“; kt-bank.de/ueber-uns/ethikrat/ „Das überprüft und überwacht der Ethikrat“, „erfahrene Islamgelehrte“, 05.12.2026).
      "Die KT Bank verzichtet nach eigener Angabe auf verzinslichen Geldverleih. Bei uns ist ihr Konto als Islamic-Konto gekennzeichnet.",
      "Laut Bank überprüft und überwacht ihr Ethikrat aus Islamgelehrten, ob sie die Grundsätze des islamischen Bankwesens einhält.",
    ].filter(Boolean),
    passtZu: "dir, wenn dein Geld bei einer islamischen Bank liegen soll, meist als Zweitkonto.",
    punkte: [
      "Islamic-Konto: keine Zinsen und kein Dispo",
      // SEO106 K-Korr3: „Virtuelle Mastercard 0 €“ ohne Anbieter-Beleg; die Bank nennt 30 € im Jahr (FAQ Mastercard), die Vergleichsdaten 2,50 € im Monat.
      "Mastercard 30 € im Jahr",
      ktAbheben || "3 Abhebungen im Monat",
    ],
    kosten: "0 € im Monat für das Konto, die Mastercard als Karte 30 € im Jahr.",
  },
  norisbank: {
    absaetze: [
      <>
        Die <Base44Link href={NR_EINS.link ?? GIRO} partner={!!NR_EINS.link}>Norisbank{NR_EINS.link ? "*" : ""}</Base44Link> liegt in unserem Vergleich auf Platz {platzIm(kontoVon("norisbank"))} von{" "}
        {giroAnzahl} und ist damit unsere Nr. 1.
      </>,
      "Das Konto selbst zahlt keine Zinsen, und nach der Eröffnung wird dir kein Dispo eingeräumt.",
      "Mit dem Konto legt die Bank ein Top-Zinskonto an, ein eigenes Tagesgeld. Zinsen gibt es nur dort. Zahl dort nichts ein, dann bleibt es leer.",
    ],
    passtZu: "deinem Hauptkonto mit Gehalt, auch wenn du Bargeld einzahlen willst.",
    punkte: ["Girocard und Mastercard Debitkarte kosten 0 €", "Bargeld abheben ohne Grenze kostenlos", "Apple Pay oder Google Pay, im Ausland kosten Abheben und Bezahlen nichts"],
    kosten: "0 € im Monat bei 500 € Geldeingang oder unter 30 Jahren, andernfalls 3,90 €.",
  },
  bbbank: {
    absaetze: [
      SATZ_PLATZ(kontoVon("bbbank"), "Die BBBank"),
      "Beim BetterSmart Konto der BBBank wird dein Guthaben nicht verzinst. Einstellen musst du dafür nichts. Einen Dispo räumt dir die BBBank nach der Eröffnung nicht ein.",
      "Die BBBank hat Filialen. Dort zahlst du Bargeld kostenlos ein, an anderer Stelle nicht.",
    ],
    passtZu: "dir, wenn du eine Filiale in der Nähe willst.",
    punkte: ["Girocard und Visa Debitkarte kosten 0 €", "Bargeld abheben ohne Grenze kostenlos", "Apple Pay oder Google Pay, im Ausland kosten Abheben und Bezahlen nichts"],
    kosten: "0 € im Monat unter 30 oder bei 1.000 € Geldeingang, jeweils mit e-Postfach, andernfalls 4,95 €.",
  },
  consorsbank: {
    absaetze: [
      SATZ_PLATZ(kontoVon("consorsbank"), "Die Consorsbank"),
      "Die Consorsbank verzinst das Guthaben auf dem Bankkonto nicht. Einstellen musst du dafür nichts. Einen Dispo bekommst du nach der Eröffnung nicht.",
      "Bargeld einzahlen geht nicht, abheben dafür ohne Grenze.",
    ],
    passtZu: "dir, wenn du unter 31 bist oder 700 € Geldeingang im Monat hast.",
    punkte: ["Girocard und Visa Debitkarte kosten 0 €", "Bargeld abheben ohne Grenze kostenlos", "Apple Pay oder Google Pay, im Ausland kosten Abheben und Bezahlen nichts"],
    kosten: "0 € im Monat bei 700 € Geldeingang oder unter 31, andernfalls 4 €.",
  },
  "trade-republic": {
    absaetze: [
      SATZ_PLATZ(kontoVon("trade-republic")),
      "Trade Republic zahlt Zinsen auf dein Cash erst, wenn du die Zinsfunktion in der App einschaltest. Lass sie aus. Einen Dispo gibt es bei Trade Republic gar nicht.",
      <>
        Eine Girocard gibt es nicht, du zahlst mit der Visa Debitkarte. Wer ein Depot sucht, findet hier die{" "}
        <TL to="/blog/trade-republic-alternative">Trade Republic Alternative</TL> und den Vergleich{" "}
        <TL to="/blog/scalable-capital-vs-trade-republic">Scalable Capital vs Trade Republic</TL>.
      </>,
    ],
    passtZu: "dir, wenn das Konto ohne jede Bedingung 0 € kosten soll.",
    punkte: ["Visa Debitkarte für 0 €, keine Girocard", "Bargeld abheben ohne Grenze kostenlos", "Apple Pay oder Google Pay, Bargeld einzahlen nicht möglich"],
    kosten: "0 € im Monat, ohne Bedingung.",
  },
  dkb: {
    absaetze: [
      SATZ_PLATZ(kontoVon("dkb"), "Die DKB"),
      "Dein Guthaben auf dem DKB-Konto hat 0 % Zinsen. Du musst nichts einstellen. Das Konto startet als reines Guthabenkonto, einen Dispo kannst du laut DKB im Moment gar nicht beantragen.",
      "Bargeld zahlst du gegen 1,5 % im Shop ein.",
    ],
    passtZu: "dir, wenn du mit der Visa Debitkarte zahlst und keine Girocard brauchst.",
    punkte: ["Visa Debitkarte 0 €, Girocard 0,99 € im Monat", "Bargeld abheben ohne Grenze kostenlos", "Apple Pay oder Google Pay, im Ausland kosten Abheben und Bezahlen nichts"],
    kosten: "0 € im Monat bei 700 € Geldeingang oder unter 28, andernfalls 4,50 €.",
  },
  revolut: {
    absaetze: [
      SATZ_PLATZ(kontoVon("revolut")),
      "Auf dein Guthaben im Hauptkonto zahlt Revolut keine Zinsen. Zinsen gibt es nur im Tagesgeldkonto: Zahl dort nichts ein. Einen Dispo bietet Revolut in Deutschland nicht an. Bargeld einzahlen geht nicht.",
    ],
    passtZu: "dir, wenn du alles in der App erledigst.",
    punkte: ["Mastercard Debitkarte für 0 €, keine Girocard", "5 kostenlose Abhebungen im Monat, bis 200 €", "Apple Pay oder Google Pay, im Ausland kosten Abheben und Bezahlen nichts"],
    kosten: "0 € im Monat, ohne Bedingung.",
  },
};

/** „Passt zu“ in der Liste „Kurz gesagt“: dieselbe Zeile wie im Eintrag, mit „passt zu“ davor. */
const KURZ: Record<string, string> = {
  "kt-bank": "passt zu dir, wenn dein Geld bei einer islamischen Bank liegen soll, meist als Zweitkonto",
  norisbank: "passt zu deinem Hauptkonto mit Gehalt, auch wenn du Bargeld einzahlen willst",
  bbbank: "passt zu dir, wenn du eine Filiale in der Nähe willst",
  consorsbank: "passt zu dir, wenn du unter 31 bist oder 700 € Geldeingang im Monat hast",
  "trade-republic": "passt zu dir, wenn das Konto ohne jede Bedingung 0 € kosten soll",
  dkb: "passt zu dir, wenn du mit der Visa Debitkarte zahlst und keine Girocard brauchst",
  revolut: "passt zu dir, wenn du alles in der App erledigst",
};

/**
 * Vergleichstabelle (B3, Elias SEO102-02: „Warum sind da nur 2 Vergleiche? Die anderen haben doch teilweise auch größere Vergleiche, die man einfach dann auf dem Handy swipen kann“):
 * fünf Merkmale nach der Prüfliste (Kosten mit Bedingung, Karte, Bargeld abheben, Bargeld einzahlen, Apple oder Google Pay), jede Zelle aus den Vergleichsdaten
 * (`girokontoAnzeige`) gebildet. Nur „Bargeld einzahlen“ steht in kurzen Worten (die Daten haben dort lange Sätze); Test: „nicht möglich“ stammt aus den Daten.
 */
const EINZAHLEN_KURZ: Record<string, string> = {
  "kt-bank": "nicht möglich, nur per Überweisung",
  norisbank: "kostenlos an Automaten der Deutschen Bank",
  bbbank: "kostenlos in BBBank-Filialen",
  consorsbank: "nicht möglich",
  "trade-republic": "nicht möglich",
  dkb: "1,5 % per Cash im Shop",
  revolut: "nicht möglich",
};
const geld = (w: unknown) => String(w ?? "").replace(/\s?€/g, "\u00a0€");
const tabellenZeile = (k: Konto) => {
  const a = girokontoAnzeige.find((x) => x.id === k.datenId);
  if (!a) throw new Error(`${k.datenId} fehlt im Bankkonto-Vergleich`);
  const girocard = /^\d/.test(String(a.werte.girocard)) ? `Girocard ${geld(a.werte.girocard)}` : "";
  const debit = /^(\w+),\s*(.+)$/.exec(String(a.werte.debitkarte ?? ""));
  const marke = debit ? debit[1].replace(/^VISA$/, "Visa") : "";
  const debitText = debit ? `${marke} ${geld(debit[2])}` : "";
  const abheben = String(a.werte.abhebungen ?? "");
  return {
    kosten: geld(kontofuehrung(a)),
    karte: [girocard, debitText].filter(Boolean).join(", "),
    abheben: /^Unbegrenzt$/i.test(abheben) ? "unbegrenzt" : (/^(\d+) \(max\. ([\d.]+)\s?€\)$/.exec(abheben) ? abheben.replace(/^(\d+) \(max\. ([\d.]+)\s?€\)$/, "$1 im Monat, bis $2\u00a0€") : `${abheben} im Monat`),
    einzahlen: EINZAHLEN_KURZ[k.id],
    pay: a.werte.applePay === true ? "ja" : "nein",
  };
};

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const BestesBankkontoFuerMuslime = () => {
  const links = "underline decoration-primary/40 underline-offset-4 hover:decoration-primary";
  return (
    <main className="bg-background">
      <Seo title={TITLE_TAG} description={META} path={PFAD} image={`${SITE}${TITELBILD_F_JPG}`} jsonLd={graph()} />
      <Base44Seite
        kopf={
          <Base44Kopf
            titel={TITEL}
            // SEO104 (Elias SEO103-01: „Benutze es überall außer … Dreier, Alternativen, Erfahrung“, SEO102-18: „dieses 57 Bankkontenbild ist Katastrophe“): eine Bestenliste bekommt das F-Bild.
            bild={<Base44Titelbild alt="Das Zeichen von finanzmuslim auf blauer Fläche" />}
            veroeffentlicht={VEROEFFENTLICHT}
            aktualisiert={AKTUALISIERT}
            url={URL_VOLL}
          />
        }
        inhalt={<Base44Inhalt eintraege={INHALT} immerKleben />}
        rechts={<Base44AufrufRechts {...SCHLUSS} logo={NR_EINS_LOGO} />}
        // Runde 5: ohne Bild, nur das Logo (Prüfer: das Foto der Norisbank zeigt Mauszeiger, Menü „Kredit“ und Getränke; ein sauberes Foto fehlt noch).
        schluss={<Base44Schluss {...SCHLUSS} anbieter={NR_EINS.name} logo={NR_EINS_LOGO} />}
        fuss={<p className="max-w-[760px] text-[13px] leading-relaxed text-muted-foreground">{RECHTSHINWEIS}</p>}
      >
        {/* VG24-08 (Elias: „nimm dieses bevorzugte Quelle raus. Ist egal jetzt“): kein Google-Kasten, in allen drei Beiträgen gleich. */}
        <Fliesstext>
          <p>
            <strong>
              Willst du gleich die Top 3 Bankkonten für Muslime sehen?{" "}
              <Link to={GIRO} className={links}>
                Zu den Top 3 →
              </Link>
            </strong>
          </p>
          <p>Ein Bankkonto hat jeder. Die Frage ist nur, ob deins dir Zinsen zahlt oder einen Dispo einräumt.</p>
          <p>Die KT Bank ist die einzige Bank in unserem Vergleich mit Islamic-Konto und nennt sich selbst die erste islamische Bank in Deutschland.</p>
          <p>Hier steht sie als Erste, danach folgen die sechs Konten, die in unserem Vergleich vorn liegen. Alle sieben kannst du ohne Zinsen nutzen.</p>
        </Fliesstext>

        <section>
          <H2 id={H.verglichen.id}>{H.verglichen.text}</H2>
          <Fliesstext>
            <p>
              Verglichen habe ich, was du am Konto wirklich merkst. Bekommt dein Guthaben Zinsen? Wird dir ein Dispo eingeräumt? Hat die Karte einen
              Kredit dran? Und was kostet das Konto im Monat?
            </p>
            <p>Die KT Bank steht an erster Stelle, weil sie die einzige Bank mit Islamic-Konto in unserem Vergleich ist. Das ist kein Rang, ihren Platz siehst du bei der KT Bank.</p>
            <p>
              Danach folgen sechs Konten in der Reihenfolge von <TL to={GIRO}>{ANKER_BANKKONTO}</TL>. Dort zählen die Halal-Merkmale fast zur
              Hälfte, Kosten und Alltag fast zur anderen Hälfte.
            </p>
          </Fliesstext>
        </section>

        {/* SEO103-04 (Elias: „deren erster [Aufruf] … ein bisschen später“): eine Stelle später, nach „So habe ich verglichen“; die Reihenfolge der Aufrufe bleibt. */}
        {/* Block 1 (VG24-08, Reihenfolge wie beim Versus: Einstieg, dann der erste Aufruf vor dem ersten Abschnitt): die Top 3 des Vergleichs, Titel in Elias' Wortlaut (SEO102-14). */}
        <Base44Aufruf
          erster
          form="top3"
          titel={`Die besten 3 Konten für Muslime aus ${giroAnzahl}`}
          knopfText="Zeig mir den Vergleich"
          ziel={TOP3_ZIEL_KONTO}
          logos={GIRO_LOGOS}
          stelle="text-frueh"
        />

        <section>
          <H2 id={H.kurz.id}>{H.kurz.text}</H2>
          <Fliesstext>
            <p>Bei allen sieben liegt dein Guthaben ohne Zinsen, und nach der Eröffnung wird dir kein Dispo eingeräumt. Jede Karte kommt ohne Kredit.</p>
            <p>
              Die KT Bank verzichtet nach eigener Angabe auf verzinslichen Geldverleih. Bei Zahlungsverzug erhebt sie laut eigener Angabe
              Verzugszinsen nach § 288 BGB.
            </p>
            <p>
              Die anderen sechs sind ganz normale Banken. Legt eine davon ein Tagesgeld mit an, zahlst du dort einfach nichts ein.
            </p>
            <ul data-liste="kurz-ueberblick">
              {KONTEN.map((k) => (
                <li key={k.id}>
                  <a href={`#${k.id}`} className="font-semibold text-foreground hover:text-primary">
                    {k.name}:
                  </a>{" "}
                  Platz {platzIm(k)}, {KURZ[k.id]}
                </li>
              ))}
            </ul>
          </Fliesstext>
          <H3 id={H.tabelle.id}>{H.tabelle.text}</H3>
          <div className={TABELLE_KLASSE}>
            <RuhigeTabelle
              merkmalTitel="Name"
              kompakt
              beschriftung="Die sieben Konten mit Kontoführung, Karte, Bargeld abheben, Bargeld einzahlen und Apple Pay oder Google Pay"
              spalten={["Kontoführung¹", "Karte¹", "Bargeld abheben", "Bargeld einzahlen", "Apple Pay, Google Pay"]}
              zeilen={KONTEN.map((k) => {
                const z = tabellenZeile(k);
                return {
                  schluessel: k.id,
                  merkmal: (
                    <a href={`#${k.id}`} className="block hover:text-primary">
                      {k.name}
                    </a>
                  ),
                  werte: [z.kosten, z.karte, z.abheben, z.einzahlen, z.pay],
                };
              })}
              quelle="¹ Preise im Monat. Gilt der Preis nur unter einer Bedingung, steht sie dabei, den Preis ohne Bedingung findest du beim Konto. Bargeld abheben ist in der Zahl der Abhebungen kostenlos."
            />
          </div>
        </section>

        {/* Block 2: unter „Kurz gesagt“ mit Tabelle der Selbsttest wie im Release (Elias SEO102-09: „unter kurz gesagt, mindestens“), gleiche Stelle in allen drei Beiträgen. */}
        <Base44Aufruf form="match" art="konto" titel={selbsttestTitel("konto", giroAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL_KONTO} stelle="text-kurz" />

        <section>
          <H2 id={H.liste.id}>{H.liste.text}</H2>
          <Base44Liste namen={KONTEN.map((k) => ({ id: k.id, text: k.name }))} />
          {KONTEN.map((k, i) => {
            const t = TEXTE[k.id];
            return (
              <Fragment key={k.id}>
                <Base44Eintrag
                  id={k.id}
                  nummer={i + 1}
                  name={k.name}
                  foto={k.foto}
                  absaetze={t.absaetze}
                  passtZu={t.passtZu}
                  punkte={t.punkte}
                  kosten={t.kosten}
                />
                {/* Runde 5, Mitte: wie Base44 zwischen zwei Plätzen nur ein fetter Satz mit Link, kein Block. */}
                {k.id === "bbbank" && (
                  <Base44SatzAufruf frage={`Willst du alle ${giroAnzahl} Konten nebeneinander sehen?`} linkText={ANKER_BANKKONTO} ziel={GIRO} stelle="text-mitte" />
                )}
              </Fragment>
            );
          })}
        </section>

        {/* Block 3 (wie beim Versus nach den Kandidaten, VG24-08: „Platz 1 von 70. Doch das ist gut … komm für eine Zeit nichts und dann noch einer ganz unten“; VG24-05:
            „aus 70 … ohne Zinsen, ohne Dispo. Norisbank“): die Nr. 1 des Vergleichs mit Platz und Zahl aus den Daten, Partnerlink. Danach bis zum Schluss kein Aufruf mehr. */}
        <Base44Aufruf
          form="eins"
          titel={`Platz 1 von ${giroAnzahl} Konten: ${NR_EINS.name}`}
          satz={NR_EINS_OHNE_ZINS_DISPO ? "Ohne Zinsen, ohne Dispo." : undefined}
          knopfText={`Zur ${NR_EINS.name}`}
          ziel={NR_EINS.link!}
          partner
          logos={[NR_EINS_LOGO]}
          stelle="text-nr1"
        />

        <section>
          <H2 id={H.weitere.id}>{H.weitere.text}</H2>
          <Fliesstext>
            <p>
              Direkt hinter den sechs liegen zwei Konten, die ebenfalls 0 € ohne Bedingung kosten, so steht es in <TL to={GIRO}>{ANKER_BANKKONTO}</TL>.
            </p>
            <p>
              Das Konto von meine Bank verzinst dein Guthaben nicht und hat eine Girocard für 0 €. Bei N26 Standard gibt es Zinsen nur auf einem
              Tagesgeld, das du eigens eröffnen müsstest. Eröffne es nicht.
            </p>
            <p>
              Für Selbstständige hat die KT Bank auch ein Geschäftskonto. Es steht im Vergleich <TL to="/vergleich/geschaeftskonto">Geschäftskonto für Muslime</TL>,
              ebenfalls als Islamic-Konto.
            </p>
          </Fliesstext>
        </section>

        <section>
          <H2 id={H.welches.id}>{H.welches.text}</H2>
          <Fliesstext>
            <p>
              Bestes Konto für Muslime? Bei uns liegt die <a href="#norisbank" className="font-semibold text-foreground hover:text-primary">Norisbank</a> vorn. Wer sein
              Geld zusätzlich bei einer islamischen Bank haben will, nimmt die <a href="#kt-bank" className="font-semibold text-foreground hover:text-primary">KT Bank</a> dazu.
            </p>
            <p>
              Gehen im Monat 500 € Gehalt auf das Konto, passt die Norisbank. Kommt kein
              festes Gehalt, nimm Trade Republic oder Revolut, beide kosten 0 € ohne Bedingung.
            </p>
            <p>
              Bist du jung, ist die Consorsbank bis unter 31 kostenlos und die DKB bis unter 28. Bargeld einzahlst du bei der Norisbank am Automaten und bei der{" "}
              <a href="#bbbank" className="font-semibold text-foreground hover:text-primary">BBBank</a> in der Filiale.
            </p>
          </Fliesstext>
        </section>

        <section>
          <H2 id={H.ausmacht.id}>{H.ausmacht.text}</H2>
          <H3 id={H.merkmale.id}>{H.merkmale.text}</H3>
          <Fliesstext>
            <ul>
              <li>
                <strong>Keine Zinsen aufs Guthaben:</strong> Bei allen sieben bekommt dein Bankkonto keine Zinsen. Kommt ein Tagesgeld mit, zahl dort nichts
                ein. Mehr dazu im Beitrag <TL to="/blog/girokonto-ohne-zinsen">Bankkonto ohne Zinsen</TL>.
              </li>
              <li>
                <strong>Kein Dispo ab Start:</strong> Ein Dispo ist ein Kredit mit Zinsen. Bei allen sieben wird dir nach der Eröffnung keiner eingeräumt.
                Warum das zählt, steht unter <TL to="/blog/dispo-und-schulden">Dispo und Schulden</TL>.
              </li>
              <li>
                <strong>Karte ohne Kredit:</strong> Jede Karte hier zahlt nur von deinem Guthaben. Den Unterschied zur Kreditkarte erklärt{" "}
                <TL to="/blog/kreditkarte-halal">Kreditkarte halal</TL>.
              </li>
            </ul>
          </Fliesstext>
        </section>

        <section>
          <H2 id={H.was.id}>{H.was.text}</H2>
          <Fliesstext>
            <p>
              Die KT Bank nennt sich die erste Bank in Deutschland, die nach den Grundsätzen des islamischen Bankwesens arbeitet. Nach eigener Angabe verzichtet
              sie auf verzinslichen Geldverleih.
            </p>
            <p>Laut Bank überprüft und überwacht ihr Ethikrat aus Islamgelehrten, ob sie diese Grundsätze einhält.</p>
            <p>Ein Konto ohne Zinsen und ohne Dispo gibt es auch bei normalen Banken. Sechs davon stehen oben in der Liste.</p>
            {/* 03.12.2026 (SEO103-8, Tor S-LINKS-OBEN, Elias SEO54): der Link auf „Zinsen im Islam“ stand im Eintrag der KT Bank vor dem ersten Anbieter-Link (Norisbank), jetzt hier. */}
            <p>
              Mehr zu den Zinsen steht im Beitrag <TL to="/blog/zinsen-im-islam">Zinsen im Islam</TL>.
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

export default BestesBankkontoFuerMuslime;
