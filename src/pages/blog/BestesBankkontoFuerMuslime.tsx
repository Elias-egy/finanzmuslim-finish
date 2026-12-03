import { Fragment, type ReactNode } from "react";
import { Link } from "react-router-dom";
import Seo from "@/components/Seo";
import { BIO, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE } from "@/components/blog/bausteine";
import { Fliesstext, FragenOffen, GoogleKastenRuhig, H2, H3, RuhigeTabelle, brotkrumenSchema, faqSchema, type Frage } from "@/components/blog/bausteine2";
import {
  Base44Aufruf,
  Base44AufrufRechts,
  Base44Eintrag,
  Base44Inhalt,
  Base44Kopf,
  Base44Liste,
  Base44Schluss,
  Base44Seite,
  Base44Titelbild,
  PartnerHinweis,
  type EintragFoto,
  type InhaltEintrag,
} from "@/components/blog/bestenlisteBase44";
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { giroAnzahl, giroOhneZinsen, giroTop3 } from "@/data/giroRatgeber";
import { fotoDa } from "@/lib/blogFotos";

/**
 * „Bestes Bankkonto für Muslime 2026: KT Bank und 6 weitere im Überblick“, Bau SEO100 am 03.12.2026, Runde 2 am selben Tag: die zweite Bestenliste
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
 */

const PFAD = "/blog/bestes-bankkonto-fuer-muslime";
const URL_VOLL = `${SITE}${PFAD}`;
const GIRO = "/vergleich/girokonto";
/** Ziel von „Finde dein Match“ für das Bankkonto (Check Bankkonto, MATCH_TITEL.konto in bausteine.tsx). */
const MATCH_ZIEL_KONTO = "/check?art=konto";

/** Tabellen in der weißen Karte (R7, Base44: „das Schwarz ist dicker“): Namen in der ersten Spalte fett und dunkel, Unterzeile lesbar. */
const TABELLE_KLASSE =
  "[&_tbody_th]:font-extrabold [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";
const DEPOT = "/vergleich/depot";

/** Die Top 3 des Girokonto-Vergleichs in dessen Reihenfolge, für die Logos im Block und im Schluss (Ziel ist der Girokonto-Vergleich, nicht die Depot-Top-3). */
const GIRO_LOGOS = giroTop3.map(({ id, name, domain }) => ({ id, name, domain }));

type Konto = { id: string; name: string; foto: EintragFoto | null };

/** Ein Foto greift nur, wenn die Datei unter public/blog liegt (Runde 3, D11); sonst bleibt die Stelle leer, nie ein kaputtes Bild. */
const foto = (src: string, alt: string, breite: number, hoehe: number): EintragFoto | null => (fotoDa(src) ? { src, alt, breite, hoehe } : null);

/** Reihenfolge: KT Bank zuerst, danach die sechs aus dem Girokonto-Vergleich (Hauptsitzung SEO100). Fotos: siehe Kommentar unten. */
const KONTEN: Konto[] = [
  { id: "kt-bank", name: "KT Bank", foto: foto("/blog/islamische-bank/kt-bank.jpg", "Bildschirmfoto der Startseite der KT Bank", 1456, 818) },
  {
    id: "norisbank",
    name: "Norisbank",
    foto: foto("/blog/islamische-bank/norisbank-ohne-zins.jpg", "Bildschirmfoto der Seite „Girokonten im Überblick“ der Norisbank", 1456, 827),
  },
  {
    id: "bbbank",
    name: "BBBank",
    foto: foto("/blog/islamische-bank/bbbank-girokonto.jpg", "Bildschirmfoto der Seite „Unsere Karten“ zum Girokonto der BBBank", 1280, 720),
  },
  { id: "consorsbank", name: "Consorsbank", foto: foto("/blog/islamische-bank/consorsbank.jpg", "Bildschirmfoto der Girokonto-Seite der Consorsbank", 1280, 720) },
  {
    id: "trade-republic",
    name: "Trade Republic",
    foto: foto("/blog/versus/trade-republic-startseite.jpg", "Bildschirmfoto der Startseite von Trade Republic: ein Mann mit Zeitschrift vor einem Weihnachtsbaum", 1600, 816),
  },
  { id: "dkb", name: "DKB", foto: foto("/blog/islamische-bank/dkb-girokonto.jpg", "Bildschirmfoto der Girokonto-Seite der DKB", 1440, 721) },
  {
    id: "revolut",
    name: "Revolut",
    foto: foto("/blog/islamische-bank/revolut-girokonto.jpg", "Bildschirmfoto der Girokonto-Seite von Revolut", 1440, 721),
  },
];
const ANDERE = KONTEN.length - 1;

/** Title-Tag unter 60 Zeichen, gleicher Anfang wie die H1. */
export const TITLE_TAG = `Bestes Bankkonto für Muslime 2026: KT Bank und ${ANDERE} weitere`;
export const TITEL = `Bestes Bankkonto für Muslime 2026: KT Bank und ${ANDERE} weitere im Überblick`;
export const META =
  "Bestes Bankkonto für Muslime: die KT Bank und 6 Girokonten, die du ohne Zinsen und ohne Dispo nutzen kannst. Kosten, Karte und Bargeld im ganzen Überblick.";
const VEROEFFENTLICHT = { text: "03.12.2026", iso: "2026-12-03T09:00:00+01:00" };
const AKTUALISIERT = { text: "03.12.2026", iso: "2026-12-03T09:00:00+01:00" };
const RECHTSHINWEIS =
  "Dieser Beitrag dient zu Bildungszwecken, ist keine Fatwa und keine Bankberatung. Die Reihenfolge der sechs Konten folgt dem Girokonto-Vergleich von finanzmuslim und ersetzt keine Prüfung deiner eigenen Lage. Preise und Bedingungen kann die Bank ändern, maßgeblich sind ihre Angaben.";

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
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zur islamischen Bank" },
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
      "Ja. Die KT Bank nennt sich die erste Bank in Deutschland, die nach den Grundsätzen des islamischen Bankwesens arbeitet. Sie hat ein Girokonto für 0 € ohne Zinsen und ohne Dispo.",
      <>
        Daneben kannst du viele normale Girokonten ohne Zinsen nutzen. Du findest sie unter <TL to={GIRO}>{ANKER_VERGLEICH[GIRO]}</TL>.
      </>,
    ],
  },
  {
    frage: "Ist die KT Bank seriös?",
    antwort: [
      "Die KT Bank AG sitzt in Frankfurt und gehört zur Kuveyt Türk Beteiligungsbank, deren Hauptgesellschafter das Kuwait Finance House ist.",
      "Ihre Produkte lässt sie von einem eigenen Ethikrat aus Islamgelehrten prüfen. Die Gutachten dazu stehen auf ihrer Seite.",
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
      "Nein. Manche Banken legen mit dem Girokonto ein Tagesgeld an, etwa die Norisbank.",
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
        Dein Girokonto ist zum Bezahlen da. Vermehren kannst du dein Geld zum Beispiel mit einem <TL to="/blog/halal-etf">Halal ETF</TL> in einem Depot oder
        mit Gold, siehe <TL to="/blog/halal-gold-kaufen">Gold kaufen halal</TL>.
      </>,
      <>
        Welches Depot zu dir passt, zeigt dir <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>.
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
      knowsAbout: ["Halal Investieren", "Islamic Finance", "Islamic Banking", "Girokonto", "Riba"],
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
 * (`applePay`, `bargeldEinzahlen`, `appAndroid`).
 */
const kt = girokontoAnzeige.find((a) => a.id === "kt-bank-girokonto");
const ktWert = (feld: string) => String(kt?.werte[feld] ?? "").replace(/\s?€/g, "\u00a0€");
const ktAbheben = kt
  ? `${ktWert("abhebungen")} kostenlose Abhebungen im Monat, im Euro-Raum ${ktWert("auslandAbheben")}, in Fremdwährung ${ktWert("auslandFremdAbheben").replace(" + ", " plus ")}`
  : "";
const ktWarum =
  kt && kt.werte.applePay === false && kt.werte.bargeldEinzahlen === "nicht möglich" && kt.werte.appAndroid
    ? `Das Girokonto kostet 0 €, ohne Mindesteingang und ohne Dispo, hat aber keinen Apple Pay, und Geld kommt nur per Überweisung aufs Konto. Die App hat bei Android ${String(kt.werte.appAndroid).replace(" / ", " von ")} Sternen. Darum ist sie für die meisten ein Zweitkonto.`
    : "Das Girokonto kostet 0 €, ohne Mindesteingang und ohne Dispo. Für die meisten ist sie ein Zweitkonto.";

const TEXTE: Record<string, EintragsText> = {
  "kt-bank": {
    absaetze: [
      <>
        Die KT Bank nennt sich die erste Bank in Deutschland, die nach den Grundsätzen des islamischen Bankwesens arbeitet. Sie verzichtet nach eigener
        Angabe auf Zinsen (<TL to="/blog/zinsen-im-islam">Zinsen im Islam</TL>), ihre Produkte prüft ein Ethikrat aus Islamgelehrten. Bei uns ist ihr Konto
        als Islamic-Konto gekennzeichnet.
      </>,
      ktWarum,
    ],
    passtZu: "dir, wenn dein Geld bei einer islamischen Bank liegen soll, meist als Zweitkonto.",
    punkte: [
      "Islamic-Konto: keine Zinsen und kein Dispo",
      "Virtuelle Mastercard 0 €, die Karte zum Anfassen 30 € im Jahr",
      ktAbheben || "3 Abhebungen im Monat",
    ],
    kosten: "0 € im Monat für das Konto, die Mastercard als Karte 30 € im Jahr.",
  },
  norisbank: {
    absaetze: [
      "Die Norisbank liegt in unserem Vergleich vorn. Das Top-Girokonto selbst zahlt keine Zinsen, und nach der Eröffnung wird dir kein Dispo eingeräumt.",
      "Mit dem Konto legt die Bank ein Top-Zinskonto an, ein eigenes Tagesgeld. Zinsen gibt es nur dort. Zahl dort nichts ein, dann bleibt es leer.",
    ],
    passtZu: "deinem Hauptkonto mit Gehalt, auch wenn du Bargeld einzahlen willst.",
    punkte: ["Girocard und Mastercard Debitkarte kosten 0 €", "Bargeld abheben ohne Grenze kostenlos", "Apple Pay oder Google Pay, im Ausland kosten Abheben und Bezahlen nichts"],
    kosten: "0 € im Monat ab 500 € Geldeingang oder unter 30, sonst 3,90 €.",
  },
  bbbank: {
    absaetze: [
      "Beim BetterSmart Konto der BBBank wird dein Guthaben nicht verzinst. Du musst nichts einstellen, und nach der Eröffnung wird dir kein Dispo eingeräumt.",
      "Die BBBank hat Filialen. Dort zahlst du Bargeld kostenlos ein, an anderer Stelle nicht.",
    ],
    passtZu: "dir, wenn du eine Filiale in der Nähe willst.",
    punkte: ["Girocard und Visa Debitkarte kosten 0 €", "Bargeld abheben ohne Grenze kostenlos", "Apple Pay oder Google Pay, im Ausland kosten Abheben und Bezahlen nichts"],
    kosten: "0 € im Monat unter 30 oder ab 1.000 € Geldeingang, jeweils mit e-Postfach, sonst 4,95 €.",
  },
  consorsbank: {
    absaetze: [
      "Bei der Consorsbank wird dein Guthaben auf dem Girokonto nicht verzinst. Du musst nichts einstellen, und nach der Eröffnung wird dir kein Dispo eingeräumt.",
      "Bargeld einzahlen geht nicht, abheben dafür ohne Grenze.",
    ],
    passtZu: "dir, wenn du unter 31 bist oder ab 700 € Gehalt bekommst.",
    punkte: ["Girocard und Visa Debitkarte kosten 0 €", "Bargeld abheben ohne Grenze kostenlos", "Apple Pay oder Google Pay, im Ausland kosten Abheben und Bezahlen nichts"],
    kosten: "0 € im Monat ab 700 € Geldeingang oder unter 31, sonst 4 €.",
  },
  "trade-republic": {
    absaetze: [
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
      "Dein Guthaben auf dem DKB-Girokonto hat 0 % Zinsen. Du musst nichts einstellen. Das Konto startet als reines Guthabenkonto, einen Dispo kannst du laut DKB im Moment gar nicht beantragen.",
      "Bargeld zahlst du gegen 1,5 % im Shop ein.",
    ],
    passtZu: "dir, wenn du mit der Visa Debitkarte zahlst und keine Girocard brauchst.",
    punkte: ["Visa Debitkarte 0 €, Girocard 0,99 € im Monat", "Bargeld abheben ohne Grenze kostenlos", "Apple Pay oder Google Pay, im Ausland kosten Abheben und Bezahlen nichts"],
    kosten: "0 € im Monat ab 700 € Geldeingang oder unter 28, sonst 4,50 €.",
  },
  revolut: {
    absaetze: [
      "Auf dein Guthaben im Hauptkonto zahlt Revolut keine Zinsen. Zinsen gibt es nur im Tagesgeldkonto: Zahl dort nichts ein. Einen Dispo bietet Revolut in Deutschland nicht an.",
      "Mit der Mastercard hebst du 5 × im Monat bis 200 € kostenlos ab. Bargeld einzahlen geht nicht.",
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
  consorsbank: "passt zu dir, wenn du unter 31 bist oder ab 700 € Gehalt bekommst",
  "trade-republic": "passt zu dir, wenn das Konto ohne jede Bedingung 0 € kosten soll",
  dkb: "passt zu dir, wenn du mit der Visa Debitkarte zahlst und keine Girocard brauchst",
  revolut: "passt zu dir, wenn du alles in der App erledigst",
};

/** Zeilen der Vergleichstabelle (B12), in derselben Reihenfolge wie die Liste. */
const TABELLE: Record<string, { passt: string; kosten: string; bargeld: string }> = {
  "kt-bank": { passt: "Islamische Bank, Zweitkonto", kosten: "0 €", bargeld: "nicht möglich, nur per Überweisung" },
  norisbank: { passt: "Hauptkonto mit Gehalt", kosten: "0 € ab 500 € Geldeingang", bargeld: "kostenlos an Automaten der Deutschen Bank" },
  bbbank: { passt: "Filiale in der Nähe", kosten: "0 € ab 1.000 € Geldeingang, mit e-Postfach", bargeld: "kostenlos in BBBank-Filialen" },
  consorsbank: { passt: "Unter 31 oder ab 700 € Gehalt", kosten: "0 € ab 700 € Geldeingang", bargeld: "nicht möglich" },
  "trade-republic": { passt: "0 € ohne Bedingung", kosten: "0 €", bargeld: "nicht möglich" },
  dkb: { passt: "Zahlen mit Visa Debitkarte", kosten: "0 € ab 700 € Geldeingang", bargeld: "1,5 % per Cash im Shop" },
  revolut: { passt: "Alles in der App", kosten: "0 €", bargeld: "nicht möglich" },
};

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const BestesBankkontoFuerMuslime = () => {
  const links = "underline decoration-primary/40 underline-offset-4 hover:decoration-primary";
  return (
    <main className="bg-background">
      <Seo title={TITLE_TAG} description={META} path={PFAD} jsonLd={graph()} />
      <Base44Seite
        kopf={
          <Base44Kopf
            titel={TITEL}
            rubrik="Girokonto"
            bild={<Base44Titelbild alt="Titelbild zum Thema Bankkonto für Muslime" />}
            veroeffentlicht={VEROEFFENTLICHT}
            aktualisiert={AKTUALISIERT}
            url={URL_VOLL}
          />
        }
        inhalt={<Base44Inhalt eintraege={INHALT} />}
        rechts={<Base44AufrufRechts titel={`Alle ${giroAnzahl} Konten im Vergleich`} knopfText="Vergleich öffnen" ziel={GIRO} logos={GIRO_LOGOS} />}
        schluss={
          <Base44Schluss
            titel="Das beste Girokonto für Muslime, ohne Zinsen und ohne Dispo"
            knopfText="Zum Girokonto-Vergleich für Muslime"
            ziel={GIRO}
            logos={GIRO_LOGOS}
          />
        }
        fuss={<p className="max-w-[760px] text-[13px] leading-relaxed text-muted-foreground">{RECHTSHINWEIS}</p>}
      >
        <Fliesstext>
          <p>
            <strong>
              Willst du gleich die Top 3 Girokonten für Muslime sehen?{" "}
              <Link to={GIRO} className={links}>
                Zu den Top 3 →
              </Link>
            </strong>
          </p>
          <p>Ein Girokonto hat jeder. Die Frage ist nur, ob deins dir Zinsen zahlt oder einen Dispo einräumt.</p>
          <p>
            Die KT Bank ist die einzige Bank in unserem Vergleich mit Islamic-Konto und nennt sich selbst die erste islamische Bank in Deutschland. Hier
            steht sie als Erste, danach folgen die sechs Konten, die in unserem Vergleich vorn liegen. Alle sieben kannst du ohne Zinsen nutzen.
          </p>
        </Fliesstext>

        {/* D7: die Google-Quelle weit oben, nach dem ersten Abschnitt und vor dem ersten blauen Aufruf, am Handy volle Textbreite. */}
        <GoogleKastenRuhig />

        {/* Aufruf 1 (D9): früh, Neugier statt Anpreisen, die Zahl der Konten aus den Daten; Ziel ist der Girokonto-Vergleich. */}
        <Base44Aufruf
          form="top3"
          titel={`Die besten Konten für Muslime aus ${giroAnzahl}`}
          knopfText="Zeig mir den Vergleich"
          ziel={GIRO}
          logos={GIRO_LOGOS}
          stelle="text-frueh"
        />

        <section>
          <H2 id={H.verglichen.id}>{H.verglichen.text}</H2>
          <Fliesstext>
            <p>
              Verglichen habe ich, was du am Konto wirklich merkst. Bekommt dein Guthaben Zinsen? Wird dir ein Dispo eingeräumt? Hat die Karte einen
              Kredit dran? Und was kostet das Konto im Monat?
            </p>
            <p>
              Die KT Bank steht an erster Stelle, weil sie die einzige Bank mit Islamic-Konto in unserem Vergleich ist. Das ist kein Rang. Danach
              folgen sechs Konten in der Reihenfolge von <TL to={GIRO}>{ANKER_VERGLEICH[GIRO]}</TL>. Dort zählen die Halal-Merkmale fast zur
              Hälfte, Kosten und Alltag fast zur anderen Hälfte.
            </p>
          </Fliesstext>
        </section>

        <section>
          <H2 id={H.kurz.id}>{H.kurz.text}</H2>
          <Fliesstext>
            <p>Bei allen sieben liegt dein Guthaben ohne Zinsen, und nach der Eröffnung wird dir kein Dispo eingeräumt. Jede Karte kommt ohne Kredit.</p>
            <p>
              Die KT Bank arbeitet nach eigener Angabe ganz ohne Zinsen. Die anderen sechs sind ganz normale Banken. Legt eine davon ein Tagesgeld mit
              an, zahlst du dort einfach nichts ein.
            </p>
            <ul data-liste="kurz-ueberblick">
              {KONTEN.map((k) => (
                <li key={k.id}>
                  <a href={`#${k.id}`} className="font-semibold text-foreground hover:text-primary">
                    {k.name}:
                  </a>{" "}
                  {KURZ[k.id]}
                </li>
              ))}
            </ul>
          </Fliesstext>
          <H3 id={H.tabelle.id}>{H.tabelle.text}</H3>
          <div className={TABELLE_KLASSE}>
            <RuhigeTabelle
              merkmalTitel="Name"
              beschriftung="Die sieben Konten mit Kosten im Monat und Bargeld einzahlen"
              spalten={["Kontoführung¹", "Bargeld einzahlen"]}
              zeilen={KONTEN.map((k) => ({
                schluessel: k.id,
                merkmal: (
                  <a href={`#${k.id}`} className="block hover:text-primary">
                    {k.name}
                  </a>
                ),
                werte: [TABELLE[k.id].kosten, TABELLE[k.id].bargeld],
              }))}
              quelle="¹ Kontoführung im Monat. Gilt der Preis nur unter einer Bedingung, steht sie dabei, den Preis ohne Bedingung findest du beim Konto."
            />
          </div>
        </section>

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
                {/* Aufruf 2 (D9): in der Mitte „Finde dein Match“ für das Bankkonto, anderer Text und andere Anordnung. */}
                {k.id === "bbbank" && (
                  <Base44Aufruf
                    form="match"
                    titel="Welches Konto passt zu dir?"
                    satz="Ein kurzer Check, dann siehst du, welches Konto zu dir passt."
                    knopfText="Finde dein Match"
                    ziel={MATCH_ZIEL_KONTO}
                    stelle="text-mitte"
                  />
                )}
              </Fragment>
            );
          })}
        </section>

        <section>
          <H2 id={H.weitere.id}>{H.weitere.text}</H2>
          <Fliesstext>
            <p>
              Direkt hinter den sechs liegen zwei Konten, die ebenfalls 0 € ohne Bedingung kosten, so steht es in <TL to={GIRO}>{ANKER_VERGLEICH[GIRO]}</TL>.{" "}
              Das MEIN Girokonto von meine Bank verzinst dein Guthaben nicht und hat eine Girocard für 0 €. Bei N26 Standard gibt es Zinsen nur auf einem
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
            <p>Für die meisten reicht ein Hauptkonto ohne Zinsen. Wer sein Geld zusätzlich bei einer islamischen Bank haben will, nimmt die <a href="#kt-bank" className="font-semibold text-foreground hover:text-primary">KT Bank</a> dazu.</p>
            <p>
              Geht dein Gehalt ab 500 € auf das Konto, passt die <a href="#norisbank" className="font-semibold text-foreground hover:text-primary">Norisbank</a>. Kommt kein
              festes Gehalt, nimm Trade Republic oder Revolut, beide kosten 0 € ohne Bedingung. Bist du jung, ist die Consorsbank bis unter 31 kostenlos und die
              DKB bis unter 28. Bargeld einzahlst du bei der Norisbank am Automaten und bei der <a href="#bbbank" className="font-semibold text-foreground hover:text-primary">BBBank</a> in
              der Filiale.
            </p>
          </Fliesstext>
          {/* Aufruf 3 (D9): hinten die Frage nach der Nummer 1 des Girokonto-Vergleichs aus den Daten, die Logos als Zeilen. */}
          <Base44Aufruf
            form="top3-zwei"
            titel="Welches Konto liegt im Vergleich vorn?"
            satz={`${giroOhneZinsen} der ${giroAnzahl} Girokonten kannst du ohne Zinsen nutzen. Im Vergleich siehst du, was den Unterschied macht.`}
            knopfText="Unterschiede ansehen"
            ziel={GIRO}
            logos={GIRO_LOGOS}
            stelle="text-hinten"
          />
        </section>

        <section>
          <H2 id={H.ausmacht.id}>{H.ausmacht.text}</H2>
          <H3 id={H.merkmale.id}>{H.merkmale.text}</H3>
          <Fliesstext>
            <ul>
              <li>
                <strong>Keine Zinsen aufs Guthaben:</strong> Bei allen sieben bekommt dein Girokonto keine Zinsen. Kommt ein Tagesgeld mit, zahl dort nichts
                ein. Mehr dazu im Beitrag <TL to="/blog/girokonto-ohne-zinsen">Girokonto ohne Zinsen</TL>.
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
              sie auf Zinsen, ihre Produkte prüft ein Ethikrat aus Islamgelehrten.
            </p>
            <p>Ein Konto ohne Zinsen und ohne Dispo gibt es auch bei normalen Banken. Sechs davon stehen oben in der Liste.</p>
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
