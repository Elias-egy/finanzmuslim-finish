import { Fragment, type ReactNode } from "react";
import Seo from "@/components/Seo";
import { BIO, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE } from "@/components/blog/bausteine";
import { Fliesstext, FragenOffen, H2, H3, RuhigeTabelle, brotkrumenSchema, faqSchema, type Frage } from "@/components/blog/bausteine2";
import {
  Base44Aufruf,
  Base44AufrufRechts,
  Base44Eintrag,
  Base44Foto,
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
import { zinsHinweis } from "@/data/zinsHinweise";
import { fotoDa } from "@/lib/blogFotos";
import { TOP3_ZIEL_KONTO } from "@/config/top3Ziel";
import {
  ANKER_GIRO,
  EINZAHLEN_KURZ,
  GIRO,
  GIRO_LOGOS,
  KT_EINZIGE_QUELLE,
  KT_FAQ_ALLGEMEIN,
  KT_FILIAL_STAEDTE,
  KT_ID,
  KT_MASTERCARD_QUELLE,
  MATCH_ZIEL_KONTO,
  NR_EINS,
  NR_EINS_LOGO,
  artikel,
  daten,
  einzahlenStufe,
  geld,
  giroAnzahl,
  giroReihe,
  hatGirocard,
  istNull,
  kontoGratis,
  nennen,
  platzVon,
  tabellenZeile,
  w,
  zinsKurz,
} from "./bankDaten";

/**
 * /blog/islamische-bank-deutschland, Bank-Seite nach Top-Level-Plan v3 Zeile B2 (SEO106 B4a, 05.12.2026), gebaut aus dem Muster
 * /blog/bestes-bankkonto-fuer-muslime (Base44-Bestenliste, nie live, fällt ohne Rest weg) und dem Entwurf beitragsplan/entwuerfe/muslimische-bank.md
 * ohne dessen Stellen mit Gelehrten-Bezug und offenen Entscheiden.
 *
 * Hauptwort „islamische bank deutschland“ (260 Suchen, Semrush 05.12.2026, nische-dominieren.md 3 und 4.2). Title und H1 beginnen wortgleich damit.
 * Nur die KT Bank heißt „islamische Bank“ (Elias SEO100-06: „Man darf nicht die anderen als islamische Bank bezeichnen. Es gibt nur eine islamische Bank.“;
 * SEO102-02: „Dieses KT-Bank und 6 weiteren Überblick macht keinen Sinn.“; Regelbuch seo-und-blog.md, Nie). Darum (SEO106 B5, Prüfung 9 M1): Die H1 sagt,
 * dass es nur eine gibt, die KT Bank steht unter eigener Überschrift, die sechs anderen Konten stehen unter „normale Konten ohne Guthabenzinsen laut
 * Anbieter“ und tragen nur, was der Anbieter zu Guthabenzinsen und Dispo schreibt (Beleg je Konto in `quellen` des Girokonto-Vergleichs).
 * Die Fragen aus ki-fragen-kaufnah.tsv (Gruppe Girokonto und Bank, Anbieter-Fragen) stehen wörtlich als H2. Revolut, N26 und Sparkasse sind Abschnitte
 * dieser Seite (vorher drei eigene Seiten im Zweig). Nicht gebaut (offene Entscheide, Notiz bank-seiten-bau.md): Finanzierung der KT Bank, BaFin, Gelehrte.
 */

const PFAD = "/blog/islamische-bank-deutschland";
const URL_VOLL = `${SITE}${PFAD}`;
/** Seite der Bank, auf der sie sich „islamische Bank“ und „die erste Bank in Deutschland“ nach islamischem Bankwesen nennt (gelesen 05.12.2026). */
export const KT_QUELLE = "https://www.kt-bank.de/ueber-uns/islamic-banking/";
const KT_SEITE = "/blog/kt-bank-halal";
const DEPOT = "/vergleich/depot";
const ANKER_DEPOT = ANKER_VERGLEICH[DEPOT];
const NR_EINS_OHNE_ZINS_DISPO = NR_EINS.werte.zinsfreiAbStart === "gut" && NR_EINS.werte.keinDispoAbStart === "gut";
const NR_EINS_GRATIS = kontoGratis(NR_EINS.id);
const SCHLUSS = {
  titel: "Ein Bankkonto ohne Guthabenzinsen und ohne eingeräumten Dispo",
  knopfText: "Ich möchte starten",
  ziel: NR_EINS.link!,
  partner: true,
};
const TABELLE_KLASSE =
  "[&_tbody_th]:font-extrabold [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";
const LINK_KLASSE = "font-semibold text-foreground hover:text-primary";

type Konto = { id: string; name: string; foto: EintragFoto | null; datenId: string };
const foto = (src: string, alt: string, breite: number, hoehe: number): EintragFoto | null => (fotoDa(src) ? { src, alt, breite, hoehe } : null);

/** KT Bank an Stelle 01 (einzige Bank mit Islamic-Konto im Vergleich, kein Rang), danach die sechs vorderen Konten in der Reihenfolge des Vergleichs. */
const KONTEN: Konto[] = [
  { id: "kt-bank", name: "KT Bank", datenId: KT_ID, foto: foto("/blog/islamische-bank/kt-bank.jpg", "Bildschirmfoto der Startseite der KT Bank", 1456, 818) },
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
  { id: "revolut", name: "Revolut", datenId: "revolut-standard", foto: foto("/blog/islamische-bank/revolut-girokonto.jpg", "Bildschirmfoto der Bankkonto-Seite von Revolut", 1440, 721) },
];
export const KONTEN_IDS = KONTEN.map((k) => k.datenId);
const KT_KONTO = KONTEN[0];
/** Die sechs normalen Konten in der Reihenfolge des Vergleichs (Platz 1 bis 6), ohne die KT Bank. */
const NORMALE = KONTEN.slice(1);
export const NORMALE_IDS = NORMALE.map((k) => k.datenId);
const ANDERE = NORMALE.length;
const kontoVon = (id: string) => KONTEN.find((k) => k.id === id)!;

/* ------------------------------------------------------------------ */
/* Titel                                                               */
/* ------------------------------------------------------------------ */

/**
 * H1 (SEO106 B5, Prüfung 9 M1): Hauptwort vorn, danach die Antwort der Seite mit Elias' eigenem Satz „Es gibt nur eine islamische Bank.“ (SEO100-06);
 * die Bank selbst schreibt „erste und einzige Bank in Deutschland … mit islamkonformem Geschäftsmodell“ (KT_EINZIGE_QUELLE, 05.12.2026). Keine anderen Konten in der H1.
 */
export const TITEL = "Islamische Bank Deutschland: Es gibt nur eine, die KT Bank";
/** Title-Tag nach Plan v3 B2 (54 Zeichen), beginnt wortgleich mit dem Hauptwort. */
export const TITLE_TAG = "Islamische Bank Deutschland 2026: die KT Bank im Check";
export const META =
  "Islamische Bank Deutschland: Es gibt nur eine, die KT Bank. Sieh, was ihr Konto kostet und welche normalen Banken laut Anbieter keine Guthabenzinsen zahlen.";
const VEROEFFENTLICHT = { text: "05.12.2026", iso: "2026-12-05T09:00:00+01:00" };
const AKTUALISIERT = { text: "05.12.2026", iso: "2026-12-05T09:00:00+01:00" };
export { VEROEFFENTLICHT, AKTUALISIERT };
const RECHTSHINWEIS =
  "Dieser Beitrag dient zu Bildungszwecken und ist keine Bankberatung. Die Reihenfolge folgt unserem Girokonto-Vergleich. Preise und Bedingungen kann die Bank ändern, maßgeblich sind ihre Angaben.";

/** Überschriften: die KI-Fragen wörtlich (ki-fragen-kaufnah.tsv Nr. 9, 18, 4 gekürzt nach Plan B2, 45, 17), die Nebenwörter als H2 und H3. */
export const H = {
  gibtEs: { id: "gibt-es-eine-islamische-bank", text: "Gibt es in Deutschland eine islamische Bank?" },
  ktKonto: { id: "kt-bank-konto", text: "Das Konto der KT Bank" },
  banking: { id: "islamic-banking-deutschland", text: "Islamic Banking in Deutschland" },
  muslimisch: { id: "muslimische-bank", text: "Muslimische Bank: nur für Muslime?" },
  zinsfrei: { id: "zinsfreie-bank", text: "Zinsfreie Bank" },
  halal: { id: "welche-bank-ist-halal", text: "Welche Bank ist halal in Deutschland?" },
  tabelle: { id: "vergleichstabelle", text: `Die ${KONTEN.length} Konten in der Tabelle` },
  // B7 (Prüfung 10 S5): dieselbe Kauffrage steht als KF 4 auf /vergleich/girokonto („Kein Wort, das sich mit einem anderen kannibalisiert“, seo-und-blog.md Nie).
  girokonto: { id: "welches-girokonto", text: "Welches normale Girokonto liegt vorn?" },
  liste: { id: "die-konten", text: `${ANDERE} normale Konten ohne Guthabenzinsen laut Anbieter` },
  n26: { id: "ist-n26-halal", text: "Ist N26 halal?" },
  n26Alt: { id: "n26-alternative", text: "N26 Alternative: Konten ohne Guthabenzinsen" },
  revolutAlt: { id: "revolut-alternative", text: "Revolut Alternative: Konten ohne Guthabenzinsen" },
  sparkasse: { id: "sparkasse-konto", text: "Ich bin bei der Sparkasse. Ist mein Konto haram und wie mache ich es halal?" },
  sparkasseAlt: { id: "sparkasse-alternative", text: "Sparkasse Alternative" },
  verglichen: { id: "so-haben-wir-verglichen", text: "So haben wir verglichen" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.gibtEs.id, titel: H.gibtEs.text },
  { id: H.banking.id, titel: H.banking.text, tief: true },
  { id: H.muslimisch.id, titel: H.muslimisch.text, tief: true },
  { id: H.zinsfrei.id, titel: H.zinsfrei.text, tief: true },
  { id: H.ktKonto.id, titel: H.ktKonto.text },
  { id: H.halal.id, titel: H.halal.text },
  { id: H.tabelle.id, titel: H.tabelle.text, tief: true },
  { id: H.girokonto.id, titel: H.girokonto.text },
  { id: H.liste.id, titel: H.liste.text },
  ...NORMALE.map((k, i) => ({ id: k.id, titel: `${String(i + 1).padStart(2, "0")}. ${k.name}`, tief: true })),
  { id: H.n26.id, titel: H.n26.text },
  { id: H.n26Alt.id, titel: H.n26Alt.text },
  { id: H.revolutAlt.id, titel: H.revolutAlt.text },
  { id: H.sparkasse.id, titel: H.sparkasse.text },
  { id: H.sparkasseAlt.id, titel: H.sparkasseAlt.text },
  { id: H.verglichen.id, titel: H.verglichen.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

/* ------------------------------------------------------------------ */
/* Bausteine aus den Daten                                             */
/* ------------------------------------------------------------------ */

const platzSatz = (k: Konto, wer = k.name) => `${wer} liegt in unserem Vergleich auf Platz ${platzVon(k.datenId)} von ${giroAnzahl}.`;
/** Erster Satz eines Eintrags: der Name mit Partnerlink und Sternchen, wo die Daten einen haben (Prüfung 9 S1), sonst ohne Link. */
const PlatzSatz = ({ k }: { k: Konto }) => {
  const a = daten(k.datenId);
  const vorn = artikel(k.name) !== k.name ? "Die " : "";
  return (
    <>
      {vorn}
      {a.link ? (
        <Base44Link href={a.link} partner>
          {k.name}*
        </Base44Link>
      ) : (
        k.name
      )}{" "}
      liegt in unserem Vergleich auf Platz {platzVon(k.datenId)} von {giroAnzahl}.
    </>
  );
};

/** Name eines Kontos im Text: mit Partnerlink und Sternchen, wo die Daten einen haben, sonst als Sprung zum Eintrag. */
const NameLink = ({ datenId, mitArtikel = false }: { datenId: string; mitArtikel?: boolean }) => {
  const a = daten(datenId);
  const k = KONTEN.find((x) => x.datenId === datenId);
  const name = k?.name ?? a.name;
  const vorn = mitArtikel && artikel(name) !== name ? "die " : "";
  if (a.link) {
    return (
      <>
        {vorn}
        <Base44Link href={a.link} partner>
          {name}*
        </Base44Link>
      </>
    );
  }
  return (
    <>
      {vorn}
      {k ? (
        <a href={`#${k.id}`} className={LINK_KLASSE}>
          {name}
        </a>
      ) : (
        name
      )}
    </>
  );
};
/** „die Norisbank*, die BBBank* und die Consorsbank*“ mit Links. */
const NamenListe = ({ ids }: { ids: string[] }) => (
  <>
    {ids.map((id, i) => (
      <Fragment key={id}>
        {i > 0 && (i === ids.length - 1 ? " und " : ", ")}
        <NameLink datenId={id} mitArtikel />
      </Fragment>
    ))}
  </>
);

/** Was an einem Konto anders ist als bei der Marke, nur aus den Vergleichsdaten, höchstens zwei Punkte (keine Dreierreihe). */
export const unterschiede = (markeId: string, markeName: string, altId: string): string[] => {
  const m = daten(markeId);
  const a = daten(altId);
  const out: string[] = [];
  if (!hatGirocard(markeId) && hatGirocard(altId)) {
    const preis = geld(w(a, "girocard"));
    out.push(`eine Girocard für ${preis}${istNull(preis) ? "" : " im Monat"} (${markeName}: keine)`);
  }
  if (einzahlenStufe(altId) > einzahlenStufe(markeId)) out.push(`Bargeld einzahlen ${tabellenZeile(altId).einzahlen}`);
  if (w(a, "abhebungen") === "Unbegrenzt" && w(m, "abhebungen") !== "Unbegrenzt") out.push(`Abheben ohne Grenze (${markeName}: ${tabellenZeile(markeId).abheben})`);
  if (kontoGratis(altId) && !kontoGratis(markeId)) out.push(`Kontoführung 0 € ohne Bedingung (${markeName}: ${geld(w(m, "kontofuehrung"))} im Monat)`);
  return out.slice(0, 2);
};

/** Die drei vorderen Konten des Vergleichs ohne die Marke, je mit dem, was sie anders haben. */
const AlternativenListe = ({ markeId, markeName }: { markeId: string; markeName: string }) => {
  const ids = giroReihe
    .map((a) => a.id)
    .filter((id) => id !== markeId && KONTEN_IDS.includes(id))
    .slice(0, 3);
  return (
    <ul data-liste={`alternativen-${markeId}`}>
      {ids.map((id) => {
        const u = unterschiede(markeId, markeName, id);
        return (
          <li key={id}>
            <NameLink datenId={id} />: Platz {platzVon(id)}
            {u.length > 0 ? `, ${u.join(" und ")}` : ""}.
          </li>
        );
      })}
    </ul>
  );
};

/* ------------------------------------------------------------------ */
/* Einträge                                                            */
/* ------------------------------------------------------------------ */

const kt = daten(KT_ID);
/** Abheben nach der Mastercard-Seite der Bank (05.12.2026): kostenlos nur mit der Karte aus Plastik und nur in Euro; Fremdwährung aus unseren Daten. */
const ktAbheben = `${w(kt, "abhebungen")} Mal im Monat Euro kostenlos abheben mit der Plastikkarte, in Fremdwährung ${geld(w(kt, "auslandFremdAbheben")).replace(" + ", " plus ")}`;
const ktPlus = kontoGratis(KT_ID) && kt.werte.keinDispoAbStart === "gut" ? "Das Bankkonto kostet 0 €, ohne Mindesteingang und ohne Dispo." : "";
const ktMinusTeile = [kt.werte.applePay === false ? "kein Apple Pay" : "", w(kt, "bargeldEinzahlen") === "nicht möglich" ? "Bargeld einzahlen geht nicht" : ""].filter(Boolean);
const ktMinus = ktMinusTeile.length > 0 ? `Minus: ${ktMinusTeile.join(", ")}. Darum taugt sie für viele nicht als Hauptkonto, wohl aber als Zweitkonto.` : "";

type EintragsText = { absaetze: ReactNode[]; passtZu: string; punkte: string[]; kosten: ReactNode };

/** Texte je Konto aus dem Muster (geprüft SEO103-8, K-Korr3), ohne Ethikrat und ohne Gelehrten-Bezug; Zinsen, Dispo und Karte nur nach den Vergleichsdaten. */
const TEXTE: Record<string, EintragsText> = {
  "kt-bank": {
    absaetze: [
      `${platzSatz(kontoVon("kt-bank"), "Die KT Bank")} ${ktPlus}`.trim(),
      ktMinus,
      "Die KT Bank verzichtet nach eigener Angabe auf verzinslichen Geldverleih. Bei uns ist ihr Konto als Islamic-Konto gekennzeichnet.",
    ].filter(Boolean),
    passtZu: "dir, wenn dein Geld bei einer islamischen Bank liegen soll, meist als Zweitkonto.",
    punkte: ["Islamic-Konto: keine Zinsen und kein Dispo", "Mastercard virtuell 0 €, als Plastikkarte 30 € im Jahr", ktAbheben],
    kosten: (
      <>
        0 € im Monat für das Konto. Die{" "}
        <a href={KT_MASTERCARD_QUELLE} target="_blank" rel="noopener noreferrer">
          Mastercard
        </a>{" "}
        kostet virtuell 0 €, als Plastikkarte 30 € im Jahr.
      </>
    ),
  },
  norisbank: {
    absaetze: [
      <>
        Die <Base44Link href={NR_EINS.link ?? GIRO} partner={!!NR_EINS.link}>Norisbank{NR_EINS.link ? "*" : ""}</Base44Link> liegt in unserem Vergleich auf Platz {platzVon("norisbank-top-girokonto")} von{" "}
        {giroAnzahl} und ist damit unsere Nr. 1.
      </>,
      "Das Konto selbst zahlt keine Zinsen, und nach der Eröffnung wird dir kein Dispo eingeräumt.",
      "Mit dem Konto legt die Bank ein Top-Zinskonto an, ein eigenes Tagesgeld. Zinsen gibt es nur dort. Zahl dort nichts ein, dann bleibt es leer.",
    ],
    passtZu: "deinem Hauptkonto, auch wenn du Bargeld einzahlen willst.",
    punkte: ["Girocard und Mastercard Debitkarte kosten 0 €", "Bargeld abheben ohne Grenze kostenlos", "Apple Pay oder Google Pay, im Ausland kosten Abheben und Bezahlen nichts"],
    kosten: "0 € im Monat, ohne Bedingung und für jedes Alter.",
  },
  bbbank: {
    absaetze: [
      <PlatzSatz k={kontoVon("bbbank")} />,
      "Beim BetterSmart Konto der BBBank wird dein Guthaben nicht verzinst. Einstellen musst du dafür nichts. Einen Dispo räumt dir die BBBank nach der Eröffnung nicht ein.",
      "Die BBBank hat Filialen. Dort zahlst du Bargeld kostenlos ein, an anderer Stelle nicht.",
    ],
    passtZu: "dir, wenn du eine Filiale in der Nähe willst.",
    punkte: ["Girocard und Visa Debitkarte kosten 0 €", "Bargeld abheben ohne Grenze kostenlos", "Apple Pay oder Google Pay, im Ausland kosten Abheben und Bezahlen nichts"],
    kosten: "0 € im Monat unter 30 oder bei 1.000 € Geldeingang, jeweils mit e-Postfach, andernfalls 4,95 €.",
  },
  consorsbank: {
    absaetze: [
      <PlatzSatz k={kontoVon("consorsbank")} />,
      "Die Consorsbank verzinst das Guthaben auf dem Bankkonto nicht. Einstellen musst du dafür nichts. Einen Dispo bekommst du nach der Eröffnung nicht.",
      "Bargeld einzahlen geht nicht, abheben dafür ohne Grenze.",
    ],
    passtZu: "dir, wenn du unter 31 bist oder 700 € Geldeingang im Monat hast.",
    punkte: ["Girocard und Visa Debitkarte kosten 0 €", "Bargeld abheben ohne Grenze kostenlos", "Apple Pay oder Google Pay, im Ausland kosten Abheben und Bezahlen nichts"],
    kosten: "0 € im Monat bei 700 € Geldeingang oder unter 31, andernfalls 4 €.",
  },
  "trade-republic": {
    absaetze: [
      <PlatzSatz k={kontoVon("trade-republic")} />,
      "Trade Republic zahlt Zinsen auf dein Cash erst, wenn du die Zinsfunktion in der App einschaltest. Lass sie aus. Einen Dispo gibt es bei Trade Republic gar nicht.",
      <>
        {/* SEO106 B7 (Prüfung 10 M3): Link auf /blog/scalable-capital-vs-trade-republic heraus, die Seite ist zurückgestellt (src/data/zurueckgestellt.ts). */}
        Eine Girocard gibt es nicht, du zahlst mit der Visa Debitkarte. Für dein Depot bei Trade Republic: <TL to="/blog/trade-republic-halal">Trade Republic Alternative</TL>.
      </>,
    ],
    passtZu: "dir, wenn das Konto ohne jede Bedingung 0 € kosten soll.",
    punkte: ["Visa Debitkarte für 0 €, keine Girocard", "Bargeld abheben ohne Grenze kostenlos", "Apple Pay oder Google Pay, Bargeld einzahlen nicht möglich"],
    kosten: "0 € im Monat, ohne Bedingung.",
  },
  dkb: {
    absaetze: [
      <PlatzSatz k={kontoVon("dkb")} />,
      "Dein Guthaben auf dem DKB-Konto hat 0 % Zinsen. Du musst nichts einstellen. Das Konto startet als reines Guthabenkonto, einen Dispo kannst du laut DKB im Moment gar nicht beantragen.",
      "Bargeld zahlst du gegen 1,5 % im Shop ein.",
    ],
    passtZu: "dir, wenn du mit der Visa Debitkarte zahlst und keine Girocard brauchst.",
    punkte: ["Visa Debitkarte 0 €, Girocard 0,99 € im Monat", "Bargeld abheben ohne Grenze kostenlos", "Apple Pay oder Google Pay, im Ausland kosten Abheben und Bezahlen nichts"],
    kosten: "0 € im Monat bei 700 € Geldeingang oder unter 28, andernfalls 4,50 €.",
  },
  revolut: {
    absaetze: [
      <PlatzSatz k={kontoVon("revolut")} />,
      "Auf dein Guthaben im Hauptkonto zahlt Revolut keine Zinsen. Zinsen gibt es nur im Tagesgeldkonto: Zahl dort nichts ein. Einen Dispo bietet Revolut in Deutschland nicht an. Bargeld einzahlen geht nicht.",
    ],
    passtZu: "dir, wenn du alles in der App erledigst.",
    punkte: ["Mastercard Debitkarte für 0 €, keine Girocard", "5 kostenlose Abhebungen im Monat, bis 200 €", "Apple Pay oder Google Pay, im Ausland kosten Abheben und Bezahlen nichts"],
    kosten: "0 € im Monat, ohne Bedingung.",
  },
};

/* ------------------------------------------------------------------ */
/* N26, Revolut, Sparkasse aus den Daten                               */
/* ------------------------------------------------------------------ */

const N26_ID = "n26-standard";
const REVOLUT_ID = "revolut-standard";
const HASPA_ID = "hamburger-sparkasse-haspajoker";
const n26 = daten(N26_ID);
const haspa = daten(HASPA_ID);
const n26Zins = zinsHinweis("girokonto", n26) ?? "";
// B7 (Prüfung 10 M2, gleiche Bauart): „Du musst nichts einstellen“ fällt weg, die Bank nennt in derselben E-Mail die Überziehungssperre (Absatz darunter).
const haspaZins = (zinsHinweis("girokonto", haspa) ?? "").replace(/ Du musst nichts einstellen\.$/, "");
/** Konten der Liste mit Kontoführung 0 € ohne Bedingung, in der Reihenfolge der Liste. */
const gratisIds = KONTEN.filter((k) => kontoGratis(k.datenId)).map((k) => k.datenId);
const filialeIds = KONTEN.filter((k) => (daten(k.datenId).werte as Record<string, unknown>).filialen === true).map((k) => k.datenId);
/** Von den Konten mit Filiale die, bei denen Bargeld einzahlen in der Filiale kostenlos geht (BBBank); die KT Bank nimmt Geld nur per Überweisung an. */
const filialEinzahlenIds = filialeIds.filter((id) => /Filiale/.test(EINZAHLEN_KURZ[id] ?? ""));
const filialOhneEinzahlen = filialeIds.filter((id) => einzahlenStufe(id) === 0);
const girocardIds = KONTEN.filter((k) => hatGirocard(k.datenId) && istNull(w(daten(k.datenId), "girocard"))).map((k) => k.datenId);
/** „5 Mal im Monat, bis 200 €“ aus „5 (max. 200€)“. */
const abhebenMal = (id: string) => w(daten(id), "abhebungen").replace(/^(\d+) \(max\. ([\d.]+)\s?€\)$/, "$1 Mal im Monat, bis $2\u00a0€").replace(/^(\d+)$/, "$1 Mal im Monat");

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

const FRAGEN: Frage[] = [
  {
    frage: "Gibt es eine islamische Bank in Frankfurt?",
    antwort: "Ja. Die KT Bank AG sitzt in Frankfurt am Main, am Platz der Einheit 2, und hat dort eine Filiale.",
  },
  {
    frage: "Gibt es eine islamische Bank in Köln?",
    antwort: `Ja. Die KT Bank hat laut eigener Seite eine Filiale in Köln, dazu in ${nennen(KT_FILIAL_STAEDTE.filter((s) => s !== "Köln"))}.`,
  },
  {
    frage: "Gibt es mehrere islamische Banken in Deutschland?",
    antwort: "Nein. Die KT Bank schreibt über sich, sie sei die erste und einzige Bank in Deutschland mit islamkonformem Geschäftsmodell.",
  },
  {
    frage: "Kann ich die KT Bank als Hauptkonto nutzen?",
    antwort: [
      "Ja, aber mit Einschränkungen im Alltag. Bargeld einzahlen geht nicht, Geld kommt nur per Überweisung aufs Konto.",
      "Die Mastercard kostet virtuell 0 €, als Plastikkarte 30 € im Jahr. Die KT Bank schreibt selbst, dass du ihr Konto kostenlos als Zweitkonto führen kannst.",
    ],
  },
  {
    frage: "Muss ich das Tagesgeld nutzen, das mit dem Konto kommt?",
    antwort: ["Nein. Manche Banken legen mit dem Bankkonto ein Tagesgeld an, etwa die Norisbank.", "Zinsen gibt es nur auf Geld, das du dort einzahlst. Zahl dort nichts ein."],
  },
  {
    frage: "Wo lege ich Geld an, wenn das Konto keine Zinsen bringt?",
    antwort: [
      <>
        Dein Bankkonto ist zum Bezahlen da. Vermehren kannst du dein Geld zum Beispiel mit einem <TL to="/blog/halal-etf">Halal ETF</TL> in einem Depot.
      </>,
      <>
        Das Depot dafür: <TL to={DEPOT}>{ANKER_DEPOT}</TL>. Für Ersparnisse in Gold: <TL to="/blog/halal-gold-kaufen">Gold kaufen halal</TL>.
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
      // Prüfung 9 M1: nur die normalen Konten, in der Reihenfolge des Girokonto-Vergleichs; die KT Bank steht nicht in dieser Liste.
      name: H.liste.text,
      numberOfItems: NORMALE.length,
      itemListOrder: "https://schema.org/ItemListOrderAscending",
      itemListElement: NORMALE.map((k, i) => ({ "@type": "ListItem", position: i + 1, name: k.name, url: `${URL_VOLL}#${k.id}` })),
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
          rubrik="Bankkonto"
          rubrikZiel={GIRO}
        />
      }
      inhalt={<Base44Inhalt eintraege={INHALT} immerKleben />}
      rechts={<Base44AufrufRechts {...SCHLUSS} logo={NR_EINS_LOGO} />}
      schluss={<Base44Schluss {...SCHLUSS} anbieter={NR_EINS.name} logo={NR_EINS_LOGO} />}
      fuss={<p className="max-w-[760px] text-[13px] leading-relaxed text-muted-foreground">{RECHTSHINWEIS}</p>}
    >
      {/* Antwort zuerst (Plan v3 Abnahme A-Kauf): der erste Absatz nennt die islamische Bank mit Namen, Zahl und Link auf die Angabe der Bank. */}
      <Fliesstext>
        <p data-antwort-zuerst="">
          Die KT Bank in Frankfurt{" "}
          <a href={KT_QUELLE} target="_blank" rel="noopener noreferrer">
            nennt sich selbst eine islamische Bank
          </a>{" "}
          und die{" "}
          <a href={KT_EINZIGE_QUELLE} target="_blank" rel="noopener noreferrer">
            erste und einzige in Deutschland
          </a>
          . In unserem Vergleich mit {giroAnzahl} Konten ist sie die einzige mit Islamic-Konto.
        </p>
        <p>
          Ein Konto ohne Guthabenzinsen gibt es laut Anbieter auch bei {ANDERE} normalen Banken, und nach der Eröffnung wird dir dort kein Dispo eingeräumt.
        </p>
        <p>
          In unserem <TL to={GIRO}>{ANKER_GIRO}</TL> liegt {artikel(NR_EINS.name)} vorn
          {NR_EINS_GRATIS ? ": 0 € Kontoführung, ohne Bedingung." : "."}
        </p>
      </Fliesstext>

      <Base44Aufruf
        erster
        form="top3"
        titel={`Die Top 3 aus ${giroAnzahl} Konten in unserem Vergleich`}
        knopfText="Zeig mir den Vergleich"
        ziel={TOP3_ZIEL_KONTO}
        logos={GIRO_LOGOS}
        stelle="text-frueh"
      />

      <section>
        <H2 id={H.gibtEs.id}>{H.gibtEs.text}</H2>
        <Fliesstext>
          <p>
            Ja, die KT Bank AG in Frankfurt. Sie schreibt über sich, sie sei die erste und einzige Bank in Deutschland mit islamkonformem Geschäftsmodell.
          </p>
          <p>
            <a href={KT_FAQ_ALLGEMEIN} target="_blank" rel="noopener noreferrer">
              Filialen
            </a>{" "}
            hat sie in {nennen([...KT_FILIAL_STAEDTE])}.
          </p>
          <p>Ihre Muttergesellschaft ist laut Bank das Kuwait Finance House, seit 1977 am Markt. Aufsicht führen die Europäische Zentralbank und die BaFin.</p>
          <p>
            Das <TL to={KT_SEITE}>Girokonto der KT Bank</TL> kostet laut Bank 0 € im Monat, ohne Zinsen und ohne Dispo.
          </p>
        </Fliesstext>
        <H3 id={H.banking.id}>{H.banking.text}</H3>
        <Fliesstext>
          <p>Nach eigener Angabe verzichtet die KT Bank auf verzinslichen Geldverleih und unterlegt jede Transaktion mit einem Gut.</p>
        </Fliesstext>
        <H3 id={H.muslimisch.id}>{H.muslimisch.text}</H3>
        <Fliesstext>
          <p>Nein. Die KT Bank schreibt, sie sei offen für alle Kunden, unabhängig von Nationalität oder Religionszugehörigkeit.</p>
        </Fliesstext>
        <H3 id={H.zinsfrei.id}>{H.zinsfrei.text}</H3>
        <Fliesstext>
          <p>Die KT Bank schreibt, sie pflege ein zinsfreies Bankwesen. Darum zahlt ihre Mastercard nur von deinem Guthaben.</p>
        </Fliesstext>
      </section>

      {/* Prüfung 9 M1: die KT Bank unter eigener Überschrift, nicht in einer Liste mit den normalen Konten. */}
      <section>
        <H2 id={H.ktKonto.id}>{H.ktKonto.text}</H2>
        <article id={KT_KONTO.id} className="scroll-mt-24">
          {KT_KONTO.foto ? <Base44Foto foto={KT_KONTO.foto} /> : null}
          <Fliesstext>
            {TEXTE[KT_KONTO.id].absaetze.map((a, i) => (
              <p key={i}>{a}</p>
            ))}
            <p>
              <strong>Passt zu:</strong> {TEXTE[KT_KONTO.id].passtZu}
            </p>
            <div>
              <p>
                <strong>Das Wichtigste:</strong>
              </p>
              <ul className="mt-6">
                {TEXTE[KT_KONTO.id].punkte.map((x, i) => (
                  <li key={i}>{x}</li>
                ))}
              </ul>
            </div>
            <p>
              <strong>Kosten:</strong> {TEXTE[KT_KONTO.id].kosten}
            </p>
          </Fliesstext>
        </article>
      </section>

      <section>
        <H2 id={H.halal.id}>{H.halal.text}</H2>
        <Fliesstext>
          <p>
            Die KT Bank verzichtet nach eigener Angabe auf verzinslichen Geldverleih. Bei {ANDERE} normalen Banken aus unserem Vergleich nutzt du das Konto laut
            Anbieter ohne Guthabenzinsen, und nach der Eröffnung wird dir kein Dispo eingeräumt.
          </p>
        </Fliesstext>
        <H3 id={H.tabelle.id}>{H.tabelle.text}</H3>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Name"
            kompakt
            beschriftung={`Die ${KONTEN.length} Konten mit Kontoführung, Karte, Bargeld abheben, Bargeld einzahlen und Zinsen auf das Guthaben laut Anbieter`}
            spalten={["Kontoführung¹", "Karte¹", "Bargeld abheben", "Bargeld einzahlen", "Zinsen laut Anbieter"]}
            zeilen={KONTEN.map((k) => {
              const z = tabellenZeile(k.datenId);
              return {
                schluessel: k.id,
                merkmal: (
                  <a href={`#${k.id}`} className="block hover:text-primary">
                    {k.name}
                  </a>
                ),
                werte: [z.kosten, z.karte, z.abheben, z.einzahlen, zinsKurz(k.datenId)],
              };
            })}
            quelle="¹ Preise im Monat. Gilt der Preis nur unter einer Bedingung, steht sie dabei, den Preis ohne Bedingung findest du beim Konto. Bargeld abheben ist in der Zahl der Abhebungen kostenlos."
          />
        </div>
      </section>

      <Base44Aufruf form="match" art="konto" titel={selbsttestTitel("konto", giroAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL_KONTO} stelle="text-kurz" />

      <section>
        <H2 id={H.girokonto.id}>{H.girokonto.text}</H2>
        <Fliesstext>
          <p>
            In unserem <TL to={GIRO}>{ANKER_GIRO}</TL> liegt die <NameLink datenId={NR_EINS.id} /> vorn. Das Konto selbst zahlt keine Zinsen, und nach der Eröffnung
            wird dir kein Dispo eingeräumt.
          </p>
          <p>Die Norisbank kostet 0 € im Monat, egal wie viel Geld eingeht und wie alt du bist.</p>
          <p>
            Bist du jung, ist die Consorsbank unter 31 kostenlos und die DKB unter 28. Bargeld zahlst du bei der Norisbank am Automaten ein und bei der{" "}
            <a href="#bbbank" className={LINK_KLASSE}>
              BBBank
            </a>{" "}
            in der Filiale.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.liste.id}>{H.liste.text}</H2>
        <Fliesstext>
          <p>
            Diese {ANDERE} Banken sind keine islamischen Banken. Ihr Konto nutzt du laut Anbieter ohne Guthabenzinsen, und nach der Eröffnung wird dir kein Dispo
            eingeräumt.
          </p>
        </Fliesstext>
        <Base44Liste namen={NORMALE.map((k) => ({ id: k.id, text: k.name }))} />
        {NORMALE.map((k, i) => {
          const t = TEXTE[k.id];
          return (
            <Fragment key={k.id}>
              <Base44Eintrag id={k.id} nummer={i + 1} name={k.name} foto={k.foto} absaetze={t.absaetze} passtZu={t.passtZu} punkte={t.punkte} kosten={t.kosten} />
              {k.id === "bbbank" && (
                <Base44SatzAufruf frage={`Willst du alle ${giroAnzahl} Konten nebeneinander sehen?`} linkText={ANKER_GIRO} ziel={GIRO} stelle="text-mitte" />
              )}
            </Fragment>
          );
        })}
      </section>

      <Base44Aufruf
        form="eins"
        titel={`Platz 1 von ${giroAnzahl} Konten: ${NR_EINS.name}`}
        satz={NR_EINS_OHNE_ZINS_DISPO ? "Ohne Guthabenzinsen, Dispo nur auf Antrag." : undefined}
        knopfText={`Zur ${NR_EINS.name}`}
        ziel={NR_EINS.link!}
        partner
        logos={[NR_EINS_LOGO]}
        stelle="text-nr1"
      />

      <section>
        <H2 id={H.n26.id}>{H.n26.text}</H2>
        <Fliesstext>
          <p>
            <NameLink datenId={N26_ID} />: {n26Zins}
          </p>
          <p>
            Einen Dispo bekommst du bei N26 nur, wenn du ihn selbst in der App beantragst. N26 liegt in unserem Vergleich auf Platz {platzVon(N26_ID)} von {giroAnzahl}.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.n26Alt.id}>{H.n26Alt.text}</H2>
        <Fliesstext>
          <p>
            Bei N26 gibt es keine Girocard, und Bargeld einzahlen kostet {tabellenZeile(N26_ID).einzahlen}. Diese Konten aus unserem Vergleich nutzt du ebenfalls ohne
            Guthabenzinsen:
          </p>
          <AlternativenListe markeId={N26_ID} markeName="N26" />
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.revolutAlt.id}>{H.revolutAlt.text}</H2>
        <Fliesstext>
          <p>
            Bei{" "}
            <a href="#revolut" className={LINK_KLASSE}>
              Revolut
            </a>{" "}
            gibt es keine Girocard, und Bargeld einzahlen geht nicht. Kostenlos abheben kannst du {abhebenMal(REVOLUT_ID)}. Hier hast du mehr:
          </p>
          <AlternativenListe markeId={REVOLUT_ID} markeName="Revolut" />
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.sparkasse.id}>{H.sparkasse.text}</H2>
        <Fliesstext>
          <p>Prüf bei deiner Sparkasse, ob dein Guthaben Zinsen bekommt und ob dir ein Dispo eingeräumt ist. Ein Urteil über dein Konto fälle ich hier nicht.</p>
          <p>In unserem Vergleich steht eine Sparkasse, die Hamburger Sparkasse. Beim HaspaJoker gilt laut Bank: {haspaZins}</p>
          <p>
            Einen Dispo stellt sie laut eigener Antwort nicht automatisch ein. Einen kleinen Überziehungspuffer gibt es aber in der Regel: Verlange bei der Eröffnung eine
            Überziehungssperre.
          </p>
          <p>Bei deiner Sparkasse kann es anders sein. Frag dort nach Zinsen aufs Guthaben und nach dem Dispo.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.sparkasseAlt.id}>{H.sparkasseAlt.text}</H2>
        <Fliesstext>
          <p>
            Der HaspaJoker kostet {geld(w(haspa, "kontofuehrung"))} im Monat. 0 € ohne Bedingung kosten <NamenListe ids={gratisIds} />.
          </p>
          {filialeIds.length > 0 && (
            <p>
              Filialen wie die Sparkasse {filialeIds.length > 1 ? "haben" : "hat"} <NamenListe ids={filialeIds} />.
              {filialEinzahlenIds.length > 0 && (
                <>
                  {" "}
                  Bargeld zahlst du kostenlos in den Filialen{" "}
                  {filialEinzahlenIds.map((id, i) => (
                    <Fragment key={id}>
                      {i > 0 && " und "}
                      der <NameLink datenId={id} />
                    </Fragment>
                  ))}{" "}
                  ein
                  {filialOhneEinzahlen.length > 0 ? `, bei ${nennen(filialOhneEinzahlen.map((id) => `der ${KONTEN.find((k) => k.datenId === id)!.name}`))} geht das nicht.` : "."}
                </>
              )}
            </p>
          )}
          <p>
            Eine Girocard für 0 € haben {nennen(girocardIds.map((id) => artikel(KONTEN.find((k) => k.datenId === id)!.name)))}.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.verglichen.id}>{H.verglichen.text}</H2>
        <Fliesstext>
          <p>Verglichen habe ich, ob dein Guthaben Zinsen bekommt und ob dir ein Dispo eingeräumt wird. Danach zählen Kosten und Alltag.</p>
          <p>Die KT Bank steht vorn, weil sie die einzige Bank mit Islamic-Konto in unserem Vergleich ist. Das ist kein Rang, ihren Platz siehst du bei ihrem Konto.</p>
          <p>
            Die {ANDERE} normalen Konten stehen in der Reihenfolge aus dem <TL to={GIRO}>{ANKER_GIRO}</TL>.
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

export default IslamischeBankDeutschland;
