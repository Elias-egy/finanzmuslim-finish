import type { ReactNode } from "react";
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
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import { TITELBILD_F_JPG } from "@/data/titelbilder";
import { zinsHinweis } from "@/data/zinsHinweise";
import { fotoDa } from "@/lib/blogFotos";
import { TOP3_ZIEL_KONTO } from "@/config/top3Ziel";
import { TITEL as TITEL_GIRO_OHNE_ZINSEN } from "@/pages/wissen/GirokontoOhneZinsen";
import {
  ANKER_GIRO,
  GIRO,
  GIRO_LOGOS,
  KT_EINZIGE_QUELLE,
  KT_ID,
  MATCH_ZIEL_KONTO,
  NR_EINS,
  NR_EINS_LOGO,
  daten,
  einzahlenStufe,
  geld,
  giroAnzahl,
  giroReihe,
  istNull,
  nennen,
  platzVon,
  tabellenZeile,
  w,
  zinsKurz,
} from "./bankDaten";
import { KT_FILIALEN, KT_FILIALEN_QUELLE, OHNE_ZINS_UND_DISPO, PASST_ZU_KONTO, abhebenKurz, dispoKurz } from "./bankZeilen";

/**
 * /blog/islamische-bank-deutschland, neu gebaut am 06.12.2026 (SEO108, Bau-Helfer A) aus dem Entwurf der Hauptsitzung
 * (Vault data/seo/seo108/entwurf-IslamischeBankDeutschland.tsx) nach Elias' Wortlaut
 * (raw/2026-12-06-elias-seo108-01-struktur-wie-andere-bank-seite-hooks-antworten-semrush-behalten.md Z. 7, Deutung 1 und 2;
 * raw/2026-12-06-elias-seo108-02-jede-entscheidung-fundiert-tabellen-fuer-ki-hook-psychologie-alte-sessions.md Deutung 1 bis 4).
 *
 * Folge nach Elias: Hook für Muslime, die Stufen „islamisch“ mit kurzer Tabelle, die KT Bank in einem Abschnitt, „KT Bank gegen meine Top 3“,
 * „Muss ich als Muslim zur KT Bank?“ mit Sheikh Ibrahim Hourani als Quelle (Elias w7: im Satz, nur wo es passt), „Was, wenn die KT Bank nicht reicht?“
 * mit dem Vergleich. Art: Erklärer, Vorlage 2 (ENDSYSTEM 2.5). Nur die KT Bank heißt „islamische Bank“ (Elias SEO100-06).
 * Hourani nennt keinen Anbieter, darum steht die KT Bank nie im selben Absatz wie seine Aussagen (SYSTEM-BEITRAG Regel 46).
 * Quelle Hourani: ~/hourani/positionen/bankkonten.md, ilmCast Folge 13 (10.04.2026), Zeit je Satz im Kommentar über dem Absatz.
 * Nebenwörter der Beitragskarte (islamische-bank-deutschland.seo.json): Platz je Wort in der Notiz data/seo/seo108/bau-a.md.
 * Entscheidungen mit Quelle: data/seo/seo108/bau-a.md.
 */

const PFAD = "/blog/islamische-bank-deutschland";
const URL_VOLL = `${SITE}${PFAD}`;
/** Seite der Bank, auf der sie ihr Prinzip beschreibt (gelesen 05.12.2026 und 06.12.2026). */
export const KT_QUELLE = "https://www.kt-bank.de/ueber-uns/islamic-banking/";
/** Seite des Ethikrats der KT Bank (gelesen 06.12.2026): „Das überprüft und überwacht der Ethikrat, welcher sich an den international anerkannten AAOIFI-Standards orientiert.“ */
export const KT_ETHIKRAT_QUELLE = "https://www.kt-bank.de/ueber-uns/ethikrat/";
/** Deutsche Bundesbank, Monatsbericht April 2019, „Zinsweitergabe im Niedrigzinsumfeld“, S. 48 (Abruf 06.12.2026). */
export const BUNDESBANK_QUELLE = "https://www.bundesbank.de/resource/blob/794132/adf33ddb2ee5562b097d1725637f213d/mL/2019-04-niedrigzinsumfeld-data.pdf";
/** Hourani, ilmCast Folge 13 „Haram oder Halal? Umgang mit modernen Finanzthematiken!“ (Fundstellen je Satz im Kommentar). Name im Satz, nie in Klammern (Elias w7). */
export const HOURANI = "Sheikh Ibrahim Hourani";
const GESCHAEFT = "/vergleich/geschaeftskonto";
const KT_PLATZ = platzVon(KT_ID);
const TOP3 = giroReihe.slice(0, 3);

const NR_EINS_ZINS_UND_DISPO = NR_EINS.werte.zinsfreiAbStart === "gut" && NR_EINS.werte.keinDispoAbStart === "gut";
const SCHLUSS = {
  titel: "Ein Girokonto, laut Anbieter ohne Guthabenzinsen und ohne eingeräumten Dispo",
  knopfText: "Ich möchte starten",
  ziel: NR_EINS.link!,
  partner: true,
};
const TABELLE_KLASSE =
  "[&_tbody_th]:font-extrabold [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";
const foto = (src: string, alt: string, breite: number, hoehe: number): EintragFoto | null => (fotoDa(src) ? { src, alt, breite, hoehe } : null);
const NORIS_FOTO = foto("/blog/islamische-bank/norisbank-ohne-zins.jpg", "Bildschirmfoto der Seite der Norisbank mit den Girokonten im Überblick", 1456, 827);

const kt = daten(KT_ID);
const ja = (id: string, feld: string) => ((daten(id).werte as Record<string, unknown>)[feld] === true ? "ja" : "nein");

/** Konten mit Zinsen aufs Guthaben oder Dispo ab Start (alles, was nicht in OHNE_ZINS_UND_DISPO zählt), nur aus den Daten. */
const MIT_ZINS_ODER_DISPO = girokontoAnzeige.filter((a) => !(a.werte.zinsfreiAbStart === "gut" && a.werte.keinDispoAbStart === "gut"));
const MIT_ZINS = MIT_ZINS_ODER_DISPO.filter((a) => a.werte.zinsfreiAbStart !== "gut").length;
const MIT_DISPO = MIT_ZINS_ODER_DISPO.filter((a) => a.werte.keinDispoAbStart !== "gut").length;
/** Normale Konten ohne Zinsen und ohne Dispo ab Start: die gezählten ohne die KT Bank selbst. */
const OHNE_ZINS_NORMAL = OHNE_ZINS_UND_DISPO - (kt.werte.zinsfreiAbStart === "gut" && kt.werte.keinDispoAbStart === "gut" ? 1 : 0);

/** Aussagen, die fest im Text stehen und nur gelten, solange die Daten sie tragen (Test islamischeBankDeutschland.test.tsx). */
export const DATEN_AUSSAGEN = {
  /** KT Bank: keine Guthabenzinsen und kein Dispo ab Start laut den Daten (Quelle je Konto in `quellen`) */
  ktOhneZinsUndDispo: kt.werte.zinsfreiAbStart === "gut" && kt.werte.keinDispoAbStart === "gut",
  /** Die Nr. 1 ist die Norisbank, ohne Zinsen und ohne Dispo ab Start, mit Partnerlink */
  nrEinsNoris: NR_EINS.id === "norisbank-top-girokonto" && NR_EINS_ZINS_UND_DISPO && Boolean(NR_EINS.link),
  /** Alle drei der Top 3 zahlen laut Anbieter keine Guthabenzinsen und räumen ab Start keinen Dispo ein */
  top3OhneZinsUndDispo: TOP3.every((a) => a.werte.zinsfreiAbStart === "gut" && a.werte.keinDispoAbStart === "gut"),
  /** Die KT Bank hat kein Apple Pay und nimmt kein Bargeld an */
  ktOhneApplePay: kt.werte.applePay === false,
  ktOhneEinzahlen: w(kt, "bargeldEinzahlen") === "nicht möglich",
  /** Die KT Bank liegt nicht in den Top 3 */
  ktNichtTop3: KT_PLATZ > 3,
  /** Zahlen der Stufen-Tabelle: islamische Bank 1, normale Konten ohne Zinsen und Dispo, Konten mit Zinsen oder Dispo; zusammen alle Konten */
  stufen: { islamisch: 1, ohne: OHNE_ZINS_NORMAL, mit: MIT_ZINS_ODER_DISPO.length, mitZins: MIT_ZINS, mitDispo: MIT_DISPO },
};

/* ------------------------------------------------------------------ */
/* Titel                                                               */
/* ------------------------------------------------------------------ */

/**
 * H1 und Title: Hauptwort „islamische bank deutschland“ wortgleich vorn (Bauliste Z01, 260 im Monat; 03-regeln A15, A17), danach die Frage, die Muslime hierher
 * bringt (Elias SEO108-01: „Und dann musst du jetzt zur KT Bank?“). Keine andere Bank im Titel (Elias SEO100-06). Jahr nur in der H1 (SYSTEM-BEITRAG Regel 4).
 * Wettbewerber (wettbewerber-gliederung.md 1.2 bis 1.4): „Islamic Banking …“, keiner nennt die Frage des Lesers; das ist die Lücke.
 */
export const TITEL = "Islamische Bank Deutschland 2026: Muss es die KT Bank sein?";
export const TITLE_TAG = "Islamische Bank Deutschland: Muss es die KT Bank sein?";
export const META = `Islamische Bank Deutschland: Es gibt nur die KT Bank. Was sie islamisch macht, was ihr im Alltag fehlt und welche Girokonten laut Anbieter ohne Zinsen gehen.`;
const VEROEFFENTLICHT = { text: "06.12.2026", iso: "2026-12-06T09:00:00+01:00" };
const AKTUALISIERT = { text: "06.12.2026", iso: "2026-12-06T09:00:00+01:00" };
export { VEROEFFENTLICHT, AKTUALISIERT, PFAD };
const RECHTSHINWEIS =
  "Dieser Beitrag dient zu Bildungszwecken, ist keine Fatwa und keine Bankberatung. Die Reihenfolge folgt unserem Girokonto-Vergleich. Preise und Bedingungen kann die Bank ändern, maßgeblich sind ihre Angaben.";

/** Überschriften in Elias' Reihenfolge (SEO108-01). Keine Überschrift wiederholt eine andere. */
export const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  stufen: { id: "was-macht-eine-bank-islamisch", text: "Was macht eine Bank islamisch?" },
  kt: { id: "kt-bank", text: "Die KT Bank: die einzige islamische Bank in Deutschland" },
  banking: { id: "islamic-banking-deutschland", text: "Wie funktioniert Islamic Banking in Deutschland?" },
  top3: { id: "kt-bank-gegen-top-3", text: "KT Bank gegen meine Top 3" },
  muss: { id: "muss-ich-zur-kt-bank", text: "Muss ich als Muslim zur KT Bank?" },
  reicht: { id: "wenn-die-kt-bank-nicht-reicht", text: "Was, wenn die KT Bank nicht reicht?" },
  noris: { id: "norisbank", text: "Norisbank" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zur islamischen Bank" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.stufen.id, titel: H.stufen.text },
  { id: H.kt.id, titel: H.kt.text },
  { id: H.banking.id, titel: H.banking.text, tief: true },
  { id: H.top3.id, titel: H.top3.text },
  { id: H.muss.id, titel: H.muss.text },
  { id: H.reicht.id, titel: H.reicht.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

/* ------------------------------------------------------------------ */
/* Bausteine aus den Daten                                             */
/* ------------------------------------------------------------------ */

const extern = (href: string, text: ReactNode) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {text}
  </a>
);

/** Name eines Kontos im Text: mit Partnerlink und Sternchen, wo die Daten einen haben, sonst als reiner Name. */
const NameLink = ({ datenId, name }: { datenId: string; name?: string }) => {
  const a = daten(datenId);
  const n = name ?? a.name;
  return a.link ? (
    <Base44Link href={a.link} partner>
      {n}*
    </Base44Link>
  ) : (
    <>{n}</>
  );
};

/** Was der KT Bank im Alltag laut den Daten fehlt, als Satzteile (Elias SEO107-01 Z. 8: „kein Apple Pay, nur drei Abhebungen pro Monat“). */
const KT_MINUS = (() => {
  const t: string[] = [];
  if (DATEN_AUSSAGEN.ktOhneApplePay) t.push("kein Apple Pay und kein Google Pay");
  if (/^\d+$/.test(w(kt, "abhebungen"))) t.push(`kostenlos abheben nur ${w(kt, "abhebungen")} Mal im Monat`);
  if (DATEN_AUSSAGEN.ktOhneEinzahlen) t.push("kein Bargeld einzahlen");
  return t;
})();
/** Dieselben Punkte als Frage an den Leser (Elias' Ich-Sicht im Abschnitt „Muss ich …“). */
const KT_ALLTAG_FRAGE = (() => {
  const t: string[] = [];
  if (DATEN_AUSSAGEN.ktOhneApplePay) t.push("ohne Apple Pay");
  if (/^\d+$/.test(w(kt, "abhebungen"))) t.push(`mit ${w(kt, "abhebungen")} kostenlosen Abhebungen im Monat`);
  if (DATEN_AUSSAGEN.ktOhneEinzahlen) t.push("ohne Bargeld einzahlen");
  return t;
})();

/**
 * Stufen-Tabelle (Elias SEO108-01: „Es gibt Banken, die komplett islamisch sind, also auch kein Geldverleih. Gibt's eine Banken, die ohne Zinsen arbeiten“;
 * „Dreier-Reihenfolge“). Kurze Werte statt Sätze (Elias SEO108-02: Tabellen für ChatGPT und Gemini; SEO108-01: „an, aus“). Zahlen gezählt aus den Daten.
 * Zeile „Bank verleiht selbst Geld gegen Zins“: KT Bank nach ihrer Seite (KT_QUELLE), normale Banken „in der Regel ja“ nach der Bundesbank (BUNDESBANK_QUELLE);
 * nicht „ja“, weil es Banken ohne Kreditvergabe gibt (Hourani Folge 13, 00:38:37 „Es gibt ja einige Online-Banken, die keine Kredite vergeben.“).
 */
export const STUFEN_SPALTEN = ["Islamische Bank", "Konto ohne Zinsen", "Konto mit Zinsen oder Dispo"];
const s = DATEN_AUSSAGEN.stufen;
export const STUFEN_ZEILEN: { merkmal: string; werte: string[] }[] = [
  { merkmal: "Zinsen aufs Guthaben", werte: ["nein, laut Bank", "nein, laut Anbieter", `ja bei ${s.mitZins} von ${s.mit}`] },
  { merkmal: "Dispo ab Start", werte: ["nein, laut Bank", "nein, laut Anbieter", `ja bei ${s.mitDispo} von ${s.mit}`] },
  { merkmal: "Bank verleiht selbst Geld gegen Zins", werte: ["nein, laut Bank", "in der Regel ja", "in der Regel ja"] },
  { merkmal: "In meinem Vergleich", werte: [`${s.islamisch} von ${giroAnzahl}`, `${s.ohne} von ${giroAnzahl}`, `${s.mit} von ${giroAnzahl}`] },
];

/** „Passt zu“ je Konto, zuletzt in der Tabelle (03-regeln B7); Herkunft je Zeile in bankZeilen.ts. */
export const PASST_ZU = PASST_ZU_KONTO;

/** KT Bank gegen die Top 3 (Elias SEO108-01: „KT Bank versus unserer Top 3“). Jede Zelle aus den Daten, kurze Werte. */
const VERGLEICH_IDS = [KT_ID, ...TOP3.map((a) => a.id)];
export const VERGLEICH_SPALTEN = VERGLEICH_IDS.map((id) => daten(id).name);
const EINZAHLEN_KURZ = ["nein", "gegen Gebühr", "ja"];
export const VERGLEICH_ZEILEN: { merkmal: string; werte: string[] }[] = [
  { merkmal: "Platz im Vergleich", werte: VERGLEICH_IDS.map((id) => `${platzVon(id)} von ${giroAnzahl}`) },
  { merkmal: "Kosten im Monat", werte: VERGLEICH_IDS.map((id) => tabellenZeile(id).kosten) },
  { merkmal: "Zinsen aufs Guthaben laut Anbieter", werte: VERGLEICH_IDS.map(zinsKurz) },
  { merkmal: "Dispo", werte: VERGLEICH_IDS.map(dispoKurz) },
  { merkmal: "Apple Pay", werte: VERGLEICH_IDS.map((id) => ja(id, "applePay")) },
  { merkmal: "Abheben kostenlos", werte: VERGLEICH_IDS.map(abhebenKurz) },
  { merkmal: "Bargeld einzahlen", werte: VERGLEICH_IDS.map((id) => EINZAHLEN_KURZ[einzahlenStufe(id)]) },
  { merkmal: "Filialen", werte: VERGLEICH_IDS.map((id) => ja(id, "filialen")) },
  { merkmal: "Passt zu", werte: VERGLEICH_IDS.map((id) => PASST_ZU[id] ?? "") },
];

const n26 = daten("n26-standard");
const revolut = daten("revolut-standard");
const haspa = daten("hamburger-sparkasse-haspajoker");
const n26Zins = zinsHinweis("girokonto", n26) ?? "";
const revolutZins = zinsHinweis("girokonto", revolut) ?? "";
// B7 (Prüfung 10 M2): „Du musst nichts einstellen“ fällt bei der Haspa weg, die Bank nennt in derselben E-Mail die Überziehungssperre.
const haspaZins = (zinsHinweis("girokonto", haspa) ?? "").replace(/ Du musst nichts einstellen\.$/, "");

/** Die Norisbank als Eintrag unter „Was, wenn die KT Bank nicht reicht?“: Texte nur nach den Vergleichsdaten. */
const NORIS_ABSAETZE: ReactNode[] = [
  <>
    Die <NameLink datenId={NR_EINS.id} name="Norisbank" /> liegt in meinem Vergleich auf Platz {platzVon(NR_EINS.id)} von {giroAnzahl}.
  </>,
  "Das Konto selbst zahlt laut Anbieter keine Zinsen, und nach der Eröffnung wird dir kein Dispo eingeräumt.",
  "Mit dem Konto legt die Bank ein Top-Zinskonto an, ein eigenes Tagesgeld. Zinsen gibt es laut Anbieter nur dort. Zahl dort nichts ein, dann bleibt es leer.",
];
const NORIS_PUNKTE = ["Girocard und Mastercard Debitkarte kosten 0 €", "Bargeld abheben ohne Grenze kostenlos", "Apple Pay oder Google Pay, im Ausland kosten Abheben und Bezahlen nichts"];

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

/**
 * FAQ: die zwei KI-Fragen der Bauliste Z01 wörtlich (KF 9 „Gibt es in Deutschland eine islamische Bank?“, KF 18 „Welche Bank ist halal in Deutschland?“,
 * antwortZuerst.test.tsx), die Nebenwörter der Karte, die keine eigene Überschrift tragen (Elias SEO108-01: weniger Überschriften).
 */
export const FRAGEN: Frage[] = [
  {
    frage: "Gibt es in Deutschland eine islamische Bank?",
    antwort: [
      "Ja, eine: die KT Bank AG in Frankfurt am Main. Sie schreibt über sich, sie sei die erste und einzige Bank in Deutschland mit islamkonformem Geschäftsmodell. Weitere islamische Banken in Deutschland gibt es danach nicht.",
      "Eine muslimische Bank nur für Muslime ist sie nicht: Die KT Bank schreibt, sie sei offen für alle Kunden, unabhängig von Nationalität oder Religionszugehörigkeit.",
    ],
  },
  {
    frage: "Welche Bank ist halal in Deutschland?",
    antwort:
      "Ein Halal-Urteil über einzelne Banken gebe ich nicht ab. Suchst du eine Halal Bank, zeige ich dir, was der Anbieter zu Zinsen und Dispo sagt. Eine islamische Bank ist in Deutschland nur die KT Bank.",
  },
  {
    frage: "Ist N26 halal?",
    antwort: [
      <>
        Laut Anbieter gilt bei <NameLink datenId="n26-standard" />: {n26Zins}
      </>,
      `Einen Dispo bekommst du bei N26 nur, wenn du ihn selbst in der App beantragst. N26 liegt in meinem Vergleich auf Platz ${platzVon("n26-standard")} von ${giroAnzahl}.`,
    ],
  },
  {
    frage: "Ist Revolut halal?",
    antwort: [
      <>
        Laut Anbieter gilt bei <NameLink datenId="revolut-standard" />: {revolutZins}
      </>,
      `Einen Dispo bietet Revolut in Deutschland nicht an. Revolut liegt in meinem Vergleich auf Platz ${platzVon("revolut-standard")} von ${giroAnzahl}.`,
    ],
  },
  {
    frage: "Ist die Sparkasse islamisch?",
    antwort: [
      "Nein. Nur die KT Bank nennt sich islamische Bank.",
      `In meinem Vergleich steht die Hamburger Sparkasse. Beim HaspaJoker gilt laut Bank: ${haspaZins} Bei deiner Sparkasse kann es anders sein, frag dort nach Zinsen aufs Guthaben und nach dem Dispo.`,
    ],
  },
  {
    frage: "Was ist eine gute N26 Alternative für Muslime ohne Zinsen?",
    antwort: [
      <>
        Die <NameLink datenId={NR_EINS.id} name="Norisbank" /> liegt in meinem Vergleich auf Platz {platzVon(NR_EINS.id)} von {giroAnzahl}.
        {NR_EINS_ZINS_UND_DISPO ? " Sie zahlt laut Anbieter keine Guthabenzinsen, und nach der Eröffnung wird dir kein Dispo eingeräumt." : ""}
      </>,
      // GiroRatgeber.tsx Z. 667 verlinkt „Sparkasse Alternative“ auf #sparkasse-alternative: Der Anker steht hier, wo das Wort beantwortet wird.
      <>
        Dasselbe gilt, wenn du eine Revolut Alternative oder eine <span id="sparkasse-alternative">Sparkasse Alternative</span> suchst. Mehr dazu:{" "}
        <TL to="/blog/girokonto-ohne-zinsen">{TITEL_GIRO_OHNE_ZINSEN}</TL>.
      </>,
    ],
  },
  {
    frage: "Kann ich die KT Bank als Hauptkonto nutzen?",
    antwort: [
      "Ja, aber mit Einschränkungen im Alltag. Bargeld einzahlen geht nicht, Geld kommt nur per Überweisung aufs Konto.",
      "Die KT Bank schreibt selbst, dass du ihr Konto kostenlos und ohne Mindestgeldeingang als Zweitkonto führen kannst.",
    ],
  },
  {
    frage: "Wo lege ich Geld an, wenn mein Girokonto keine Zinsen bringt?",
    antwort: [
      <>
        Dein Girokonto ist zum Bezahlen da. Vermehren kannst du dein Geld zum Beispiel mit einem <TL to="/blog/halal-etf">Halal ETF</TL> in einem Depot.
      </>,
      <>
        Das Depot dafür: <TL to="/vergleich/depot">{ANKER_VERGLEICH["/vergleich/depot"]}</TL>.
      </>,
    ],
  },
  {
    frage: "Gibt es islamische Banken in Frankfurt und Köln?",
    antwort: [
      "Ja, die KT Bank AG. Sie sitzt in Frankfurt am Main, am Platz der Einheit 2, und hat dort eine Filiale.",
      <>
        Eine {extern(KT_FILIALEN_QUELLE, "Filiale in Köln")} gibt es laut ihrer Seite auch, dazu in {nennen(KT_FILIALEN.filter((x) => x !== "Köln" && x !== "Frankfurt"))}.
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
      inLanguage: "de",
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
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const IslamischeBankDeutschland = () => (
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
      rechts={<Base44AufrufRechts {...SCHLUSS} logo={NR_EINS_LOGO} />}
      schluss={<Base44Schluss {...SCHLUSS} anbieter={NR_EINS.name} logo={NR_EINS_LOGO} />}
      fuss={<p className="max-w-[760px] text-[13px] leading-relaxed text-muted-foreground">{RECHTSHINWEIS}</p>}
    >
      {/*
        Hook: die Sorge des Lesers als Muslim, dann die Antwort mit Name und Link auf die Bank (Elias SEO108-01: „Ein Muslim, der das liest, muss sagen,
        ah okay, das ist für mich“; 03-regeln B4 und C3). Wettbewerber: TRT „Wer Zinsen aus religiösen Gründen ablehnt, hat eine Alternative. Die KT Bank …“
        (Problem, dann Lösung); Lücke laut wettbewerber-gliederung.md: kein Hook nennt den Leser bei seiner Sorge.
      */}
      <Fliesstext>
        <p data-antwort-zuerst="">
          Viele Muslime suchen ein Konto, bei dem ihr Geld nicht im Zinssystem arbeitet. In Deutschland nennt sich genau eine Bank islamisch: die KT Bank in Frankfurt. Sie{" "}
          {extern(KT_QUELLE, "verleiht nach eigener Angabe kein Geld gegen Zins")}.
        </p>
        <p>Ob sie dir reicht, hängt an deinem Alltag.</p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            <li>
              <strong>Nur eine:</strong> Die KT Bank ist die einzige islamische Bank in Deutschland.
            </li>
            <li>
              <strong>Ohne Zinsen geht auch woanders:</strong> Bei {OHNE_ZINS_NORMAL} der {giroAnzahl} Konten in meinem Vergleich zahlt der Anbieter laut eigener Angabe keine
              Guthabenzinsen und räumt dir ab Start keinen Dispo ein.
            </li>
            <li>
              <strong>Im Alltag fehlt der KT Bank einiges:</strong> {nennen(KT_MINUS)}. In meinem Vergleich liegt sie auf Platz {KT_PLATZ} von {giroAnzahl}.
            </li>
          </ul>
          <p>
            Alle {giroAnzahl} Konten nebeneinander: <TL to={GIRO}>{ANKER_GIRO}</TL>.
          </p>
        </Fliesstext>
      </section>

      {/* Block 1: Top 3 der Konten, zum Freebie (Elias SEO108-01: „Meine Top 3 Konten für Muslime“; ENDSYSTEM R1.45: Zahl aus den Daten). */}
      <Base44Aufruf
        erster
        form="top3"
        titel={`Meine Top 3 Konten für Muslime aus ${giroAnzahl}`}
        knopfText="Zu meiner Top 3"
        ziel={TOP3_ZIEL_KONTO}
        logos={GIRO_LOGOS}
        stelle="text-frueh"
      />

      <section>
        <H2 id={H.stufen.id}>{H.stufen.text}</H2>
        <Fliesstext>
          <p>Islamische Banken verzichten nach eigener Angabe auf Zinsen auch dort, wo du sie nicht siehst. Es gibt drei Stufen.</p>
          <p>
            Eine islamische Bank zahlt dir nach eigener Angabe keine Zinsen und verleiht selbst kein Geld gegen Zins. Ein normales Konto ohne Zinsen zahlt dir nichts, aber die Bank arbeitet weiter mit
            Zinsen.
          </p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Merkmal"
            kompakt
            beschriftung="Drei Stufen: islamische Bank, Konto ohne Zinsen und Konto mit Zinsen oder Dispo, laut Anbieter"
            spalten={STUFEN_SPALTEN}
            hervorgehobeneSpalte={0}
            zeilen={STUFEN_ZEILEN.map((z) => ({ schluessel: z.merkmal, merkmal: z.merkmal, werte: z.werte }))}
            quelle={`Angaben der Anbieter laut meinem Girokonto-Vergleich, Stand ${AKTUALISIERT.text}.`}
          />
        </div>
        <Fliesstext>
          <p>
            Warum zählt die dritte Zeile? Normale Banken finanzieren sich laut der {extern(BUNDESBANK_QUELLE, "Deutschen Bundesbank")} zum Teil mit den Einlagen ihrer Kunden und
            vergeben Kredite gegen Zins.
          </p>
          <p>Ein Konto ohne Zinsen macht darum noch keine zinsfreie Bank: Auch dein Geld ohne Zinsen arbeitet dort weiter. Daran bist du nicht aktiv beteiligt.</p>
          <p>
            Wie du ein normales Konto ohne Zinsen einrichtest: <TL to="/blog/girokonto-ohne-zinsen">{TITEL_GIRO_OHNE_ZINSEN}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.kt.id}>{H.kt.text}</H2>
        <Fliesstext>
          <p>
            Die KT Bank AG sitzt in Frankfurt am Main. Sie schreibt über sich: „
            {extern(KT_EINZIGE_QUELLE, "Als erste und einzige Bank in Deutschland und in der Eurozone mit islamkonformem Geschäftsmodell")}“.
          </p>
          <p>
            {extern(KT_FILIALEN_QUELLE, "Filialen")} hat sie in {nennen([...KT_FILIALEN])}. Das Girokonto kostet {geld(w(kt, "kontofuehrung"))} im Monat
            {DATEN_AUSSAGEN.ktOhneZinsUndDispo ? ", zahlt laut Bank keine Guthabenzinsen und hat keinen Dispo" : ""}.
          </p>
        </Fliesstext>
        <H3 id={H.banking.id}>{H.banking.text}</H3>
        <Fliesstext>
          <p>Statt eines Kredits kauft die Bank nach eigener Angabe für dich.</p>
          <p>
            Auf ihrer {extern(KT_QUELLE, "Seite zum Islamic Banking")} steht: „Dazu kauft die KT Bank AG das entsprechende Gut direkt vom
            Händler und verkauft es mit einem individuell vereinbarten Finanzierungsaufschlag an den Kunden weiter.“
          </p>
          <p>
            Für Einlagen im Beteiligungsmodell schreibt sie: „Auf Grund der Islamkonformität können wir keine festgelegten Renditen für die Einlagen zusagen.“
          </p>
          <p>
            Ein Ethikrat prüft das laut Bank. {extern(KT_ETHIKRAT_QUELLE, "Er orientiert sich nach ihrer Angabe an den AAOIFI-Standards")}, den Regeln einer internationalen Organisation
            für islamische Finanzen.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.top3.id}>{H.top3.text}</H2>
        <Fliesstext>
          <p>
            Die KT Bank liegt in meinem Vergleich auf Platz {KT_PLATZ} von {giroAnzahl}. Mein Vergleich zählt Zinsen und Dispo mit, dafür bekommt sie Punkte. Für die Top 3 reicht das nicht.
          </p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Merkmal"
            kompakt
            beschriftung="KT Bank gegen Platz 1 bis 3 meines Girokonto-Vergleichs: Platz, Kosten, Zinsen laut Anbieter, Dispo, Apple Pay, Abheben, Einzahlen, Filialen, passt zu"
            spalten={VERGLEICH_SPALTEN}
            hervorgehobeneSpalte={1}
            zeilen={VERGLEICH_ZEILEN.map((z) => ({ schluessel: z.merkmal, merkmal: z.merkmal, werte: z.werte }))}
            quelle={`Angaben der Anbieter laut meinem Girokonto-Vergleich, Stand ${AKTUALISIERT.text}.`}
          />
        </div>
      </section>

      {/* Block 2: Selbsttest zum Check, unter der Tabelle. */}
      <Base44Aufruf form="match" art="konto" titel={selbsttestTitel("konto", giroAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL_KONTO} stelle="text-kurz" />

      {/*
        Elias SEO108-01: „Muss ich zur KT Bank? Die KT Bank ist stark, aber es ist nicht deine Pflicht … wenn eine Notwendigkeit besteht, was natürlich für ein
        Bankkonto in Deutschland der Fall ist.“ Houranis Sätze stehen ohne Anbieter (Regel 46), Elias' Sicht danach in Ich-Form (SEO107-01 Z. 8).
      */}
      <section>
        <H2 id={H.muss.id}>{H.muss.text}</H2>
        <Fliesstext>
          <p>Es kommt darauf an, was dein Konto können muss.</p>
          {/* Folge 13, 00:02:58: „Wir sind in einer Welt, in der du eigentlich ohne ein Konto nicht an der, sag ich mal, am alltäglichen Leben der Gesellschaft teilnehmen kannst.“ */}
          <p>{HOURANI} sagt im ilmCast, Folge 13: Ohne Konto kannst du heute am alltäglichen Leben der Gesellschaft nicht teilnehmen.</p>
          {/*
            Folge 13, 00:31:14: „… die keine Kredite vergibt und nicht an dem, sage ich mal, an dem Rebersystem aktiv teilnimmt,“; 00:31:27: „dann stellt das eine
            islamische Alternative dar und man sollte bei dieser Bank ein Konto haben oder dieses Konto verwenden.“
          */}
          <p>Gibt es eine Bank, die keine Kredite vergibt und nicht aktiv am Zinssystem teilnimmt, ist das für ihn eine islamische Alternative. Dann sollte man dort ein Konto haben.</p>
          {/*
            Folge 13, 00:31:44: „Die herkömmlichen Zinsbanken, Konten sind dann eine Sünde im Islam und sind haram, okay?“; 00:33:52: „wenn eine Alternative in derselben
            Professionalität mit denselben oder mit den Services, die du brauchst, gegeben ist,“ 00:34:05: „dann ist es einfach zu sagen, dass die anderen Konten haram sind.“
          */}
          <p>Gibt es so eine Alternative mit den Leistungen, die du brauchst, nennt er Konten bei herkömmlichen Zinsbanken haram.</p>
          {/* Folge 13, 00:34:13: „Alle Services brauchst du, sondern du musst schauen, die, die du wirklich brauchst.“; 00:34:20 bis 00:34:25: Gewerbetreibender mit Kassenbestand braucht eine Bank, wo er Geld einzahlen kann. */}
          <p>
            Maßstab sind für ihn nur die Leistungen, die du wirklich brauchst. Sein Beispiel: Wer als Gewerbetreibender Bargeld einzahlt, braucht eine Bank, bei der das geht.
          </p>
          {/*
            Folge 13, 00:33:11 bis 00:33:13: „Und ich tendiere eher dahin. Zu sagen, dass sie stellt keine Alternative dar, wenn sie aufgrund des schlechten Services, aufgrund
            der fehlenden Angebote …“; 00:38:02 bis 00:38:13: „wenn es keine Alternativbanken gibt, dann wäre so ein Girokonto bei einer Zinsbank … nur ein Akruh und nicht Haram.“
          */}
          <p>
            Fehlen einer Bank Leistungen oder guter Service, ist sie nach seiner Tendenz keine Alternative. Ohne Alternative nennt er ein Girokonto bei einer Zinsbank makruh, also
            unerwünscht, aber nicht haram.
          </p>
          {/* Folge 13, 00:38:48: „Aber es ist schwer zu sagen, dass ein Girokonto bei einer herkömmlichen Bank Haram ist.“ 00:38:55: „Vor allem in unserer Situation, wo wir nicht wirklich eine Alternative haben.“ */}
          <p>
            Für die Lage heute sagt er: Es ist schwer zu sagen, dass ein Girokonto bei einer herkömmlichen Bank haram ist, vor allem, weil wir nicht wirklich eine Alternative haben.
          </p>
          {/* Folge 13, 00:38:17 bis 00:38:33: „nimm eine Bank, die … die Anforderungen hat, die du brauchst.“ „Nimm am besten eine Bank, die keine Kontoführungsgebühren hat oder erhebt.“ „Nimm eine Bank, die keine Kredite vergibt.“ */}
          <p>Sein Rat zur Bankwahl: eine Bank, die hat, was du brauchst, keine Kontoführungsgebühren nimmt und keine Kredite vergibt.</p>
        </Fliesstext>
        <Fliesstext>
          <p>
            Ich sehe das so: Willst du Geld nur lagern, ist die KT Bank meine Empfehlung. Brauchst du dein Konto jeden Tag, prüf, ob du {nennen(KT_ALLTAG_FRAGE)} auskommst.
          </p>
          <p>
            Brauchst du ein Konto für dein Geschäft, schau unter <TL to={GESCHAEFT}>{ANKER_VERGLEICH[GESCHAEFT]}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.reicht.id}>{H.reicht.text}</H2>
        <Fliesstext>
          {/* Elias SEO108-01: „Und was wenn die reicht die KT Bank nicht? Genau dafür haben wir einen realistischen Vergleich gemacht von Bankkonten mit muslimischer Nutzung.“ */}
          <p>
            Genau dafür habe ich {giroAnzahl} Konten verglichen, mit dem, was für Muslime zählt: Zinsen aufs Guthaben, Dispo, Kosten, Karte und Bargeld. Vorn liegt ein normales Konto, das
            laut Anbieter ohne Zinsen läuft.
          </p>
        </Fliesstext>
        <Base44Eintrag
          id={H.noris.id}
          nummer={1}
          name="Norisbank"
          foto={NORIS_FOTO}
          absaetze={NORIS_ABSAETZE}
          passtZu="deinem Hauptkonto, auch wenn du Bargeld einzahlen willst."
          punkte={NORIS_PUNKTE}
          kosten={istNull(geld(w(NR_EINS, "kontofuehrung"))) ? "0 € im Monat, ohne Bedingung und für jedes Alter." : `${geld(w(NR_EINS, "kontofuehrung"))} im Monat`}
        />
        <Fliesstext>
          <p>
            Auf Platz {platzVon(TOP3[1].id)} und {platzVon(TOP3[2].id)} folgen <NameLink datenId={TOP3[1].id} /> und <NameLink datenId={TOP3[2].id} />.
            {DATEN_AUSSAGEN.top3OhneZinsUndDispo ? " Beide zahlen laut Anbieter keine Guthabenzinsen, und nach der Eröffnung wird dir kein Dispo eingeräumt." : ""}
          </p>
        </Fliesstext>
        <Base44SatzAufruf frage={`Willst du alle ${giroAnzahl} Konten nebeneinander sehen?`} linkText={ANKER_GIRO} ziel={GIRO} stelle="text-mitte" />
      </section>

      {/* Block 3: Platz 1 direkt zum Partner; danach kein Aufruf mehr. */}
      <Base44Aufruf
        form="eins"
        titel={`Platz 1 von ${giroAnzahl} Konten: ${NR_EINS.name}`}
        satz={NR_EINS_ZINS_UND_DISPO ? "Laut Anbieter ohne Guthabenzinsen, Dispo nur auf Antrag." : undefined}
        knopfText={`Zur ${NR_EINS.name}`}
        ziel={NR_EINS.link!}
        partner
        logos={[NR_EINS_LOGO]}
        stelle="text-nr1"
      />

      <PartnerHinweis />

      <section>
        <H2 id={H.fragen.id}>{H.fragen.text}</H2>
        <FragenOffen fragen={FRAGEN} />
      </section>
    </Base44Seite>
  </main>
);

export default IslamischeBankDeutschland;
