import Seo from "@/components/Seo";
import { Base44AppBilder } from "@/components/blog/appBilderPaar";
import { BIO, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE } from "@/components/blog/bausteine";
import { Fliesstext, FragenOffen, H2, H3, RuhigeTabelle, brotkrumenSchema, faqSchema, topDrei, type Frage, Quellen, quellenZitate } from "@/components/blog/bausteine2";
import {
  Base44Aufruf,
  Base44AufrufRechts,
  Base44Inhalt,
  Base44Kopf,
  Base44Schluss,
  Base44Seite,
  Base44Titelbild,
  PartnerHinweis,
  SELBSTTEST_TEXT,
  type InhaltEintrag,
  selbsttestTitel,
} from "@/components/blog/bestenlisteBase44";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { ANKER_OESTERREICH, ANKER_VERGLEICH } from "@/data/ankertexte";
import { depotAnzahl } from "@/data/depotRatgeber";
import { giroOhneZinsen, giroReihe } from "@/data/giroRatgeber";
import { ZINSEN_ABSCHALTEN_FRAGE, type ZinsZeile, zinsenAbschaltenJeBank } from "@/data/kiFragen";
import { TITELBILD_F_JPG } from "@/data/titelbilder";
import { zinsHinweis } from "@/data/zinsHinweise";
import { TOP3_ZIEL_KONTO } from "@/config/top3Ziel";
import { ANKER_GIRO, GIRO, GIRO_LOGOS, MATCH_ZIEL_KONTO, NR_EINS, NR_EINS_LOGO, daten, giroAnzahl, kontoGratis, platzVon, tabellenZeile, zinsKurz } from "@/pages/blog/bankDaten";
import { PASST_ZU_KONTO, dispoKurz } from "@/pages/blog/bankZeilen";
import { beitragName } from "@/data/wissenBeitraege";
import { quellenVon } from "@/data/beitragQuellen";

const QUELLEN_LISTE = quellenVon("girokonto-ohne-zinsen");

/* SEO117 Runde 2, P13 (Semrush-Checker /blog/girokonto-ohne-zinsen: „google pay“, „kostenlose abhebungen“): gezählt unter den Konten, die sich ohne Zinsen
   nutzen lassen (dieselbe Regel wie anzahlOhneZinsen), aus den Zeilen „Apple Pay oder Google Pay“ und „Kostenlose Abhebungen im Monat“ des Girokonto-Vergleichs. */
const OHNE_ZINS_KONTEN = girokontoAnzeige.filter((a) => a.werte.zinsfreiAbStart === "gut" || a.werte.zinsfreiAbStart === "teils");
const OHNE_ZINS_PAY = OHNE_ZINS_KONTEN.filter((a) => a.werte.applePay === true).length;
const OHNE_ZINS_ABHEBEN = OHNE_ZINS_KONTEN.filter((a) => String(a.werte.abhebungen ?? "").trim() === "Unbegrenzt").length;

/**
 * /blog/girokonto-ohne-zinsen, SEO108 (06.12.2026, Bau-Helfer A) nach ENDSYSTEM 2.5 Vorlage 2 (Vault data/seo/ENDSYSTEM.md Z. 397; BAUPLAN Abschnitt 4) und Elias' Wortlaut
 * (raw/2026-12-06-elias-seo108-01-… Z. 7: „Islambezug unten zum Beispiel. Viele Muslime fragen sich …“, „Titel … 51 von 57 … Wen interessiert das?“, Tabelle
 * „Dispozinsen, normale Zinsen. Und dann halt an, aus“, Bild „Im Minus läuft der Zins täglich“ raus, „Das sollte doch gar nicht rein in die alten Bilder“).
 * Folge: Hook mit Islam-Bezug und Antwort, Kurz gesagt, Aufruf 1, „Woran es hängt“, Zinsen abschalten mit Tabelle je Bank (kurze Werte), Aufruf 2, die Handgriffe
 * je Weg als H3, „Was es kostet“ mit Tabelle, „Darf ich bei einer normalen Bank bleiben?“, KT Bank, Inflation, Aufruf 3, FAQ, Schluss.
 * Religiöse Aussagen: die alte Fassung (git c9296714) ist das Maß; neu sind zwei Sätze mit Sheikh Ibrahim Hourani, wörtlich gestützt auf ~/hourani/positionen/bankkonten.md
 * (Folge und Zeit im Kommentar über dem Absatz). Notiz mit alt gegen neu: Vault data/seo/seo108/bau-a.md.
 */

const PFAD = "/blog/girokonto-ohne-zinsen";
const URL_VOLL = `${SITE}${PFAD}`;
const DEPOT = "/vergleich/depot";
const BANK_SEITE = "/blog/islamische-bank-deutschland";
const VEROEFFENTLICHT = { text: "16.08.2026", iso: "2026-08-16T09:00:00+02:00" };
/** SEO118 R10 B4 (09.12.2026): Frage „Sind Bankkonten halal?“, Sparkonto in der Tagesgeld-Frage, Weg nach Österreich, darum neues Datum. */
const AKTUALISIERT = { text: "09.12.2026", iso: "2026-12-09T09:00:00+01:00" };
/** Stand der Anbieterdaten in den Tabellen (zuletzt am 06.12.2026 gesammelt); AKTUALISIERT ist das Datum der Textänderung (SEO117 Runde 4). */
const DATEN_STAND = "06.12.2026";
const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";
/** Hourani, ilmCast Folge 13 (~/hourani/positionen/bankkonten.md). Name im Satz, nie in Klammern, nur wo es passt (Elias w7). */
export const HOURANI = "Sheikh Ibrahim Hourani";

const SCHLUSS = {
  titel: `Keine Zinsen, kein Dispo, für jeden kostenlos: mein Platz 1 unter ${giroAnzahl} Girokonten`,
  knopfText: "Ich möchte starten",
  ziel: NR_EINS.link!,
  partner: true,
};

/* ------------------------------------------------------------------ */
/* Daten                                                               */
/* ------------------------------------------------------------------ */

const ZINS_ZEILEN = zinsenAbschaltenJeBank();

/**
 * SEO117 R4 (funnel-landkarte Rang 6): H3 „Zahlt meine Bank Zinsen aufs Girokonto?“ für die Bankformen „sparkasse girokonto zinsen“ (590), „zinsen auf girokonto sparkasse“ (320),
 * „dkb zinsen auf girokonto“ (260), „ing girokonto zinsen“ (170), „volksbank girokonto zinsen“ (110). Jeder Wert steht nur, wenn der Beleg im Girokonto-Vergleich
 * (quellen.zinsfreiAbStart) ihn trägt; sonst fällt die Zeile weg. Hamburger Sparkasse und Berliner Volksbank haben uns schriftlich geantwortet (Wortlaut im Feld hinweis).
 */
const belegVon = (id: string) => {
  const a = girokontoAnzeige.find((x) => x.id === id);
  return a && a.werte.zinsfreiAbStart === "gut" ? String(a.quellen?.zinsfreiAbStart?.hinweis ?? "") : "";
};
const TR_ZEILE = ZINS_ZEILEN.find((z) => z.bank === "Trade Republic");
export const BANK_ZINS_ZEILEN: { bank: string; wert: string }[] = [
  { bank: "Hamburger Sparkasse", wert: "keine", traegt: /keine Guthabenverzinsung/.test(belegVon("hamburger-sparkasse-haspajoker")) },
  {
    bank: "Berliner Volksbank",
    wert: "über 30: keine, von 18 bis 30 nur, wenn du Mitglied wirst",
    traegt: /über 30 Jahre, gibt es keine Guthabenverzinsung/.test(belegVon("berliner-volksbank-girokonto")) && /wenn sie bei uns Mitglied werden/.test(belegVon("berliner-volksbank-girokonto")),
  },
  { bank: "DKB", wert: "0 %", traegt: /Girokonto[^.]*0,00% p\. a\./.test(belegVon("dkb-girokonto")) },
  { bank: "ING", wert: "keine, nur auf dem Extra-Konto daneben", traegt: /Extra-Konto wird als separates Konto/.test(belegVon("ing-girokonto")) },
  { bank: "Trade Republic", wert: "nur, wenn du die Zinsfunktion einschaltest", traegt: Boolean(TR_ZEILE && /erst, wenn du die Zinsfunktion/.test(TR_ZEILE.satz)) },
].flatMap((z) => (z.traegt ? [{ bank: z.bank, wert: z.wert }] : []));
const NR_EINS_GRATIS = kontoGratis(NR_EINS.id);
const NR_EINS_ZINS = zinsHinweis("girokonto", daten(NR_EINS.id)) ?? "";
const NR_EINS_OHNE_ZINS = NR_EINS.werte.zinsfreiAbStart === "gut";
/** Erstes Depot des Depot-Vergleichs (Alternative zum Tagesgeld), nie von Hand. */
const DEPOT_EINS = topDrei()[0];
/** Rechenbeispiel Inflation: 10.000 € bei 2 % Teuerung nach 10 Jahren, gerundet auf 100 €. */
const KAUFKRAFT = Math.round(10000 / 1.02 ** 10 / 100) * 100;
const euroZahl = (n: number) => `${n.toLocaleString("de-DE")} €`;
/** Rechenbeispiel Dispo (live bis SEO108, Prüfer A M4): 500 € im Minus bei 12 % für 40 Tage; ein ganzes Jahr im Minus kostet 500 € × 12 %. Alles gerechnet, nichts von Hand. */
const DISPO_MINUS = 500;
const DISPO_SATZ = 12;
const DISPO_TAGE = 40;
const DISPO_ZINS = (DISPO_MINUS * DISPO_SATZ) / 100 / 365 * DISPO_TAGE;
const DISPO_JAHR = (DISPO_MINUS * DISPO_SATZ) / 100;
const euroCent = (n: number) => `${n.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €`;


/** Das Konto hinter einer Zeile der Tabelle je Bank, so gewählt wie in `zinsenAbschaltenJeBank` (kiFragen.ts): erstes Konto der Bank mit „gut“ und Satz. */
const kontoDerZeile = (z: ZinsZeile) => girokontoAnzeige.find((x) => x.name === z.bank && x.werte.zinsfreiAbStart === "gut" && zinsHinweis("girokonto", x))!;

/**
 * Tabelle „So bleibt dein Girokonto ohne Zinsen“ mit kurzen Werten statt Sätzen (Elias SEO108-01: „Du könntest auch eher machen so Dispozinsen, normale Zinsen.
 * Und dann halt an, aus.“; SEO108-02: Tabellen sind für ChatGPT und Gemini da). Jeder Wert kommt aus dem Satz der Bank (zinsHinweise.ts, Quelle je Zeile unter dem
 * Beitrag) oder aus dem Feld `keinDispoAbStart`; passt kein Muster, wirft die Funktion, damit nie ein geratener Wert in der Tabelle steht.
 */
export const KURZ_SPALTEN = ["Guthabenzinsen", "Dispo ab Start", "Zinskonto daneben", "Was du tust"];
export const kurzWerte = (z: ZinsZeile): string[] => {
  const a = kontoDerZeile(z);
  const satz = z.satz;
  const guthaben = /hat 0 % Zinsen/.test(satz) ? "0 %" : "aus";
  const dispo = a.werte.keinDispoAbStart === "gut" ? "aus" : a.werte.keinDispoAbStart === "teils" && /Überziehungspuffer/.test(satz) ? "kleiner Puffer" : null;
  const zinskonto = /Extra-Konto/.test(satz)
    ? "Extra-Konto"
    : /Top-Zinskonto/.test(satz)
      ? "Top-Zinskonto"
      : /eigens eröffnen/.test(satz)
        ? "nur auf Antrag"
        : /Tagesgeldkonto/.test(satz)
          ? "Tagesgeldkonto"
          : /Zinsfunktion/.test(satz)
            ? "Zinsfunktion"
            : "nicht genannt";
  const tun = /Zahle dort nichts ein/.test(satz)
    ? "nichts einzahlen"
    : /Eröffne es nicht/.test(satz)
      ? "nicht eröffnen"
      : /Lass sie aus/.test(satz)
        ? "Funktion auslassen"
        : /Überziehungssperre/.test(satz)
          ? "Sperre verlangen"
          : /nichts einstellen/.test(satz)
            ? "nichts"
            : null;
  if (!dispo || !tun) throw new Error(`${z.bank}: kein kurzer Wert aus dem Satz „${satz}“`);
  return [guthaben, dispo, zinskonto, tun];
};

/** Tabelle „Was kostet ein Girokonto ohne Zinsen?“ (Vorlage 2: „Was es dich in Euro kostet“ mit Tabelle): die Top 3 des Vergleichs, Werte aus den Daten. */
const TOP3 = giroReihe.slice(0, 3);
/**
 * App-Bilder der Konten aus den Top 3, die sauber sind (Elias SEO112-01: „Screenshots … dass visuell die Leute sich fühlen, als wären sie drin“; Prüfer A M4: andere Bilder als die
 * Startseiten der Bank-Seite). Aus kontoAppBilder.ts nur die Bilder ohne Kreditkarte, Sparkonto und Zinsen: Norisbank Bild 2 (Überweisen), BBBank Bild 2 (Apple Pay).
 * Ohne Bild bleibt die Consorsbank: Beide App-Bilder zeigen eine Visa Credit Karte (neuer Screenshot nötig, siehe data/seo/seo108/seo112-bau-a.md).
 */
const TOP3_APP_BILDER = [
  { id: "norisbank-top-girokonto", src: "/vergleich/konto-app/norisbank-2.webp", alt: "App der Norisbank: Überweisen mit Name, IBAN und Echtzeitüberweisung", breite: 1080, hoehe: 1920 },
  { id: "bbbank-bettersmart", src: "/vergleich/konto-app/bbbank-2.webp", alt: "App der BBBank: Karte für Apple Pay aktivieren", breite: 1080, hoehe: 1920 },
].filter((b) => TOP3.some((a) => a.id === b.id));
// SEO111 (Elias SEO110-08): keine Spalte „Platz“ mit „1 von 57“, die Reihenfolge der Zeilen ist die des Vergleichs.
export const KOSTEN_SPALTEN = ["Kosten im Monat", "Zinsen", "Dispo", "Passt zu"];
export const kostenWerte = (id: string) => [tabellenZeile(id).kosten, zinsKurz(id), dispoKurz(id), PASST_ZU_KONTO[id] ?? ""];

/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

/**
 * H1 nach ENDSYSTEM 2.5 (a), Vorlage für ein Grundthema ohne Frage (THEMEN Z. 582): „Hauptwort, wie gesucht in 2026: der komplette Guide für Muslime“;
 * Hauptwort „girokonto ohne zinsen“ vorn (Bauliste L06, 20 im Monat), keine Zählung (Elias SEO108-01), Islam-Bezug hinter dem Doppelpunkt (03-regeln A22, BAUPLAN 4).
 */
export const TITEL = "Girokonto ohne Zinsen in 2026: der komplette Guide für Muslime";
/**
 * Title-Tag SEO117 R4 (08.12.2026, Vault data/seo/seo117/funnel-landkarte.md Rang 6, Abschnitt 4 Variante 1): Hauptwort vorn, dahinter Googles Vorschlag „girokonto haram“ als
 * Frage des Lesers (MOFU, Elias SEO117-19: „ob Bankkonten halal sind“). Vorher „Girokonto ohne Zinsen: Was du in zehn Minuten umstellst“ (titel.tsv „so lassen“ war Claudes Deutung
 * einer kleinen Messung, kein Entscheid von Elias). 48 Zeichen.
 */
export const TITLE_TAG = "Girokonto ohne Zinsen: Ist dein Girokonto haram?";
/** Meta ohne Zählung vorn (Elias SEO108-01), beginnt mit dem Hauptwort und der Sorge des Lesers. */
export const META = `Girokonto ohne Zinsen: Viele Muslime fragen sich, wie das geht. So stellst du Dispo und Tagesgeld ab, mit Tabelle je Bank und Konten, die ${NR_EINS_GRATIS ? "0 € im Monat kosten" : "wenig kosten"}.`;

/** SEO117 R4: H3 unter der Tabelle je Bank (nicht in H, H trägt die H2). */
export const H3_BANK_ZINS = { id: "zahlt-meine-bank-zinsen", text: "Zahlt meine Bank Zinsen aufs Girokonto?" } as const;

export const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  woran: { id: "woran-es-haengt", text: "Woran hängt es, ob dein Girokonto Zinsen hat?" },
  abschalten: { id: "zinsen-abschalten-je-bank", text: ZINSEN_ABSCHALTEN_FRAGE },
  umstellen: { id: "in-zehn-minuten-umstellen", text: "Wie stelle ich mein Girokonto in zehn Minuten um?" },
  dispo: { id: "dispo-auf-null", text: "Warum ist der Dispo der wichtigste Handgriff?" },
  /* SEO118 R10 B4b: „ist ein sparkonto haram“ (Google-Vorschlag 09.12.2026, Ähnliche Fragen in funnel-landkarte Abschnitt 2) in derselben Frage; die Antwort darunter bleibt, Id bleibt. */
  tagesgeld: { id: "ist-tagesgeld-haram", text: "Ist Tagesgeld oder ein Sparkonto haram, und was ist die Alternative?" },
  bonus: { id: "neukundenbonus", text: "Was ist mit dem Neukundenbonus?" },
  kosten: { id: "was-kostet-ein-girokonto-ohne-zinsen", text: "Was kostet ein Girokonto ohne Zinsen?" },
  normal: { id: "normale-bank", text: "Darf ich bei einer normalen Bank bleiben?" },
  kt: { id: "kt-bank-alternative", text: "Und die KT Bank?" },
  inflation: { id: "inflation", text: "Schützt ein Girokonto ohne Zinsen vor Inflation?" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zum Girokonto ohne Zinsen" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.woran.id, titel: H.woran.text },
  { id: H.abschalten.id, titel: H.abschalten.text },
  { id: H.umstellen.id, titel: H.umstellen.text },
  { id: H.dispo.id, titel: H.dispo.text, tief: true },
  { id: H.tagesgeld.id, titel: H.tagesgeld.text, tief: true },
  { id: H.bonus.id, titel: H.bonus.text, tief: true },
  { id: H.kosten.id, titel: H.kosten.text },
  { id: H.normal.id, titel: H.normal.text },
  { id: H.kt.id, titel: H.kt.text, tief: true },
  { id: H.inflation.id, titel: H.inflation.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

/** FAQ je Bank (Prüfer B, Plan Punkt 2): nur Werte aus der Tabelle je Bank (Daten), kein Urteil. */
const bankFrage = (bank: string, name: string, imText = name): Frage => {
  const z = ZINS_ZEILEN.find((x) => x.bank === bank)!;
  const [guthaben, dispo] = kurzWerte(z);
  return {
    frage: `Ist ${name} halal?`,
    antwort: [
      z.satz,
      `In der Tabelle oben steht für ${imText}: Guthabenzinsen ${guthaben}, Dispo ab Start ${dispo}.`,
      <>
        Alle Konten mit Zinsen, Dispo und Karte: <TL to={GIRO}>{ANKER_GIRO}</TL>.
      </>,
    ],
  };
};

/** FAQ: die Frage der Zeile zur Sparkasse (kein H2, damit sie nicht mit /blog/islamische-bank-deutschland um dieselbe Überschrift kämpft) und die Fragen des alten Beitrags. */
export const FRAGEN: Frage[] = [
  {
    frage: "Ich bin bei der Sparkasse. Ist mein Konto haram und wie mache ich es halal?",
    antwort: [
      "Prüf bei deiner Sparkasse, ob dein Guthaben Zinsen bekommt und ob dir ein Dispo eingeräumt ist, und stell beides ab.",
      <>
        Was die Hamburger Sparkasse uns geschrieben hat, steht in der <TL to={`${PFAD}#${H.abschalten.id}`}>Tabelle oben</TL>. Welche Konten du ohne Zinsen nutzt:{" "}
        <TL to={GIRO}>{ANKER_GIRO}</TL>.
      </>,
    ],
  },
  bankFrage("N26", "N26"),
  bankFrage("Revolut", "Revolut"),
  bankFrage("Hamburger Sparkasse", "die Sparkasse", "die Hamburger Sparkasse"),
  /*
   * SEO118 R10 B4a (bauliste-runde10.md; Elias SEO117-19 wörtlich als Beispiel: „ob Bankkonten halal sind“; SEO117-15: „Bankkonto“ als Nebenwort, eine Variante je Satz):
   * Frage nach dem Konto selbst, nicht nach der Bank (die steht in der nächsten Frage, doppelteFragenSeo112). Erster Satz ohne eigenes Halal-Urteil, nur was das Konto ohne Zinsen macht;
   * die Zahl aus den Daten (giroOhneZinsen), das Urteil der Gelehrten zur normalen Bank steht unter H.normal und wird nur verlinkt.
   */
  {
    frage: "Sind Bankkonten halal?",
    antwort: [
      "Dein Bankkonto nutzt du ohne Zinsen, wenn dein Guthaben keine Zinsen bekommt und dein Dispo auf null steht.",
      <>
        So nutzt du {giroOhneZinsen} der {giroAnzahl} Girokonten in meinem Vergleich: <TL to={GIRO}>{ANKER_GIRO}</TL>.
      </>,
      <>
        Was Gelehrte zum Girokonto bei einer normalen Bank sagen, steht unter <TL to={`${PFAD}#${H.normal.id}`}>{H.normal.text}</TL>
      </>,
    ],
  },
  {
    frage: "Ist ein Girokonto bei einer normalen Bank haram?",
    antwort: [
      "Nach der Auffassung der Mehrheit ist dein Guthaben rechtlich ein Darlehen an die Bank, also Geld, das du ihr leihst.",
      "Solange es keine ernsthafte Alternative gibt, die alles kann, was du brauchst, gilt das Konto nach dieser Sicht nicht als verboten. Ein guter Zustand ist es aber auch nicht.",
      "Gibt es eine gleichwertige Alternative, fällt nach dieser Sicht der Grund weg.",
      "Was du selbst unterschreibst, etwa einen Dispo oder ein Festgeld, verantwortest du in jedem Fall selbst.",
    ],
  },
  {
    frage: "Ist der Dispo schon Zins, wenn ich nur zwei Tage im Minus bin?",
    antwort: [
      <>
        Ja. Dispozinsen werden tagesgenau berechnet, es gibt keine Schonfrist von ein paar Tagen. Mehr dazu unter <TL to={`${PFAD}#${H.dispo.id}`}>{H.dispo.text}</TL>.
      </>,
    ],
  },
  {
    frage: "Darf ich einen Neukundenbonus mitnehmen?",
    antwort: [
      <>
        Hängt die Prämie daran, dass du Geld einzahlst, eine Summe liegen lässt oder die Karte oft benutzt, ist sie ein Zuschlag auf dein Guthaben und damit dasselbe wie Zins. Die Einzelheiten stehen unter{" "}
        <TL to={`${PFAD}#${H.bonus.id}`}>{H.bonus.text}</TL>.
      </>,
    ],
  },
  {
    frage: "Reicht es, wenn ich die Zinsen vom Tagesgeldkonto weggebe?",
    antwort: [
      <>
        Nein. Die Zinsen wegzugeben ändert nichts an dem Vertrag, den du dafür geschlossen hast. Die Begründung steht unter <TL to={`${PFAD}#${H.tagesgeld.id}`}>{H.tagesgeld.text}</TL>.
      </>,
    ],
  },
  {
    frage: "Sind Kontoführungsgebühren erlaubt?",
    antwort: [
      // Folge 13, 00:15:27, 00:15:31, 00:15:37, 00:38:29 (bankkonten.md Z. 76 bis 81, 180). Ohne Namen und kürzer nach Elias SEO110-01 („diese Hurani-Dinger sind teilweise too much“).
      "Als klar haram gelten sie nicht. Die Gebühr ist kein Prozentsatz deines Guthabens, sondern bezahlt Leistungen wie die Karte.",
      "Am besten nimmst du trotzdem ein Konto ohne Kontoführungsgebühr.",
      <>
        Alle Preise siehst du unter <TL to={GIRO}>{ANKER_GIRO}</TL>.
      </>,
    ],
  },
  {
    frage: "Ist eine Kreditkarte erlaubt?",
    antwort: [
      // SEO112 (Prüfer B 6): Heimat ist /blog/kreditkarte-halal; zwei Sätze und der Link, die ganze Abwägung steht dort.
      "Dazu gibt es unter Gelehrten zwei Meinungen.",
      <>
        Am einfachsten ist eine Debitkarte, die sofort abbucht: <TL to="/blog/kreditkarte-halal">{beitragName("/blog/kreditkarte-halal")}</TL>
      </>,
    ],
  },
  /* SEO117 Runde 2, P13: „sparbuch“ mit Checker-Semantik „klassische sparbuch“, „kündigungsfrist von drei monaten“, „sparbuch abheben“. Quelle, gelesen 08.12.2026:
     https://www.gesetze-im-internet.de/rechkredv/__21.html (§ 21 Abs. 4 Nr. 4 RechKredV: Kündigungsfrist von mindestens drei Monaten; Satz 2: ohne Kündigung
     höchstens 2 000 Euro je Sparkonto und Kalendermonat). Warum das Sparbuch aufgelöst wird, steht oben unter „Ist Tagesgeld haram“ (Hourani Folge 13, 00:09:55). */
  {
    frage: "Wie löse ich mein Sparbuch auf?",
    antwort: [
      "Du kündigst es: Klassische Sparbücher haben mindestens drei Monate Kündigungsfrist. Ohne Kündigung hebst du höchstens 2.000 € im Monat ab.",
      <>
        Danach legst du es auf ein Girokonto ohne Zinsen: <TL to={GIRO}>{ANKER_GIRO}</TL>.
      </>,
    ],
  },
  {
    frage: "Kann ich mit einem Girokonto ohne Zinsen Google Pay nutzen und kostenlos Geld abheben?",
    antwort: [
      `Ja. Von den ${OHNE_ZINS_KONTEN.length} Konten ohne Zinsen im Vergleich zahlst du bei ${OHNE_ZINS_PAY} mit Apple Pay oder Google Pay, bei ${OHNE_ZINS_ABHEBEN} hebst du unbegrenzt kostenlos ab.`,
    ],
  },
  {
    frage: "Sollte ich mein Geld dann lieber bar zu Hause haben?",
    antwort: [
      "Nein. Bargeld zu Hause verliert genauso an Wert und ist zusätzlich Diebstahl und Feuer ausgesetzt. Das Konto ist der sicherere Ort, nur nicht der richtige für Geld, das du lange nicht brauchst.",
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Schema                                                              */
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
      worksFor: { "@id": `${SITE}/#organization` },
      knowsAbout: ["Halal Investieren", "Islamic Finance", "Girokonto", "Riba"],
      sameAs: PROFILE,
    },
    {
      "@type": "Organization",
      "@id": `${SITE}/#organization`,
      name: "finanzmuslim",
      url: SITE,
      logo: `${SITE}/apple-touch-icon.png`,
      sameAs: [INSTAGRAM, "https://www.tiktok.com/@finanz.muslim", YOUTUBE, LINKEDIN_FIRMA],
    },
  ],
});

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const GirokontoOhneZinsen = () => (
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
      fuss={
        <div className="max-w-[760px] space-y-4 text-[13px] leading-relaxed text-muted-foreground">
          <p id="quellen-zinsen-je-bank">
            Quellen zur Tabelle je Bank:{" "}
            {ZINS_ZEILEN.map((z, i) => (
              <span key={z.bank}>
                {z.quelle.url ? (
                  <a href={z.quelle.url} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    {z.quelle.titel}
                  </a>
                ) : (
                  z.quelle.titel
                )}
                , {z.quelle.stand}
                {i < ZINS_ZEILEN.length - 1 ? "; " : "."}
              </span>
            ))}
          </p>
        </div>
      }
    >
      {/*
        Hook (Elias SEO108-01: „Islambezug unten zum Beispiel. Viele Muslime fragen sich …“; keine Zählung als Einstieg): die Frage des Lesers mit dem Hauptwort,
        dann die Antwort in einem Satz mit Name und Zahl aus den Daten (03-regeln B4, C3; ENDSYSTEM Vorlage 2 „Einstieg mit der Antwort“).
      */}
      <Fliesstext>
        <p data-antwort-zuerst="">
          Viele Muslime fragen sich, ob sie ein Girokonto ohne Zinsen führen können. Ja: Du kündigst den Dispo und löst Tagesgeld, Festgeld und Sparbuch auf.
          {NR_EINS_OHNE_ZINS ? ` Bei der ${NR_EINS.name} zahlt das Konto keine Zinsen${NR_EINS_GRATIS ? " und kostet 0 € im Monat" : ""}.` : ""}
        </p>
        <p>
          Alle {giroAnzahl} Konten mit Kosten und Karten siehst du unter <TL to={GIRO}>{ANKER_GIRO}</TL>.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            <li>
              <strong>Dispo:</strong> Auf null setzen ist der wichtigste Handgriff, denn Dispozinsen laufen tagesgenau.
            </li>
            <li>
              <strong>Tagesgeld:</strong> Tagesgeld, Festgeld und Sparbuch löst du auf. Die Zinsen wegzugeben ändert nichts am Vertrag.
            </li>
            <li>
              <strong>Bonus:</strong> Eine Prämie für Einlagen oder Kartennutzung ist ein Zuschlag auf dein Guthaben, eine Empfehlungsprämie nicht.
            </li>
            <li>
              <strong>Gebühren:</strong> Kontoführung ist der Preis für eine Dienstleistung und kein Zins.
            </li>
            <li>
              <strong>Inflation:</strong> Ein Konto ohne Zinsen schützt nicht vor ihr, dafür brauchst du ein Depot.
            </li>
          </ul>
        </Fliesstext>
      </section>

      {/* Aufruf 1: Top 3 der Konten, führt zum Freebie (Elias SEO108-01: „meine Top 3 Konten für Muslime. Ein Muslim, der das liest, muss sagen, ah okay, das ist für mich“). */}
      <Base44Aufruf
        erster
        form="top3"
        titel={`Meine Top 3 Konten für Muslime aus ${giroAnzahl}`}
        knopfText="Zu meiner Top 3"
        ziel={TOP3_ZIEL_KONTO}
        logos={GIRO_LOGOS}
        stelle="text-frueh"
      />

      {/* Vorlage 2 „Woran es hängt“; Sätze der alten Fassung (c9296714 Z. 40 bis 100). */}
      <section>
        <H2 id={H.woran.id}>{H.woran.text}</H2>
        <Fliesstext>
          <p>An fünf Funktionen, nicht am Konto selbst.</p>
          {/* SEO117 R4: Dreierreihe „gibst ab, hält bereit, holst wieder“ gestrichen (stimme.md, Nie), Platz für „Zahlt meine Bank Zinsen aufs Girokonto?“ in der Grenze 2.000 Wörter. */}
          <p>Ohne Girokonto ist ein Leben in Deutschland nicht möglich.</p>
          <p>Fünf Dinge an einem Girokonto bringen Zinsen ins Spiel: der Dispo, Zinsen aufs Guthaben, die Kreditkarte mit Teilzahlung, Boni für Einlagen und angehängte Verträge.</p>
          {/* SEO117 R1: „bankkonto ohne zinsen“ 20 (Landkarte Abschnitt 6 Punkt 5, nur auf dieser Seite). */}
          <p>Ein Bankkonto ohne Zinsen heißt also: Keins dieser fünf Dinge ist bei dir aktiv.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.abschalten.id}>{H.abschalten.text}</H2>
        <Fliesstext>
          <p>
            Bei den meisten Banken mit wenigen Handgriffen. {giroOhneZinsen} der {giroAnzahl} Konten in meinem Vergleich nutzt du ohne Zinsen.
          </p>
          <p>Oft laufen Zinsen nur auf einem eigenen Tagesgeld- oder Extra-Konto. Das eröffnest du nicht oder lässt es leer. So geht es bei jeder Bank:</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Bank"
            kompakt
            beschriftung="So bleibt dein Girokonto ohne Zinsen: Guthabenzinsen, Dispo ab Start, Zinskonto daneben und was du tust, je Bank"
            spalten={KURZ_SPALTEN}
            zeilen={ZINS_ZEILEN.map((z) => ({ schluessel: z.bank, merkmal: z.bank, werte: kurzWerte(z) }))}
            quelle={`Angaben der Anbieter, Stand ${DATEN_STAND}. Quellen je Bank unter dem Beitrag.`}
          />
        </div>
        {/* SEO112 (Prüfer B 7, K9): Trade Republic braucht einen eingehenden Link aus demselben Thema; unter der Tabelle, weil die Tabelle laut Test keine Links trägt. */}
        <Fliesstext>
          <p>
            Wie du bei Trade Republic die Zinsen abschaltest, steht hier: <TL to="/blog/trade-republic-halal">{beitragName("/blog/trade-republic-halal")}</TL>
          </p>
        </Fliesstext>
        {/* SEO117 R4: Bankformen als Frage-H3, Werte aus BANK_ZINS_ZEILEN (Beleg je Bank im Girokonto-Vergleich); ohne zweite Tabelle, die Tabelle oben trägt die Spalte Guthabenzinsen. */}
        {BANK_ZINS_ZEILEN.length === 5 && (
          <>
            <H3 id={H3_BANK_ZINS.id}>{H3_BANK_ZINS.text}</H3>
            <Fliesstext>
              <p>Die Hamburger Sparkasse und die DKB zahlen keine Zinsen aufs Girokonto, die ING nur auf dem Extra-Konto.</p>
              <p>Bist du über 30, zahlt die Berliner Volksbank keine Guthabenzinsen, von 18 bis 30 nur Mitgliedern.</p>
            </Fliesstext>
          </>
        )}
      </section>

      {/* Aufruf 2: Selbsttest, führt zum Check der Konten. */}
      <Base44Aufruf form="match" art="konto" titel={selbsttestTitel("konto", giroAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL_KONTO} stelle="text-kurz" />

      {/* Vorlage 2 „je Weg eine H3“: die Handgriffe der alten Fassung (c9296714 Z. 141 bis 195). */}
      <section>
        <H2 id={H.umstellen.id}>{H.umstellen.text}</H2>
        <Fliesstext>
          <p>Diese sechs Handgriffe erledigst du meist in zehn Minuten im Online-Banking, ohne mit jemandem zu sprechen.</p>
          <ol>
            <li>
              <strong>Dispo auf null setzen.</strong> Du findest ihn unter Dispositionskredit oder Überziehungsrahmen.
            </li>
            <li>
              <strong>Verzinste Konten auflösen.</strong> Kündige Tagesgeld, Festgeld und Sparbuch und schalte die Zinsen am Girokonto ab. Kommen trotzdem Zinsen, gib sie weg, ohne
              eine Belohnung zu erwarten.
            </li>
            <li>
              <strong>Kreditkarte auf volle Abrechnung stellen.</strong> Schalte die Teilzahlung aus, dann bucht die Bank jeden Monat alles ab. Einfacher ist eine Debitkarte mit Visa oder Mastercard, die sofort vom Konto abbucht.
            </li>
            <li>
              <strong>Keine Bonusaktion für Einlagen mitnehmen.</strong> Mehr dazu weiter unten.
            </li>
            <li>
              <strong>Freistellungsauftrag prüfen.</strong> Damit bleibt ein Teil deiner Erträge steuerfrei. Er kostet nichts, ist nicht verboten und wird wichtig, sobald du ein Depot hast.
            </li>
            <li>
              <strong>Angehängte Verträge durchsehen.</strong> Bausparvertrag, Lebensversicherung und Riester ordnet der{" "}
              <TL to="/vorlagen/vertrags-ampel/voll-6kd2">Halal Vertrags-Check</TL> ein.
            </li>
          </ol>
          {/* SEO117 R1 (Landkarte Abschnitt 6 Punkt 3): Linktext mit Nebenwort „kostenloses konto“ (2.900) auf den Girokonto-Vergleich. */}
          <p>
            Lässt sich bei deiner Bank nichts abschalten, kannst du hier ein <TL to={GIRO}>kostenloses Konto ohne Zinsen eröffnen</TL>.
          </p>
        </Fliesstext>

        <H3 id={H.dispo.id}>{H.dispo.text}</H3>
        <Fliesstext>
          <p>Dispozinsen werden tagesgenau berechnet. Es gibt keinen Freibetrag von ein paar Tagen, schon der erste Tag im Minus kostet Zinsen.</p>
          <p>
            Ein Beispiel mit 12 % Dispozins: {DISPO_MINUS} € im Minus kosten über {DISPO_TAGE} Tage {DISPO_MINUS} € × {DISPO_SATZ} % ÷ 365 × {DISPO_TAGE} = {euroCent(DISPO_ZINS)}.
          </p>
          <p>Bleibst du ein ganzes Jahr so im Minus, sind es {euroCent(DISPO_JAHR)}.</p>
          <p>Den Dispo nur nicht zu nutzen reicht nicht, solange er an deinem Konto freigeschaltet ist. Setz den Rahmen aktiv auf null.</p>
          <p>
            Hast du Rücklagen, Gold oder Geld auf einem anderen Konto, bist du gehalten, das Minus damit auszugleichen. Jeder neue Gang ins Minus zählt für sich. Wie du wieder herauskommst:{" "}
            <TL to="/blog/dispo-und-schulden">{beitragName("/blog/dispo-und-schulden")}</TL>.
          </p>
        </Fliesstext>

        <H3 id={H.tagesgeld.id}>{H.tagesgeld.text}</H3>
        <Fliesstext>
          {/*
            Neu mit Quelle (Elias w7): Folge 13, 00:09:47 „Es gibt Konten, die ganz klar haram sind.“, 00:09:51 „Das sind die Konten, für die man einen festen Zinssatz
            bekommt.“, 00:09:55 „Das bedeutet, Festgeldkonten, Tagesgeldkonten, Sparbuch.“, 00:10:01 „Diese drei Dinge sind klar haram.“ Alt (c9296714 Z. 245 bis 252):
            „Tagesgeld, Festgeld, Sparbuch kündigen“, „hier hört es auf“. Kein Anbieter in diesem Absatz (Regel 46).
          */}
          <p>Gelehrte nennen Tagesgeld, Festgeld und Sparbuch klar haram, weil sie dir einen festen Zins auf dein Geld zahlen.</p>
          <p>Tagesgeld, Festgeld und Sparbuch löst du darum auf. Beim Girokonto kann man sagen, dass du nicht ohne auskommst. Bei diesen Konten kann man das nicht.</p>
          <p>Diese Konten haben genau einen Zweck, und der steht in ihrem Namen: Geld hinlegen, damit es mehr wird.</p>
          <p>Reicht es nicht, die Zinsen einfach wegzugeben? Nein. Die Zinsen wegzugeben macht den Vertrag, den du unterschrieben hast, nicht in Ordnung.</p>
          <p>Beim Girokonto fallen Zinsen an, ohne dass du sie wolltest. Ein Tagesgeldkonto eröffnest du dagegen genau dafür.</p>
          {/* SEO117 R1: „sparkonto ohne zinsen“ 70 (Karte girokonto-ohne-zinsen, live 0 Mal). */}
          <p>Suchst du ein Sparkonto ohne Zinsen, damit dein Geld trotzdem wächst, brauchst du ein Depot, kein weiteres Konto.</p>
          <p>
            Legt deine Bank ein Tagesgeld nur mit an, zahl dort nichts ein. Wo du statt Tagesgeld anlegst: <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>.
          </p>
        </Fliesstext>

        <H3 id={H.bonus.id}>{H.bonus.text}</H3>
        <Fliesstext>
          <p>
            Es kommt darauf an, wofür du ihn bekommst. Zahlt die Bank dir Geld dafür, dass du Geld einzahlst, eine Summe liegen lässt oder die Karte oft benutzt, ist das ein Zuschlag auf
            dein Guthaben: Zins unter anderem Namen.
          </p>
          <p>Eine Weiterempfehlungsprämie ist etwas anderes. Du bekommst sie dafür, dass du jemanden vermittelt hast, also für eine Leistung.</p>
        </Fliesstext>
      </section>

      {/* Vorlage 2 „Was es dich in Euro kostet“ mit Tabelle: die Top 3 des Vergleichs aus den Daten. Nebenwort „zinsfreies konto“ (20, Karte). */}
      <section>
        <H2 id={H.kosten.id}>{H.kosten.text}</H2>
        <Fliesstext>
          <p>
            Oft nichts.{NR_EINS_GRATIS ? ` Die ${NR_EINS.name} kostet 0 € im Monat, ohne Bedingung.` : ""} Ein zinsfreies Konto muss nicht teuer sein, die Kontoführung ist der Preis für eine
            Dienstleistung und kein Zins.
          </p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Konto"
            kompakt
            beschriftung="Was ein Girokonto ohne Zinsen kostet: die ersten drei Konten des Halal Girokonto Vergleichs mit Kosten im Monat, Zinsen, Dispo und passt zu"
            spalten={KOSTEN_SPALTEN}
            zeilen={TOP3.map((a) => ({ schluessel: a.id, merkmal: a.name, werte: kostenWerte(a.id) }))}
            quelle={`Angaben der Anbieter, gesammelt im Girokonto-Vergleich auf finanzmuslim.com, Stand ${DATEN_STAND}.`}
          />
        </div>
        {/* SEO112 M4 (Prüfer A, Elias SEO112-01): Bilder der Konten genau hier statt einer zweiten Top-3-Liste; keine eigene H2 mit denselben Namen. */}
        {/* SEO117 R4: Einleitungssätze vor Tabelle und App-Bildern gestrichen (Beschriftung und Alt-Text sagen dasselbe), Platz in der Grenze 2.000 Wörter. */}
        <Base44AppBilder bilder={TOP3_APP_BILDER} />
        <Fliesstext>
          <p>
            Alle {giroAnzahl} Konten mit Kosten, Karten und Bargeld nebeneinander: <TL to={GIRO}>{ANKER_GIRO}</TL>.
          </p>
          {/* SEO118 R10 B4c (Muster Runde 8, /blog/trade-republic-alternative): Weg nach Österreich, Linktext gleich H1 der Seite (ANKER_OESTERREICH, ankertexte.ts). */}
          <p>
            Wohnst du in Österreich, findest du dein Girokonto hier: <TL to="/at/vergleich/girokonto">{ANKER_OESTERREICH["/at/vergleich/girokonto"]}</TL>.
          </p>
        </Fliesstext>
      </section>

      {/* Religiöse Abstufung der alten Fassung (c9296714 Z. 197 bis 236), Hourani einmal mit Namen (Elias SEO110-01). Kein Anbieter in diesen Absätzen (Regel 46). */}
      <section>
        <H2 id={H.normal.id}>{H.normal.text}</H2>
        <Fliesstext>
          {/*
            Neu mit Quelle (Elias w7): Folge 13, 00:14:01 „Aber ich würde sagen, die große Mehrheit der heutigen zeitgenössischen Gelehrten sagen, ein Girokonto ist ein Kredit,
            ein Darlehen.“; 00:14:18 „Geld an die Bank und die Bank hat laut AGBs das Recht, dieses Geld zu verwenden.“ (die Bank garantiert den gleichen, nicht denselben Betrag).
            Alt (c9296714 Z. 203): „Nach der Auffassung der Mehrheit ist dein Girokonto rechtlich ein Darlehen an die Bank: Sie arbeitet mit deinem Geld und schuldet dir denselben Betrag zurück.“
          */}
          <p>
            Die große Mehrheit der heutigen Gelehrten sieht dein Girokonto als Darlehen an die Bank: Sie arbeitet mit deinem Geld und schuldet dir den gleichen Betrag zurück.
          </p>
          {/*
            Klare Antwort mit Namen, einmal (Elias SEO110-01: „Nur wenn die Leute wirklich eine klare Antwort brauchen“). bankkonten.md Z. 188, 192, Folge 13: 00:38:48 „Aber es ist
            schwer zu sagen, dass ein Girokonto bei einer herkömmlichen Bank Haram ist.“ 00:38:55 „Vor allem in unserer Situation, wo wir nicht wirklich eine Alternative haben.“
            Z. 136, 140, 144: 00:31:14 „die keine Kredite vergibt und nicht … aktiv teilnimmt“; 00:33:52 „wenn eine Alternative in derselben Professionalität … gegeben ist,“ 00:34:05
            „dann ist es einfach zu sagen, dass die anderen Konten haram sind.“
          */}
          <p>
            {HOURANI} sagt dazu: „Aber es ist schwer zu sagen, dass ein Girokonto bei einer herkömmlichen Bank haram ist.“ Und: „Vor allem in unserer Situation, wo wir nicht wirklich eine Alternative haben.“
          </p>
          <p>
            Gibt es keine ernsthafte Alternative für das, was du brauchst, gilt das Konto nicht als verboten, aber auch nicht als guter Zustand. Gäbe es eine Bank ohne Zinsgeschäft, die
            genauso alles kann, was du brauchst, sähe das anders aus.
          </p>
          {/* bankkonten.md Z. 76 bis 81, 180: kein Prozentsatz, Servicekosten; „kein klares Urteil … 100% haram“; „Nimm am besten eine Bank, die keine Kontoführungsgebühren hat“. */}
          <p>Kontoführungsgebühren sind kein Zins, sondern bezahlen Leistungen wie die Karte. Am besten nimmst du trotzdem ein Konto ohne Gebühr.</p>
          <p>Bei der Bankwahl zählt nicht das Wort islamisch im Namen. Frag dich:</p>
          <ul>
            <li>Verlangt sie Kontoführungsgebühren?</li>
            <li>Vergibt sie selbst Kredite gegen Zinsen?</li>
            <li>Kann sie, was du brauchst, etwa Bargeld einzahlen für dein Gewerbe?</li>
          </ul>
          <p>
            Brauchst du ein Konto für dein Gewerbe, schau unter <TL to="/vergleich/geschaeftskonto">{ANKER_VERGLEICH["/vergleich/geschaeftskonto"]}</TL>.
          </p>
          <p>Ob man das Girokonto strenger sieht oder milder, in einem Punkt sind sich beide Seiten einig: Was du selbst unterschreibst, verantwortest du. Dafür gilt keine Ausnahme wegen Notwendigkeit.</p>
        </Fliesstext>

        {/* SEO112 (Prüfer B 1): war H2 „Gibt es eine Bank, die nach islamischen Grundsätzen arbeitet?“, jetzt H3 unter der normalen Bank; Alte Fassung c9296714 Z. 257 bis 289 ohne BaFin-Absatz (Elias w5). */}
        <H3 id={H.kt.id}>{H.kt.text}</H3>
        <Fliesstext>
          <p>Die KT Bank AG in Frankfurt nennt sich die erste Bank in Deutschland, die nach den Grundsätzen des islamischen Bankwesens arbeitet.</p>
          <p>Sie gehört zur türkischen Kuveyt Türk und baut ihr Islamic Banking seit 2015 in Deutschland auf.</p>
          <p>
            Was ihr Konto kostet und wem es im Alltag reicht, steht unter <TL to={BANK_SEITE}>{beitragName(BANK_SEITE)}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.inflation.id}>{H.inflation.text}</H2>
        <Fliesstext>
          <p>
            Nein. Ein Girokonto ohne Zinsen nimmt die Zinsen vom Konto. Es löst nicht das Problem, dass Geld auf dem Konto jedes Jahr weniger wert wird. Bei 2 % Teuerung haben {euroZahl(10000)} nach zehn
            Jahren nur noch rund {euroZahl(KAUFKRAFT)} Kaufkraft.
          </p>
          <p>
            Mit deinem Betrag und deiner Zeit rechnet das der <TL to="/inflationsrechner">Inflationsrechner</TL> aus.
          </p>
          <p>Der Ausweg führt über Sachwerte wie Anteile an Firmen, Gold oder Immobilien, nicht über Zinsen. Dafür brauchst du ein Depot, und das ist etwas anderes als ein Konto.</p>
          <p>
            In meinem Vergleich liegt {DEPOT_EINS.anbieter.name} auf Platz {DEPOT_EINS.platz} von {depotAnzahl} Depots. Welche Anlagen du dort kaufst:{" "}
            <TL to="/blog/halal-etf">{beitragName("/blog/halal-etf")}</TL>.
          </p>
          <p>
            Was beim Zins verboten ist, erklärt <TL to="/blog/zinsen-im-islam">{beitragName("/blog/zinsen-im-islam")}</TL>. Welche Fehler am Anfang Geld kosten:{" "}
            <TL to="/blog/haeufige-fehler">{beitragName("/blog/haeufige-fehler")}</TL>.
          </p>
        </Fliesstext>
      </section>

      {/* Aufruf 3: Platz 1 des Girokonto-Vergleichs, direkt zum Partner. Danach kein Aufruf mehr (SYSTEM-BEITRAG Regel 15 c). */}
      <Base44Aufruf
        form="eins"
        titel={`Platz 1 von ${giroAnzahl} Konten: ${NR_EINS.name}`}
        satz={NR_EINS_GRATIS ? NR_EINS_ZINS : undefined}
        knopfText={`Zur ${NR_EINS.name}`}
        ziel={NR_EINS.link!}
        partner
        logos={[NR_EINS_LOGO]}
        stelle="text-nr1"
      />

      <PartnerHinweis />

      <section id="faq">
        <H2 id={H.fragen.id}>{H.fragen.text}</H2>
        <FragenOffen fragen={FRAGEN} />
      </section>
      <Quellen eintraege={QUELLEN_LISTE} />
    </Base44Seite>
  </main>
);

export default GirokontoOhneZinsen;
