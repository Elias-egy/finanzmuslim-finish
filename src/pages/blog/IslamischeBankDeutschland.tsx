import type { ReactNode } from "react";
import Seo from "@/components/Seo";
import { BIO, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE } from "@/components/blog/bausteine";
import { Fliesstext, FragenOffen, H2, H3, RuhigeTabelle, brotkrumenSchema, faqSchema, type Frage, Quellen, quellenZitate } from "@/components/blog/bausteine2";
import {
  Base44Aufruf,
  Base44AufrufRechts,
  Base44Eintrag,
  Base44Foto,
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
import { Base44AppBilder } from "@/components/blog/appBilderPaar";
import { fotoDa } from "@/lib/blogFotos";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import { TITELBILD_F_JPG } from "@/data/titelbilder";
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
  artikel,
  hatGirocard,
  platzVon,
  tabellenZeile,
  w,
  zinsKurz,
} from "./bankDaten";
import { KT_FILIALEN, KT_FILIALEN_QUELLE, OHNE_ZINS_UND_DISPO, PASST_ZU_KONTO, abhebenKurz, dispoKurz, ktExtraSaetze } from "./bankZeilen";
import { quellenVon } from "@/data/beitragQuellen";
import { beitragName } from "@/data/wissenBeitraege";

const QUELLEN_LISTE = quellenVon("islamische-bank-deutschland");

/**
 * /blog/islamische-bank-deutschland, neu gebaut am 06.12.2026 (SEO108, Bau-Helfer A) aus dem Entwurf der Hauptsitzung
 * (Vault data/seo/seo108/entwurf-IslamischeBankDeutschland.tsx) nach Elias' Wortlaut
 * (raw/2026-12-06-elias-seo108-01-struktur-wie-andere-bank-seite-hooks-antworten-semrush-behalten.md Z. 7, Deutung 1 und 2;
 * raw/2026-12-06-elias-seo108-02-jede-entscheidung-fundiert-tabellen-fuer-ki-hook-psychologie-alte-sessions.md Deutung 1 bis 4).
 *
 * Folge nach Elias: Hook für Muslime, die Stufen „islamisch“ mit kurzer Tabelle, die KT Bank in einem Abschnitt, „KT Bank gegen meine Top 3“,
 * „Muss ich als Muslim zur KT Bank?“ mit Sheikh Ibrahim Hourani als Quelle (Elias w7: im Satz, nur wo es passt), „Was, wenn die KT Bank nicht reicht?“
 * mit dem Vergleich. Art: Erklärer, Vorlage 2 (ENDSYSTEM 2.5). Nur die KT Bank heißt „islamische Bank“ (Elias SEO100-06).
 * Hourani nennt die KT Bank selbst beim Namen (~/hourani/positionen/islamic-banking.md Z. 379, 395, 411); seine KT-Sätze stehen nach Elias SEO110-01 im Abschnitt
 * „Muss ich als Muslim zur KT Bank?“. Sonst steht kein Anbieter neben einem Urteil von ihm (SYSTEM-BEITRAG Regel 46).
 * Quelle Hourani: ~/hourani/positionen/bankkonten.md, ilmCast Folge 13 (10.04.2026), Zeit je Satz im Kommentar über dem Absatz.
 * Nebenwörter der Beitragskarte (islamische-bank-deutschland.seo.json): Platz je Wort in der Notiz data/seo/seo108/bau-a.md.
 * Entscheidungen mit Quelle: data/seo/seo108/bau-a.md.
 */

const PFAD = "/blog/islamische-bank-deutschland";
const URL_VOLL = `${SITE}${PFAD}`;
/** Seite der Bank, auf der sie ihr Prinzip beschreibt (gelesen 05.12.2026 und 06.12.2026). */
export const KT_QUELLE = "https://www.kt-bank.de/ueber-uns/islamic-banking/";
/** Seite der KT Bank zum Girokonto (gelesen 07.12.2026): „Ihr GiroKonto kostet 0 € – ohne Dispo und ohne Überziehungszinsen.“ und „Kostenlos bedeutet bei uns kostenlos – keine Gebühren, keine Zinsen, kein Dispositionskredit.“ */
export const KT_GIRO_QUELLE = "https://www.kt-bank.de/privatkunden/konten-karten/girokonto/";
/** Seite des Ethikrats der KT Bank (gelesen 06.12.2026): „Das überprüft und überwacht der Ethikrat, welcher sich an den international anerkannten AAOIFI-Standards orientiert.“ */
export const KT_ETHIKRAT_QUELLE = "https://www.kt-bank.de/ueber-uns/ethikrat/";
/** Verbraucherzentrale Berlin, „Verbraucherinformation: Islamic Finance“, Stand 16.06.2015 (gelesen 08.12.2026): Zinsverbot, Spekulation, Glücksspiel, unethische Geschäfte; Murabaha-Modell; „unterschiedliche Auslegungen“. */
export const VZ_QUELLE = "https://www.verbraucherzentrale-berlin.de/sites/default/files/migration_files/media236385A.pdf";
/** Wikipedia „Islamisches Bankwesen“ (gelesen 08.12.2026): Teilbereich des islamischen Finanzwesens. */
export const WIKI_QUELLE = "https://de.wikipedia.org/wiki/Islamisches_Bankwesen";
/** Deutsche Bundesbank, Monatsbericht April 2019, „Zinsweitergabe im Niedrigzinsumfeld“, S. 48 (Abruf 06.12.2026). */
export const BUNDESBANK_QUELLE = "https://www.bundesbank.de/resource/blob/794132/adf33ddb2ee5562b097d1725637f213d/mL/2019-04-niedrigzinsumfeld-data.pdf";
/** Hourani, ilmCast Folge 13 „Haram oder Halal? Umgang mit modernen Finanzthematiken!“ (Fundstellen je Satz im Kommentar). Name im Satz, nie in Klammern (Elias w7). */
export const HOURANI = "Sheikh Ibrahim Hourani";
const GESCHAEFT = "/vergleich/geschaeftskonto";
/**
 * SEO117 Runde 3 (Vault data/seo/seo117/wettbewerb-runde3.md, Punkte 8.3 und 9.1, Belege per curl am 08.12.2026):
 * BaFin-Unternehmensdatenbank, KT Bank AG (BaFin-ID 10129820): „CRR-Kreditinstitut, Kreditinstitut, SSM-Institut“, Erlaubnis „Einlagengeschäft (§ 1 Abs. 1 Satz 2 Nr. 1 KWG)“
 * und „Kreditgeschäft (§ 1 Abs. 1 Satz 2 Nr. 2 KWG)“ je seit 16.03.2015. Impressum der KT Bank: „Zuständige Aufsichtsbehörden: Europäische Zentralbank … Bundesanstalt für
 * Finanzdienstleistungsaufsicht“. Sparen-Seite der KT Bank: „Als Mitglied der Entschädigungseinrichtung deutscher Banken sind Ihre Einlagen bei der KT Bank zudem bis zu einem
 * Betrag von 100.000 € gesetzlich abgesichert.“ Seite der EdB: „die EdB bis maximal 100.000 Euro pro Kunde und Bank entschädigt“. Über-uns-Seite der KT Bank: „Die KT Bank AG ist
 * ein Unternehmen der Kuveyt Türk Beteiligungsbank A.Ş., Istanbul“ und „Das Kuwait Finance House ist mit einem Anteil von über 58 Prozent Hauptgesellschafter der Kuveyt Türk“.
 * Insha (Punkt 8.4) und Österreich/Schweiz (Punkt 9.3) sowie die IFSB-Zahl (Punkt 9.4) sind ohne Primärbeleg weggelassen (Bericht bau-runde3.md).
 */
export const BAFIN_KT_QUELLE = "https://portal.mvp.bafin.de/database/InstInfo/institutDetails.do?cmd=loadInstitutAction&institutId=129820";
export const KT_EINLAGEN_QUELLE = "https://www.kt-bank.de/privatkunden/sparen/";
export const EDB_QUELLE = "https://www.edb-banken.de/";
export const KT_UEBER_QUELLE = "https://www.kt-bank.de/ueber-uns/";
/**
 * SEO118 R10 B2c (bauliste-runde10.md; wettbewerb-runde3.md 8.4; suchen-runde2.md Muster 5: Gemini nennt „App Insha eingestellt“). Primärquelle, per curl gelesen am 09.12.2026:
 * getinsha.com „Unfortunately, getinsha had to be discontinued as of December 31, 2023. Your account and card were terminated on this date.“; „Solaris maintained your getinsha
 * account and issued the debit cards“; „You will not lose your funds, and can submit a withdrawal request to our Solaris Help Center“. Google-Vorschläge 09.12.2026: „insha bank“,
 * „insha bank konto eröffnen“, „insha bank app“ (Leute suchen das Konto noch). Insha heißt hier nie „islamische Bank“ (Elias SEO100-06).
 */
export const INSHA_QUELLE = "https://www.getinsha.com/";
const KT_PLATZ = platzVon(KT_ID);
/** Halal-Extra der KT Bank, erklärt wie Elias es sagt (VW1-01), aus bankZeilen.ts. */
const KT_EXTRA = ktExtraSaetze(KT_PLATZ, giroAnzahl);
const TOP3 = giroReihe.slice(0, 3);

const NR_EINS_ZINS_UND_DISPO = NR_EINS.werte.zinsfreiAbStart === "gut" && NR_EINS.werte.keinDispoAbStart === "gut";
const SCHLUSS = {
  titel: `Keine Zinsen, kein Dispo, für jeden kostenlos: mein Platz 1 unter ${giroAnzahl} Girokonten`,
  knopfText: "Ich möchte starten",
  ziel: NR_EINS.link!,
  partner: true,
};
const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

const kt = daten(KT_ID);

/**
 * Startseiten-Screenshots der Banken wie bis 0d396804 (Elias SEO112-01: „Screenshots waren doch immer wichtig“; ENDSYSTEM B6: abgerundete Ecken, kein Rahmen,
 * keine Unterzeile, ohne Zins-, Prämien- und Altersvorsorge-Werbung, ohne Mauszeiger). Ein Bild steht nur, wenn die Datei da ist (`fotoDa`).
 * Norisbank und Consorsbank seit 06.12. mit neuen Bildern (das alte Norisbank-Bild hatte Flaschen und einen Mauszeiger, das alte Consorsbank-Bild „200 Euro Prämie“):
 * Norisbank /girokonto/privatkunden/vergleich-girokonten.html oben, Consorsbank /web/Girokonto/Kontaktloses-Bezahlen oben (die Girokonto-Seite wirbt oben mit Prämie).
 */
const foto = (src: string, alt: string, breite: number, hoehe: number): EintragFoto | null => (fotoDa(src) ? { src, alt, breite, hoehe } : null);
const KT_FOTO = foto("/blog/islamische-bank/kt-bank.jpg", "Bildschirmfoto der Startseite der KT Bank mit dem Satz Hallo, neues Banking", 1438, 818);
const KT_APP_BILDER = [
  { src: "/vergleich/konto-app/kt-bank-1.webp", alt: "App der KT Bank: Girokonto und Goldkonto mit Kontostand und den letzten Transaktionen", breite: 1080, hoehe: 1920 },
  { src: "/vergleich/konto-app/kt-bank-2.webp", alt: "App der KT Bank: Mastercard Debitkarte zum Girokonto", breite: 1080, hoehe: 1920 },
];
const KONTO_FOTO: Record<string, EintragFoto | null> = {
  "norisbank-top-girokonto": foto("/blog/islamische-bank/norisbank-girokonto.jpg", "Bildschirmfoto der Girokonto-Seite der Norisbank mit dem Satz Mehr Freiheit im Alltag, Girokonto inklusive", 1440, 810),
  "bbbank-bettersmart": foto("/blog/islamische-bank/bbbank-girokonto.jpg", "Bildschirmfoto der Seite „Unsere Karten“ zum Girokonto der BBBank", 1280, 720),
  "consorsbank-girokonto": foto("/blog/islamische-bank/consorsbank-girokonto.jpg", "Bildschirmfoto der Girokonto-Seite der Consorsbank zum kontaktlosen Bezahlen", 1440, 810),
};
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
/**
 * SEO117 R4 (08.12.2026, Vault data/seo/seo117/funnel-landkarte.md Rang 11, Abschnitt 4 Variante 1): das Jahr kommt in den Title-Tag (59 Zeichen), Hauptwort und Frage bleiben.
 * Die H1 trägt dazu „wirklich“, damit Title und H1 nicht gleich sind (SEO117 R2 P6, Semrush „Title gleich H1“). Kein Titel-Entscheid von Elias dagegen (SEO107-01: „guck ob der gut ist“).
 */
export const TITEL = "Islamische Bank Deutschland 2026: Muss es wirklich die KT Bank sein?";
export const TITLE_TAG = "Islamische Bank Deutschland 2026: Muss es die KT Bank sein?";
export const META = `Islamische Bank Deutschland: Es gibt nur die KT Bank. Was sie islamisch macht, was ihr im Alltag fehlt und welche Girokonten ohne Zinsen und ohne Dispo gehen.`;
const VEROEFFENTLICHT = { text: "06.12.2026", iso: "2026-12-06T09:00:00+01:00" };
/** SEO116 Hebel 3 (08.12.2026): neue Abschnitte zu Islamic Banking, islamischem Kredit und der Alternative zur KT Bank. SEO118 R10 B2 (09.12.2026): Frage „beste Bank für Muslime“, Insha. */
const AKTUALISIERT = { text: "09.12.2026", iso: "2026-12-09T09:00:00+01:00" };
/** Stand der Vergleichsdaten in den Tabellen (Daten zuletzt am 06.12.2026 gesammelt, am 07.12.2026 nicht neu erhoben); AKTUALISIERT ist das Datum der Textänderung. */
const DATEN_STAND = "06.12.2026";
export { VEROEFFENTLICHT, AKTUALISIERT, PFAD };
const RECHTSHINWEIS =
  "Die Reihenfolge folgt unserem Girokonto-Vergleich.";

/** Überschriften in Elias' Reihenfolge (SEO108-01). Keine Überschrift wiederholt eine andere. */
export const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  stufen: { id: "was-macht-eine-bank-islamisch", text: "Was macht eine Bank islamisch?" },
  /** SEO116 Hebel 3: Keyword Gap „islamic banking“ 390, „sharia banking“ 320, „halal banking“ 210 (Vault data/seo/seo116/google-semrush-tag1.md, 3b). */
  islamic: { id: "was-ist-islamic-banking", text: "Was ist Islamic Banking?" },
  kt: { id: "kt-bank", text: "Die KT Bank: die einzige islamische Bank in Deutschland" },
  banking: { id: "islamic-banking-deutschland", text: "Wie funktioniert Islamic Banking in Deutschland?" },
  /** Semrush Runde 2 (data/seo/seo116/semrush-runde2.md, Abschnitt 5): „wie funktionieren islamische banken“ (je 20), „how do islamic banks make money without interest“; „murabaha“ 110, KD 26. */
  verdienen: { id: "wie-verdienen-islamische-banken-geld", text: "Wie verdienen islamische Banken Geld?" },
  vertraege: { id: "murabaha-musharaka-mudaraba", text: "Was sind Murabaha, Musharaka und Mudaraba?" },
  /** „islamischer kredit“ 90, „islamische bank kredit“ 170, „kredit islamische bank“ 140, „murabaha“ 110 (Keyword Gap). */
  kredit: { id: "islamischer-kredit", text: "Gibt es einen islamischen Kredit?" },
  /** SEO117 Runde 3 (wettbewerb-runde3.md 8.3): Sicherheit der KT Bank mit Einlagensicherung und Eigentümer, Belege oben. */
  sicher: { id: "ist-die-kt-bank-sicher", text: "Ist die KT Bank sicher?" },
  top3: { id: "kt-bank-gegen-top-3", text: "KT Bank gegen meine Top 3" },
  muss: { id: "muss-ich-zur-kt-bank", text: "Muss ich als Muslim zur KT Bank?" },
  reicht: { id: "wenn-die-kt-bank-nicht-reicht", text: "Was, wenn die KT Bank nicht reicht?" },
  /** „KT Bank Alternative“ (Hebel 3): eigene Frage mit dem Weg in den Girokonto-Vergleich, als H3 unter „Was, wenn die KT Bank nicht reicht?“. */
  alternative: { id: "alternative-zur-kt-bank", text: "Welche Alternative gibt es zur KT Bank?" },
  /** SEO118 R10 B2c: Insha mit Datum des Endes (INSHA_QUELLE). */
  insha: { id: "insha-eingestellt", text: "Insha eingestellt: welches Girokonto jetzt?" },
  noris: { id: "norisbank", text: "Norisbank" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zur islamischen Bank" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.stufen.id, titel: H.stufen.text },
  { id: H.islamic.id, titel: H.islamic.text },
  { id: H.verdienen.id, titel: H.verdienen.text },
  { id: H.vertraege.id, titel: H.vertraege.text, tief: true },
  { id: H.kt.id, titel: H.kt.text },
  { id: H.banking.id, titel: H.banking.text, tief: true },
  { id: H.kredit.id, titel: H.kredit.text, tief: true },
  { id: H.sicher.id, titel: H.sicher.text },
  { id: H.top3.id, titel: H.top3.text },
  { id: H.muss.id, titel: H.muss.text },
  { id: H.reicht.id, titel: H.reicht.text },
  { id: H.alternative.id, titel: H.alternative.text, tief: true },
  { id: H.insha.id, titel: H.insha.text, tief: true },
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
/** Was die KT Bank laut Vergleichsdaten nicht kann, als Beispiel für „mehr von deinem Girokonto“ (Elias SEO110-01). */
const KT_MEHR = [DATEN_AUSSAGEN.ktOhneEinzahlen ? "Bargeld einzahlen" : "", DATEN_AUSSAGEN.ktOhneApplePay ? "Apple Pay" : ""].filter(Boolean);

/**
 * Stufen-Tabelle (Elias SEO108-01: „Es gibt Banken, die komplett islamisch sind, also auch kein Geldverleih. Gibt's eine Banken, die ohne Zinsen arbeiten“;
 * „Dreier-Reihenfolge“). Kurze Werte statt Sätze (Elias SEO108-02: Tabellen für ChatGPT und Gemini; SEO108-01: „an, aus“). Zahlen gezählt aus den Daten.
 * Zeile „Bank verleiht selbst Geld gegen Zins“: KT Bank nach ihrer Seite (KT_QUELLE), normale Banken „in der Regel ja“ nach der Bundesbank (BUNDESBANK_QUELLE);
 * nicht „ja“, weil es Banken ohne Kreditvergabe gibt (Hourani Folge 13, 00:38:37 „Es gibt ja einige Online-Banken, die keine Kredite vergeben.“).
 */
export const STUFEN_SPALTEN = ["Islamische Bank", "Girokonto ohne Zinsen", "Girokonto mit Zinsen oder Dispo"];
const s = DATEN_AUSSAGEN.stufen;
const BEISPIEL_MIT_ZINS = giroReihe.find((a) => a.werte.zinsfreiAbStart === "schlecht" && a.name !== NR_EINS.name) ?? null;
export const STUFEN_ZEILEN: { merkmal: string; werte: string[] }[] = [
  // SEO111 (Elias SEO110-08: „in meinem Vergleich 1 und 57 … Glaubst du, ChatGPT will so eine Tabelle?“): keine Zählungen „X von Y“ in den Zellen, knappe Werte.
  { merkmal: "Zinsen aufs Guthaben", werte: ["nein", "nein", s.mitZins * 2 > s.mit ? "meist ja" : "teils ja"] },
  { merkmal: "Dispo ab Start", werte: ["nein", "nein", s.mitDispo * 2 > s.mit ? "meist ja" : "teils ja"] },
  { merkmal: "Bank verleiht selbst Geld gegen Zins", werte: ["nein", "in der Regel ja", "in der Regel ja"] },
  /* SEO117 Runde 3 (wettbewerb-runde3.md 8.5): je Stufe ein Beispiel aus den Daten. Ohne Zinsen: die Nr. 1 des Vergleichs; mit Zinsen: das erste Konto der Reihenfolge,
     bei dem die Zinsen laut Beleg nicht abschaltbar sind (zinsfreiAbStart „schlecht“), nie eines mit offenem Feld. */
  ...(BEISPIEL_MIT_ZINS && NR_EINS_ZINS_UND_DISPO ? [{ merkmal: "Beispiel", werte: ["KT Bank", NR_EINS.name, BEISPIEL_MIT_ZINS.name] }] : []),
];

/**
 * Grundsätze des Islamic Banking als kurze Tabelle (SEO116 Hebel 3). Die vier Begriffe und ihre Übersetzung stehen in der Verbraucherinformation „Islamic Finance“
 * der Verbraucherzentrale Berlin (VZ_QUELLE, Stand 16.06.2015): „Zinsverbot“ („Riba“), „Gharar“ („übersetzbar mit ‚Unsicherheit‘ und interpretierbar als ‚Spekulation‘“),
 * „Maysir“ („Glücksspiel“), „Unrein (‚Haram‘)“ für Produktion und Handel von Alkohol, Tabak, Schweinefleisch, Glücksspiel, Pornografie und Prostitution. Keine eigene
 * Aussage der Seite über das, was erlaubt ist: Die Tabelle gibt die Quelle wieder.
 */
export const PRINZIPIEN_SPALTEN = ["Bedeutung"];
export const PRINZIPIEN_ZEILEN: { merkmal: string; werte: string[] }[] = [
  { merkmal: "Riba", werte: ["Zinsen"] },
  { merkmal: "Gharar", werte: ["Unsicherheit und Spekulation"] },
  { merkmal: "Maysir", werte: ["Glücksspiel und Wetten"] },
  { merkmal: "Haram", werte: ["Geschäftsfelder wie Alkohol, Tabak, Glücksspiel"] },
];

/**
 * Vertragsarten (Semrush Runde 2): Murabaha nach VZ_QUELLE („Die Bank kauft das Objekt, der Kreditnehmer kauft es der Bank mit einem Aufschlag ab und bezahlt später und/oder in Raten“),
 * Mudaraba nach VZ_QUELLE („investiert die Bank als Vermögensverwalter … die Einlagen in schariakonforme Unternehmungen“, Anleger erhält „einen vorher fixierten Anteil am
 * erwirtschafteten Ertrag“, „Bei diesen Konten können für den Anleger Verluste entstehen“), Musharaka nach VZ_QUELLE („Kapitalgeber und Kapitalnehmer beteiligen sich in einer Art Joint
 * Venture gemeinsam an Unternehmungen … und haften“). Die Verbraucherzentrale schreibt „Mudarabah“ und „Musharakah“, die Seite die Suchschreibweise der Keywords.
 */
export const VERTRAEGE_SPALTEN = ["So läuft es", "Wofür"];
export const VERTRAEGE_ZEILEN: { merkmal: string; werte: string[] }[] = [
  { merkmal: "Murabaha", werte: ["Die Bank kauft das Objekt und verkauft es mit Aufschlag weiter", "Finanzierung"] },
  { merkmal: "Mudaraba", werte: ["Die Bank investiert das Geld des Anlegers, beide teilen den Ertrag", "Geldanlage"] },
  { merkmal: "Musharaka", werte: ["Kapitalgeber und Kapitalnehmer beteiligen sich gemeinsam an einem Unternehmen", "Finanzierung mit Eigenkapital"] },
];

/**
 * SEO117 Runde 3 (wettbewerb-runde3.md 9.2): islamische Bank gegen normale Bank. Islamische Bank nach KT_QUELLE (Kauf mit Finanzierungsaufschlag; „keine festgelegten Renditen“),
 * KT_ETHIKRAT_QUELLE (Ethikrat nach AAOIFI), Einlagensicherung nach KT_EINLAGEN_QUELLE und EDB_QUELLE („Die Einlagen sind
 * in Deutschland bis zu 100.000 Euro gesetzlich geschützt“). Normale Bank nach BUNDESBANK_QUELLE (Kredite gegen Zins) und EDB_QUELLE. Kurze Werte, keine Sätze.
 */
export const UNTERSCHIED_SPALTEN = ["Normale Bank", "Islamische Bank"];
export const UNTERSCHIED_ZEILEN: { merkmal: string; werte: string[] }[] = [
  { merkmal: "Finanzierung", werte: ["Kredit gegen Zins", "Kauf mit Aufschlag"] },
  { merkmal: "Ertrag auf Einlagen", werte: ["Zins möglich", "Anteil am Ertrag"] },
  { merkmal: "Feste Rendite", werte: ["möglich", "keine Zusage"] },
  { merkmal: "Ethikrat prüft", werte: ["nein", "ja"] },
  { merkmal: "Einlagensicherung", werte: ["bis 100.000 €", "bis 100.000 €"] },
];

/** „Passt zu“ je Konto, zuletzt in der Tabelle (03-regeln B7); Herkunft je Zeile in bankZeilen.ts. */
export const PASST_ZU = PASST_ZU_KONTO;

/** KT Bank gegen die Top 3 (Elias SEO108-01: „KT Bank versus unserer Top 3“). Jede Zelle aus den Daten, kurze Werte. */
const VERGLEICH_IDS = [KT_ID, ...TOP3.map((a) => a.id)];
export const VERGLEICH_SPALTEN = VERGLEICH_IDS.map((id) => daten(id).name);
const EINZAHLEN_KURZ = ["nein", "gegen Gebühr", "ja"];
export const VERGLEICH_ZEILEN: { merkmal: string; werte: string[] }[] = [
  { merkmal: "Kosten im Monat", werte: VERGLEICH_IDS.map((id) => tabellenZeile(id).kosten) },
  { merkmal: "Zinsen aufs Guthaben", werte: VERGLEICH_IDS.map(zinsKurz) },
  { merkmal: "Dispo", werte: VERGLEICH_IDS.map(dispoKurz) },
  { merkmal: "Apple Pay", werte: VERGLEICH_IDS.map((id) => ja(id, "applePay")) },
  { merkmal: "Abheben kostenlos", werte: VERGLEICH_IDS.map(abhebenKurz) },
  { merkmal: "Bargeld einzahlen", werte: VERGLEICH_IDS.map((id) => EINZAHLEN_KURZ[einzahlenStufe(id)]) },
  { merkmal: "Filialen", werte: VERGLEICH_IDS.map((id) => ja(id, "filialen")) },
  { merkmal: "Passt zu", werte: VERGLEICH_IDS.map((id) => PASST_ZU[id] ?? "") },
];

/**
 * Die ersten drei Konten des Girokonto-Vergleichs als gleich gewichtete Einträge unter „Was, wenn die KT Bank nicht reicht?“ (Elias, Rückmeldung 06.12.2026:
 * die Top 3 statt nur die Norisbank). Jede Zeile nur aus den Vergleichsdaten: Kosten (tabellenZeile), Karte, Abheben, Einzahlen, „Passt zu“ (PASST_ZU_KONTO).
 * Kein Platz im Text; die Reihenfolge ist die des Vergleichs.
 */
const kartePunkt = (id: string): string | null => {
  const a = daten(id);
  const m = /^(\w+),\s*(.+)$/.exec(w(a, "debitkarte"));
  if (!m || !hatGirocard(id) || !istNull(geld(w(a, "girocard"))) || !istNull(geld(m[2]))) return null;
  return `Girocard und ${m[1].replace(/^VISA$/, "Visa")} Debitkarte kosten 0 €`;
};
const alleOhneZinsUndDispo = (id: string) => daten(id).werte.zinsfreiAbStart === "gut" && daten(id).werte.keinDispoAbStart === "gut";
const eintragAbsaetze = (id: string, erster: boolean): ReactNode[] => {
  const ersterSatz = !alleOhneZinsUndDispo(id)
    ? " steht unter den ersten drei meines Vergleichs."
    : erster
      ? " zahlt keine Guthabenzinsen, und nach der Eröffnung wird dir kein Dispo eingeräumt."
      : " ist es genauso: keine Guthabenzinsen, kein Dispo ab Start.";
  const absaetze: ReactNode[] = [
    <>
      <NameLink datenId={id} />
      {ersterSatz}
    </>,
  ];
  if (id === NR_EINS.id) {
    absaetze.push("Die Bank legt dazu ein Top-Zinskonto an, ein eigenes Tagesgeld. Zinsen gibt es nur dort. Zahl dort nichts ein, dann bleibt es leer.");
  }
  /** Norisbank seit 01.12.2026 ohne Bedingung kostenlos (girokontoBonus.ts, Beleg Startseite und Preisaushang). */
  if (id === "norisbank-top-girokonto") {
    absaetze.push("Die Kontoführung kostet 0 € im Monat, ohne Mindestgeldeingang und ohne Altersgrenze. Das Konto passt also zu jedem, auch zum Schüler und zum Rentner.");
  }
  return absaetze;
};
const eintragPunkte = (id: string): string[] => {
  const t = tabellenZeile(id);
  const abheben = /^Unbegrenzt$/i.test(w(daten(id), "abhebungen")) ? "Bargeld abheben ohne Grenze kostenlos" : "";
  return [kartePunkt(id) ?? "", abheben, t.einzahlen ? `Bargeld einzahlen: ${t.einzahlen}` : ""].filter(Boolean);
};
const eintragKosten = (id: string) =>
  id === NR_EINS.id && istNull(geld(w(NR_EINS, "kontofuehrung"))) ? "0 € im Monat, ohne Bedingung und für jedes Alter." : tabellenZeile(id).kosten;
const EINTRAG_ID: Record<number, string> = { 0: H.noris.id, 1: "bbbank", 2: "consorsbank" };

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

/**
 * FAQ: die zwei KI-Fragen der Bauliste Z01 wörtlich (KF 9 „Gibt es in Deutschland eine islamische Bank?“, KF 18 „Welche Bank ist halal in Deutschland?“,
 * antwortZuerst.test.tsx), die Nebenwörter der Karte, die keine eigene Überschrift tragen (Elias SEO108-01: weniger Überschriften).
 * SEO112: „N26 Alternative“ ist raus (Elias SEO111-02: Marken-Alternativen bleiben draußen), sie steht als FAQ im Girokonto-Vergleich.
 */
export const FRAGEN: Frage[] = [
  {
    frage: "Gibt es in Deutschland eine islamische Bank?",
    antwort: [
      // SEO118 R10 B2b: „islamische banken deutschland“ (140, Karte FAQ) wortgleich im ersten Satz; der alte dritte Satz („Weitere islamische Banken in Deutschland …“) ist darin aufgegangen.
      "Ja, eine: Wer islamische Banken in Deutschland sucht, findet nur die KT Bank AG in Frankfurt am Main. Sie schreibt über sich, sie sei die erste und einzige Bank in Deutschland mit islamkonformem Geschäftsmodell.",
      "Eine muslimische Bank nur für Muslime ist sie nicht: Die KT Bank schreibt, sie sei offen für alle Kunden, unabhängig von Nationalität oder Religionszugehörigkeit.",
    ],
  },
  {
    frage: "Welche Bank ist halal in Deutschland?",
    antwort:
      "Suchst du eine Halal Bank, zeige ich dir hier, was der Anbieter zu Zinsen und Dispo sagt, jeweils mit Quelle und Stand. Eine islamische Bank ist in Deutschland nur die KT Bank.",
  },
  /*
   * SEO118 R10 B2a (bauliste-runde10.md; suchen-runde2.md Muster 4: Google Platz 5 bei „beste bank für muslime“): die Frage im Wortlaut der Suche, die Antwort sagt kein
   * eigenes „die beste“, sondern nennt die eine islamische Bank und Platz 1 des Girokonto-Vergleichs aus den Daten (Regelbuch woerter-und-ton, Nie: „auch bei den besten nur zum
   * Vergleich schicken“). Normale Banken heißen nie „islamische Bank“ (nurEineIslamischeBank.test.ts).
   */
  {
    frage: "Welche ist die beste Bank für Muslime?",
    antwort: [
      `Die einzige islamische Bank in Deutschland ist die KT Bank. Fürs Alltagskonto liegt in meinem Girokonto-Vergleich ${artikel(NR_EINS.name)} vorn${NR_EINS_ZINS_UND_DISPO ? ", ohne Guthabenzinsen und ohne Dispo ab Start" : ""}.`,
      ...(KT_MEHR.length ? [`Welche zu dir passt, hängt an deinem Alltag: ${KT_MEHR.join(" und ")} ${KT_MEHR.length > 1 ? "gehen" : "geht"} bei der KT Bank nicht.`] : []),
      <>
        Alle {giroAnzahl} Girokonten nebeneinander: <TL to={GIRO}>{ANKER_GIRO}</TL>.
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
    frage: "Gibt es Halal Banking oder Sharia Banking in Deutschland?",
    antwort: `Als Bank mit islamischem Geschäftsmodell gibt es in Deutschland nur die KT Bank. Dazu kommen ${OHNE_ZINS_NORMAL} normale Girokonten in meinem Vergleich, die ohne Guthabenzinsen und ohne Dispo ab Start laufen.`,
  },
  {
    frage: "Was ist der Unterschied zwischen Islamic Banking und Islamic Finance?",
    antwort: [
      <>
        Islamic Finance ist das islam- und schariakonforme Finanzwesen, so schreibt es die {extern(VZ_QUELLE, "Verbraucherzentrale Berlin")}. Islamic Banking ist laut{" "}
        {extern(WIKI_QUELLE, "Wikipedia")} ein Teilbereich davon: die Bankgeschäfte.
      </>,
      <>
        Wie islamische Anleihen funktionieren, liest du unter <TL to="/blog/sukuk">Sukuk, die islamische Alternative zur Anleihe</TL>.
      </>,
    ],
  },
  {
    frage: "Gibt es islamische Banken in Frankfurt und Köln?",
    antwort: [
      "Ja, die KT Bank AG ist die islamische Bank in Frankfurt am Main. Sie sitzt am Platz der Einheit 2 und hat dort eine Filiale.",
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
      citation: quellenZitate(QUELLEN_LISTE),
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
          In Deutschland nennt sich genau eine Bank islamisch, die KT Bank in Frankfurt. Viele Muslime suchen ein islamisches Girokonto, bei dem ihr Geld nicht im Zinssystem arbeitet. Die KT Bank{" "}
          {extern(KT_QUELLE, "verleiht kein Geld gegen Zins")}.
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
              <strong>Ohne Zinsen geht auch woanders:</strong> Bei {OHNE_ZINS_NORMAL} der {giroAnzahl} Girokonten in meinem Vergleich gibt es keine
              Guthabenzinsen und ab Start keinen Dispo. Für dein Alltagskonto musst du also nicht zur KT Bank wechseln.
            </li>
            <li>
              <strong>Im Alltag fehlt der KT Bank einiges:</strong> {nennen(KT_MINUS)}. In meinem Vergleich liegt sie auf Platz {KT_PLATZ} von {giroAnzahl}.
            </li>
            <li>
              <strong>Islamic Banking:</strong> Bankgeschäfte nach den Regeln des Islam. Die <a href={`#${H.islamic.id}`}>Grundsätze dahinter</a> stehen weiter unten.
            </li>
          </ul>
          <p>
            Alle {giroAnzahl} Girokonten nebeneinander: <TL to={GIRO}>{ANKER_GIRO}</TL>.
          </p>
        </Fliesstext>
      </section>

      {/* Block 1: Top 3 der Konten, zum Freebie (Elias SEO108-01: „Meine Top 3 Konten für Muslime“; ENDSYSTEM R1.45: Zahl aus den Daten). */}
      <Base44Aufruf
        erster
        form="top3"
        titel={`Meine Top 3 Girokonten für Muslime aus ${giroAnzahl}`}
        knopfText="Zu meiner Top 3"
        ziel={TOP3_ZIEL_KONTO}
        logos={GIRO_LOGOS}
        stelle="text-frueh"
      />

      <section>
        <H2 id={H.stufen.id}>{H.stufen.text}</H2>
        <Fliesstext>
          <p>Islamische Banken verzichten auf Zinsen auch dort, wo du sie nicht siehst. Es gibt drei Stufen.</p>
          <p>
            Eine islamische Bank zahlt dir keine Zinsen und verleiht selbst kein Geld gegen Zins. Ein normales Girokonto ohne Zinsen zahlt dir nichts, aber die Bank arbeitet weiter mit
            Zinsen.
          </p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Merkmal"
            kompakt
            beschriftung="Drei Stufen: islamische Bank, Girokonto ohne Zinsen und Girokonto mit Zinsen oder Dispo"
            spalten={STUFEN_SPALTEN}
            hervorgehobeneSpalte={0}
            zeilen={STUFEN_ZEILEN.map((z) => ({ schluessel: z.merkmal, merkmal: z.merkmal, werte: z.werte }))}
            quelle={`Angaben der Anbieter, gesammelt im Girokonto-Vergleich auf finanzmuslim.com, Stand ${DATEN_STAND}.`}
          />
        </div>
        <Fliesstext>
          <p>
            Warum zählt die dritte Zeile? Normale Banken finanzieren sich laut der {extern(BUNDESBANK_QUELLE, "Deutschen Bundesbank")} zum Teil mit den Einlagen ihrer Kunden und
            vergeben Kredite gegen Zins.
          </p>
          <p>Ein Girokonto ohne Zinsen macht darum noch keine zinsfreie Bank: Auch dein Geld ohne Zinsen arbeitet dort weiter. Daran bist du nicht aktiv beteiligt.</p>
          <p>
            Wie du ein normales Girokonto ohne Zinsen einrichtest: <TL to="/blog/girokonto-ohne-zinsen">{TITEL_GIRO_OHNE_ZINSEN}</TL>.
          </p>
          {/* SEO117 Runde 3 (wettbewerb-runde3.md 9.2): islamische Bank gegen normale Bank, Werte und Belege bei UNTERSCHIED_ZEILEN. */}
          <p>So unterscheidet sich eine islamische Bank von einer normalen Bank in Deutschland.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Merkmal"
            kompakt
            beschriftung="Normale Bank und islamische Bank im Vergleich: Finanzierung, Ertrag auf Einlagen, feste Rendite, Ethikrat und Einlagensicherung"
            spalten={UNTERSCHIED_SPALTEN}
            hervorgehobeneSpalte={1}
            zeilen={UNTERSCHIED_ZEILEN.map((z) => ({ schluessel: z.merkmal, merkmal: z.merkmal, werte: z.werte }))}
            quelle={
              <>
                Seiten der KT Bank zu {extern(KT_QUELLE, "Islamic Banking")} und {extern(KT_ETHIKRAT_QUELLE, "Ethikrat")}, {extern(BUNDESBANK_QUELLE, "Deutsche Bundesbank")},{" "}
                {extern(EDB_QUELLE, "Entschädigungseinrichtung deutscher Banken")}, gelesen am 08.12.2026.
              </>
            }
          />
        </div>
      </section>

      {/*
        SEO116 Hebel 3 (maximum-urteil.md, Keyword Gap): „Islamic Banking“ als Frage mit der Antwort im ersten Satz. Der erste Satz folgt der Beschreibung der KT Bank
        auf ihrer Seite (KT_QUELLE: „Als ‚islamisches / islamkonformes Bankwesen / Islamic Banking‘ wird die Führung von Bank- und Finanzgeschäften bezeichnet, die im
        Einklang mit den Regeln … des Islam … stehen“). Die vier Grundsätze und „zum Teil unterschiedliche Auslegungen“ nach der Verbraucherzentrale Berlin (VZ_QUELLE).
        Keine eigene religiöse Aussage, kein Halal-Urteil, kein Gelehrter, keine andere Bank im selben Satz wie „islamisch“.
      */}
      <section>
        <H2 id={H.islamic.id}>{H.islamic.text}</H2>
        <Fliesstext>
          <p>
            Islamic Banking heißt islamkonformes Bankwesen: Bank- und Finanzgeschäfte, die im Einklang mit den Regeln des Islam geführt werden. So beschreibt es die{" "}
            {extern(KT_QUELLE, "KT Bank auf ihrer Seite zum Islamic Banking")}.
          </p>
          <p>
            Die {extern(VZ_QUELLE, "Verbraucherzentrale Berlin")} nennt vier Grundsätze. Sie weist darauf hin, dass es zum Teil unterschiedliche Auslegungen gibt.
          </p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Grundsatz"
            beschriftung="Vier Grundsätze des Islamic Banking: Riba, Gharar, Maysir und Haram mit ihrer Bedeutung"
            spalten={PRINZIPIEN_SPALTEN}
            zeilen={PRINZIPIEN_ZEILEN.map((z) => ({ schluessel: z.merkmal, merkmal: z.merkmal, werte: z.werte }))}
            quelle="Verbraucherzentrale Berlin, Verbraucherinformation Islamic Finance, Stand 16.06.2015."
          />
        </div>
        <Fliesstext>
          <p>
            Zum Zinsverbot lies <TL to="/blog/zinsen-im-islam">{beitragName("/blog/zinsen-im-islam")}</TL>.
          </p>
        </Fliesstext>
      </section>

      {/*
        Semrush Runde 2 (semrush-runde2.md, Bauauftrag 3): „Wie verdienen islamische Banken Geld?“ mit der Antwort im ersten Satz, dazu die drei Vertragsarten als H3 mit kurzer Tabelle.
        Alles nach KT_QUELLE (Kreditgeschäft: Finanzierungsaufschlag; Einlagengeschäft: Erfolgsbeteiligung, Partizipationssatz „beispielsweise 85%“) und VZ_QUELLE. Keine eigene
        religiöse Aussage, kein Halal-Urteil, keine Werbung für ein Produkt.
      */}
      <section>
        <H2 id={H.verdienen.id}>{H.verdienen.text}</H2>
        <Fliesstext>
          <p>
            Islamische Banken verdienen am Aufschlag beim Verkauf von Gütern und am Anteil am Ertrag, nicht an Zinsen. Das beschreibt die {extern(VZ_QUELLE, "Verbraucherzentrale Berlin")}, die
            KT Bank nennt dieselben zwei Wege.
          </p>
          <p>
            Beim Beteiligungskonto steht {extern(KT_QUELLE, "im Beispiel der KT Bank")}: 85 Prozent des Überschusses nach Abzug der Produktkosten gehen an den Kunden, 15 Prozent an die Bank.
          </p>
        </Fliesstext>
        <H3 id={H.vertraege.id}>{H.vertraege.text}</H3>
        <Fliesstext>
          <p>Murabaha, Musharaka und Mudaraba sind drei Vertragsarten des Islamic Banking. Die Tabelle zeigt, wie sie laufen.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Vertrag"
            beschriftung="Murabaha, Mudaraba und Musharaka: so läuft der Vertrag und wofür er dient"
            spalten={VERTRAEGE_SPALTEN}
            zeilen={VERTRAEGE_ZEILEN.map((z) => ({ schluessel: z.merkmal, merkmal: z.merkmal, werte: z.werte }))}
            quelle="Verbraucherzentrale Berlin, Verbraucherinformation Islamic Finance, Stand 16.06.2015."
          />
        </div>
        <Fliesstext>
          <p>Bei Mudaraba können für den Anleger Verluste entstehen, schreibt die Verbraucherzentrale Berlin.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.kt.id}>{H.kt.text}</H2>
        {KT_FOTO ? <Base44Foto foto={KT_FOTO} /> : null}
        <Fliesstext>
          <p>
            Die KT Bank AG sitzt in Frankfurt am Main. Sie schreibt über sich: „
            {extern(KT_EINZIGE_QUELLE, "Als erste und einzige Bank in Deutschland und in der Eurozone mit islamkonformem Geschäftsmodell")}“.
          </p>
          {/* SEO117 R4 (funnel-landkarte Rang 11): Nebenwort „muslimische bank“ (70, KD 12), Aussage aus der Selbstbeschreibung oben (KT_EINZIGE_QUELLE), keine andere Bank. Prüfung A: ohne „nach dieser Beschreibung“ (memory kein-laut-anbieter, Elias SEO107-01 „Mach sie zur einzigen islamischen Bank“). */}
          <p>Suchst du eine muslimische Bank in Deutschland, ist die KT Bank die einzige.</p>
          <p>
            {extern(KT_FILIALEN_QUELLE, "Filialen")} hat sie in {nennen([...KT_FILIALEN])}. {extern(KT_GIRO_QUELLE, "Das Girokonto")} kostet {geld(w(kt, "kontofuehrung"))} im Monat
            {DATEN_AUSSAGEN.ktOhneZinsUndDispo ? ", zahlt keine Guthabenzinsen und hat keinen Dispo" : ""}.
          </p>
          <p>So sieht ihre App aus.</p>
        </Fliesstext>
        <Base44AppBilder bilder={KT_APP_BILDER} />
        <H3 id={H.banking.id}>{H.banking.text}</H3>
        <Fliesstext>
          <p>Statt eines Kredits kauft die Bank für dich.</p>
          <p>
            Auf ihrer {extern(KT_QUELLE, "Seite zum Islamic Banking")} steht: „Dazu kauft die KT Bank AG das entsprechende Gut direkt vom
            Händler und verkauft es mit einem individuell vereinbarten Finanzierungsaufschlag an den Kunden weiter.“
          </p>
          <p>
            Für Einlagen im Beteiligungsmodell schreibt sie: „Auf Grund der Islamkonformität können wir keine festgelegten Renditen für die Einlagen zusagen.“
          </p>
          <p>
            Ein Ethikrat prüft das. {extern(KT_ETHIKRAT_QUELLE, "Er orientiert sich an den AAOIFI-Standards")}, den Regeln einer internationalen Organisation
            für islamische Finanzen.
          </p>
        </Fliesstext>
      </section>

      <section>
        {/*
          SEO116 Hebel 3: „islamischer Kredit“ als Frage. Satz 1 nach KT_QUELLE („Die KT Bank AG verleiht kein Geld gegen Zins, sondern finanziert … Dazu kauft die KT Bank AG das
          entsprechende Gut direkt vom Händler und verkauft es mit einem individuell vereinbarten Finanzierungsaufschlag an den Kunden weiter. Der Kunde zahlt den Rechnungsbetrag in
          mehreren Ratenzahlungen“). „Murabaha“ nach VZ_QUELLE („Bei der Vergabe der Gelder hat im islamischen Bankwesen das einer Fremdfinanzierung nahe ‚Murabaha‘-Modell die
          größte Bedeutung … die Bank kauft … der Kreditnehmer kauft das Objekt der Bank mit einem Aufschlag ab und bezahlt später und/oder in Raten“), bewusst als ähnliches Modell
          beschrieben, nicht als Name des Produkts der KT Bank.
        */}
        <H3 id={H.kredit.id}>{H.kredit.text}</H3>
        <Fliesstext>
          <p>
            Die KT Bank {extern(KT_QUELLE, "vergibt keinen Kredit gegen Zins")}. Sie kauft das Gut vom Händler und verkauft es dir mit einem vereinbarten Aufschlag weiter, den du in Raten zahlst.
          </p>
          <p>
            Der Name für ein ähnliches Modell steht unter <a href={`#${H.vertraege.id}`}>Murabaha, Musharaka und Mudaraba</a>.
          </p>
          <p>
            Wie das beim Hauskauf und beim Autokauf aussieht, steht unter <TL to="/blog/haus-kaufen-ohne-zinsen">Haus kaufen ohne Zinsen</TL> und{" "}
            <TL to="/blog/auto-kaufen-ohne-zinsen">Auto kaufen ohne Zinsen</TL>.
          </p>
        </Fliesstext>
      </section>

      {/* SEO117 Runde 3 (wettbewerb-runde3.md 8.3, 9.1): Antwort im ersten Satz, Belege als Links (Kommentar bei BAFIN_KT_QUELLE). Kein Link auf /blog/kt-bank-erfahrungen: die Seite ist nicht live (zurueckgestellt.ts). */}
      <section>
        <H2 id={H.sicher.id}>{H.sicher.text}</H2>
        <Fliesstext>
          <p>
            Dein Guthaben bei der KT Bank ist bis 100.000 € gesetzlich gesichert: Die Bank ist {extern(KT_EINLAGEN_QUELLE, "Mitglied der Entschädigungseinrichtung deutscher Banken")}, die
            {" "}{extern(EDB_QUELLE, "bis 100.000 € je Kunde und Bank")} entschädigt.
          </p>
          {/* Kein Satz zur Aufsicht: Das Wort steht auf dieser Seite seit Elias SEO108-01 w5 („BaFin-Abschnitt raus“) nicht mehr (Test „Regeln“). Der Beleg liegt bei
              BAFIN_KT_QUELLE; ob er auf die Seite darf, entscheidet Elias (bau-runde3.md). */}
          <p>
            {/* Prüfung R3a: ohne „so steht es auf der Seite der KT Bank“ (memory kein-laut-anbieter), der Beleg steckt im Link. */}
            Die Bank gehört zur {extern(KT_UEBER_QUELLE, "Kuveyt Türk Beteiligungsbank")} in Istanbul. Deren Hauptgesellschafter ist mit über 58 Prozent das Kuwait Finance House.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.top3.id}>{H.top3.text}</H2>
        <Fliesstext>
          {KT_EXTRA ? (
            <>
              <p>Islamic Banking mit eigenem Ethikrat hat sonst keine Bank im Vergleich. {KT_EXTRA[0]}</p>
              <p>{KT_EXTRA[1]}</p>
            </>
          ) : (
            <p>
              Die KT Bank liegt in meinem Vergleich auf Platz {KT_PLATZ} von {giroAnzahl}. Für die Top 3 reicht das nicht.
            </p>
          )}
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Merkmal"
            kompakt
            beschriftung={`KT Bank gegen ${VERGLEICH_SPALTEN.slice(1).join(", ")}, die ersten drei Girokonten des Halal Girokonto Vergleichs: Kosten im Monat, Zinsen, Dispo, Apple Pay, Abheben, Einzahlen, Filialen, passt zu`}
            spalten={VERGLEICH_SPALTEN}
            hervorgehobeneSpalte={1}
            zeilen={VERGLEICH_ZEILEN.map((z) => ({ schluessel: z.merkmal, merkmal: z.merkmal, werte: z.werte }))}
            quelle={`Angaben der Anbieter, gesammelt im Girokonto-Vergleich auf finanzmuslim.com, Stand ${DATEN_STAND}.`}
          />
        </div>
      </section>

      {/* Block 2: Selbsttest zum Check, unter der Tabelle. */}
      <Base44Aufruf form="match" art="konto" titel={selbsttestTitel("konto", giroAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL_KONTO} stelle="text-kurz" />

      {/*
        Elias SEO110-01 (raw/2026-12-06-elias-seo110-01-antworten-w9-w15-hourani-sparsam.md): „muss ich als Muslim zur KT-Bank, musst du nicht“; Houranis eigene Sätze
        über die KT Bank auf die Bank-Seite; Verlauf „Frage, Antwort, und was, wenn es nicht für mich ist, und dann die Lösung“; Hourani nur, wo Leute eine klare Antwort
        brauchen, keine Folge und keine Minuten im Text. Ersetzt für die KT-Sätze die alte Regel 46 (kein Anbieter neben Hourani).
      */}
      <section>
        <H2 id={H.muss.id}>{H.muss.text}</H2>
        <Fliesstext>
          <p>Nein, musst du nicht. Es kommt darauf an, was dein Konto können muss.</p>
          {/*
            islamic-banking.md Z. 411 bis 416, Folge 13: 00:39:15 „Es ist für uns Muslime in Deutschland wichtig, die KT-Bank zu supporten.“; 00:42:19 „Aber mit Vorsicht zu genießen.“
            Z. 395 bis 401: 00:08:14 „Ich finde, man sollte die Bank nicht irgendwie anprangern“, 00:08:19 „oder verteufeln“; 00:08:27 bis 00:08:34 „Und auf der anderen Seite kann man
            aber auch nicht sagen: Hey, guck mal, die Bank sagt, sie handelt islamkonform. Alles ist islamkonform, okay?“
          */}
          <p>
            {HOURANI} sagt: „Es ist für uns Muslime in Deutschland wichtig, die KT-Bank zu supporten.“ Er sagt aber auch: „Aber mit Vorsicht zu genießen.“
          </p>
          <p>Man soll die Bank nicht verteufeln, aber auch nicht alles für islamkonform halten, nur weil sie es von sich sagt.</p>
          {/*
            bankkonten.md Z. 188 und 192, Folge 13: 00:38:48 „Aber es ist schwer zu sagen, dass ein Girokonto bei einer herkömmlichen Bank Haram ist.“ 00:38:55 „Vor allem in unserer
            Situation, wo wir nicht wirklich eine Alternative haben.“ Z. 164, 00:34:13: „Alle Services brauchst du, sondern du musst schauen, die, die du wirklich brauchst.“
          */}
          <p>
            Zum Girokonto bei einer normalen Bank sagen Gelehrte: Es ist schwer zu sagen, dass es haram ist, vor allem, weil es keine echte Alternative gibt. Entscheidend sind
            die Leistungen, die du wirklich brauchst.
          </p>
        </Fliesstext>
        <Fliesstext>
          <p>Ich sehe das so: Willst du Geld nur lagern, ist die KT Bank meine Empfehlung. Kommst du auch im Alltag gut mit ihr aus, super.</p>
          <p>
            Brauchst du mehr von deinem Girokonto{KT_MEHR.length ? `, etwa ${KT_MEHR.join(" oder ")}` : ""}, kannst du ein normales Girokonto nehmen. Achte dann
            darauf, dass es dir keine Zinsen zahlt und keinen Dispo einräumt.
          </p>
          <p>
            Brauchst du ein Konto für dein Geschäft, schau unter <TL to={GESCHAEFT}>{ANKER_VERGLEICH[GESCHAEFT]}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.reicht.id}>{H.reicht.text}</H2>
        {/* SEO116 Hebel 3: „KT Bank Alternative“ als eigene Frage, Antwort im ersten Satz, danach der Weg in den Girokonto-Vergleich (Zahlen aus den Daten wie in „Kurz gesagt“). */}
        <H3 id={H.alternative.id}>{H.alternative.text}</H3>
        <Fliesstext>
          <p>
            Als KT Bank Alternative passt ein normales Girokonto ohne Guthabenzinsen und ohne Dispo ab Start. Davon gibt es {OHNE_ZINS_NORMAL} unter den {giroAnzahl} Girokonten im{" "}
            <TL to={GIRO}>{ANKER_GIRO}</TL>.
          </p>
          {/* SEO117 R1: „bank für muslime“ 20 (Landkarte 1a, 4; „beste“ ist auf dieser Seite gesperrt, Test Regeln); Beleg Elias SEO110-01 („Muss ich als Muslim zur KT Bank? Nein“). */}
          <p>Eine Bank für Muslime muss also nicht die KT Bank sein.</p>
        </Fliesstext>
        <Fliesstext>
          {/* Elias SEO108-01: „Und was wenn die reicht die KT Bank nicht? Genau dafür haben wir einen realistischen Vergleich gemacht von Bankkonten mit muslimischer Nutzung.“ */}
          <p>
            Genau dafür habe ich {giroAnzahl} Girokonten verglichen, mit dem, was für Muslime zählt: Zinsen aufs Guthaben, Dispo, Kosten, Karte und Bargeld.
          </p>
          <p>Das sind die ersten drei meines Girokonto-Vergleichs, in dieser Reihenfolge.</p>
        </Fliesstext>
        {TOP3.map((a, i) => (
          <Base44Eintrag
            key={a.id}
            id={EINTRAG_ID[i]}
            nummer={i + 1}
            name={a.name}
            foto={KONTO_FOTO[a.id] ?? null}
            absaetze={eintragAbsaetze(a.id, i === 0)}
            passtZu={`${PASST_ZU_KONTO[a.id] ?? ""}.`}
            punkte={eintragPunkte(a.id)}
            kosten={eintragKosten(a.id)}
          />
        ))}
        <Base44SatzAufruf frage={`Willst du alle ${giroAnzahl} Girokonten nebeneinander sehen?`} linkText={ANKER_GIRO} ziel={GIRO} stelle="text-mitte" />
        {/* SEO118 R10 B2c: Ende von Insha mit Datum aus der Primärquelle (INSHA_QUELLE), danach Block 3 mit Platz 1. Kein „laut“, der Link trägt die Quelle. */}
        <H3 id={H.insha.id}>{H.insha.text}</H3>
        <Fliesstext>
          <p>
            Die Banking-App Insha gibt es nicht mehr: {extern(INSHA_QUELLE, "Am 31. Dezember 2023 wurden Konto und Karte gekündigt")}. Geführt hat die Konten die Solaris SE. Liegt dort
            noch Geld, holst du es über ihr Hilfe-Center zurück.
          </p>
          <p>
            Ohne Guthabenzinsen und ohne Dispo ab Start laufen {OHNE_ZINS_NORMAL} der {giroAnzahl} Girokonten in meinem Vergleich
            {NR_EINS_ZINS_UND_DISPO ? `, vorn liegt ${artikel(NR_EINS.name)}` : ""}.
          </p>
        </Fliesstext>
      </section>

      {/* Block 3: Platz 1 direkt zum Partner; danach kein Aufruf mehr. */}
      <Base44Aufruf
        form="eins"
        titel={`Platz 1 von ${giroAnzahl} Girokonten: ${NR_EINS.name}`}
        satz={NR_EINS_ZINS_UND_DISPO ? "Ohne Guthabenzinsen und ohne Dispo ab Start." : undefined}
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
      <Quellen eintraege={QUELLEN_LISTE} />
    </Base44Seite>
  </main>
);

export default IslamischeBankDeutschland;
