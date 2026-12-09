import type { ReactNode } from "react";
import Seo from "@/components/Seo";
import { konsumzins } from "@/data/rechnerQuellen";
import { BIO, euro, INSTAGRAM, LINKEDIN_FIRMA, Person, Pfeil, PROFILE, SITE, TL, YOUTUBE } from "@/components/blog/bausteine";
import { Fliesstext, FragenOffen, H2, H3, RuhigeTabelle, brotkrumenSchema, faqSchema, type Frage, Quellen, quellenZitate } from "@/components/blog/bausteine2";
import { Base44AufrufRechts, Base44Inhalt, Base44Kopf, Base44Schluss, Base44Seite, Base44Titelbild, PartnerHinweis, type InhaltEintrag } from "@/components/blog/bestenlisteBase44";
import { TITELBILD_F_JPG } from "@/data/titelbilder";
import { ANKER_GIRO, GIRO, NR_EINS, NR_EINS_LOGO, giroAnzahl, platzVon } from "@/pages/blog/bankDaten";
import { beitragName } from "@/data/wissenBeitraege";
import { quellenVon } from "@/data/beitragQuellen";
import { GIRO_TOP3_RECHTS, PLATZ_EINS_GRUND_GIRO } from "@/pages/blog/aufrufEnde";
import { GiroBruecke } from "@/pages/blog/GiroBruecke";

const QUELLEN_LISTE = quellenVon("halal-kredit");

/**
 * /blog/halal-kredit, zum zweiten Mal neu in SEO117 (08.12.2026) nach Elias' Urteil SEO117-12
 * (Vault raw/2026-12-08-elias-seo117-12-halal-kredit-nur-geld-leihen.md): „Bei Kredit geht es rein um grundlegend Geld leihen. Leute wollen das für ein
 * Studium oder für die Uni oder weil sie kurzfristig große Ausgaben haben. … Unabhängig, ob du irgendwas finanzieren willst. Dann gibt es Autofinanzierung,
 * Baufinanzierung. Das sind aber andere Sachen.“ Darum: nur Geld leihen; Auto und Haus je ein Satz mit Link auf ihre eigene Seite; keine Abschnitte zu
 * Ijara, Musharaka und Co.; Titel nach der Frage, mit der die Leute kommen („wo kann ich einen Halal-Kredit machen“, SEO117-06).
 *
 * Fakten zur KT Bank (per curl gelesen am 08.12.2026, Kopien in Vault data/seo/seo117/quellen-halal-kredit/): Sie leiht kein Geld zum freien Gebrauch.
 * Ihre VerbraucherFinanzierung (5.000 bis 80.000 €, 12 bis 84 Monate) schließt Barauszahlungen und Umfinanzierungen aus, der Kunde lädt Angebot oder
 * Rechnung hoch; bei Ware Direkterwerb (Murabaha), bei Dienst- oder Werkvertrag (Studium, Reise) Commodity Murabaha (Tawarruq) nach dem Gutachten des
 * Ethikrats vom 04.04.2025. Eine Aufschlagshöhe nennt die Bank nicht öffentlich, darum kein Rechenbeispiel mit KT-Zahlen.
 * Andere Wege mit Quelle: BAföG (§ 17 Abs. 2, § 18 BAföG), Darlehenskassen der Studierendenwerke (Hamburg, Daka NRW), KfW-Studienkredit (variabler Zins).
 * Einen Verein, der in Deutschland Qard Hasan an Muslime vergibt, hat die Suche nicht gefunden; darum steht keiner im Text.
 * Gelehrte: im Text nur „Gelehrte“ oder „ein Gelehrter“, kein Zitat, Name nur unten in den Quellen (Elias SEO110-03). Kein eigenes Halal-Urteil: zur
 * KT Bank stehen Gutachten und Gegenstimmen mit Quelle nebeneinander.
 * Aufrufe nach SEO116-04 und SEO116-09: eine Brücke vom Zins im Kredit zum Zins im eigenen Girokonto mit genau einem Aufruf danach, Karte rechts und
 * Schluss zu Platz 1 des Girokonto-Vergleichs. Name, Link und Zahl aus den Daten (bankDaten), nie von Hand.
 *
 * SEO118 Runde 14 (09.12.2026), Elias SEO118-07 (Vault raw/2026-12-09-elias-seo118-07-freigabe-feedback-fuenf-beitraege.md): „Guck mal KT Verbraucherfinanzierung,
 * ob es wirklich auch schon bewertet wurde, weil KT Bank mit ihren eigenen Quellen zu belegen, natürlich steht da, dass halal ist. Aber genauso die Baufinanzierung
 * und sowas, von vielen gelernt und gesagt, dass sie nicht halal ist … Da will ich nicht auf jeden Fall das bewerben“ und „in der Mitte kann man immer wieder ja
 * so Kleinigkeiten einbauen“. Suche nach einer Bewertung von außen (Bericht Vault data/seo/seo118/runde14b.md): Es gibt keine Bewertung der VerbraucherFinanzierung
 * von außerhalb der Bank (Gelehrten-Transkripte in ~/hourani/, Netzsuche). Darum steht die KT Bank nirgends als Empfehlung: Kurz gesagt, Tabelle und Fragen sagen,
 * dass nur ihr eigener Ethikrat sie bestätigt; „Ist der Aufschlag nicht auch nur ein Zins?“ nennt, wer den Ethikrat bestimmt (Universität Münster 2017), dass keine
 * Bewertung von außen vorliegt und was ein Gelehrter zur Baufinanzierung derselben Bank sagt (ilmCast Folge 22, 00:35:52 und 00:39:44, nur zugeschrieben).
 * Zwei echte Bilder in der Mitte: Bildschirmfoto der Seite VerbraucherFinanzierung (Chrome, 09.12.2026) und Abschnitt C des Gutachtens (PDF der Bank vom 04.04.2025).
 */

const PFAD = "/blog/halal-kredit";
const URL_VOLL = `${SITE}${PFAD}`;
const VEROEFFENTLICHT = { text: "16.08.2026", iso: "2026-08-16T09:00:00+02:00" };
const AKTUALISIERT = { text: "09.12.2026", iso: "2026-12-09T09:00:00+01:00" };
const STAND = "08.12.2026";
const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

/* ------------------------------------------------------------------ */
/* Quellen im Text (gelesen per curl am 08.12.2026)                    */
/* ------------------------------------------------------------------ */

/** VerbraucherFinanzierung: „Bis zu 80.000 €“, „Ab 5.000 €“, „12 bis 84 Monate“, „Nicht finanziert werden Barauszahlungen und die Umfinanzierung bestehender Finanzierungen.“, „Angebot oder Rechnung Ihres Wunschprodukts einfach hochladen“. */
export const KT_FIN_KONSUM = "https://www.kt-bank.de/privatkunden/finanzierung/verbraucherfinanzierung/";
/** FAQ VerbraucherFinanzierung: Studium („Ja, die KT Bank unterstützt auch Bildungsfinanzierungen“), 5 bis 7 Werktage, keine Schönheitsoperationen, Aufschlag statt Zins. */
export const KT_FAQ_KONSUM = "https://www.kt-bank.de/kundenservice/faq/verbraucherfinanzierung/";
/** Seite Zertifikate mit den Gutachten des Ethikrats je Produkt, darunter „Verbraucherfinanzierung Direkterwerb / Commodity Murabaha“. */
export const KT_GUTACHTEN = "https://www.kt-bank.de/kundenservice/zertifikate/";
/** Ethikrat: „orientiert sich an den international anerkannten AAOIFI-Standards“. */
export const KT_ETHIKRAT = "https://www.kt-bank.de/ueber-uns/ethikrat/";
/** Gutachten des Ethikrats zur VerbraucherFinanzierung (PDF vom 04.04.2025), Abschnitt C „Die Ansicht des Ethikrates“, unterschrieben von vier Mitgliedern des Ethikrats. */
export const KT_GUTACHTEN_PDF = "https://www.kt-bank.de/dokumente/kt-verbraucherfinanzierung-tawarruq/";
/** Casper und Ait Allali, Universität Münster 2017, S. 27: „Therefore, the SSB is now appointed by the management board itself.“ (SSB = der Ethikrat der KT Bank) */
export const MUENSTER_QUELLE = "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=3077366";
/** BAföG § 17 Abs. 2: an Hochschulen zur Hälfte als Darlehen. */
export const BAFOEG_17 = "https://www.gesetze-im-internet.de/baf_g/__17.html";
/** BAföG § 18: „Die Darlehen sind nicht zu verzinsen.“, mehr als 45 Tage Verzug 6 %, Raten ab 130 €, erste Rate fünf Jahre nach der Förderungshöchstdauer, Erlass nach 77 Raten. */
export const BAFOEG_18 = "https://www.gesetze-im-internet.de/baf_g/__18.html";
/** Studierendenwerk Hamburg: zinslose Darlehen, einmalig 1 % Bearbeitungsgebühr, Einzeldarlehen bis 1.000 €, meist mit Bürgschaft. */
export const STW_HH = "https://www.stwhh.de/studienfinanzierung/darlehen-fuer-studierende-in-finanziellen-notlagen";
/** Daka, Darlehenskasse der Studierendenwerke in NRW: bis 12.000 €, zinsfrei, einmalig 5 % Verwaltungskosten, Bürge. */
export const DAKA = "https://daka-darlehensantrag.de/";
/** KfW-Studienkredit: „Der Zinssatz ist variabel“, 100 bis 650 € im Monat. */
export const KFW_STUDIENKREDIT = "https://www.kfw.de/inlandsfoerderung/Privatpersonen/Studieren-Qualifizieren/Finanzierungsangebote/KfW-Studienkredit-(174)/";
/** Verbraucherzentrale Berlin, Verbraucherinformation Islamic Finance (Stand 16.06.2015). */
export const VZ_QUELLE = "https://www.verbraucherzentrale-berlin.de/sites/default/files/migration_files/media236385A.pdf";
/** Internationale Islamische Fiqh-Akademie, Beschluss 179 (19/5), 2009: organisiertes Tawarruq verboten, Empfehlung zinsloser Darlehen (qard hasan). */
export const IIFA_QUELLE = "https://iifa-aifi.org/en/2302.html";

const extern = (href: string, text: ReactNode) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {text}
  </a>
);

/* ------------------------------------------------------------------ */
/* Beispiel Zinskredit (Beispielbetrag, Zins der Bundesbank)           */
/* ------------------------------------------------------------------ */

/** Monatsrate eines Kredits zum Effektivzins: Monatszins aus (1 + Jahreszins)^(1/12), Annuität wie im Kreditkostenrechner. */
const kreditRate = (betrag: number, zinsProzent: number, monate: number) => {
  const i = Math.pow(1 + zinsProzent / 100, 1 / 12) - 1;
  return i === 0 ? betrag / monate : (betrag * i) / (1 - Math.pow(1 + i, -monate));
};

/** 10.000 € für eine große Ausgabe, vier Jahre Ratenkredit zum Durchschnitt der Bundesbank für Privatkredite. */
const BEISPIEL = { betrag: 10_000, monate: 48 };
const ZINS_GESAMT = kreditRate(BEISPIEL.betrag, konsumzins.prozent, BEISPIEL.monate) * BEISPIEL.monate;
const PROZENT = konsumzins.prozent.toLocaleString("de-DE");

/** Platz 1 des Girokonto-Vergleichs für die Brücke und die Aufrufe (Elias SEO116-09: „Keine Zinsen, kein Dispo, für jeden kostenlos“, nur was die Daten tragen). */

const SCHLUSS = {
  titel: `Finde dein zinsfreies Girokonto: mein Platz 1 unter ${giroAnzahl} Girokonten`,
  knopfText: "Ich möchte starten",
  ziel: NR_EINS.link ?? GIRO,
  partner: Boolean(NR_EINS.link),
  grund: PLATZ_EINS_GRUND_GIRO,
};

/** Muster der Daten: jede fest geschriebene Aussage des Beitrags wird von den Daten getragen (Test). */
export const DATEN_AUSSAGEN = {
  "Im Beispiel kostet der Ratenkredit mehr, als er bringt": ZINS_GESAMT > BEISPIEL.betrag,
  "Platz 1 der Girokonten ist Platz 1 und hat einen Partnerlink": Boolean(NR_EINS.link) && platzVon(NR_EINS.id) === 1,
  "„zinsfreies Girokonto“ im Aufruf trägt nur, solange Platz 1 keine Zinsen aufs Guthaben zahlt": NR_EINS.werte.zinsfreiAbStart === "gut",
};

/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

/**
 * H1 und Title gleich: Hauptwort „Halal Kredit“ vorn wie die Adresse (Semrush 260, KD 44, Runde 2 vom 08.12.2026), Jahr, dann die Frage, mit der die Leute
 * kommen (Elias SEO117-06: „wo kann ich einen Halal-Kredit machen oder geht das?“), als Antwort auf Geld leihen (SEO117-12). Nebenwort „kredit ohne zinsen“
 * (1.300) steckt als „Geld ohne Zinsen“ im Titel und wortgleich in der H2.
 */
export const TITEL = "Halal Kredit 2026: Wo du Geld ohne Zinsen leihen kannst";
export const TITLE_TAG = TITEL;
export const META =
  "Halal Kredit: Ein Ratenkredit kostet Zinsen. So leihst du dir Geld ohne Zinsen, fürs Studium oder eine große Ausgabe, und das bietet die KT Bank wirklich an.";

const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  gibt: { id: "gibt-es-halal-kredit", text: "Gibt es einen Halal Kredit?" },
  warum: { id: "warum-kein-kredit", text: "Warum ist ein normaler Kredit nicht halal?" },
  null: { id: "null-prozent", text: "Ist ein Kredit mit 0 Prozent halal?" },
  wie: { id: "kredit-ohne-zinsen", text: "Wie funktioniert ein Kredit ohne Zinsen?" },
  studium: { id: "studium-ohne-zinsen", text: "Wie finanziere ich mein Studium ohne Zinsen?" },
  ausgabe: { id: "grosse-ausgabe", text: "Wo leihe ich mir Geld für eine große Ausgabe?" },
  kt: { id: "kt-bank", text: "Gibt die KT Bank einen Halal Kredit?" },
  ktWie: { id: "kt-bank-ablauf", text: "Wie funktioniert die Finanzierung der KT Bank?" },
  aufschlag: { id: "aufschlag-oder-zins", text: "Ist der Aufschlag nicht auch nur ein Zins?" },
  autoHaus: { id: "auto-und-haus", text: "Und wenn ich ein Auto oder ein Haus kaufen will?" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.gibt.id, titel: H.gibt.text },
  { id: H.warum.id, titel: H.warum.text },
  { id: H.wie.id, titel: H.wie.text },
  { id: H.studium.id, titel: H.studium.text, tief: true },
  { id: H.ausgabe.id, titel: H.ausgabe.text, tief: true },
  { id: H.kt.id, titel: H.kt.text },
  { id: H.aufschlag.id, titel: H.aufschlag.text, tief: true },
  { id: H.autoHaus.id, titel: H.autoHaus.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

/* ------------------------------------------------------------------ */
/* Tabellen                                                            */
/* ------------------------------------------------------------------ */

/** Wege, an Geld zu kommen, mit Zweck, Zinsen und Haken. Kein Halal-Urteil in der Tabelle, nur Tatsachen mit Quelle. */
export const WEGE: { weg: string; wofuer: string; zinsen: string; haken: string }[] = [
  { weg: "BAföG", wofuer: "Studium, die Hälfte ist geschenkt", zinsen: "Nein", haken: "6 % Zinsen, wenn du über 45 Tage zu spät zahlst" },
  { weg: "Darlehenskasse des Studierendenwerks", wofuer: "Studium, Notlage, Abschluss", zinsen: "Nein", haken: "Einmalig 1 bis 5 % Gebühr, meist mit Bürgen" },
  { weg: "Familie und Freunde", wofuer: "Für alles", zinsen: "Nein", haken: "Du musst jemanden fragen" },
  { weg: "KT VerbraucherFinanzierung", wofuer: "Anschaffung, Bildung, Reise ab 5.000 €", zinsen: "Kein Zins, dafür ein fester Aufschlag", haken: "Kein Bargeld, als islamkonform sieht es bisher nur ihr eigener Ethikrat" },
  // Zum Vergleich am Ende (Regelbuch seo-und-blog, Nie: keine Liste, bei der die ersten Wege gleich Zinswege sind; Elias SEO71)
  { weg: "KfW-Studienkredit", wofuer: "Studium, 100 bis 650 € im Monat", zinsen: "Ja, variabel", haken: "Ein normaler Kredit mit Zinsen" },
  { weg: "Ratenkredit einer Bank", wofuer: "Für alles", zinsen: `Ja, im Schnitt ${PROZENT} % im Jahr`, haken: "Jeder Monat kostet Zinsen" },
];

/** Die VerbraucherFinanzierung der KT Bank auf einen Blick, Werte wortgleich von Seite und FAQ der Bank (Stand STAND). */
export const KT_VERBRAUCHER: { merkmal: string; wert: string }[] = [
  { merkmal: "Betrag", wert: "5.000 bis 80.000 €" },
  { merkmal: "Laufzeit", wert: "12 bis 84 Monate" },
  { merkmal: "Wofür", wert: "Möbel, Küche, Reise, Studium, Hadsch und Umra, Solaranlage, Führerschein" },
  { merkmal: "Nicht dabei", wert: "Bargeld, Ablösen eines Kredits, Schönheitsoperationen" },
  { merkmal: "Kosten", wert: "Fester Aufschlag, über die ganze Laufzeit gleich" },
  { merkmal: "Dauer", wert: "Meist 5 bis 7 Werktage" },
];

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

export const FRAGEN: Frage[] = [
  {
    frage: "Was ist ein islamischer Kredit?",
    antwort:
      [
        "So nennen viele eine Finanzierung ohne Zinsen. Die KT Bank bietet einen Kauf mit festem Aufschlag an. Die einzige Halal-Bestätigung dafür kommt bisher von ihrem eigenen Ethikrat.",
        "Ohne Zinsen leiht dir eher die Familie, fürs Studium auch der Staat beim BAföG.",
      ],
  },
  {
    frage: "Welchen Kredit gibt die KT Bank als islamische Bank?",
    antwort: [
      // Prüfung SEO118 Runde 14 (Elias SEO118-07 „Da will ich nicht auf jeden Fall das bewerben“): kein Satz zum Antrag, dafür zugeschrieben, wer die Produkte islamkonform nennt.
      // Baufinanzierung: ilmCast Folge 22, 00:37:38 „ich habe den Vertrag gelesen“, 00:39:44 „Das ist leider auch nicht halal, was diese Bank macht.“
      "Bargeld leiht sie nicht. Sie finanziert eine bestimmte Anschaffung, ein Fahrzeug oder eine Immobilie. Die einzige Halal-Bestätigung kommt bisher von ihrem eigenen Ethikrat, zur Baufinanzierung sagt ein Gelehrter, sie sei nicht halal.",
      <>
        Mehr zur Bank unter <TL to="/blog/islamische-bank-deutschland">{beitragName("/blog/islamische-bank-deutschland")}</TL>.
      </>,
    ],
  },
  {
    frage: "Hat das BAföG Zinsen?",
    antwort: "Nein, der Teil, den du zurückzahlst, ist zinslos. Zahlst du eine Rate mehr als 45 Tage zu spät, verlangt der Staat 6 % im Jahr auf den offenen Betrag.",
  },
  {
    frage: "Bekomme ich einen Halal Kredit trotz Schufa?",
    antwort:
      "Bei der KT Bank entscheidet eine Prüfung deiner Bonität. Die Darlehenskassen der Studierendenwerke wollen meist einen Bürgen, der für dich einsteht.",
  },
  {
    frage: "Darf ich Geld von meiner Familie leihen?",
    antwort: "Ja, wenn du genau den Betrag zurückgibst. Bis alles zurück ist, nimmt der Geldgeber kein Geschenk von dir an. Sonst wird aus der Hilfe ein Vorteil für ihn.",
  },
  {
    frage: "Darf ich in einer Notlage einen Kredit nehmen?",
    antwort: "Der Kredit mit Zinsen bleibt haram. Ob deine Lage eine echte Not ist, die etwas anderes erlaubt, klärst du mit einem Gelehrten. Ein Wunsch reicht nicht.",
  },
  {
    frage: "Ich habe schon einen Kredit. Was jetzt?",
    antwort: [
      "Nimm keinen neuen dazu, und sprich mit einem Gelehrten über deinen Weg raus. Jeder Euro, den du früher zurückzahlst, spart dir Zinsen.",
      <>
        Wie schnell du das Geld für die Rückzahlung zusammen hast, rechnet der <TL to="/sparzielrechner">Sparrechner</TL> aus. Wie du aus dem Minus kommst, steht unter{" "}
        <TL to="/blog/dispo-und-schulden">{beitragName("/blog/dispo-und-schulden")}</TL>.
      </>,
    ],
  },
  {
    frage: "Ist die Kreditkarte haram?",
    antwort: [
      "Zahlst du mit der Kreditkarte in Raten, verlangt die Bank Zinsen, und das ist haram. Zur Karte selbst gibt es unter Gelehrten zwei Meinungen. Die Debitkarte bucht sofort ab und reicht fast immer.",
      <>
        Mehr dazu unter <TL to="/blog/kreditkarte-halal">{beitragName("/blog/kreditkarte-halal")}</TL>.
      </>,
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Grafik im Stil des Versicherungs-Beitrags (Elias SEO57: schwarz-weiß, gestrichelt, frei stehend) */
/* ------------------------------------------------------------------ */

const ROT = "hsl(var(--loss))";

/** Die Bank gibt 10.000 €, zurück gehen mehr: das Mehr ist der Zins, rot markiert. */
const Geldbild = () => (
  <figure className="mt-7 max-w-[460px]">
    <svg
      viewBox="0 0 360 114"
      className="h-auto w-full text-foreground"
      role="img"
      aria-label={`Kredit: Die Bank gibt dir heute ${euro(BEISPIEL.betrag)}. Zurück zahlst du in vier Jahren ${euro(ZINS_GESAMT)}. Das Mehr ist der Zins.`}
    >
      <Person x={44} />
      <Person x={316} />
      <text x={44} y={98} textAnchor="middle" className="fill-foreground text-[14px] font-semibold">
        Bank
      </text>
      <text x={316} y={98} textAnchor="middle" className="fill-foreground text-[14px] font-semibold">
        Du
      </text>
      <text x={180} y={21} textAnchor="middle" className="fill-muted-foreground text-[14px]">
        {euro(BEISPIEL.betrag)} heute
      </text>
      <Pfeil von={72} bis={288} y={30} />
      <g stroke={ROT} strokeWidth={1.4} fill="none">
        <line x1={288} y1={60} x2={72} y2={60} strokeDasharray="4 3" />
        <path d="M79 55.5 L72 60 L79 64.5" />
      </g>
      <text x={180} y={80} textAnchor="middle" className="text-[14px]" fill={ROT}>
        {euro(ZINS_GESAMT)} in 4 Jahren
      </text>
    </svg>
    <figcaption className="mt-2 text-[14px] leading-snug">
      <span className="block font-semibold text-loss">{euro(ZINS_GESAMT - BEISPIEL.betrag)} mehr: das ist der Zins</span>
      <span className="block text-muted-foreground">Beispiel mit {PROZENT} % im Jahr, dem Durchschnitt der Bundesbank für Privatkredite</span>
    </figcaption>
  </figure>
);

/* ------------------------------------------------------------------ */
/* Echte Bilder in der Mitte (Elias SEO118-07; memory echte-screenshots-nie-gezeichnet)                */
/* ------------------------------------------------------------------ */

type Bild = { src: string; alt: string; breite: number; hoehe: number; unterschrift: string };

/** Bildschirmfoto der Seite VerbraucherFinanzierung, in Elias' Chrome am 09.12.2026 bei 1470 px Breite aufgenommen und auf die Kacheln und den Hinweis zugeschnitten. */
const BILD_KT_SEITE: Bild = {
  src: "/blog/halal-kredit/kt-verbraucherfinanzierung.jpg",
  alt: "Seite der KT Bank zur VerbraucherFinanzierung: Kacheln Wohnen, Garten, Mobilität, Reisen und Bildung, darunter der Hinweis „Nicht finanziert werden Barauszahlungen und die Umfinanzierung bestehender Finanzierungen.“",
  breite: 1210,
  hoehe: 450,
  unterschrift: "Bildschirmfoto: Seite VerbraucherFinanzierung der KT Bank, 09.12.2026",
};

/** Abschnitt C des Gutachtens (PDF der Bank vom 04.04.2025), mit 200 dpi gerastert und eng zugeschnitten, damit er bei 390 px lesbar bleibt. */
const BILD_KT_GUTACHTEN: Bild = {
  src: "/blog/halal-kredit/kt-gutachten-ethikrat.jpg",
  alt: "Ausschnitt aus dem Gutachten der KT Bank: Abschnitt „C. Die Ansicht des Ethikrates“ mit dem Ergebnis, dass die Verbraucherfinanzierung mit den Grundsätzen des islamischen Rechts im Einklang steht, darunter die vier Mitglieder des Ethikrats",
  breite: 1420,
  hoehe: 470,
  unterschrift: "Ausschnitt aus dem Gutachten des Ethikrats der KT Bank zur VerbraucherFinanzierung, 04.04.2025",
};

const Bildschirmfoto = ({ src, alt, breite, hoehe, unterschrift }: Bild) => (
  <figure className="my-7 max-w-[640px]" data-vorlage="bildschirmfoto">
    <img src={src} alt={alt} width={breite} height={hoehe} loading="lazy" decoding="async" className="block h-auto w-full rounded-[12px] border border-border" />
    <figcaption className="mt-2 text-[14px] leading-snug text-muted-foreground">{unterschrift}</figcaption>
  </figure>
);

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
    brotkrumenSchema({ rubrik: "Girokonto", rubrikZiel: GIRO, titel: TITEL, url: URL_VOLL, pfadName: "Blog" }),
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

const HalalKreditOhneZinsen = () => (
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
      rechts={<Base44AufrufRechts {...GIRO_TOP3_RECHTS} />}
      schluss={<Base44Schluss {...SCHLUSS} anbieter={NR_EINS.name} logo={NR_EINS_LOGO} />}
    >
      {/* Hook zuerst (Elias SEO118-09: „Das Studium kostet mehr als gedacht. Eine große Ausgabe kommt früher als geplant“), dann die Antwort unter 300 Zeichen (SEO117-12). */}
      <Fliesstext>
        <p data-hook="">
          Das Studium kostet mehr als gedacht. Eine große Ausgabe kommt früher als geplant. Die Bank bietet dir sofort einen Ratenkredit an, und du fragst dich, ob du als Muslim irgendwo Geld ohne
          Zinsen leihen kannst.
        </p>
        <p data-antwort-zuerst="">
          Ein Halal Kredit geht, wenn du dir Geld leihst und genau diesen Betrag zurückzahlst. Ohne Zinsen leiht dir etwa die Familie, beim BAföG kostet nur Verspätung Zinsen. Die KT Bank zahlt kein
          Bargeld aus, sie bezahlt nur eine Rechnung.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            <li>
              <strong>Ein Kredit mit Zinsen ist haram.</strong> Jedes Mehr, das du für geliehenes Geld zahlst, ist Riba, auch ein Cent.
            </li>
            <li>
              <strong>Geld ohne Zinsen leihen ist erlaubt.</strong> Du gibst genau zurück, was du bekommen hast.
            </li>
            <li>
              <strong>Fürs Studium gibt es Geld ohne Zinsen, beim BAföG und bei den Darlehenskassen.</strong> Beide haben einen Haken: Beim BAföG kostet Verspätung Zinsen, die Kassen
              nehmen eine Gebühr. Klär das vorher mit einem Gelehrten.
            </li>
            <li>
              <strong>Die KT Bank leiht dir kein Bargeld.</strong> Sie bezahlt eine Rechnung, und du zahlst ihr den Preis mit festem Aufschlag in Raten. Die einzige
              Halal-Bestätigung kommt bisher von ihrem eigenen Ethikrat.
            </li>
            <li>
              <strong>Auch der Dispo ist ein Kredit.</strong> Welche Girokonten ohne Zinsen und ohne Dispo auskommen, siehst du unter <TL to={GIRO}>{ANKER_GIRO}</TL>.
            </li>
          </ul>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.gibt.id}>{H.gibt.text}</H2>
        <Fliesstext>
          <p>Ja, wenn du genau den Betrag zurückzahlst, den du geliehen hast. Ein Darlehen ohne jeden Aufschlag ist im Islam erlaubt.</p>
          <p>Gelehrte sind sich in einer Regel einig: Jedes Darlehen, das dem Geldgeber einen Vorteil bringt, ist Riba. Das Leihen ist also erlaubt, verboten ist das Mehr.</p>
          <p>
            Die {extern(IIFA_QUELLE, "Internationale Islamische Fiqh-Akademie")} rät islamischen Geldhäusern sogar, Kassen für Darlehen ohne Zinsen einzurichten,
            damit niemand für Bargeld zu verbotenen Wegen greifen muss.
          </p>
          <p>Die Tabelle zeigt, wo du in Deutschland Geld leihen kannst und wo Zinsen anfallen.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Weg"
            kompakt
            beschriftung="Wege, Geld zu leihen: wofür, ob Zinsen anfallen und was du wissen musst"
            spalten={["Wofür", "Zinsen?", "Was du wissen musst"]}
            zeilen={WEGE.map((w) => ({ schluessel: w.weg, merkmal: w.weg, werte: [w.wofuer, w.zinsen, w.haken] }))}
            quelle={`Bundesbank (${konsumzins.monat}), KfW, BAföG § 17 und § 18, Studierendenwerk Hamburg, Daka NRW, KT Bank, Stand ${STAND}.`}
          />
        </div>
      </section>

      <section>
        <H2 id={H.warum.id}>{H.warum.text}</H2>
        <Fliesstext>
          <p>Weil du Geld leihst und mehr Geld zurückzahlst. Dieses Mehr ist Riba, also Zins.</p>
        </Fliesstext>
        <Geldbild />
        <Fliesstext>
          <p>Nach Gelehrten gibt es dabei keine Grenze nach unten. Auch ein Cent zählt.</p>
          <p>
            Das Verbot der Riba erkennen alle islamischen Rechtsschulen an, schreibt die {extern(VZ_QUELLE, "Verbraucherzentrale Berlin")}. Wie es begründet wird, steht unter{" "}
            <TL to="/blog/zinsen-im-islam">{beitragName("/blog/zinsen-im-islam")}</TL>.
          </p>
        </Fliesstext>

        {/*
          Elias SEO118-09: „Ist ein Kredit mit null Prozent halal? … wer an dem Vertrag beteiligt ist … konventionelle Bank … ein Zitat von Hurani … Ein deutscher Islamgelehrter sagt dazu Folgendes“.
          Zitat wörtlich: Sheikh Ibrahim Hourani, ilmCast Folge 21 „Islamische Autofinanzierung leicht erklärt“, 00:32:30 (~/hourani/transkripte/21_…txt Z. 357 bis 358); das Beispiel
          10.000 € plus 2.000 € Aufschlag Z. 347 bis 357. Grundregel Bank als dritte Partei: Folge 22, 00:32:26 („Sobald eine dritte Person reinkommt und das eine Bank ist, ist Haram.“).
          Name nur unten in den Quellen (SEO110-03), höchstens ein Zitat je Seite.
        */}
        <H3 id={H.null.id}>{H.null.text}</H3>
        <Fliesstext>
          <p>Nach Gelehrten nicht, sobald eine Bank dazwischen ist. Es kommt darauf an, wer am Vertrag beteiligt ist, nicht auf die Zahl auf dem Werbeschild.</p>
          <p>
            Zahlst du direkt beim Verkäufer in Raten und der Preis steht vorher fest, ist es ein Kauf. Mehr dazu unter{" "}
            <TL to="/blog/ratenzahlung-haram">{beitragName("/blog/ratenzahlung-haram")}</TL>.
          </p>
          <p>
            Steht eine normale Bank im Vertrag, leiht sie dir Geld. Und 0 % heißt nicht immer 0 %: Ein Gelehrter beschreibt, wie der Händler den Gewinn der Bank vorher auf den Preis schlägt.
          </p>
          <p>Ein deutscher Islamgelehrter sagt dazu: „Und weil da 0% Zinsen steht, denken die Leute, es ist halal. Aber das ist nicht so. Es bleibt trotzdem haram.“</p>
        </Fliesstext>

        {/* Brücke zum Girokonto (Elias SEO116-09, SEO118-09: „Kredite findest du aber nicht nur, wenn du sie willst, sondern auch unbewusst in deinem Girokonto … Dispo“). */}
        <GiroBruecke>
          <p>Kredite findest du aber nicht nur, wenn du sie willst, sondern auch unbewusst in deinem Girokonto.</p>
          <p>Die wenigsten Muslime wissen, dass sie tagtäglich mit Zinsen arbeiten, obwohl sie es mit einem kurzen Check und zehn Minuten Wechsel schon ändern können.</p>
        </GiroBruecke>
      </section>

      <section>
        <H2 id={H.wie.id}>{H.wie.text}</H2>
        <Fliesstext>
          <p>Du leihst dir Geld und gibst genau diesen Betrag zurück. Wann und in welchen Raten, macht ihr vorher aus.</p>
          <ul>
            <li>
              <strong>Nichts obendrauf.</strong> Kein Zins und kein Geschenk, das der Geldgeber nur wegen des Darlehens bekommt.
            </li>
            <li>
              <strong>Nichts für Verspätung.</strong> Zahlst du zu spät, darf die Schuld nicht wachsen. Ein Aufschlag dafür ist auch Riba.
            </li>
          </ul>
        </Fliesstext>

        <H3 id={H.studium.id}>{H.studium.text}</H3>
        <Fliesstext>
          <p>
            Ohne Zinsen leihen dir der Staat beim {extern(BAFOEG_17, "BAföG")} und die Darlehenskassen der Studierendenwerke, beide mit einem Haken. An der Hochschule bekommst du
            beim BAföG die Hälfte geschenkt, die andere Hälfte leiht dir der Staat ohne Zinsen.
          </p>
          <p>
            Zurück zahlst du erst {extern(BAFOEG_18, "fünf Jahre nach dem Ende der Höchstdauer deiner Förderung")}, mindestens 130 € im Monat. Nach 77 Raten ist der Rest erlassen.
          </p>
          <p>
            <strong>Ein Haken:</strong> Zahlst du eine Rate mehr als 45 Tage zu spät, verlangt der Staat 6 % Zinsen im Jahr auf deine ganze offene Schuld.
          </p>
          <p>Ob du einen Vertrag mit dieser Klausel unterschreibst, wenn du sicher pünktlich zahlst, klärst du vorher mit einem Gelehrten.</p>
          <p>
            Reicht das nicht, helfen die Darlehenskassen der Studierendenwerke. Die {extern(DAKA, "Daka in NRW")} leiht bis zu 12.000 € ohne Zinsen, behält aber einmalig 5 % für die
            Verwaltung ein.
          </p>
          <p>Das {extern(STW_HH, "Studierendenwerk Hamburg")} nimmt einmalig 1 %. Meist brauchst du einen Bürgen, und Geld gibt es erst, wenn andere Wege nicht reichen.</p>
          <p>Nach Gelehrten darf der Geldgeber keinen Cent mehr bekommen, als er gegeben hat. Ob eine Gebühr für die Verwaltung darunter fällt, klärst du vorher mit einem Gelehrten.</p>
          <p>
            Der {extern(KFW_STUDIENKREDIT, "KfW-Studienkredit")} klingt nach Förderung, hat aber einen variablen Zins. Er ist ein ganz normaler Kredit.
          </p>
        </Fliesstext>

        <H3 id={H.ausgabe.id}>{H.ausgabe.text}</H3>
        <Fliesstext>
          <p>Am ehesten in der Familie oder bei Freunden. Ein Gelehrter nennt das zinslose Darlehen von Bekannten die bessere Version, etwa um aus dem Dispo zu kommen.</p>
          <p>Schreibt auf, wie viel du bekommst und wann du was zurückzahlst. So steht es auch im Koran, in Sure 2, Vers 282.</p>
          <p>Eine muslimische Kasse, die in Deutschland jedem Geld ohne Zinsen leiht, haben wir nicht gefunden.</p>
          <p>
            Geht es um eine bestimmte Sache, frag den Händler nach Raten ohne Bank zu festem Preis. Was die KT Bank ab 5.000 € anbietet und was du dazu wissen musst,
            steht im nächsten Abschnitt.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.kt.id}>{H.kt.text}</H2>
        <Fliesstext>
          <p>Einen Kredit, bei dem du Geld aufs Konto bekommst, gibt sie nicht. Ihre {extern(KT_FIN_KONSUM, "VerbraucherFinanzierung")} schließt Barauszahlungen aus.</p>
          <p>
            Sie bezahlt eine bestimmte Anschaffung. Auch ein Studium zählt dazu, steht in ihren {extern(KT_FAQ_KONSUM, "Fragen und Antworten")}. Du lädst das Angebot oder die Rechnung hoch.
          </p>
        </Fliesstext>
        <Bildschirmfoto {...BILD_KT_SEITE} />
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            // Sichtkontrolle SEO118 Runde 14: der lange Kopf schob die Tabelle bei 390 px quer, die Beschriftung (caption) nennt die Finanzierung.
            merkmalTitel="Merkmal"
            kompakt
            beschriftung="Die VerbraucherFinanzierung der KT Bank: Betrag, Laufzeit, wofür, was nicht dabei ist, Kosten und Dauer"
            spalten={["Das gilt"]}
            zeilen={KT_VERBRAUCHER.map((k) => ({ schluessel: k.merkmal, merkmal: k.merkmal, werte: [k.wert] }))}
            quelle={`Seite und Fragen der KT Bank zur VerbraucherFinanzierung, Stand ${STAND}. Die Bank prüft vorher deine Bonität.`}
          />
        </div>

        <H3 id={H.ktWie.id}>{H.ktWie.text}</H3>
        <Fliesstext>
          <p>Über einen Kauf statt eines Darlehens. Das {extern(KT_GUTACHTEN, "Gutachten ihres Ethikrats")} beschreibt zwei Wege.</p>
          <ul>
            <li>
              <strong>Bei einer Sache wie einer Küche</strong> kann die Bank deinen Kaufvertrag übernehmen und den Händler bezahlen. Dann verkauft sie dir ihren Anspruch auf die
              Küche mit einem vereinbarten Aufschlag. Das heißt Murabaha.
            </li>
            <li>
              <strong>Bei einer Dienstleistung wie Studium oder Reise</strong>, oder wenn der Händler die Übernahme ausschließt, kauft die Bank Handelsware und verkauft sie dir mit Aufschlag in Raten. In deinem Auftrag verkauft sie die Ware
              danach weiter, und mit dem Erlös wird die Rechnung bezahlt. Das heißt Tawarruq.
            </li>
          </ul>
          {/* Prüfung SEO118 Runde 14: der Hinweis auf den Finanzierungsrechner der Bank ist raus (Elias SEO118-07: KT-Finanzierung nicht bewerben). */}
          <p>Der Aufschlag steht beim Abschluss fest und bleibt über die ganze Laufzeit gleich. Wie hoch er ist, hängt von der Sache und der Laufzeit ab.</p>
        </Fliesstext>

        <H3 id={H.aufschlag.id}>{H.aufschlag.text}</H3>
        <Fliesstext>
          <p>Die KT Bank sagt nein: Sie verkauft eine Sache, statt Geld gegen mehr Geld zu verleihen.</p>
          <p>
            Ihr Ethikrat hält beide Wege für erlaubt und orientiert sich an den {extern(KT_ETHIKRAT, "AAOIFI-Standards")}, den Regeln einer internationalen Organisation für islamische
            Finanzen.
          </p>
        </Fliesstext>
        <Bildschirmfoto {...BILD_KT_GUTACHTEN} />
        <Fliesstext>
          <p>Gelehrte sehen das nicht alle so.</p>
          <ul>
            <li>
              <strong>Zum Aufschlag:</strong> Viele Rechtsgelehrte sehen eine Murabaha, die sich an Zinssätzen orientiert, nur als gerade noch tolerabel, schreibt die{" "}
              {extern(VZ_QUELLE, "Verbraucherzentrale Berlin")}.
            </li>
            <li>
              <strong>Zum Tawarruq:</strong> Die Fiqh-Akademie hat 2009 das organisierte Tawarruq verboten. Dabei sorgt der Geldgeber selbst oder über einen Beauftragten
              dafür, dass die Ware weiterverkauft wird. Im Gutachten der KT Bank verkauft die Bank die Ware in deinem Auftrag weiter.
            </li>
            <li>
              <strong>Zum Eigentum:</strong> Das Gutachten sagt selbst, dass die Bank beim Kauf nach deutschem Recht nur einen Anspruch auf das Eigentum hat. Islamrechtlich sieht der
              Ethikrat sie trotzdem als Eigentümerin.
            </li>
            <li>
              <strong>Zur Prüfung von außen:</strong> Eine Bewertung der VerbraucherFinanzierung durch Gelehrte oder ein Fatwa-Gremium außerhalb der Bank haben wir
              nicht gefunden. Das {extern(KT_GUTACHTEN_PDF, "Gutachten")} schreibt ihr Ethikrat, und den{" "}
              {extern(MUENSTER_QUELLE, "bestimmt ihr Vorstand selbst")}.
            </li>
            <li>
              {/* ilmCast Folge 22: 00:35:52 „Ich habe keinen Gelehrten gefunden, der das für Halal erklärt hat“, 00:37:38 „ich habe den Vertrag gelesen“, 00:39:44 „Das ist
                  leider auch nicht halal, was diese Bank macht.“ Folge 13, 00:04:49: die KT Bank ist die einzige Bank in Deutschland, die sich islamisch nennt. */}
              <strong>Zur Baufinanzierung:</strong> Über die islamische Baufinanzierung, die es in Deutschland gibt, sagt ein Gelehrter, der den Vertrag gelesen hat, sie
              sei nicht halal. Er habe keinen Gelehrten gefunden, der sie für halal erklärt.
            </li>
          </ul>
          <p>
            Ein Gelehrter rät, die Bank weder zu verteufeln noch alles blind zu übernehmen. Bevor du unterschreibst, klär mit einem Gelehrten, dem du vertraust, ob dir das
            Gutachten reicht.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.autoHaus.id}>{H.autoHaus.text}</H2>
        <Fliesstext>
          <p>
            Für ein Auto gibt es eigene Wege, alles dazu steht unter <TL to="/blog/auto-kaufen-ohne-zinsen">{beitragName("/blog/auto-kaufen-ohne-zinsen")}</TL>.
          </p>
          <p>
            Für Wohnung und Haus findest du alles unter <TL to="/blog/haus-kaufen-ohne-zinsen">{beitragName("/blog/haus-kaufen-ohne-zinsen")}</TL>.
          </p>
        </Fliesstext>
      </section>

      <PartnerHinweis />

      <section>
        <H2 id={H.fragen.id}>{H.fragen.text}</H2>
        <FragenOffen fragen={FRAGEN} />
      </section>
      <Quellen eintraege={QUELLEN_LISTE} />
    </Base44Seite>
  </main>
);

export default HalalKreditOhneZinsen;
