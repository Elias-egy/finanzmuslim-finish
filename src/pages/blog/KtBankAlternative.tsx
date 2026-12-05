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
  Base44TitelbildFoto,
  PartnerHinweis,
  SELBSTTEST_TEXT,
  type EintragFoto,
  type InhaltEintrag,
  selbsttestTitel,
} from "@/components/blog/bestenlisteBase44";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { TITELBILD } from "@/data/titelbilder";
import { giroAnzahl, giroReihe, kontofuehrung } from "@/data/giroRatgeber";
import { zinsHinweis } from "@/data/zinsHinweise";
import { fotoDa } from "@/lib/blogFotos";
import { TOP3_ZIEL_KONTO } from "@/config/top3Ziel";
import {
  ANKER_BANKKONTO,
  AnkerLink,
  GIRO,
  HALAL_EINLEITUNG,
  KT_ID,
  artikel,
  einzahlenKurz,
  nennen,
  nennenMitArtikel,
  tabellenZeile,
  type Nebenwort,
} from "./kontoAlternative";

/**
 * „N beste KT Bank Alternativen für Muslime, die ich in 2026 verglichen und gerankt habe“ (SEO104, Karte E1 der Themenliste, ENDSYSTEM 2.6; Elias SEO103-10: „vielleicht sowas
 * wie KT Bank Alternativen fertig schreiben … es soll wirklich ein Beitrag sein, der so ist wie jeder andere“). „verglichen“ statt „getestet“, bis Frage F1 beantwortet ist.
 *
 * Gleicher Bauplan und gleiche Bausteine wie /blog/revolut-alternative, /blog/n26-alternative und /blog/sparkasse-alternative (kontoAlternative.tsx), mit einem Unterschied:
 * Die dortige Seite stellt die KT Bank immer an Stelle 01 der Liste. Hier ist die KT Bank die Marke, von der der Leser wegwill, sie steht darum in der ersten Zeile der Tabelle
 * und nicht in der Liste. Die gemeinsame Datei bleibt unverändert (ein anderer Helfer baut sie um); die Texte je Konto sind darum hier wortgleich aus `EINTRAEGE` dort übernommen
 * (geprüft SEO103-8), mit einem eigenen Absatz „Anders als bei der KT Bank …“ aus denselben Vergleichsdaten.
 *
 * Alle Zahlen und Plätze aus `girokontoAnzeige` und `giroReihe`, nie von Hand. Halal nur, wo es schon im Muster steht (Zinsen, Dispo, Karte ohne Kredit aus den Daten);
 * nur die KT Bank heißt „islamische Bank“. Das Urteil zur Frage „normale Bank trotz KT Bank“ steht nicht hier, nur die belegte Position von Sheikh Ibrahim Hourani (Kommentar an der Frage).
 * Nebenwörter: Google-Vorschläge vom 05.12.2026 (curl, hl=de, gl=de) und Ahrefs-Listen vom 03.12.2026 (kt bank alternative: nicht in Ahrefs).
 */

const VEROEFFENTLICHT = { text: "05.12.2026", iso: "2026-12-05T09:00:00+01:00" };
const AKTUALISIERT = { text: "05.12.2026", iso: "2026-12-05T09:00:00+01:00" };
export { VEROEFFENTLICHT, AKTUALISIERT };

const SLUG = "kt-bank-alternative";
const PFAD = "/blog/kt-bank-alternative";
const HAUPTWORT = "kt bank alternative";
const MATCH_ZIEL_KONTO = "/check?art=konto";
const LINKS = "underline decoration-primary/40 underline-offset-4 hover:decoration-primary";
const TABELLE_KLASSE =
  "[&_tbody_th]:font-extrabold [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";
const RECHTSHINWEIS =
  "Dieser Beitrag dient zu Bildungszwecken, ist keine Fatwa und keine Bankberatung. Die Reihenfolge folgt unserem Bankkonto-Vergleich. Preise und Bedingungen kann die Bank ändern, maßgeblich sind ihre Angaben.";

/* ------------------------------------------------------------------ */
/* Daten                                                               */
/* ------------------------------------------------------------------ */

type Anzeige = (typeof girokontoAnzeige)[number];
const daten = (id: string): Anzeige => {
  const a = girokontoAnzeige.find((x) => x.id === id);
  if (!a) throw new Error(`${id} fehlt im Bankkonto-Vergleich`);
  return a;
};
const w = (a: Anzeige, feld: string) => String((a.werte as Record<string, unknown>)[feld] ?? "");
const geld = (s: unknown) => String(s ?? "").replace(/\s?€/g, " €");
export const platzVon = (id: string) => giroReihe.findIndex((a) => a.id === id) + 1;

const NR_EINS = giroReihe[0];
const NR_EINS_LOGO = { id: NR_EINS.id, name: NR_EINS.name, domain: NR_EINS.domain };
const NR_EINS_OHNE_ZINS_DISPO = NR_EINS.werte.zinsfreiAbStart === "gut" && NR_EINS.werte.keinDispoAbStart === "gut";
const SCHLUSS = { titel: "Ein Bankkonto für Muslime, ohne Zinsen und ohne Dispo", knopfText: "Ich möchte starten", ziel: NR_EINS.link!, partner: true };
const GIRO_TOP3 = giroReihe.slice(0, 3).map(({ id, name, domain }) => ({ id, name, domain }));

const kt = daten(KT_ID);
const ktZeile = tabellenZeile(KT_ID);
const KT_PLATZ = platzVon(KT_ID);

/* ------------------------------------------------------------------ */
/* Die Liste: die vordersten Konten ohne die KT Bank                   */
/* ------------------------------------------------------------------ */

type Konto = { id: string; name: string; datenId: string; foto: EintragFoto | null };
type EintragsText = { absaetze: ReactNode[]; passtZu: string; punkte: string[]; kosten: string };

const foto = (src: string, alt: string, breite: number, hoehe: number): EintragFoto | null => (fotoDa(src) ? { src, alt, breite, hoehe } : null);

/** Schlüssel je Datensatz (Anker, id am article), Namen und Fotos wie in kontoAlternative.tsx. */
const KONTEN: Record<string, { id: string; name: string; foto: EintragFoto | null }> = {
  "norisbank-top-girokonto": {
    id: "norisbank",
    name: "Norisbank",
    foto: foto("/blog/islamische-bank/norisbank-ohne-zins.jpg", "Bildschirmfoto der Seite der Norisbank mit den Bankkonten im Überblick", 1456, 827),
  },
  "bbbank-bettersmart": {
    id: "bbbank",
    name: "BBBank",
    foto: foto("/blog/islamische-bank/bbbank-girokonto.jpg", "Bildschirmfoto der Seite „Unsere Karten“ zum Bankkonto der BBBank", 1280, 720),
  },
  "consorsbank-girokonto": {
    id: "consorsbank",
    name: "Consorsbank",
    foto: foto("/blog/islamische-bank/consorsbank.jpg", "Bildschirmfoto der Bankkonto-Seite der Consorsbank", 1280, 720),
  },
  "trade-republic-girokonto": {
    id: "trade-republic",
    name: "Trade Republic",
    foto: foto("/blog/versus/trade-republic-startseite.jpg", "Bildschirmfoto der Startseite von Trade Republic: ein Mann mit Zeitschrift vor einem Weihnachtsbaum", 1600, 816),
  },
  "dkb-girokonto": {
    id: "dkb",
    name: "DKB",
    foto: foto("/blog/islamische-bank/dkb-girokonto.jpg", "Bildschirmfoto der Bankkonto-Seite der DKB", 1440, 721),
  },
  "meine-bank-mein-girokonto": {
    id: "meine-bank",
    name: "meine Bank",
    foto: foto("/blog/islamische-bank/meine-bank.jpg", "Bildschirmfoto der Bankkonto-Seite von meine Bank", 1440, 721),
  },
  "revolut-standard": {
    id: "revolut",
    name: "Revolut",
    foto: foto("/blog/islamische-bank/revolut-girokonto.jpg", "Bildschirmfoto der Bankkonto-Seite von Revolut", 1440, 721),
  },
  "n26-standard": { id: "n26", name: "N26", foto: foto("/blog/islamische-bank/n26-girokonto.jpg", "Bildschirmfoto der Bankkonto-Seite von N26", 1440, 721) },
};

const MAX_KONTEN = 7;
/**
 * Die Alternativen in der Reihenfolge des Bankkontovergleichs ohne die KT Bank, höchstens sieben. Ein Eintrag braucht den Text hier und das Bildschirmfoto der Bankseite
 * (Elias seo100-09: kein Eintrag ohne Bild, wenn die anderen eins haben). Fehlt ein Foto, endet die Liste davor (Lücke, nicht der nächste Platz); N ist dann die echte Zahl.
 */
export const alternativen = (): Konto[] => {
  const aus: Konto[] = [];
  for (const a of giroReihe) {
    if (a.id === KT_ID) continue;
    const k = KONTEN[a.id];
    if (!k || !k.foto || !EINTRAEGE[a.id]) break;
    aus.push({ id: k.id, name: k.name, datenId: a.id, foto: k.foto });
    if (aus.length === MAX_KONTEN) break;
  }
  return aus;
};

/* ------------------------------------------------------------------ */
/* Texte je Konto                                                      */
/* ------------------------------------------------------------------ */

const SATZ_PLATZ = (id: string, wer: string) => `${wer} liegt in unserem Vergleich auf Platz ${platzVon(id)} von ${giroAnzahl}.`;

const BEI: Record<string, string> = {
  "norisbank-top-girokonto": "Bei der Norisbank",
  "bbbank-bettersmart": "Bei der BBBank",
  "consorsbank-girokonto": "Bei der Consorsbank",
  "trade-republic-girokonto": "Bei Trade Republic",
  "dkb-girokonto": "Bei der DKB",
  "meine-bank-mein-girokonto": "Bei meine Bank",
  "revolut-standard": "Bei Revolut",
  "n26-standard": "Bei N26",
};

/** Zwei Absätze je Konto aus kontoAlternative.tsx (EINTRAEGE, geprüft SEO103-8): Zinsen, Dispo und Karte nur nach den Vergleichsdaten. Der dritte Absatz kommt aus `andersAlsKt`. */
const EINTRAEGE: Record<string, EintragsText> = {
  "norisbank-top-girokonto": {
    absaetze: [
      <>
        Die{" "}
        <Base44Link href={daten("norisbank-top-girokonto").link ?? GIRO} partner={!!daten("norisbank-top-girokonto").link}>
          Norisbank{daten("norisbank-top-girokonto").link ? "*" : ""}
        </Base44Link>{" "}
        liegt in unserem Vergleich auf Platz {platzVon("norisbank-top-girokonto")} von {giroAnzahl}.
      </>,
      "Das Konto selbst zahlt keine Zinsen, und nach der Eröffnung wird dir kein Dispo eingeräumt. Mit dem Konto legt die Bank ein Top-Zinskonto an, ein eigenes Tagesgeld: Zahl dort nichts ein, dann bleibt es leer.",
    ],
    passtZu: "dein Hauptkonto mit Gehalt, auch wenn du Bargeld einzahlen willst.",
    punkte: ["Girocard und Mastercard Debitkarte kosten 0 €", "Bargeld abheben ohne Grenze kostenlos", "Apple Pay oder Google Pay, im Ausland kosten Abheben und Bezahlen nichts"],
    kosten: "0 € im Monat bei 500 € Geldeingang oder unter 30 Jahren, andernfalls 3,90 €.",
  },
  "bbbank-bettersmart": {
    absaetze: [
      SATZ_PLATZ("bbbank-bettersmart", "Die BBBank"),
      "Beim BetterSmart Konto der BBBank wird dein Guthaben nicht verzinst. Einstellen musst du dafür nichts. Einen Dispo räumt dir die BBBank nach der Eröffnung nicht ein.",
    ],
    passtZu: "alle, die eine Filiale in der Nähe wollen.",
    punkte: ["Girocard und Visa Debitkarte kosten 0 €", "Bargeld abheben ohne Grenze kostenlos", "Apple Pay oder Google Pay, im Ausland kosten Abheben und Bezahlen nichts"],
    kosten: "0 € im Monat unter 30 oder bei 1.000 € Geldeingang, jeweils mit e-Postfach, andernfalls 4,95 €.",
  },
  "consorsbank-girokonto": {
    absaetze: [
      SATZ_PLATZ("consorsbank-girokonto", "Die Consorsbank"),
      "Die Consorsbank verzinst das Guthaben auf dem Bankkonto nicht. Einstellen musst du dafür nichts. Einen Dispo bekommst du nach der Eröffnung nicht.",
    ],
    passtZu: "alle unter 31 und alle mit 700 € Geldeingang im Monat.",
    punkte: ["Girocard und Visa Debitkarte kosten 0 €", "Bargeld abheben ohne Grenze kostenlos", "Apple Pay oder Google Pay, im Ausland kosten Abheben und Bezahlen nichts"],
    kosten: "0 € im Monat bei 700 € Geldeingang oder unter 31, andernfalls 4 €.",
  },
  "trade-republic-girokonto": {
    absaetze: [
      SATZ_PLATZ("trade-republic-girokonto", "Trade Republic"),
      "Trade Republic zahlt Zinsen auf dein Cash erst, wenn du die Zinsfunktion in der App einschaltest. Lass sie aus. Einen Dispo gibt es bei Trade Republic gar nicht.",
    ],
    passtZu: "ein Konto, das ohne jede Bedingung 0 € kostet.",
    punkte: ["Visa Debitkarte für 0 €, keine Girocard", "Bargeld abheben ohne Grenze kostenlos", "Apple Pay oder Google Pay, Bargeld einzahlen nicht möglich"],
    kosten: "0 € im Monat, ohne Bedingung.",
  },
  "dkb-girokonto": {
    absaetze: [
      SATZ_PLATZ("dkb-girokonto", "Die DKB"),
      "Dein Guthaben auf dem DKB-Konto hat 0 % Zinsen. Du musst nichts einstellen. Das Konto startet als reines Guthabenkonto, einen Dispo kannst du laut DKB im Moment gar nicht beantragen.",
    ],
    passtZu: "alle, die mit der Visa Debitkarte zahlen und keine Girocard brauchen.",
    punkte: ["Visa Debitkarte 0 €, Girocard 0,99 € im Monat", "Bargeld abheben ohne Grenze kostenlos", "Apple Pay oder Google Pay, im Ausland kosten Abheben und Bezahlen nichts"],
    kosten: "0 € im Monat bei 700 € Geldeingang oder unter 28, andernfalls 4,50 €.",
  },
  "meine-bank-mein-girokonto": {
    absaetze: [
      SATZ_PLATZ("meine-bank-mein-girokonto", "meine Bank"),
      "Das Konto von meine Bank verzinst dein Guthaben nicht. Einstellen musst du dafür nichts. Ein Dispo wird dir bei meine Bank nicht automatisch genehmigt.",
    ],
    passtZu: "alle, die ein Konto mit Girocard und ohne jede Bedingung für 0 € wollen.",
    punkte: ["Girocard und Mastercard Debitkarte kosten 0 €", "Bargeld abheben ohne Grenze kostenlos", "Apple Pay oder Google Pay, im Ausland kostet Abheben im Euro-Raum 1 %, mindestens 4 €"],
    kosten: "0 € im Monat, ohne Bedingung.",
  },
  "revolut-standard": {
    absaetze: [
      SATZ_PLATZ("revolut-standard", "Revolut"),
      "Auf dein Guthaben im Hauptkonto zahlt Revolut keine Zinsen. Zinsen gibt es nur im Tagesgeldkonto: Zahl dort nichts ein. Einen Dispo bietet Revolut in Deutschland nicht an.",
    ],
    passtZu: "alle, die alles in der App erledigen und im Ausland zahlen.",
    punkte: ["Mastercard Debitkarte für 0 €, keine Girocard", "5 kostenlose Abhebungen im Monat, bis 200 €", "Apple Pay oder Google Pay, im Ausland kosten Abheben und Bezahlen nichts"],
    kosten: "0 € im Monat, ohne Bedingung.",
  },
  "n26-standard": {
    absaetze: [
      SATZ_PLATZ("n26-standard", "N26"),
      "Bei N26 gibt es Zinsen nur auf dem Tagesgeldkonto, das du in der App eigens eröffnen müsstest. Eröffne es nicht. Einen Dispo bekommst du nur, wenn du ihn selbst in der App beantragst.",
    ],
    passtZu: "alle, die ein App-Konto ohne Bedingung für 0 € wollen.",
    punkte: ["Mastercard Debitkarte für 0 €, keine Girocard", "3 kostenlose Abhebungen im Monat in Deutschland", "Apple Pay oder Google Pay, im Euro-Raum kostet Abheben im Ausland 2 €"],
    kosten: "0 € im Monat, ohne Bedingung.",
  },
};

const hatGiro = (a: Anzeige) => /^\d/.test(w(a, "girocard"));
/** 0 nicht möglich, 1 gegen Gebühr, 2 kostenlos oder möglich (wie in kontoAlternative.tsx). */
const stufeEinzahlen = (datenId: string) => {
  const k = einzahlenKurz(datenId);
  return !k || /nicht möglich/.test(k) ? 0 : /%/.test(k) ? 1 : 2;
};
const debitPreis = (a: Anzeige) => /,\s*([\d.,]+)\s?€\s*$/.exec(w(a, "debitkarte"))?.[1] ?? "";
const ausland0 = (a: Anzeige) => ["auslandAbheben", "auslandFremdAbheben", "auslandFremdZahlen"].every((f) => /^0\s*[€%]$/.test(w(a, f)));

/**
 * Der Absatz „Anders als bei der KT Bank …“ je Konto, höchstens drei Punkte, nur aus den Vergleichsdaten (Girocard, Bargeld einzahlen, Abheben, Apple Pay und Google Pay, Debitkarte,
 * Ausland). Die KT Bank hat dort: keine Girocard, Bargeld einzahlen nicht möglich, 3 Abhebungen im Monat, kein Apple Pay, Mastercard 2,50 €.
 */
export const andersAlsKt = (datenId: string): string | null => {
  const a = daten(datenId);
  const z = tabellenZeile(datenId);
  const punkte: string[] = [];
  if (hatGiro(a) && !hatGiro(kt)) punkte.push(`eine Girocard für ${geld(w(a, "girocard"))}${/^0/.test(w(a, "girocard")) ? "" : " im Monat"}`);
  if (stufeEinzahlen(datenId) > 0 && /nicht möglich/.test(w(kt, "bargeldEinzahlen"))) punkte.push(`Bargeld einzahlen (${z.einzahlen})`);
  if (w(a, "abhebungen") === "Unbegrenzt" && w(kt, "abhebungen") !== "Unbegrenzt") punkte.push(`Abheben ohne Grenze (KT Bank: ${w(kt, "abhebungen")} im Monat)`);
  if (a.werte.applePay === true && kt.werte.applePay === false) punkte.push("Apple Pay und Google Pay");
  if (!hatGiro(a) && debitPreis(a) === "0" && debitPreis(kt) !== "0") punkte.push(`eine Debitkarte für 0 € (KT Bank: ${debitPreis(kt)} € im Monat)`);
  if (ausland0(a) && !ausland0(kt)) punkte.push(`im Ausland kostenloses Abheben und Bezahlen, auch in Fremdwährung (KT Bank: Abheben ${geld(w(kt, "auslandFremdAbheben")).replace(" + ", " plus ")})`);
  const wahl = punkte.reduce<string[]>((acc, p) => {
    if (acc.length >= 3) return acc;
    const test = `${BEI[datenId]} gibt es anders als bei der KT Bank ${[...acc, p].join(", ")}.`;
    return test.length <= 235 || acc.length === 0 ? [...acc, p] : acc;
  }, []);
  if (wahl.length === 0) return null;
  const und = wahl.length > 1 ? `${wahl.slice(0, -1).join(", ")} und ${wahl[wahl.length - 1]}` : wahl[0];
  return `${BEI[datenId]} gibt es anders als bei der KT Bank ${und}.`;
};

/** Links auf die Seite der Marke nur beim Eintrag, der selbst eine Seite hat; vor dem ersten Partnerlink steht keiner. */
const SEITE_VON: Record<string, { pfad: string; anker: string; satz: string }> = {
  "trade-republic-girokonto": { pfad: "/blog/trade-republic-alternative", anker: "Trade Republic Alternative", satz: "Wer ein Depot sucht, liest die" },
  "revolut-standard": { pfad: "/blog/revolut-alternative", anker: "Revolut Alternative", satz: "Wer Revolut schon hat und wechseln will, liest die" },
};

/* ------------------------------------------------------------------ */
/* Titel, Meta, Nebenwörter                                            */
/* ------------------------------------------------------------------ */

const k0 = alternativen();
export const N = k0.length;
export const TITEL = `${N} beste KT Bank Alternativen für Muslime, die ich in 2026 verglichen und gerankt habe`;
/** Title-Tag unter 60 Zeichen, beginnt mit dem Hauptwort. */
export const TITLE_TAG = `KT Bank Alternative 2026: ${N} beste Konten für Muslime`;
export const META = `KT Bank Alternative für Muslime: ${N} Bankkonten ohne Zinsen und ohne Dispo. Kosten, Girocard und Bargeld im Überblick. Die KT Bank liegt auf Platz ${KT_PLATZ} von ${giroAnzahl}.`;

export const BOX: Nebenwort[] = [
  { wort: "kt bank alternative", volumen: 0, quelle: "google", platz: "einstieg", wortlaut: "Du suchst eine KT Bank Alternative?" },
  { wort: "kt bank konto kündigen", volumen: 0, quelle: "google", platz: "faq", wortlaut: "Wie kann ich mein Konto bei der KT Bank kündigen und wechseln?" },
  { wort: "kt bank konto wechseln", volumen: 0, quelle: "google", platz: "faq", wortlaut: "Wie kann ich mein Konto bei der KT Bank kündigen und wechseln?" },
  { wort: "kt bank kontowechsel", volumen: 0, quelle: "google", platz: "text", wortlaut: "Kontowechsel-Service" },
  { wort: "kt bank konto gebühren", volumen: 0, quelle: "google", platz: "faq", wortlaut: "Welche Gebühren hat das Konto bei der KT Bank?" },
  { wort: "kt bank kosten", volumen: 0, quelle: "google", platz: "text", wortlaut: "Die Kontoführung kostet 0 € im Monat" },
  { wort: "kt bank zinsen", volumen: 20, quelle: "ahrefs", platz: "text", wortlaut: "Beim Konto der KT Bank gibt es laut Bank keine Zinsen" },
  { wort: "kt bank bargeld einzahlen", volumen: 0, quelle: "google", platz: "einstieg", wortlaut: "Bargeld einzahlen geht dort nicht" },
  { wort: "kt bank kostenlos geld abheben", volumen: 0, quelle: "google", platz: "text", wortlaut: "Abheben ist 3 Mal im Monat kostenlos" },
  { wort: "kt bank girocard", volumen: 0, quelle: "google", platz: "text", wortlaut: "Eine Girocard gibt es nicht" },
  { wort: "kt bank mastercard", volumen: 0, quelle: "google", platz: "text", wortlaut: "Mastercard Debitkarte" },
  { wort: "kt bank apple pay", volumen: 0, quelle: "google", platz: "faq", wortlaut: "Welche Alternative zur KT Bank hat Apple Pay?" },
  // SEO106 K-Korr3: „kt bank app“ (0 Suchen) entfällt mit dem Satz zu den veralteten App-Sternen; zurück, wenn die Sterne der neuen App im Store gelesen sind.
];

/* ------------------------------------------------------------------ */
/* Schema                                                              */
/* ------------------------------------------------------------------ */

const graph = (konten: Konto[], fragen: Frage[]) => {
  const urlVoll = `${SITE}${PFAD}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${urlVoll}#beitrag`,
        headline: TITEL,
        description: META,
        image: `${SITE}${TITELBILD.alternativeKtBank.src}`,
        mainEntityOfPage: urlVoll,
        url: urlVoll,
        author: { "@id": `${SITE}/ueber-mich#elias` },
        publisher: { "@id": `${SITE}/#organization` },
        isPartOf: { "@type": "Blog", "@id": `${SITE}/blog#blog`, name: "finanzmuslim Blog", url: `${SITE}/blog` },
        datePublished: VEROEFFENTLICHT.iso,
        dateModified: AKTUALISIERT.iso,
        inLanguage: "de-DE",
      },
      {
        "@type": "ItemList",
        "@id": `${urlVoll}#liste`,
        name: "KT Bank Alternativen für Muslime 2026: Bankkonten ohne Zinsen",
        numberOfItems: konten.length,
        // Die Liste folgt dem Platz im Bankkonto-Vergleich, darum eine Rangliste.
        itemListOrder: "https://schema.org/ItemListOrderAscending",
        itemListElement: konten.map((k, i) => ({ "@type": "ListItem", position: i + 1, name: k.name, url: `${urlVoll}#${k.id}` })),
      },
      faqSchema(fragen, urlVoll),
      brotkrumenSchema({ rubrik: "", titel: TITEL, url: urlVoll, pfadName: "Blog" }),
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
  };
};

/* ------------------------------------------------------------------ */
/* Texte aus den Daten                                                 */
/* ------------------------------------------------------------------ */

/** „Platz 1 bis 6“ oder „Platz 1 bis 7“; sind die Plätze nicht lückenlos, steht der kleinste und der größte. */
const platzSpanne = (konten: Konto[]) => {
  const p = konten.map((k) => platzVon(k.datenId));
  return `Platz ${Math.min(...p)} bis ${Math.max(...p)}`;
};

/** Namen der Konten, auf die `test` zutrifft, mit Platz, in der Reihenfolge der Liste. */
const mitPlatz = (konten: Konto[], test: (a: Anzeige, k: Konto) => boolean, mitArtikel = false) =>
  konten.filter((k) => test(daten(k.datenId), k)).map((k) => `${mitArtikel ? artikel(k.name) : k.name} (Platz ${platzVon(k.datenId)})`);

const KT_MINUS = {
  einzahlen: /nicht möglich/.test(w(kt, "bargeldEinzahlen")),
  giro: !hatGiro(kt),
  pay: kt.werte.applePay === false,
};

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const KtBankAlternative = () => {
  const konten = k0;
  const n = konten.length;
  const urlVoll = `${SITE}${PFAD}`;
  const id = {
    ueberblick: "auf-einen-blick",
    tabelle: "vergleichstabelle",
    kostenlos: "kostenlose-konten",
    warum: "warum-wechseln",
    passt: "welche-alternative-passt",
    liste: "die-alternativen",
    verglichen: "so-habe-ich-verglichen",
    fragen: "haeufige-fragen",
  };
  const H = {
    ueberblick: `Die ${n} KT Bank Alternativen auf einen Blick`,
    tabelle: "KT Bank Alternativen in der Tabelle",
    kostenlos: "KT Bank kostenloses Konto: Alternativen mit 0 € Kontoführung",
    warum: "Warum Leute von der KT Bank wechseln",
    passt: "Welche KT Bank Alternative passt zu dir?",
    liste: `Die ${n} besten Alternativen zur KT Bank`,
    verglichen: "So habe ich verglichen",
    fragen: "Häufige Fragen zur KT Bank Alternative",
  };
  const gratis = konten.filter((k) => w(daten(k.datenId), "kontofuehrung") === "0 €").map((k) => k.name);
  const eintragsText = (k: Konto): EintragsText => {
    const t = EINTRAEGE[k.datenId];
    const absaetze = [...t.absaetze];
    const anders = andersAlsKt(k.datenId);
    if (anders) absaetze.push(anders);
    const seite = SEITE_VON[k.datenId];
    if (seite) {
      absaetze.push(
        <>
          {seite.satz} <TL to={seite.pfad}>{seite.anker}</TL>.
        </>,
      );
    }
    return { ...t, absaetze };
  };

  const bargeld = mitPlatz(konten, (_a, k) => stufeEinzahlen(k.datenId) === 2, true);
  const bargeldGebuehr = mitPlatz(konten, (_a, k) => stufeEinzahlen(k.datenId) === 1);
  const girocard = mitPlatz(konten, (a) => hatGiro(a));
  const pay = mitPlatz(konten, (a) => a.werte.applePay === true);
  const filiale = mitPlatz(konten, (a) => (a.werte as Record<string, unknown>).filialen === true);
  const ohneBedingung = mitPlatz(konten, (a) => w(a, "kontofuehrung") === "0 €");
  const passtAntwort = `Welche der ${n} Alternativen zur KT Bank passt, hängt davon ab, was dir fehlt: Zum Bargeld einzahlen passen ${nennen(bargeld)}.`;
  const inhalt: InhaltEintrag[] = [
    { id: id.ueberblick, titel: H.ueberblick },
    { id: id.tabelle, titel: H.tabelle, tief: true },
    { id: id.kostenlos, titel: H.kostenlos, tief: true },
    { id: id.warum, titel: H.warum },
    { id: id.passt, titel: H.passt },
    { id: id.liste, titel: H.liste },
    ...konten.map((x, i) => ({ id: x.id, titel: `${String(i + 1).padStart(2, "0")}. ${x.name}`, tief: true })),
    { id: id.verglichen, titel: H.verglichen },
    { id: id.fragen, titel: H.fragen },
  ];

  const ktKosten = `${geld(kontofuehrung(kt))} im Monat`;
  const ktKarte = ktZeile.karte;
  const fragen: Frage[] = [
    {
      frage: "Welche Alternative zur KT Bank passt für Muslime?",
      antwort: [
        `In unserem Vergleich liegt die ${NR_EINS.name} vorn, Platz 1 von ${giroAnzahl}. Alle ${n} Alternativen kannst du ohne Zinsen nutzen, und nach der Eröffnung wird dir kein Dispo eingeräumt.`,
        "Welche passt, hängt davon ab, was dir bei der KT Bank fehlt: Bargeld einzahlen, eine Girocard oder Apple Pay.",
        <>
          Alle Konten nebeneinander: <TL to={GIRO}>{ANKER_BANKKONTO}</TL>.
        </>,
      ],
    },
    {
      frage: "Gibt es neben der KT Bank noch eine islamische Bank in Deutschland?",
      antwort: [
        "In unserem Vergleich nicht: Die KT Bank ist die einzige Bank mit Islamic-Konto. Sie nennt sich selbst die erste Bank in Deutschland, die nach den Grundsätzen des islamischen Bankwesens arbeitet.",
        `Die ${n} Alternativen aus der Liste sind normale Banken, bei denen du das Konto ohne Zinsen nutzen kannst.`,
      ],
    },
    {
      frage: "Ist ein Konto bei einer normalen Bank erlaubt, wenn es die KT Bank gibt?",
      antwort: [
        "Das beantwortet ein Gelehrter, nicht dieser Beitrag. Sheikh Ibrahim Hourani sagt im ilmCast, dass es auf die Leistungen ankommt, die du wirklich brauchst.",
        "Er tendiert dazu, eine islamische Bank, der diese Leistungen fehlen, nicht als Alternative zu sehen (Folge 13). Prüfe also, was dir bei der KT Bank fehlt, und frag im Zweifel einen Gelehrten, dem du vertraust.",
      ],
    },
    {
      frage: "Kann ich die KT Bank als Zweitkonto behalten?",
      antwort: [
        `Ja. Die KT Bank schreibt selbst, dass du ihr Konto kostenlos als Zweitkonto führen kannst. Die Kontoführung kostet ${ktKosten}.`,
        "Bargeld einzahlen geht nicht, Geld kommt nur per Überweisung aufs Konto.",
      ],
    },
    {
      frage: "Wie kann ich mein Konto bei der KT Bank kündigen und wechseln?",
      antwort: [
        "Eröffne das neue Konto zuerst und starte den Kontowechsel-Service im Online-Banking des neuen Kontos. Er meldet Arbeitgeber, Lastschriften und Daueraufträge für dich um.",
        "Banken mit Sitz in Deutschland müssen dir beim Wechsel helfen. Bei Banken aus anderen Ländern meldest du deine neue IBAN selbst.",
        "Kündige die KT Bank erst, wenn Gehalt und Lastschriften auf dem neuen Konto ankommen. Ein Konto kannst du jederzeit kündigen, die Kündigung selbst kostet nichts.",
        <>
          Die Schritte stehen unter <TL to={`${GIRO}#girokonto-wechseln`}>Konto wechseln</TL>.
        </>,
      ],
    },
    {
      frage: "Welche Gebühren hat das Konto bei der KT Bank?",
      antwort: [
        `Die Kontoführung kostet ${ktKosten}. ${ktKarte ? `Die Karte kostet ${ktKarte.replace(/^Mastercard /, "")} im Monat.` : ""}`.trim(),
        `Abheben ist ${w(kt, "abhebungen")} Mal im Monat kostenlos, im Euro-Raum kostet es ${geld(w(kt, "auslandAbheben"))}, in Fremdwährung ${geld(w(kt, "auslandFremdAbheben")).replace(" + ", " plus ")}.`,
      ],
    },
    {
      frage: "Welche Alternative zur KT Bank hat Apple Pay?",
      antwort: [
        `Bei der KT Bank fehlt Apple Pay. ${pay.length > 0 ? `Mit Apple Pay oder Google Pay zahlst du bei ${nennen(pay)}.` : ""}`.trim(),
        <>
          Alle Konten nebeneinander: <TL to={GIRO}>{ANKER_BANKKONTO}</TL>.
        </>,
      ],
    },
    {
      frage: "Muss ich bei den Alternativen etwas ausschalten?",
      antwort: [
        HALAL_EINLEITUNG,
        `Bei der Norisbank: ${zinsHinweis("girokonto", daten("norisbank-top-girokonto")) ?? ""} Bei Trade Republic: ${zinsHinweis("girokonto", daten("trade-republic-girokonto")) ?? ""}`.trim(),
        <>
          Warum Zinsen im Islam ein Thema sind, steht unter <TL to="/blog/zinsen-im-islam">Zinsen im Islam</TL>. Ähnliche Listen gibt es für <TL to="/blog/revolut-alternative">Revolut Alternative</TL>, <TL to="/blog/n26-alternative">N26 Alternative</TL> und{" "}
          <TL to="/blog/sparkasse-alternative">Sparkasse Alternative</TL>.
        </>,
      ],
    },
  ];

  return (
    <main className="bg-background">
      <Seo title={TITLE_TAG} description={META} path={PFAD} image={`${SITE}${TITELBILD.alternativeKtBank.src}`} jsonLd={graph(konten, fragen)} />
      <Base44Seite
        kopf={
          <Base44Kopf
            titel={TITEL}
            bild={<Base44TitelbildFoto {...TITELBILD.alternativeKtBank} />}
            veroeffentlicht={VEROEFFENTLICHT}
            aktualisiert={AKTUALISIERT}
            url={urlVoll}
            rubrik="Bankkonto"
            rubrikZiel="/vergleich/girokonto"
          />
        }
        inhalt={<Base44Inhalt eintraege={inhalt} immerKleben />}
        rechts={<Base44AufrufRechts {...SCHLUSS} logo={NR_EINS_LOGO} />}
        schluss={<Base44Schluss {...SCHLUSS} anbieter={NR_EINS.name} logo={NR_EINS_LOGO} />}
        fuss={<p className="max-w-[760px] text-[13px] leading-relaxed text-muted-foreground">{RECHTSHINWEIS}</p>}
      >
        <Fliesstext>
          <p>
            <strong>
              Willst du gleich die Top 3 Bankkonten für Muslime sehen?{" "}
              <Link to={GIRO} className={LINKS}>
                Zu den Top 3 →
              </Link>
            </strong>
          </p>
          <p>
            Du suchst eine KT Bank Alternative? Ich habe dir {n} Bankkonten aus unserem Vergleich mit {giroAnzahl} Konten gegenübergestellt.
          </p>
          <p>
            Die KT Bank liegt in unserem Vergleich auf Platz {KT_PLATZ} von {giroAnzahl}.
            {KT_MINUS.einzahlen && " Bargeld einzahlen geht dort nicht"}
            {KT_MINUS.giro && ", eine Girocard gibt es nicht"}
            {KT_MINUS.pay && " und Apple Pay fehlt"}.
          </p>
          <p>
            Als Muslim zählt mehr als der Preis. Alle {n} Alternativen kannst du ohne Zinsen nutzen, und nach der Eröffnung wird dir kein Dispo eingeräumt. Vorn liegt{" "}
            <strong>{artikel(NR_EINS.name)}</strong>.
          </p>
        </Fliesstext>

        {/* Block 1 (VG24-08): direkt nach dem Einstieg die Top 3 des Bankkonto-Vergleichs, Titel in Elias' Wortlaut mit der Zahl aus den Daten. */}
        <Base44Aufruf
          erster
          form="top3"
          titel={`Die besten 3 Konten für Muslime aus ${giroAnzahl}`}
          knopfText="Zeig mir den Vergleich"
          ziel={TOP3_ZIEL_KONTO}
          logos={GIRO_TOP3}
          stelle="text-frueh"
        />

        <section>
          <H2 id={id.ueberblick}>{H.ueberblick}</H2>
          <Fliesstext>
            <p>
              Die {n} Alternativen zur KT Bank liegen in unserem Vergleich auf {platzSpanne(konten)} von {giroAnzahl}, vorn {artikel(konten[0].name)}. Die KT Bank steht zum Vergleich in der ersten Zeile.
            </p>
            <ul data-liste="kurz-ueberblick">
              {konten.map((x) => (
                <li key={x.id}>
                  <a href={`#${x.id}`} className="font-semibold text-foreground hover:text-primary">
                    {x.name}:
                  </a>{" "}
                  Platz {platzVon(x.datenId)}, am besten für {EINTRAEGE[x.datenId].passtZu.replace(/\.$/, "")}
                </li>
              ))}
            </ul>
          </Fliesstext>
          <H3 id={id.tabelle}>{H.tabelle}</H3>
          <div className={TABELLE_KLASSE}>
            <RuhigeTabelle
              merkmalTitel="Name"
              kompakt
              beschriftung={`Die KT Bank in der ersten Zeile und die ${n} Alternativen mit Kontoführung, Karte, Bargeld abheben, Bargeld einzahlen und Apple Pay oder Google Pay`}
              spalten={["Kontoführung¹", "Karte¹", "Bargeld abheben", "Bargeld einzahlen", "Apple Pay, Google Pay"]}
              zeilen={[
                {
                  schluessel: "marke",
                  merkmal: (
                    <span data-marke-zeile="">
                      KT Bank<span className="block font-normal">Platz {KT_PLATZ}</span>
                    </span>
                  ),
                  werte: [ktZeile.kosten, ktZeile.karte, ktZeile.abheben, ktZeile.einzahlen, ktZeile.pay],
                },
                ...konten.map((x) => {
                  const z = tabellenZeile(x.datenId);
                  return {
                    schluessel: x.id,
                    merkmal: (
                      <a href={`#${x.id}`} className="block hover:text-primary">
                        {x.name}
                        <span className="block font-normal">Platz {platzVon(x.datenId)}</span>
                      </a>
                    ),
                    werte: [z.kosten, z.karte, z.abheben, z.einzahlen, z.pay],
                  };
                }),
              ]}
              quelle="¹ Preise im Monat. Gilt der Preis nur unter einer Bedingung, steht sie dabei, den Preis ohne Bedingung findest du beim Konto. Bargeld abheben ist in der Zahl der Abhebungen kostenlos."
            />
          </div>
          <H3 id={id.kostenlos}>{H.kostenlos}</H3>
          <Fliesstext>
            <p>
              Bei {gratis.length} der {n} Alternativen kostet die Kontoführung wie bei der KT Bank 0 € ohne Bedingung: {nennen(gratis)}. Bei den anderen gilt 0 € nur mit einer Bedingung, du findest sie in der Tabelle.
            </p>
          </Fliesstext>
        </section>

        {/* Block 2 (SEO102-09): unter dem ersten Überblick mit Tabelle der Selbsttest. */}
        <Base44Aufruf form="match" art="konto" titel={selbsttestTitel("konto", giroAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL_KONTO} stelle="text-kurz" />

        <section>
          <H2 id={id.warum}>{H.warum}</H2>
          <Fliesstext>
            <p>Die KT Bank steht in unserem Vergleich auf Platz {KT_PLATZ} von {giroAnzahl}, weil dir im Alltag einiges fehlt:</p>
            <ul>
              {KT_MINUS.einzahlen && <li>Bargeld einzahlen geht nicht, Geld kommt nur per Überweisung aufs Konto.</li>}
              {KT_MINUS.giro && <li>Eine Girocard gibt es nicht, du zahlst mit der Mastercard Debitkarte. Die Karte zum Anfassen kostet 30 € im Jahr.</li>}
              {KT_MINUS.pay && <li>Apple Pay und Google Pay fehlen.</li>}
              <li>
                Abheben ist {w(kt, "abhebungen")} Mal im Monat kostenlos, in Fremdwährung kostet es {geld(w(kt, "auslandFremdAbheben")).replace(" + ", " plus ")}.
              </li>
              {/* SEO106 K-Korr3: die App-Sterne (Finanzfluss 09/2026) sind veraltet, die Bank hat seit 05.11.2026 eine neue App (belege/kt-bank-erfahrungen.md Nr. 27). */}
            </ul>
            {/* SEO106 K-Korr3: Zinsen auf das Konto bezogen (kt-bank.de/privatkunden/konten-karten/girokonto/ „keine Gebühren, keine Zinsen, kein Dispositionskredit.“),
                Ethikrat im Wortlaut der Bank (kt-bank.de/ueber-uns/ethikrat/, 05.12.2026). */}
            <p>
              Beim Konto der KT Bank gibt es laut Bank keine Zinsen und keinen Dispo, die Kontoführung kostet {ktKosten}. Sie nennt sich selbst die erste islamische Bank in Deutschland.
            </p>
            <p>Laut Bank überprüft und überwacht ihr Ethikrat aus Islamgelehrten, ob sie die Grundsätze des islamischen Bankwesens einhält.</p>
            <p>
              Die {n} Alternativen sind normale Banken. Was das für dich heißt, steht in den <AnkerLink id={id.fragen}>häufigen Fragen</AnkerLink>.
            </p>
          </Fliesstext>
        </section>

        <section>
          <H2 id={id.passt}>{H.passt}</H2>
          <Fliesstext>
            <p>{passtAntwort}</p>
            <ul>
              {bargeldGebuehr.length > 0 && <li>Bargeld einzahlen gegen Gebühr: {nennen(bargeldGebuehr)}.</li>}
              {girocard.length > 0 && <li>Eine Girocard: {nennen(girocard)}.</li>}
              {pay.length > 0 && <li>Apple Pay oder Google Pay: {nennen(pay)}.</li>}
              {filiale.length > 0 && <li>Eine Filiale: {nennen(filiale)}.</li>}
              {ohneBedingung.length > 0 && <li>Kontoführung 0 € ohne Bedingung: {nennen(ohneBedingung)}.</li>}
            </ul>
          </Fliesstext>
        </section>

        <section>
          <H2 id={id.liste}>{H.liste}</H2>
          <Fliesstext>
            <p>
              Die {n} besten Alternativen zur KT Bank sind {nennenMitArtikel(konten.map((x) => x.name))}, gereiht nach ihrem Platz in unserem Vergleich mit {giroAnzahl} Konten.
            </p>
          </Fliesstext>
          <Base44Liste namen={konten.map((x) => ({ id: x.id, text: x.name }))} />
          {konten.map((x, i) => {
            const t = eintragsText(x);
            return (
              <Fragment key={x.id}>
                <Base44Eintrag id={x.id} nummer={i + 1} name={x.name} foto={x.foto} absaetze={t.absaetze} passtZu={t.passtZu} passtLabel="Am besten für:" punkte={t.punkte} kosten={t.kosten} />
                {/* Mitte der Liste: wie Base44 nur ein fetter Satz mit Link, kein Block. */}
                {i === Math.floor(n / 2) - 1 && (
                  <Base44SatzAufruf frage={`Willst du alle ${giroAnzahl} Konten nebeneinander sehen?`} linkText={ANKER_BANKKONTO} ziel={GIRO} stelle="text-mitte" />
                )}
              </Fragment>
            );
          })}
        </section>

        {/* Block 3 (VG24-08): nach der Liste die Nr. 1 des Vergleichs mit Platz und Zahl aus den Daten, Partnerlink. Danach bis zum Schluss kein Aufruf mehr. */}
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
          <H2 id={id.verglichen}>{H.verglichen}</H2>
          <Fliesstext>
            <p>
              Ich habe die {n} Alternativen nach unserem Bankkonto-Vergleich mit {giroAnzahl} Konten gereiht und die KT Bank in die erste Tabellenzeile gestellt.
            </p>
            <p>Verglichen habe ich, was du am Konto wirklich merkst. Bekommt dein Guthaben Zinsen? Wird dir ein Dispo eingeräumt? Hat die Karte einen Kredit dran? Und was kostet das Konto im Monat?</p>
            <p>
              Die Reihenfolge folgt <TL to={GIRO}>{ANKER_BANKKONTO}</TL>. Dort zählen die Halal-Merkmale fast zur Hälfte, Kosten und Alltag fast zur anderen Hälfte.
            </p>
            <p>Die KT Bank ist die einzige Bank in unserem Vergleich mit Islamic-Konto. Das ändert ihren Platz nicht, darum steht sie in der Tabelle und nicht in der Liste.</p>
            <p>
              Alle Konten auf einen Blick findest du im Beitrag <TL to="/blog/bestes-bankkonto-fuer-muslime">Bankkonten für Muslime im Überblick</TL>.
            </p>
          </Fliesstext>
        </section>

        <PartnerHinweis />

        <section>
          <H2 id={id.fragen}>{H.fragen}</H2>
          <FragenOffen fragen={fragen} />
        </section>
      </Base44Seite>
    </main>
  );
};

export { SLUG, PFAD, HAUPTWORT };
export default KtBankAlternative;
