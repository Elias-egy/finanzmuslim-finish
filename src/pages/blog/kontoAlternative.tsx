import { Fragment, type ReactNode } from "react";
import { Link } from "react-router-dom";
import Seo from "@/components/Seo";
import { BIO, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE } from "@/components/blog/bausteine";
import { Fliesstext, FragenOffen, H2, H3, RuhigeTabelle, TitelbildStartseiten, brotkrumenSchema, faqSchema, type Frage, type StartseitenBild } from "@/components/blog/bausteine2";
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
  Base44TitelbildLogos,
  PartnerHinweis,
  SELBSTTEST_TEXT,
  type EintragFoto,
  type InhaltEintrag,
} from "@/components/blog/bestenlisteBase44";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { giroAnzahl, giroReihe, giroTop3, kontofuehrung } from "@/data/giroRatgeber";
import { zinsHinweis } from "@/data/zinsHinweise";
import { fotoDa } from "@/lib/blogFotos";
import { TOP3_ZIEL_KONTO } from "@/config/top3Ziel";

/**
 * Gemeinsamer Teil der drei Alternativen-Beiträge „Beste <Marke> Alternative 2026“ (SEO103-8, 03.12.2026): /blog/revolut-alternative, /blog/n26-alternative,
 * /blog/sparkasse-alternative. Vorlage Best, Wortart Best (Alternativen-Liste), gleiche Bausteine und gleiche Ordnung wie das Muster
 * /blog/bestes-bankkonto-fuer-muslime (BestesBankkontoFuerMuslime.tsx, bleibt unverändert), Aufbau nach zite „12 Best Asana Alternatives“:
 * Einstieg, Block 1 (Top 3 des Bankkonto-Vergleichs), „<Marke> und die Alternativen auf einen Blick“ mit Tabelle (Marke in der ersten Zeile), Block 2 (Selbsttest),
 * „Warum Leute von <Marke> wechseln“, die Liste je Platz „Am besten für“, Block 3 „Platz 1 von N“ mit Partnerlink, „So haben wir verglichen“, Häufige Fragen, Schluss.
 *
 * Die Liste: die KT Bank an Stelle 01 (einzige Bank mit Islamic-Konto, kein Rang, Wortlaut wie im Muster), danach die sechs vordersten Konten aus `giroReihe`
 * ohne die gesuchte Marke, in der Reihenfolge des Vergleichs. Werte der Marke kommen nur aus den Vergleichsdaten (`girokontoAnzeige`). Zahlen und Plätze nie von Hand.
 * Halal-Sätze stehen nur, wo sie schon im Muster oder in `giroRatgeber.ts` stehen (zinsHinweis, Dispo, Karte ohne Kredit); „islamische Bank“ heißt nur die KT Bank.
 */

const GIRO = "/vergleich/girokonto";
const ANKER_BANKKONTO = "Die besten Bankkonten für Muslime im Vergleich";
const MATCH_ZIEL_KONTO = "/check?art=konto";
const NR_EINS = giroReihe[0];
const NR_EINS_LOGO = { id: NR_EINS.id, name: NR_EINS.name, domain: NR_EINS.domain };
const NR_EINS_OHNE_ZINS_DISPO = NR_EINS.werte.zinsfreiAbStart === "gut" && NR_EINS.werte.keinDispoAbStart === "gut";
const SCHLUSS = {
  titel: "Ein Bankkonto für Muslime, ohne Zinsen und ohne Dispo",
  knopfText: "Ich möchte starten",
  ziel: NR_EINS.link!,
  partner: true,
};
const GIRO_LOGOS = giroTop3.map(({ id, name, domain }) => ({ id, name, domain }));
const TABELLE_KLASSE =
  "[&_tbody_th]:font-extrabold [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";
const LINKS = "underline decoration-primary/40 underline-offset-4 hover:decoration-primary";

export type Datum = { text: string; iso: string };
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
const geld = (s: unknown) => String(s ?? "").replace(/\s?€/g, "\u00a0€");
const platzVon = (id: string) => giroReihe.findIndex((a) => a.id === id) + 1;

/** Ein Foto greift nur, wenn die Datei unter public/blog liegt; sonst bleibt die Stelle leer, nie ein kaputtes Bild. */
const foto = (src: string, alt: string, breite: number, hoehe: number): EintragFoto | null => (fotoDa(src) ? { src, alt, breite, hoehe } : null);

export const KT_ID = "kt-bank-girokonto";
/** Eintragsschlüssel (Anker, id am article) je Datensatz im Bankkonto-Vergleich. */
const SCHLUESSEL: Record<string, string> = {
  "kt-bank-girokonto": "kt-bank",
  "norisbank-top-girokonto": "norisbank",
  "bbbank-bettersmart": "bbbank",
  "consorsbank-girokonto": "consorsbank",
  "trade-republic-girokonto": "trade-republic",
  "dkb-girokonto": "dkb",
  "meine-bank-mein-girokonto": "meine-bank",
  "revolut-standard": "revolut",
  "n26-standard": "n26",
  "hamburger-sparkasse-haspajoker": "haspa",
};

/** Bargeld einzahlen in kurzen Worten (die Daten haben dort lange Sätze); Test: „nicht möglich“ und „möglich“ stammen aus den Daten. */
const EINZAHLEN_KURZ: Record<string, string> = {
  "kt-bank": "nicht möglich, nur per Überweisung",
  norisbank: "kostenlos an Automaten der Deutschen Bank",
  bbbank: "kostenlos in BBBank-Filialen",
  consorsbank: "nicht möglich",
  "trade-republic": "nicht möglich",
  dkb: "1,5 % per Cash im Shop",
  "meine-bank": "nicht möglich",
  revolut: "nicht möglich",
  n26: "1,5 % bei Handelspartnern",
  haspa: "möglich",
};
export const einzahlenKurz = (id: string) => EINZAHLEN_KURZ[SCHLUESSEL[id]];
/** 0 nicht möglich, 1 gegen Gebühr, 2 kostenlos oder möglich. */
const einzahlenStufe = (id: string) => {
  const k = einzahlenKurz(id);
  return /nicht möglich/.test(k) ? 0 : /%/.test(k) ? 1 : 2;
};

export const tabellenZeile = (id: string) => {
  const a = daten(id);
  const girocard = /^\d/.test(w(a, "girocard")) ? `Girocard ${geld(w(a, "girocard"))}` : "";
  const debit = /^(\w+),\s*(.+)$/.exec(w(a, "debitkarte"));
  const marke = debit ? debit[1].replace(/^VISA$/, "Visa") : "";
  const debitText = debit ? `${marke} ${geld(debit[2])}` : "";
  const abheben = w(a, "abhebungen");
  return {
    kosten: geld(kontofuehrung(a)),
    karte: [girocard, debitText].filter(Boolean).join(", "),
    abheben: /^Unbegrenzt$/i.test(abheben)
      ? "unbegrenzt"
      : /^(\d+) \(max\. ([\d.]+)\s?€\)$/.test(abheben)
        ? abheben.replace(/^(\d+) \(max\. ([\d.]+)\s?€\)$/, "$1 im Monat, bis $2\u00a0€")
        : `${abheben} im Monat`,
    einzahlen: einzahlenKurz(id),
    pay: a.werte.applePay === true ? "ja" : "nein",
  };
};

const ZINS_DISPO_KARTE = (a: Anzeige) =>
  [
    zinsHinweis("girokonto", a),
    a.werte.keinDispoAbStart === "gut" ? "Ein Dispo wird dir nach der Eröffnung nicht eingeräumt." : "",
    a.werte.karteOhneKredit === "gut" ? "Die Standardkarte kommt ohne Kreditrahmen." : "",
  ]
    .filter(Boolean)
    .join(" ");

/* ------------------------------------------------------------------ */
/* Konten der Liste                                                    */
/* ------------------------------------------------------------------ */

export type Konto = { id: string; name: string; datenId: string; foto: EintragFoto | null };

const FOTOS: Record<string, EintragFoto | null> = {
  "kt-bank": foto("/blog/islamische-bank/kt-bank.jpg", "Bildschirmfoto der Startseite der KT Bank", 1456, 818),
  norisbank: foto("/blog/islamische-bank/norisbank-ohne-zins.jpg", "Bildschirmfoto der Seite der Norisbank mit den Bankkonten im Überblick", 1456, 827),
  bbbank: foto("/blog/islamische-bank/bbbank-girokonto.jpg", "Bildschirmfoto der Seite „Unsere Karten“ zum Bankkonto der BBBank", 1280, 720),
  consorsbank: foto("/blog/islamische-bank/consorsbank.jpg", "Bildschirmfoto der Bankkonto-Seite der Consorsbank", 1280, 720),
  "trade-republic": foto(
    "/blog/versus/trade-republic-startseite.jpg",
    "Bildschirmfoto der Startseite von Trade Republic: ein Mann mit Zeitschrift vor einem Weihnachtsbaum",
    1600,
    816,
  ),
  dkb: foto("/blog/islamische-bank/dkb-girokonto.jpg", "Bildschirmfoto der Bankkonto-Seite der DKB", 1440, 721),
  revolut: foto("/blog/islamische-bank/revolut-girokonto.jpg", "Bildschirmfoto der Bankkonto-Seite von Revolut", 1440, 721),
};
/**
 * Titelbild der Konto-Beiträge (SEO103 Nacht Schritt 2, Elias seo102-18: „dieses 57 Bankkontenbild ist Katastrophe“ … „oder der Vergleich links, die 3, da machst du es wie bei
 * Scalable Trade Republic S-Broker“; ENDSYSTEM Bildart B1): die drei vordersten Konten des Bankkonto-Vergleichs (giroTop3) nebeneinander als Bildschirmfotos der Anbieterseite, darüber der
 * echte Platz aus giroReihe, Platz 1 in der Mitte größer, derselbe Baustein wie im Kopf von /blog/scalable-capital-vs-trade-republic. Ausschnitt je Foto: das Norisbank-Foto zeigt in
 * der Mitte den Mauszeiger und das Consorsbank-Foto unten den Mauszeiger (und rechts die Finanztip-Karte), darum die Lage links bzw. rechts und bei Consorsbank der Anschnitt unten.
 * Fehlt eines der drei Fotos, bleibt es beim bisherigen Logo-Titelbild (Lücke, nicht der nächste Platz).
 */
const PODEST_LAGE: Record<string, { ausschnitt: string; oben?: number; unten?: number }> = {
  norisbank: { ausschnitt: "0%" },
  bbbank: { ausschnitt: "20%" },
  consorsbank: { ausschnitt: "88%", unten: 0.24 },
  "kt-bank": { ausschnitt: "50%" },
  dkb: { ausschnitt: "50%" },
  revolut: { ausschnitt: "50%" },
  "trade-republic": { ausschnitt: "48%" },
};
export const kontoPodest = (): StartseitenBild[] | null => {
  const drei = giroTop3.map((a) => ({ a, key: SCHLUESSEL[a.id] }));
  if (drei.length < 3 || drei.some(({ key }) => !key || !FOTOS[key])) return null;
  return drei.map(({ a, key }) => ({
    src: FOTOS[key]!.src,
    name: a.name,
    domain: a.domain,
    platz: giroReihe.findIndex((x) => x.id === a.id) + 1,
    ...(PODEST_LAGE[key] ?? { ausschnitt: "50%" }),
  }));
};
export const KontoTitelbild = () => {
  const bilder = kontoPodest();
  if (!bilder) {
    return (
      <Base44TitelbildLogos
        zahl={giroAnzahl}
        bezeichnung="Bankkonten"
        anbieter={GIRO_LOGOS}
        alt={`${giroAnzahl} Bankkonten im Vergleich, vorn ${GIRO_LOGOS.map((l) => l.name).join(", ")}, finanzmuslim`}
      />
    );
  }
  const namen = bilder.map((b) => b.name);
  return <TitelbildStartseiten bilder={bilder} alt={`Die Bankkonto-Seiten von ${namen.join(", ")} als Podest, ${namen[0]} auf Platz 1`} />;
};

const NAMEN: Record<string, string> = {
  "kt-bank": "KT Bank",
  norisbank: "Norisbank",
  bbbank: "BBBank",
  consorsbank: "Consorsbank",
  "trade-republic": "Trade Republic",
  dkb: "DKB",
  "meine-bank": "meine Bank",
  revolut: "Revolut",
  n26: "N26",
};

/** KT Bank vorn, danach die sechs vordersten Konten des Vergleichs ohne die gesuchte Marke; nur Konten, für die ein Eintrag geschrieben ist. */
export const alternativen = (markeDatenId: string): Konto[] => {
  const ids = [KT_ID, ...giroReihe.filter((a) => a.id !== markeDatenId && a.id !== KT_ID).map((a) => a.id)];
  return ids
    .filter((id) => SCHLUESSEL[id] && NAMEN[SCHLUESSEL[id]])
    .slice(0, 7)
    .map((id) => ({ id: SCHLUESSEL[id], name: NAMEN[SCHLUESSEL[id]], datenId: id, foto: FOTOS[SCHLUESSEL[id]] ?? null }));
};

/* ------------------------------------------------------------------ */
/* Texte je Konto (unabhängig von der Marke) und der Satz zur Marke    */
/* ------------------------------------------------------------------ */

const SATZ_PLATZ = (id: string, wer: string) => `${wer} liegt in unserem Vergleich auf Platz ${platzVon(id)} von ${giroAnzahl}.`;

const kt = daten(KT_ID);
const ktWert = (feld: string) => geld(w(kt, feld));
const ktAbheben = `${ktWert("abhebungen")} kostenlose Abhebungen im Monat, im Euro-Raum ${ktWert("auslandAbheben")}, in Fremdwährung ${ktWert("auslandFremdAbheben").replace(" + ", " plus ")}`;
const ktPlus = w(kt, "kontofuehrung") === "0 €" && w(kt, "keinDispoAbStart") === "gut" ? "Das Bankkonto kostet 0 €, ohne Mindesteingang und ohne Dispo." : "";
const ktMinusTeile = [
  kt.werte.applePay === false ? "kein Apple Pay" : "",
  w(kt, "bargeldEinzahlen") === "nicht möglich" ? "Bargeld einzahlen geht nicht" : "",
  w(kt, "appAndroid") ? `die App hat bei Android nur ${w(kt, "appAndroid").replace(" / ", " von ")} Sternen` : "",
].filter(Boolean);
const ktMinus = ktMinusTeile.length > 0 ? `Minus: ${ktMinusTeile.join(", ")}. Darum taugt sie für viele nicht als Hauptkonto, wohl aber als Zweitkonto.` : "";

type EintragsText = { absaetze: ReactNode[]; passtZu: string; punkte: string[]; kosten: string };

/** Absätze ohne den Satz zur Marke. `kreuz` setzt Links auf die beiden Schwesterseiten (Revolut, N26), nur wo es sie gibt. */
const EINTRAEGE: Record<string, EintragsText> = {
  "kt-bank": {
    absaetze: [
      `${SATZ_PLATZ(KT_ID, "Die KT Bank")} ${ktPlus}`.trim(),
      ktMinus,
      "Die KT Bank verzichtet nach eigener Angabe auf Zinsen, ihre Produkte prüft ein Ethikrat aus Islamgelehrten. Bei uns ist ihr Konto als Islamic-Konto gekennzeichnet.",
    ].filter(Boolean),
    passtZu: "alle, die ihr Geld bei einer islamischen Bank haben wollen, meist als Zweitkonto.",
    punkte: ["Islamic-Konto: keine Zinsen und kein Dispo", "Virtuelle Mastercard 0 €, die Karte zum Anfassen 30 € im Jahr", ktAbheben],
    kosten: "0 € im Monat für das Konto, die Mastercard als Karte 30 € im Jahr.",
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
    passtZu: "dein Hauptkonto mit Gehalt, auch wenn du Bargeld einzahlen willst.",
    punkte: ["Girocard und Mastercard Debitkarte kosten 0 €", "Bargeld abheben ohne Grenze kostenlos", "Apple Pay oder Google Pay, im Ausland kosten Abheben und Bezahlen nichts"],
    kosten: "0 € im Monat bei 500 € Geldeingang oder unter 30 Jahren, andernfalls 3,90 €.",
  },
  bbbank: {
    absaetze: [
      SATZ_PLATZ("bbbank-bettersmart", "Die BBBank"),
      "Beim BetterSmart Konto der BBBank wird dein Guthaben nicht verzinst. Einstellen musst du dafür nichts. Einen Dispo räumt dir die BBBank nach der Eröffnung nicht ein.",
      "Die BBBank hat Filialen. Dort zahlst du Bargeld kostenlos ein, an anderer Stelle nicht.",
    ],
    passtZu: "alle, die eine Filiale in der Nähe wollen.",
    punkte: ["Girocard und Visa Debitkarte kosten 0 €", "Bargeld abheben ohne Grenze kostenlos", "Apple Pay oder Google Pay, im Ausland kosten Abheben und Bezahlen nichts"],
    kosten: "0 € im Monat unter 30 oder bei 1.000 € Geldeingang, jeweils mit e-Postfach, andernfalls 4,95 €.",
  },
  consorsbank: {
    absaetze: [
      SATZ_PLATZ("consorsbank-girokonto", "Die Consorsbank"),
      "Die Consorsbank verzinst das Guthaben auf dem Bankkonto nicht. Einstellen musst du dafür nichts. Einen Dispo bekommst du nach der Eröffnung nicht.",
      "Bargeld einzahlen geht nicht, abheben dafür ohne Grenze.",
    ],
    passtZu: "alle unter 31 und alle mit 700 € Geldeingang im Monat.",
    punkte: ["Girocard und Visa Debitkarte kosten 0 €", "Bargeld abheben ohne Grenze kostenlos", "Apple Pay oder Google Pay, im Ausland kosten Abheben und Bezahlen nichts"],
    kosten: "0 € im Monat bei 700 € Geldeingang oder unter 31, andernfalls 4 €.",
  },
  "trade-republic": {
    absaetze: [
      SATZ_PLATZ("trade-republic-girokonto", "Trade Republic"),
      "Trade Republic zahlt Zinsen auf dein Cash erst, wenn du die Zinsfunktion in der App einschaltest. Lass sie aus. Einen Dispo gibt es bei Trade Republic gar nicht.",
      <>
        Eine Girocard gibt es nicht, du zahlst mit der Visa Debitkarte. Wer ein Depot sucht, findet hier die{" "}
        <TL to="/blog/trade-republic-alternative">Trade Republic Alternative</TL> und den Vergleich{" "}
        <TL to="/blog/scalable-capital-vs-trade-republic">Scalable Capital vs Trade Republic</TL>.
      </>,
    ],
    passtZu: "ein Konto, das ohne jede Bedingung 0 € kostet.",
    punkte: ["Visa Debitkarte für 0 €, keine Girocard", "Bargeld abheben ohne Grenze kostenlos", "Apple Pay oder Google Pay, Bargeld einzahlen nicht möglich"],
    kosten: "0 € im Monat, ohne Bedingung.",
  },
  dkb: {
    absaetze: [
      SATZ_PLATZ("dkb-girokonto", "Die DKB"),
      "Dein Guthaben auf dem DKB-Konto hat 0 % Zinsen. Du musst nichts einstellen. Das Konto startet als reines Guthabenkonto, einen Dispo kannst du laut DKB im Moment gar nicht beantragen.",
      "Bargeld zahlst du gegen 1,5 % im Shop ein.",
    ],
    passtZu: "alle, die mit der Visa Debitkarte zahlen und keine Girocard brauchen.",
    punkte: ["Visa Debitkarte 0 €, Girocard 0,99 € im Monat", "Bargeld abheben ohne Grenze kostenlos", "Apple Pay oder Google Pay, im Ausland kosten Abheben und Bezahlen nichts"],
    kosten: "0 € im Monat bei 700 € Geldeingang oder unter 28, andernfalls 4,50 €.",
  },
  "meine-bank": {
    absaetze: [
      SATZ_PLATZ("meine-bank-mein-girokonto", "meine Bank"),
      "Das Konto von meine Bank verzinst dein Guthaben nicht. Einstellen musst du dafür nichts. Ein Dispo wird dir bei meine Bank nicht automatisch genehmigt.",
      "Bei meine Bank geht Bargeld einzahlen nicht, abheben kannst du ohne Grenze.",
    ],
    passtZu: "alle, die ein Konto mit Girocard und ohne jede Bedingung für 0 € wollen.",
    punkte: ["Girocard und Mastercard Debitkarte kosten 0 €", "Bargeld abheben ohne Grenze kostenlos", "Apple Pay oder Google Pay, im Ausland kostet Abheben im Euro-Raum 1 %, mindestens 4 €"],
    kosten: "0 € im Monat, ohne Bedingung.",
  },
  revolut: {
    absaetze: [
      SATZ_PLATZ("revolut-standard", "Revolut"),
      "Auf dein Guthaben im Hauptkonto zahlt Revolut keine Zinsen. Zinsen gibt es nur im Tagesgeldkonto: Zahl dort nichts ein. Einen Dispo bietet Revolut in Deutschland nicht an. Bargeld einzahlen geht nicht.",
    ],
    passtZu: "alle, die alles in der App erledigen und im Ausland zahlen.",
    punkte: ["Mastercard Debitkarte für 0 €, keine Girocard", "5 kostenlose Abhebungen im Monat, bis 200 €", "Apple Pay oder Google Pay, im Ausland kosten Abheben und Bezahlen nichts"],
    kosten: "0 € im Monat, ohne Bedingung.",
  },
  n26: {
    absaetze: [
      SATZ_PLATZ("n26-standard", "N26"),
      "Bei N26 gibt es Zinsen nur auf dem Tagesgeldkonto, das du in der App eigens eröffnen müsstest. Eröffne es nicht. Einen Dispo bekommst du nur, wenn du ihn selbst in der App beantragst.",
      "Bargeld einzahlen kostet 1,5 % und geht nur bei teilnehmenden Handelspartnern.",
    ],
    passtZu: "alle, die ein App-Konto ohne Bedingung für 0 € wollen.",
    punkte: ["Mastercard Debitkarte für 0 €, keine Girocard", "3 kostenlose Abhebungen im Monat in Deutschland", "Apple Pay oder Google Pay, im Euro-Raum kostet Abheben im Ausland 2 €"],
    kosten: "0 € im Monat, ohne Bedingung.",
  },
};

/** Verweis von einem Eintrag auf die Seite der Marke, die selbst eine Seite hat (nur Revolut und N26; vor dem ersten Partnerlink steht keiner). */
const SEITE_VON: Record<string, { pfad: string; anker: string; satz: string }> = {
  revolut: { pfad: "/blog/revolut-alternative", anker: "Revolut Alternative", satz: "Wer Revolut schon hat und wechseln will, liest die" },
  n26: { pfad: "/blog/n26-alternative", anker: "N26 Alternative", satz: "Wer N26 schon hat und wechseln will, liest die" },
};

/** Was an diesem Konto anders ist als bei der gesuchten Marke, nur aus den Vergleichsdaten, höchstens drei Punkte. */
export const unterschiede = (markeDatenId: string, markeName: string, altDatenId: string): string[] => {
  const m = daten(markeDatenId);
  const a = daten(altDatenId);
  const mz = tabellenZeile(markeDatenId);
  const az = tabellenZeile(altDatenId);
  const out: string[] = [];
  const hatGiro = (x: Anzeige) => /^\d/.test(w(x, "girocard"));
  if (!hatGiro(m) && hatGiro(a)) {
    const preis = geld(w(a, "girocard"));
    out.push(`Girocard für ${preis}${preis === "0\u00a0€" ? "" : " im Monat"} (${markeName}: keine)`);
  }
  if (einzahlenStufe(altDatenId) > einzahlenStufe(markeDatenId)) {
    out.push(`Bargeld einzahlen ${az.einzahlen} (${markeName}: ${mz.einzahlen})`);
  }
  if (w(a, "abhebungen") === "Unbegrenzt" && w(m, "abhebungen") !== "Unbegrenzt") {
    out.push(`Abheben unbegrenzt kostenlos (${markeName}: ${mz.abheben})`);
  }
  if (w(a, "kontofuehrung") === "0 €" && w(m, "kontofuehrung") !== "0 €") {
    out.push(`Kontoführung 0 € ohne Bedingung (${markeName}: ${geld(w(m, "kontofuehrung"))} im Monat)`);
  }
  const ausland0 = (x: Anzeige) => ["auslandAbheben", "auslandFremdAbheben", "auslandFremdZahlen"].every((f) => /^0\s*[€%]$/.test(w(x, f)));
  if (ausland0(a) && !ausland0(m)) {
    const abh = geld(w(m, "auslandAbheben")).replace(/\s*\(min\. ([\d,]+)\u00a0€\)/, ", mindestens $1\u00a0€");
    out.push(`im Ausland kosten Abheben und Bezahlen nichts (${markeName}: Abheben im Euro-Raum ${abh})`);
  }
  return out.slice(0, 3);
};

const gleichWieMarke = (markeDatenId: string, altDatenId: string): string[] => {
  const m = daten(markeDatenId);
  const a = daten(altDatenId);
  const out: string[] = [];
  if (!/^\d/.test(w(m, "girocard")) && !/^\d/.test(w(a, "girocard"))) out.push("keine Girocard, du zahlst mit der Debitkarte");
  if (einzahlenStufe(markeDatenId) === 0 && einzahlenStufe(altDatenId) === 0) out.push("Bargeld einzahlen geht nicht");
  return out;
};

/** „bei der Norisbank“, „bei Trade Republic“: der Konto-Name mit Artikel für den Absatz zur Marke. */
const BEI: Record<string, string> = {
  "kt-bank": "bei der KT Bank",
  norisbank: "bei der Norisbank",
  bbbank: "bei der BBBank",
  consorsbank: "bei der Consorsbank",
  "trade-republic": "bei Trade Republic",
  dkb: "bei der DKB",
  "meine-bank": "bei meine Bank",
  revolut: "bei Revolut",
  n26: "bei N26",
};

/** Der Absatz zur gesuchten Marke je Eintrag, mit dem Namen des Kontos, damit er nie in zwei Einträgen gleich steht; ohne Unterschied und ohne Gemeinsames kein Absatz. */
export const verglichenMit = (markeDatenId: string, markeName: string, vergleichName: string, altDatenId: string): string | null => {
  const bei = BEI[SCHLUESSEL[altDatenId]];
  const kopf = `${bei[0].toUpperCase()}${bei.slice(1)} im Vergleich zu ${vergleichName}: `;
  // So viele Unterschiede, wie in einen Absatz von höchstens sechs Zeilen am Handy passen (rund 230 Zeichen).
  const u = unterschiede(markeDatenId, markeName, altDatenId).reduce<string[]>((acc, p) => (`${kopf}${[...acc, p].join(", ")}.`.length <= 230 || acc.length === 0 ? [...acc, p] : acc), []);
  if (u.length > 0) return `${kopf}${u.join(", ")}.`;
  const g = gleichWieMarke(markeDatenId, altDatenId);
  return g.length > 0 ? `${bei[0].toUpperCase()}${bei.slice(1)} wie bei ${markeName}: ${g.join(", ")}.` : null;
};

/* ------------------------------------------------------------------ */
/* Konfiguration einer Seite                                           */
/* ------------------------------------------------------------------ */

export type Nebenwort = {
  wort: string;
  volumen: number;
  quelle: "ahrefs" | "google";
  platz: "h2" | "h3" | "faq" | "text" | "einstieg" | "tabelle";
  wortlaut: string;
};

export type Kontext = {
  konten: Konto[];
  n: number;
  anzahl: number;
  platz: number;
  marke: Anzeige;
  /** Konten der Liste ohne Girocard, die sich wie die Marke per Video-Ident eröffnen lassen. */
  ohneGirocardVideoIdent: string[];
  /** Konten der Liste, deren Kontoführung ohne Bedingung 0 € kostet. */
  gratis: string[];
};

export type MarkeConfig = {
  slug: string;
  pfad: string;
  /** Das Datum steht in jeder Seitendatei als `AKTUALISIERT = { text, iso }` (die Übersicht prüft es dort, wissenBeitraege.test.ts). */
  veroeffentlicht: Datum;
  aktualisiert: Datum;
  /** Name der Marke in Titel und Tabellenzeile („Revolut“, „N26“, „Sparkasse“). */
  name: string;
  datenId: string;
  /** Hauptwort der Karte („revolut alternative“). */
  hauptwort: string;
  /** Name der Marke im Vergleich mit den Konten („Revolut“, „N26“, „dem HaspaJoker der Hamburger Sparkasse“). */
  vergleichName: string;
  /** Kurzname in Klammern hinter „Verglichen mit“ („Revolut“, „N26“, „HaspaJoker“). */
  klammerName: string;
  tabellenName: string;
  tabellenFussnote?: string;
  /** Absatz in „So haben wir verglichen“ dazu, wie die Marke in Tabelle und Liste steht. */
  verglichenSatz: string;
  h2Ueberblick: string;
  h2Warum: string;
  h2Liste: (n: number) => string;
  h3Tabelle: string;
  h3Kostenlos?: string;
  meta: (k: Kontext) => string;
  einstieg: (k: Kontext) => ReactNode[];
  ueberblick: (k: Kontext) => ReactNode[];
  warum: (k: Kontext) => ReactNode;
  fragen: (k: Kontext) => Frage[];
  box: Nebenwort[];
  imListeSchema: string;
};

/**
 * H1 nach Karte E der Themenliste (SEO103 Nacht Schritt 2, titel-korrektur.tsv): „N beste XY Alternativen für Muslime, die ich in 2026 verglichen und gerankt habe“.
 * „verglichen“ statt „getestet“, bis Elias Frage F1 beantwortet hat (ENDSYSTEM 2.6). N ist die Zahl der Konten der Liste.
 */
export const titelVon = (c: MarkeConfig, n: number) => `${n} beste ${c.name} Alternativen für Muslime, die ich in 2026 verglichen und gerankt habe`;
/** Title-Tag, unter 60 Zeichen (52 bis 57). */
export const titleTagVon = (c: MarkeConfig, n: number) => `${c.name} Alternative 2026: ${n} beste Konten für Muslime`;

/** „die KT Bank“, „die Norisbank“, aber „Trade Republic“, „Revolut“: der Name mit Artikel im Satz. */
export const artikel = (name: string) => (["KT Bank", "Norisbank", "BBBank", "Consorsbank", "DKB"].includes(name) ? `die ${name}` : name);
const nennen = (namen: string[]) => (namen.length > 1 ? `${namen.slice(0, -1).join(", ")} und ${namen[namen.length - 1]}` : (namen[0] ?? ""));

export const kontext = (c: MarkeConfig): Kontext => {
  const konten = alternativen(c.datenId);
  const marke = daten(c.datenId);
  const hatGiro = (id: string) => /^\d/.test(w(daten(id), "girocard"));
  return {
    konten,
    n: konten.length,
    anzahl: giroAnzahl,
    platz: platzVon(c.datenId),
    marke,
    ohneGirocardVideoIdent: konten.filter((k) => !hatGiro(k.datenId) && /Video-Ident/.test(w(daten(k.datenId), "ident"))).map((k) => k.name),
    gratis: konten.filter((k) => w(daten(k.datenId), "kontofuehrung") === "0 €").map((k) => k.name),
  };
};

/** Sprungmarke auf einen Eintrag der Liste, fett wie im Muster. */
export const AnkerLink = ({ id, children }: { id: string; children: ReactNode }) => (
  <a href={`#${id}`} className="font-semibold text-foreground hover:text-primary">
    {children}
  </a>
);

export const metaVon = (c: MarkeConfig, k: Kontext) => c.meta(k);
export const fragenVon = (c: MarkeConfig) => c.fragen(kontext(c));

const KT_SATZ = "Die KT Bank ist die einzige Bank in unserem Vergleich mit Islamic-Konto und nennt sich selbst die erste islamische Bank in Deutschland.";
export const KT_ANTWORT = [
  "Ja. Die KT Bank nennt sich die erste Bank in Deutschland, die nach den Grundsätzen des islamischen Bankwesens arbeitet. Sie hat ein Bankkonto für 0 € ohne Zinsen und ohne Dispo.",
  "Ihre Produkte lässt sie von einem eigenen Ethikrat aus Islamgelehrten prüfen. Als Hauptkonto taugt sie für viele nicht, wohl aber als Zweitkonto.",
];
/* SEO103-8 Halal-Prüfer (MUSS S-268e19d8, pruefer-acht/revolut-alternative-halal.md): „Ob ein Konto halal ist, hängt davon ab …“ machte drei notwendige Punkte
   zum ganzen Urteil (Hourani Ep. 13 nennt mehr, u. a. ob es eine gleichwertige Alternative gibt). Jetzt nur, was du bei jedem Konto prüfst, ohne Urteil. */
export const HALAL_EINLEITUNG = "Drei Dinge prüfst du bei jedem Konto: ob dein Guthaben Zinsen bringt, ob dir ein Dispo eingeräumt wird und ob die Karte ohne Kredit kommt.";
/** Wie `giroFragen` („Ist <Bank> halal?“ in giroRatgeber.ts): derselbe Satz zur Einordnung, danach nur die Sätze der Daten zu Zinsen, Dispo und Karte. */
export const halalAntwort = (id: string, wer: string): string[] => [HALAL_EINLEITUNG, `Bei ${wer}: ${ZINS_DISPO_KARTE(daten(id))}`];
/** Aufzählung mit Artikeln: „die KT Bank, Trade Republic und Revolut“. */
const nennenMitArtikel = (namen: string[]) => nennen(namen.map(artikel));
export { ANKER_BANKKONTO, GIRO, KT_SATZ, nennen, nennenMitArtikel };

/* ------------------------------------------------------------------ */
/* Schema                                                              */
/* ------------------------------------------------------------------ */

const graph = (c: MarkeConfig, titel: string, meta: string, konten: Konto[], fragen: Frage[]) => {
  const urlVoll = `${SITE}${c.pfad}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${urlVoll}#beitrag`,
        headline: titel,
        description: meta,
        mainEntityOfPage: urlVoll,
        url: urlVoll,
        author: { "@id": `${SITE}/ueber-mich#elias` },
        publisher: { "@id": `${SITE}/#organization` },
        isPartOf: { "@type": "Blog", "@id": `${SITE}/blog#blog`, name: "finanzmuslim Blog", url: `${SITE}/blog` },
        datePublished: c.veroeffentlicht.iso,
        dateModified: c.aktualisiert.iso,
        inLanguage: "de-DE",
      },
      {
        "@type": "ItemList",
        "@id": `${urlVoll}#liste`,
        name: c.imListeSchema,
        numberOfItems: konten.length,
        // Die KT Bank steht an Stelle 01, ohne dass das ein Rang ist; die Liste ist darum nicht als Rangliste ausgezeichnet.
        itemListOrder: "https://schema.org/ItemListUnordered",
        itemListElement: konten.map((k, i) => ({ "@type": "ListItem", position: i + 1, name: k.name, url: `${urlVoll}#${k.id}` })),
      },
      faqSchema(fragen, urlVoll),
      brotkrumenSchema({ rubrik: "", titel, url: urlVoll, pfadName: "Blog" }),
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
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const KontoAlternativeSeite = ({ marke: c }: { marke: MarkeConfig }) => {
  const k = kontext(c);
  const titel = titelVon(c, k.n);
  const meta = c.meta(k);
  const fragen = c.fragen(k);
  const urlVoll = `${SITE}${c.pfad}`;
  const id = {
    ueberblick: "auf-einen-blick",
    tabelle: "vergleichstabelle",
    kostenlos: "kostenlose-konten",
    warum: "warum-wechseln",
    liste: "die-alternativen",
    verglichen: "so-haben-wir-verglichen",
    fragen: "haeufige-fragen",
  };
  const inhalt: InhaltEintrag[] = [
    { id: id.ueberblick, titel: c.h2Ueberblick },
    { id: id.tabelle, titel: c.h3Tabelle, tief: true },
    ...(c.h3Kostenlos ? [{ id: id.kostenlos, titel: c.h3Kostenlos, tief: true }] : []),
    { id: id.warum, titel: c.h2Warum },
    { id: id.liste, titel: c.h2Liste(k.n) },
    ...k.konten.map((x, i) => ({ id: x.id, titel: `${String(i + 1).padStart(2, "0")}. ${x.name}`, tief: true })),
    { id: id.verglichen, titel: "So haben wir verglichen" },
    { id: id.fragen, titel: "Häufige Fragen" },
  ];
  const ihre = tabellenZeile(c.datenId);
  const eintragsText = (x: Konto): EintragsText => {
    const t = EINTRAEGE[x.id];
    const absaetze = [...t.absaetze];
    const vergleich = verglichenMit(c.datenId, c.klammerName, c.vergleichName, x.datenId);
    if (vergleich) absaetze.push(vergleich);
    const seite = SEITE_VON[x.id];
    if (seite && seite.pfad !== c.pfad) {
      absaetze.push(
        <>
          {seite.satz} <TL to={seite.pfad}>{seite.anker}</TL>.
        </>,
      );
    }
    return { ...t, absaetze };
  };

  return (
    <main className="bg-background">
      <Seo title={titleTagVon(c, k.n)} description={meta} path={c.pfad} jsonLd={graph(c, titel, meta, k.konten, fragen)} />
      <Base44Seite
        kopf={
          <Base44Kopf
            titel={titel}
            bild={
              <KontoTitelbild />
            }
            veroeffentlicht={c.veroeffentlicht}
            aktualisiert={c.aktualisiert}
            url={urlVoll}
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
          {c.einstieg(k).map((absatz, i) => (
            <p key={i}>{absatz}</p>
          ))}
        </Fliesstext>

        {/* Block 1 (VG24-08): direkt nach dem Einstieg die Top 3 des Bankkonto-Vergleichs, Titel in Elias' Wortlaut mit der Zahl aus den Daten. */}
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
          <H2 id={id.ueberblick}>{c.h2Ueberblick}</H2>
          <Fliesstext>
            {c.ueberblick(k).map((absatz, i) => (
              <p key={i}>{absatz}</p>
            ))}
            <ul data-liste="kurz-ueberblick">
              {k.konten.map((x) => (
                <li key={x.id}>
                  <a href={`#${x.id}`} className="font-semibold text-foreground hover:text-primary">
                    {x.name}:
                  </a>{" "}
                  Platz {platzVon(x.datenId)}, am besten für {EINTRAEGE[x.id].passtZu.replace(/\.$/, "")}
                </li>
              ))}
            </ul>
          </Fliesstext>
          <H3 id={id.tabelle}>{c.h3Tabelle}</H3>
          <div className={TABELLE_KLASSE}>
            <RuhigeTabelle
              merkmalTitel="Name"
              kompakt
              beschriftung={`${c.tabellenName} in der ersten Zeile und die ${k.n} Alternativen mit Kontoführung, Karte, Bargeld abheben, Bargeld einzahlen und Apple Pay oder Google Pay`}
              spalten={["Kontoführung¹", "Karte¹", "Bargeld abheben", "Bargeld einzahlen", "Apple Pay, Google Pay"]}
              zeilen={[
                {
                  schluessel: "marke",
                  merkmal: <span data-marke-zeile="">{c.tabellenName}</span>,
                  werte: [ihre.kosten, ihre.karte, ihre.abheben, ihre.einzahlen, ihre.pay],
                },
                ...k.konten.map((x) => {
                  const z = tabellenZeile(x.datenId);
                  return {
                    schluessel: x.id,
                    merkmal: (
                      <a href={`#${x.id}`} className="block hover:text-primary">
                        {x.name}
                      </a>
                    ),
                    werte: [z.kosten, z.karte, z.abheben, z.einzahlen, z.pay],
                  };
                }),
              ]}
              quelle={`¹ Preise im Monat. Gilt der Preis nur unter einer Bedingung, steht sie dabei, den Preis ohne Bedingung findest du beim Konto. Bargeld abheben ist in der Zahl der Abhebungen kostenlos.${c.tabellenFussnote ? ` ${c.tabellenFussnote}` : ""}`}
            />
          </div>
          {c.h3Kostenlos && (
            <>
              <H3 id={id.kostenlos}>{c.h3Kostenlos}</H3>
              <Fliesstext>
                <p>
                  Bei {k.gratis.length} der {k.n} Alternativen kostet die Kontoführung 0 € ohne Bedingung: {nennen(k.gratis)}. Bei den anderen gilt 0 € nur mit einer Bedingung, du findest sie in
                  der Tabelle.
                </p>
              </Fliesstext>
            </>
          )}
        </section>

        {/* Block 2 (SEO102-09): unter dem ersten Überblick mit Tabelle der Selbsttest. */}
        <Base44Aufruf form="match" titel={`Noch unsicher, welches der ${giroAnzahl} Konten passt?`} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL_KONTO} stelle="text-kurz" />

        <section>
          <H2 id={id.warum}>{c.h2Warum}</H2>
          <Fliesstext>{c.warum(k)}</Fliesstext>
        </section>

        <section>
          <H2 id={id.liste}>{c.h2Liste(k.n)}</H2>
          <Base44Liste namen={k.konten.map((x) => ({ id: x.id, text: x.name }))} />
          {k.konten.map((x, i) => {
            const t = eintragsText(x);
            return (
              <Fragment key={x.id}>
                <Base44Eintrag
                  id={x.id}
                  nummer={i + 1}
                  name={x.name}
                  foto={x.foto}
                  absaetze={t.absaetze}
                  passtZu={t.passtZu}
                  passtLabel="Am besten für:"
                  punkte={t.punkte}
                  kosten={t.kosten}
                />
                {/* Mitte der Liste: wie Base44 nur ein fetter Satz mit Link, kein Block. */}
                {x.id === "bbbank" && (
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
          <H2 id={id.verglichen}>So haben wir verglichen</H2>
          <Fliesstext>
            <p>
              Verglichen habe ich, was du am Konto wirklich merkst. Bekommt dein Guthaben Zinsen? Wird dir ein Dispo eingeräumt? Hat die Karte einen Kredit dran? Und was kostet das
              Konto im Monat?
            </p>
            <p>{c.verglichenSatz}</p>
            <p>Die KT Bank steht an erster Stelle, weil sie die einzige Bank mit Islamic-Konto in unserem Vergleich ist. Das ist kein Rang, ihren Platz siehst du bei der KT Bank.</p>
            <p>
              Danach folgen sechs Konten in der Reihenfolge von <TL to={GIRO}>{ANKER_BANKKONTO}</TL>. Dort zählen die Halal-Merkmale fast zur Hälfte, Kosten und Alltag fast zur
              anderen Hälfte.
            </p>
            <p>
              Alle Konten auf einen Blick findest du im Beitrag <TL to="/blog/bestes-bankkonto-fuer-muslime">Bankkonten für Muslime im Überblick</TL>.
            </p>
          </Fliesstext>
        </section>

        <PartnerHinweis />

        <section>
          <H2 id={id.fragen}>Häufige Fragen</H2>
          <FragenOffen fragen={fragen} />
        </section>
      </Base44Seite>
    </main>
  );
};

export default KontoAlternativeSeite;
