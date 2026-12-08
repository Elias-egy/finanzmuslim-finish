import type { ReactNode } from "react";
import Seo from "@/components/Seo";
import { konsumzins } from "@/data/rechnerQuellen";
import { BIO, euro, INSTAGRAM, LINKEDIN_FIRMA, Person, Pfeil, PROFILE, SITE, TL, YOUTUBE } from "@/components/blog/bausteine";
import { Fliesstext, FragenOffen, H2, H3, RuhigeTabelle, brotkrumenSchema, faqSchema, type Frage, Quellen, quellenZitate } from "@/components/blog/bausteine2";
import { Base44Aufruf, Base44AufrufRechts, Base44Inhalt, Base44Kopf, Base44Schluss, Base44Seite, Base44Titelbild, PartnerHinweis, type InhaltEintrag } from "@/components/blog/bestenlisteBase44";
import { kontofuehrungGratis } from "@/data/giroRatgeber";
import { TITELBILD_F_JPG } from "@/data/titelbilder";
import { ANKER_GIRO, GIRO, NR_EINS, NR_EINS_LOGO, giroAnzahl, platzVon } from "@/pages/blog/bankDaten";
import { beitragName } from "@/data/wissenBeitraege";
import { quellenVon } from "@/data/beitragQuellen";

const QUELLEN_LISTE = quellenVon("halal-kredit");

/**
 * /blog/halal-kredit, grundlegend neu geschrieben in SEO117 (08.12.2026) nach Elias' Wortlaut
 * (Vault raw/2026-12-08-elias-seo117-06-halal-kredit-intern-weiter-satz-ueber-uns.md): „die Leute kommen mit der Frage, wo kann ich einen Halal-Kredit machen oder
 * geht das? … KT-Bank als Anbieter, ist das überhaupt möglich? Wie sollte sowas aufgebaut sein? Ein Kredit besteht ja daraus, Geld gegen mehr Geld zu tauschen oder zu
 * leihen. Wie könnte das also halal? Also nicht, dass du irgendwie sagst, 3 Wege, Geld investieren oder Geld lagern.“
 *
 * Aufbau: Antwort zuerst, dann die Fragen in der Reihenfolge, in der sich ein Leser sie stellt (gibt es das, warum ist ein Kredit nicht halal, wie geht es ohne Zinsen,
 * ist der Aufschlag nicht auch Zins, welche Anbieter, was passt wofür, was tun ohne Anbieter). Der Rechner „Kredit oder Sparplan“, die Liste „sieben Wege“ und das
 * Video vom alten Stand sind raus (Elias: kein „Geld investieren oder Geld lagern“ als Antwort).
 *
 * Quellen je Aussage (Vault data/seo/seo117/bau-halal-kredit.md, Begleitdatei docs/blog/pruefer-seo117/halal-kredit.txt.belege.md):
 *  - KT Bank: Seiten zur Finanzierung (KT_FIN_*), Gutachten des Ethikrats (KT_GUTACHTEN, je Produkt ein PDF auf der Seite Zertifikate), Ethikrat (KT_ETHIKRAT), alle
 *    gelesen per curl am 08.12.2026. Die Zahlen der Tabelle (Beträge, Laufzeiten, Bedingungen) stehen wortgleich auf diesen Seiten.
 *  - Verbraucherzentrale Berlin, „Verbraucherinformation: Islamic Finance“ (VZ_QUELLE): Riba-Verbot aller Rechtsschulen, Murabaha-Modell, Kritik „nur gerade noch tolerabel“.
 *  - Internationale Islamische Fiqh-Akademie (OIC), Beschluss 179 (19/5) vom 30.04.2009 (IIFA_QUELLE): organisiertes Tawarruq verboten.
 *  - Sheikh Ibrahim Hourani, ilmCast (~/hourani/positionen/riba.md, autofinanzierung.md, immobilienfinanzierung.md, schulden.md): im Text nur „Gelehrte“ oder „ein
 *    Gelehrter“, kein Zitat, Name nur unten in den Quellen (Elias SEO110-03).
 * Kein eigenes Halal-Urteil: Wo Gelehrte und der Ethikrat der Bank verschieden urteilen, stehen beide Seiten da, die Entscheidung bleibt beim Leser und seinem Gelehrten.
 * Aufrufe nach SEO116-04 und SEO116-09 (Elias 08.12.2026): eine Brücke vom Zinsproblem des Kredits zum eigenen Girokonto mit genau einem Aufruf danach, Karte rechts
 * und Schluss zu Platz 1 des Girokonto-Vergleichs. Name, Link und Zahl aus den Daten (bankDaten), nie von Hand.
 */

const PFAD = "/blog/halal-kredit";
const URL_VOLL = `${SITE}${PFAD}`;
const VEROEFFENTLICHT = { text: "16.08.2026", iso: "2026-08-16T09:00:00+02:00" };
const AKTUALISIERT = { text: "08.12.2026", iso: "2026-12-08T09:00:00+01:00" };
const STAND_KT = "08.12.2026";
const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

/* ------------------------------------------------------------------ */
/* Quellen im Text (gelesen per curl am 08.12.2026)                    */
/* ------------------------------------------------------------------ */

/** Übersicht der Finanzierungen für Privatkunden: Immobilie, Fahrzeug, Verbraucher. */
export const KT_FIN = "https://www.kt-bank.de/privatkunden/finanzierung/";
/** Fahrzeug: „5.000 € bis 80.000 €“, „6 bis 100 Monate“, „Wir finanzieren ausschließlich Fahrzeuge, die von Unternehmen oder Händlern verkauft werden.“, FAQ zu Aufschlag und Zins, vorzeitiges Ende „mit einer zusätzlichen Gebühr“. */
export const KT_FIN_AUTO = "https://www.kt-bank.de/privatkunden/finanzierung/fahrzeugfinanzierung/";
/** Verbraucher: „Bis zu 80.000 €“, „Ab 5.000 €“, „12 bis 84 Monate“, „Nicht finanziert werden Barauszahlungen und die Umfinanzierung bestehender Finanzierungen.“ */
export const KT_FIN_KONSUM = "https://www.kt-bank.de/privatkunden/finanzierung/verbraucherfinanzierung/";
/** Immobilie: „Bis zu 30 Jahre“ in Etappen von 10 Jahren, „Bestandsimmobilie, keine Bau- oder Neubaufinanzierung“, unbefristeter Arbeitsvertrag, „Positive Bonität ohne negative SCHUFA-Einträge“, Nebenkosten trägt der Kunde. */
export const KT_FIN_HAUS = "https://www.kt-bank.de/privatkunden/finanzierung/immobilienfinanzierung/";
/** Seite Zertifikate mit den Gutachten des Ethikrats je Produkt (Fahrzeug, Fahrzeug Tawarruq, Ratenkredit, Verbraucher Tawarruq, Immobilie bis und über 10 Jahre, Immobilie Tawarruq). */
export const KT_GUTACHTEN = "https://www.kt-bank.de/kundenservice/zertifikate/";
/** Ethikrat: „orientiert sich an den international anerkannten AAOIFI-Standards“. */
export const KT_ETHIKRAT = "https://www.kt-bank.de/ueber-uns/ethikrat/";
/** Verbraucherzentrale Berlin, Verbraucherinformation Islamic Finance (Stand 16.06.2015). */
export const VZ_QUELLE = "https://www.verbraucherzentrale-berlin.de/sites/default/files/migration_files/media236385A.pdf";
/** Internationale Islamische Fiqh-Akademie, Beschluss 179 (19/5), 2009: „Structured and inverse tawaruq are prohibited …“. */
export const IIFA_QUELLE = "https://iifa-aifi.org/en/2302.html";

const extern = (href: string, text: ReactNode) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {text}
  </a>
);

/* ------------------------------------------------------------------ */
/* Beispiel mit Zahlen (Beispielzahlen, keine Daten eines Anbieters)  */
/* ------------------------------------------------------------------ */

/** Monatsrate eines Kredits zum Effektivzins: Monatszins aus (1 + Jahreszins)^(1/12), Annuität wie im Kreditkostenrechner. */
const kreditRate = (betrag: number, zinsProzent: number, monate: number) => {
  const i = Math.pow(1 + zinsProzent / 100, 1 / 12) - 1;
  return i === 0 ? betrag / monate : (betrag * i) / (1 - Math.pow(1 + i, -monate));
};

/** Ein Auto für 20.000 € über vier Jahre. Der Zinskredit rechnet mit dem Durchschnitt der Bundesbank für Privatkredite, der Aufschlag ist eine Beispielzahl. */
const BEISPIEL = { preis: 20_000, monate: 48, aufschlag: 3_200 };
const ZINS_RATE = kreditRate(BEISPIEL.preis, konsumzins.prozent, BEISPIEL.monate);
const ZINS_GESAMT = ZINS_RATE * BEISPIEL.monate;
const MURABAHA_GESAMT = BEISPIEL.preis + BEISPIEL.aufschlag;
const MURABAHA_RATE = MURABAHA_GESAMT / BEISPIEL.monate;
const ABSTAND = Math.abs(ZINS_GESAMT - MURABAHA_GESAMT);
const PROZENT = konsumzins.prozent.toLocaleString("de-DE");

/** Platz 1 des Girokonto-Vergleichs für die Brücke und die Aufrufe (Elias SEO116-09: „Keine Zinsen, kein Dispo, für jeden kostenlos“, nur was die Daten tragen). */
const EINS_TEILE = [
  NR_EINS.werte.zinsfreiAbStart === "gut" ? "keine Zinsen" : "",
  NR_EINS.werte.keinDispoAbStart === "gut" ? "kein Dispo" : "",
  kontofuehrungGratis(NR_EINS) ? "für jeden kostenlos" : "",
].filter(Boolean);
const EINS_SATZ = EINS_TEILE.length > 0 ? `${EINS_TEILE.join(", ").replace(/^./, (b) => b.toUpperCase())}.` : undefined;

const SCHLUSS = {
  titel: `Finde dein zinsfreies Girokonto: mein Platz 1 unter ${giroAnzahl} Girokonten`,
  knopfText: "Ich möchte starten",
  ziel: NR_EINS.link ?? GIRO,
  partner: Boolean(NR_EINS.link),
};

/** Muster der Daten: jede fest geschriebene Aussage des Beitrags wird von den Daten getragen (Test). */
export const DATEN_AUSSAGEN = {
  "Im Beispiel kostet der Zinskredit mehr, als er bringt": ZINS_GESAMT > BEISPIEL.preis,
  "Im Beispiel liegen Zinskredit und Kauf mit Aufschlag weniger als 10 Prozent auseinander (Satz „fast gleich“)": ABSTAND < BEISPIEL.preis * 0.1,
  "Platz 1 der Girokonten ist Platz 1 und hat einen Partnerlink": Boolean(NR_EINS.link) && platzVon(NR_EINS.id) === 1,
  "„zinsfreies Girokonto“ im Aufruf trägt nur, solange Platz 1 keine Zinsen aufs Guthaben zahlt": NR_EINS.werte.zinsfreiAbStart === "gut",
};

/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

/** H1: Hauptwort „Halal Kredit“ vorn (Semrush 260, KD 44, Runde 2 vom 08.12.2026), dann die Frage, mit der die Leute kommen (Elias SEO117-06). */
export const TITEL = "Halal Kredit in 2026: Gibt es ihn und wie funktioniert er?";
/** Title-Tag, 50 Zeichen, ohne Jahr. */
export const TITLE_TAG = "Halal Kredit: Gibt es ihn und wie funktioniert er?";
export const META =
  "Halal Kredit: Ein Kredit mit Zinsen ist Riba. So funktionieren Murabaha und Musharaka ohne Zinsen, das bietet die KT Bank, und das sehen Gelehrte kritisch.";

const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  gibt: { id: "gibt-es-halal-kredit", text: "Gibt es einen Halal Kredit?" },
  warum: { id: "warum-kein-kredit", text: "Warum ist ein normaler Kredit nicht halal?" },
  null: { id: "null-prozent", text: "Ist ein Kredit mit 0 Prozent halal?" },
  wie: { id: "kredit-ohne-zinsen", text: "Wie funktioniert ein Kredit ohne Zinsen?" },
  murabaha: { id: "murabaha", text: "Was ist Murabaha?" },
  musharaka: { id: "musharaka", text: "Was ist Musharaka?" },
  ijara: { id: "ijara", text: "Was ist Ijara?" },
  tawarruq: { id: "tawarruq", text: "Was ist Tawarruq?" },
  beispiel: { id: "beispiel", text: "Wie sieht das mit Zahlen aus?" },
  aufschlag: { id: "aufschlag-oder-zins", text: "Ist der Aufschlag nicht auch nur ein Zins?" },
  erkennen: { id: "kauf-oder-kredit", text: "Woran erkenne ich, ob es ein Kauf oder ein Kredit ist?" },
  anbieter: { id: "anbieter-deutschland", text: "Welche Anbieter gibt es in Deutschland?" },
  kt: { id: "kt-bank", text: "Was bietet die KT Bank an?" },
  ktHalal: { id: "kt-bank-halal", text: "Ist die Finanzierung der KT Bank halal?" },
  weitere: { id: "weitere-anbieter", text: "Gibt es weitere Anbieter?" },
  passt: { id: "auto-haus-anschaffung", text: "Was passt für Auto, Haus oder Anschaffung?" },
  keiner: { id: "kein-anbieter", text: "Was tun, wenn kein Anbieter zu dir passt?" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.gibt.id, titel: H.gibt.text },
  { id: H.warum.id, titel: H.warum.text },
  { id: H.wie.id, titel: H.wie.text },
  { id: H.beispiel.id, titel: H.beispiel.text, tief: true },
  { id: H.aufschlag.id, titel: H.aufschlag.text },
  { id: H.anbieter.id, titel: H.anbieter.text },
  { id: H.kt.id, titel: H.kt.text, tief: true },
  { id: H.ktHalal.id, titel: H.ktHalal.text, tief: true },
  { id: H.passt.id, titel: H.passt.text },
  { id: H.keiner.id, titel: H.keiner.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

/* ------------------------------------------------------------------ */
/* Tabellen                                                            */
/* ------------------------------------------------------------------ */

/** Die Modelle auf einen Blick: wie es läuft, wem die Sache gehört, wo es das in Deutschland gibt. Kein Urteil in der Tabelle, das steht im Text mit Quelle. */
export const MODELLE: { modell: string; ablauf: string; eigentum: string; deutschland: string }[] = [
  { modell: "Zinskredit", ablauf: "Die Bank leiht dir Geld, du zahlst mehr zurück", eigentum: "Dir, von Anfang an", deutschland: "Bei fast jeder Bank" },
  { modell: "Ratenkauf beim Verkäufer", ablauf: "Der Verkäufer verkauft dir die Sache in Raten zu einem festen Preis", eigentum: "Erst dem Verkäufer, dann dir", deutschland: "Wenn Händler oder Eigentümer mitmachen" },
  { modell: "Murabaha", ablauf: "Die Bank kauft die Sache und verkauft sie dir mit festem Aufschlag in Raten", eigentum: "Erst der Bank, dann dir", deutschland: "KT Bank für Auto und Anschaffungen" },
  { modell: "Musharaka", ablauf: "Ihr kauft gemeinsam, danach kaufst du der Bank ihren Anteil ab", eigentum: "Euch beiden, am Ende dir", deutschland: "KT Bank für Wohnung und Haus" },
  { modell: "Tawarruq", ablauf: "Die Bank verkauft dir Metall in Raten, es wird gleich weiterverkauft, du bekommst das Geld", eigentum: "Das Metall nur kurz dir", deutschland: "KT Bank, wo Murabaha nicht geht" },
  { modell: "Ijara", ablauf: "Die Bank kauft die Sache und vermietet sie dir, am Ende gehört sie dir", eigentum: "Der Bank bis zum Ende", deutschland: "Bei der KT Bank nicht für Privatkunden" },
];

/** Die drei Finanzierungen der KT Bank für Privatkunden, Werte wortgleich von ihren Seiten und aus den Gutachten (Stand STAND_KT). */
export const KT_PRODUKTE: { name: string; wofuer: string; betrag: string; laufzeit: string; vertrag: string }[] = [
  {
    name: "FahrzeugFinanzierung",
    wofuer: "Neu- und Gebrauchtwagen, auch Motorrad, nur vom Händler",
    betrag: "5.000 bis 80.000 €",
    laufzeit: "6 bis 100 Monate",
    vertrag: "Murabaha, die Bank kauft auf ihren Namen. Geht das nicht, Tawarruq",
  },
  {
    name: "VerbraucherFinanzierung",
    wofuer: "Möbel, Küche, Reise, Studium, Hadsch und Umra, Solaranlage",
    betrag: "5.000 bis 80.000 €",
    laufzeit: "12 bis 84 Monate",
    vertrag: "Murabaha, bei Dienstleistungen Tawarruq",
  },
  {
    name: "ImmobilienFinanzierung",
    wofuer: "Bestehende Wohnung oder Haus in Deutschland, kein Neubau",
    betrag: "Kaufpreis ohne Nebenkosten",
    laufzeit: "Bis 30 Jahre, in Etappen von 10 Jahren",
    vertrag: "Musharaka über eine GbR, danach Anschluss mit Murabaha oder Tawarruq",
  },
];

/** Was passt wofür: Wege mit Abschnitt und Beitrag dazu. */
export const WOFUER: { fall: string; wege: string; ziel: string }[] = [
  { fall: "Auto", wege: "Ratenkauf beim Händler ohne Bank, Murabaha der KT Bank, vorher ansparen", ziel: "/blog/auto-kaufen-ohne-zinsen" },
  { fall: "Wohnung oder Haus", wege: "Musharaka der KT Bank, gemeinsamer Kauf mit einem Partner, Ratenkauf vom Eigentümer, Miete", ziel: "/blog/haus-kaufen-ohne-zinsen" },
  { fall: "Möbel, Handy, Reise", wege: "Ratenkauf beim Händler ohne Bank, Murabaha der KT Bank ab 5.000 €, vorher ansparen", ziel: "/blog/ratenzahlung-haram" },
];

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

export const FRAGEN: Frage[] = [
  {
    frage: "Was ist ein islamischer Kredit?",
    antwort:
      "So nennen viele eine Finanzierung ohne Zinskredit. Meist ist es Murabaha: Die Bank kauft die Sache und verkauft sie dir mit festem Aufschlag in Raten. Geld gegen mehr Geld leiht auch eine islamische Bank wie die KT Bank nicht.",
  },
  {
    frage: "Gibt die KT Bank einen Kredit ohne Zinsen?",
    antwort: [
      "Sie gibt keinen Zinskredit. Sie finanziert Auto, Anschaffungen und bestehende Immobilien über Kauf mit Aufschlag oder über eine gemeinsame Gesellschaft. Für jede Finanzierung gibt es ein Gutachten ihres Ethikrats.",
      <>
        Mehr zur Bank unter <TL to="/blog/islamische-bank-deutschland">{beitragName("/blog/islamische-bank-deutschland")}</TL>.
      </>,
    ],
  },
  {
    frage: "Bekomme ich einen Halal Kredit trotz Schufa?",
    antwort:
      "Für die Immobilie verlangt die KT Bank eine positive Bonität ohne negative SCHUFA-Einträge. Auch Auto und Anschaffungen finanziert sie erst nach Prüfung der Bonität.",
  },
  {
    frage: "Ist eine 0-Prozent-Finanzierung halal?",
    antwort: [
      "Nicht, wenn eine Bank dazwischen ist. Dann bleibt es ein Kredit, auch mit 0 %. Zahlst du direkt beim Verkäufer in Raten und der Preis steht vorher fest, ist es ein Kauf.",
      <>
        Auch zu Klarna und PayPal steht mehr unter <TL to="/blog/ratenzahlung-haram">{beitragName("/blog/ratenzahlung-haram")}</TL>.
      </>,
    ],
  },
  {
    frage: "Darf ich Geld von meiner Familie leihen?",
    antwort: "Ja, wenn du genau den Betrag zurückgibst. Bis alles zurück ist, nimmt der Geldgeber kein Geschenk von dir an. Sonst wird aus der Hilfe ein Vorteil für ihn.",
  },
  {
    frage: "Darf ich in einer Notlage einen Kredit nehmen?",
    antwort:
      "Der Kredit bleibt haram. Beim Haus kennen Gelehrte eine Ausnahme für echte Not, etwa für eine Familie ohne Wohnung. Ob du in einer bist, klärst du mit einem Gelehrten. Ein Wunsch reicht nicht.",
  },
  {
    frage: "Ich habe schon einen Kredit. Was jetzt?",
    antwort: [
      "Nimm keinen neuen dazu, und sprich mit einem Gelehrten über deinen Weg raus. Jeder Euro, den du früher zurückzahlst, spart dir Zinsen.",
      <>
        Was dich dein Kredit kostet, rechnet der <TL to="/kreditkostenrechner">Kreditkostenrechner</TL> aus. Wie du aus dem Minus kommst, steht unter{" "}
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

/** Die Bank gibt 20.000 €, zurück gehen mehr: das Mehr ist der Zins, rot markiert. Zahlen wie im Beispiel unten. */
const Geldbild = () => (
  <figure className="mt-7 max-w-[460px]">
    <svg
      viewBox="0 0 360 114"
      className="h-auto w-full text-foreground"
      role="img"
      aria-label={`Kredit: Die Bank gibt dir heute ${euro(BEISPIEL.preis)}. Zurück zahlst du in vier Jahren ${euro(ZINS_GESAMT)}. Das Mehr ist der Zins.`}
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
        {euro(BEISPIEL.preis)} heute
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
      <span className="block font-semibold text-loss">{euro(ZINS_GESAMT - BEISPIEL.preis)} mehr: das ist der Zins</span>
      <span className="block text-muted-foreground">bei {PROZENT} % im Jahr, dem Durchschnitt der Bundesbank für Privatkredite</span>
    </figcaption>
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
      rechts={<Base44AufrufRechts {...SCHLUSS} logo={NR_EINS_LOGO} />}
      schluss={<Base44Schluss {...SCHLUSS} anbieter={NR_EINS.name} logo={NR_EINS_LOGO} />}
    >
      {/* Antwort zuerst: Hauptwort wortgleich vorn, die Antwort auf „geht das?“ in drei Sätzen, unter 300 Zeichen. */}
      <Fliesstext>
        <p data-antwort-zuerst="">
          Halal Kredit: Geld leihen und mehr zurückzahlen ist Zins und damit haram. Halal kann nur ein Kauf sein: Die Bank kauft die Sache und verkauft sie dir mit festem Aufschlag in
          Raten. In Deutschland bietet das die KT Bank an.
        </p>
        <p>
          Das Auto macht es nicht mehr lange, oder ihr braucht eine größere Wohnung. Die Bank bietet dir einen Kredit an. Und du fragst dich, ob das als Muslim irgendwie halal geht.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            <li>
              <strong>Ein Kredit ist Geld gegen mehr Geld.</strong> Dieses Mehr ist Riba, also Zins. Das Verbot erkennen alle islamischen Rechtsschulen an.
            </li>
            <li>
              <strong>Halal geht nur über eine echte Sache.</strong> Die Bank kauft sie und verkauft sie dir weiter, oder ihr kauft gemeinsam.
            </li>
            <li>
              <strong>Die KT Bank finanziert Auto, Wohnung und Anschaffungen so.</strong> Für jede Finanzierung gibt es ein Gutachten ihres Ethikrats.
            </li>
            <li>
              <strong>Ehrlich gesagt kann der Aufschlag so viel kosten wie ein Zins.</strong> Manche Gelehrte sehen einzelne Modelle darum kritisch.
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
          <p>
            Einen Kredit, bei dem die Bank dir Geld leiht und mehr zurückbekommt, gibt es halal nicht. Es gibt aber Finanzierungen, die als Handel aufgebaut sind.
          </p>
          <p>Am Ende hast du das Auto oder die Wohnung und zahlst in Raten. Der Unterschied liegt im Weg dahin: Die Bank verdient am Verkauf einer Sache, nicht am Verleihen von Geld.</p>
          <p>Die Tabelle zeigt die Modelle und wo du sie in Deutschland findest.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Modell"
            kompakt
            beschriftung="Zinskredit, Ratenkauf, Murabaha, Musharaka, Tawarruq und Ijara: wie es läuft, wem die Sache gehört und wo es das in Deutschland gibt"
            spalten={["So läuft es", "Wem gehört die Sache?", "In Deutschland"]}
            zeilen={MODELLE.map((m) => ({ schluessel: m.modell, merkmal: m.modell, werte: [m.ablauf, m.eigentum, m.deutschland] }))}
            quelle={`Gutachten des Ethikrats und Seiten der KT Bank zur Finanzierung, Verbraucherzentrale Berlin, Stand ${STAND_KT}.`}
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
          <p>Nach Gelehrten ist jedes Darlehen Riba, das dem Geldgeber einen Vorteil bringt. Eine Grenze nach unten gibt es nicht, auch ein Cent zählt.</p>
          <p>
            Das Verbot der Riba erkennen alle islamischen Rechtsschulen an, schreibt die {extern(VZ_QUELLE, "Verbraucherzentrale Berlin")}. Darum hilft auch ein anderer Name nichts.
          </p>
          <p>
            <strong>Ein Kredit bleibt Geld gegen mehr Geld.</strong>
          </p>
          <p>
            Wie das Verbot begründet wird, steht unter <TL to="/blog/zinsen-im-islam">{beitragName("/blog/zinsen-im-islam")}</TL>.
          </p>
        </Fliesstext>

        <H3 id={H.null.id}>{H.null.text}</H3>
        <Fliesstext>
          <p>Nicht, wenn eine Bank dazwischen ist. Das Autohaus schreibt 0 % drauf, bezahlt wird aber oft über eine Bank. Der Händler bekommt dafür von ihr eine Provision.</p>
          <p>Die Bank gibt Geld und bekommt mehr zurück, nur auf einem Umweg. Darum bleibt es ein Kredit, und der ist haram.</p>
          <p>
            Ohne Bank sieht es anders aus. Zahlst du direkt beim Verkäufer in Raten und der Preis steht vor der Unterschrift fest, ist es ein Kauf. Mehr dazu unter{" "}
            <TL to="/blog/ratenzahlung-haram">{beitragName("/blog/ratenzahlung-haram")}</TL>.
          </p>
        </Fliesstext>

        {/* Brücke zum Girokonto (Elias SEO116-09): das Zinsproblem des Kredits springt hier auf das eigene Girokonto über, danach genau ein Aufruf. Kein Bank-Name in der Brücke. */}
        <div data-vorlage="bruecke-girokonto">
          <Fliesstext>
            <p>Zinsen stecken auch dort, wo du sie nicht erwartest. Die wenigsten Muslime wissen, dass sie tagtäglich mit Zinsen arbeiten, obwohl sie es mit einem kurzen Check und zehn Minuten Wechsel schon ändern können.</p>
            <p>Dein Girokonto zahlt vielleicht Zinsen aufs Guthaben oder räumt dir einen Dispo ein. Rutschst du ins Minus, ist das ein Kredit, und die Bank verlangt Zinsen.</p>
          </Fliesstext>
        </div>
        <Base44Aufruf
          form="eins"
          titel={`Platz 1 von ${giroAnzahl} Girokonten: ${NR_EINS.name}`}
          satz={EINS_SATZ}
          knopfText={`Zur ${NR_EINS.name}`}
          ziel={SCHLUSS.ziel}
          partner={SCHLUSS.partner}
          logos={[NR_EINS_LOGO]}
          stelle="text-bruecke"
        />
      </section>

      <section>
        <H2 id={H.wie.id}>{H.wie.text}</H2>
        <Fliesstext>
          <p>Indem die Bank kein Geld verleiht, sondern handelt. Sie kauft die Sache und verkauft sie dir weiter, oder sie kauft sie gemeinsam mit dir.</p>
          <p>Ihr Gewinn ist dann ein Aufschlag auf den Preis. Er steht beim Kauf fest und wächst nicht mit der Zeit.</p>
        </Fliesstext>

        <H3 id={H.murabaha.id}>{H.murabaha.text}</H3>
        <Fliesstext>
          <p>Murabaha heißt Verkauf mit Gewinnaufschlag. So läuft es bei einem Auto:</p>
          <ol>
            <li>Du suchst das Auto beim Händler aus.</li>
            <li>Die Bank kauft es, die Rechnung läuft auf die Bank.</li>
            <li>Die Bank verkauft dir das Auto mit einem festen Aufschlag.</li>
            <li>Du zahlst den Gesamtpreis in festen Raten ab.</li>
          </ol>
          <p>Damit es ein echter Kauf ist, nennen Gelehrte Bedingungen. Die Bank wird wirklich Eigentümerin, bevor sie verkauft. Sie haftet für Mängel. Und die Schuld wächst nicht, wenn du zu spät zahlst.</p>
        </Fliesstext>

        <H3 id={H.musharaka.id}>{H.musharaka.text}</H3>
        <Fliesstext>
          <p>Musharaka heißt Partnerschaft. Du und die Bank kaufen die Wohnung gemeinsam. Danach gehen ihre Anteile Stück für Stück an dich.</p>
          <p>Gelehrte beschreiben dafür die abnehmende Musharaka. Du zahlst Miete für den Teil, der noch dem Partner gehört, und kaufst ihm Anteile ab. Je mehr dir gehört, desto weniger Miete.</p>
          <p>Eine Bedingung betonen sie dabei: Der Partner darf dir seinen Anteil nicht teurer verkaufen, als er ihn bezahlt hat. Sein Gewinn ist die Miete.</p>
        </Fliesstext>

        <H3 id={H.ijara.id}>{H.ijara.text}</H3>
        <Fliesstext>
          <p>Ijara heißt Miete. Bei der Miete, die im Kauf endet, kauft die Bank die Sache ganz, vermietet sie dir und verkauft sie dir am Ende.</p>
          <p>Gelehrte nennen das einen erlaubten Weg, wenn die Bank vorher wirklich Eigentümerin ist. Bei der KT Bank steht Ijara nicht unter den Finanzierungen für Privatkunden.</p>
        </Fliesstext>

        <H3 id={H.tawarruq.id}>{H.tawarruq.text}</H3>
        <Fliesstext>
          <p>Bei Tawarruq geht es um Bargeld. Die Bank kauft Metall und verkauft es dir in Raten mit Aufschlag. Das Metall wird sofort weiterverkauft, und du bekommst das Geld.</p>
          <p>
            Die {extern(IIFA_QUELLE, "Internationale Islamische Fiqh-Akademie")} hat 2009 das organisierte Tawarruq verboten. Gemeint ist der Fall, in dem der Geldgeber auch den Weiterverkauf
            selbst erledigt.
          </p>
          <p>Denn am Ende steht Geld heute gegen mehr Geld später. Die Akademie nennt das einen Trick, um an Riba zu kommen.</p>
        </Fliesstext>

        <H3 id={H.beispiel.id}>{H.beispiel.text}</H3>
        <Fliesstext>
          <p>
            <strong>Ein Beispiel mit ausgedachten Zahlen.</strong> Du willst ein Auto für {euro(BEISPIEL.preis)} und zahlst über vier Jahre ab. Links ein Kredit zum Durchschnittszins, rechts
            ein Kauf mit Aufschlag.
          </p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Im Beispiel"
            kompakt
            beschriftung="Beispiel: Auto für 20.000 € über vier Jahre, als Zinskredit und als Kauf mit Aufschlag"
            spalten={["Zinskredit", "Murabaha"]}
            zeilen={[
              { schluessel: "was", merkmal: "Was passiert", werte: [`Die Bank leiht dir ${euro(BEISPIEL.preis)}`, `Die Bank kauft das Auto für ${euro(BEISPIEL.preis)}`] },
              { schluessel: "plus", merkmal: "Was dazukommt", werte: [`${PROZENT} % Zins im Jahr`, `${euro(BEISPIEL.aufschlag)} Aufschlag, einmal festgelegt`] },
              { schluessel: "rate", merkmal: "Rate im Monat", werte: [euro(ZINS_RATE), euro(MURABAHA_RATE)] },
              { schluessel: "summe", merkmal: "Du zahlst zurück", werte: [euro(ZINS_GESAMT), euro(MURABAHA_GESAMT)] },
              { schluessel: "spaet", merkmal: "Zahlst du später", werte: ["Die Schuld wächst weiter", "Der Preis bleibt gleich"] },
            ]}
            quelle={`Beispielzahlen. Zins: Durchschnitt der Bundesbank für Privatkredite, ${konsumzins.monat}. Der Aufschlag ist ausgedacht, kein Angebot einer Bank.`}
          />
        </div>
        <Fliesstext>
          <p>Am Ende liegen beide nur {euro(ABSTAND)} auseinander. Der Unterschied steckt im Vertrag: Beim Kauf steht der Preis fest, und die Bank hat eine Sache verkauft statt Geld verliehen.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.aufschlag.id}>{H.aufschlag.text}</H2>
        <Fliesstext>
          <p>Vom Betrag her kann er fast gleich aussehen, das zeigt das Beispiel. Darum ist diese Frage berechtigt, und Gelehrte stellen sie auch.</p>
          <p>
            Die {extern(VZ_QUELLE, "Verbraucherzentrale Berlin")} schreibt: Viele Rechtsgelehrte sehen eine Murabaha, die sich an westlichen Zinssätzen orientiert, nur als gerade noch tolerabel.
            Sie vermeide das Zinsprinzip nicht im Grundsatz.
          </p>
          <p>
            Die KT Bank sieht den Unterschied im Handel. {extern(KT_FIN_AUTO, "Auf ihrer Seite")} steht: Der Aufschlag ist Gewinn aus einem Handelsgeschäft mit einem realen Gegenwert. Beim
            Zins wird Geld gegen mehr Geld verliehen.
          </p>
          <p>Für dich zählt darum, wie der Vertrag gebaut ist, nicht wie er heißt.</p>
        </Fliesstext>

        <H3 id={H.erkennen.id}>{H.erkennen.text}</H3>
        <Fliesstext>
          <p>Stell dir bei jedem Angebot vier Fragen.</p>
          <ul>
            <li>
              <strong>Wem gehört die Sache, bevor du sie kaufst?</strong> Kauft die Bank sie wirklich, ist es ein Kauf. Überweist sie nur den Preis an den Händler, ist sie Geldgeber.
            </li>
            <li>
              <strong>Wer haftet für einen Mangel?</strong> Bei Murabaha die Bank. Ist sie es nicht, war sie nur Geldgeber.
            </li>
            <li>
              <strong>Was passiert, wenn du zu spät zahlst?</strong> Wächst die Schuld, ist es Zins.
            </li>
            <li>
              <strong>Gibt es ein Gutachten?</strong> Es sollte von einer anerkannten Stelle kommen, hinter der vertrauenswürdige Gelehrte stehen. Fehlt es, lass die Finger davon.
            </li>
          </ul>
          <p>Auf das Schild kommt es nicht an. Das Wort halal ist in Deutschland nicht geschützt.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.anbieter.id}>{H.anbieter.text}</H2>
        <Fliesstext>
          <p>
            Für Privatkunden finanziert in Deutschland die KT Bank ohne Zinskredit. Sie nennt sich die einzige Bank in Deutschland mit islamkonformem Geschäftsmodell.
          </p>
          <p>
            Mehr zur Bank selbst steht unter <TL to="/blog/islamische-bank-deutschland">{beitragName("/blog/islamische-bank-deutschland")}</TL>.
          </p>
        </Fliesstext>

        <H3 id={H.kt.id}>{H.kt.text}</H3>
        <Fliesstext>
          <p>
            Die KT Bank hat {extern(KT_FIN, "drei Finanzierungen für Privatkunden")}: für Fahrzeuge, für Anschaffungen und für Immobilien. Die Tabelle zeigt, was sie abdecken.
          </p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Finanzierung"
            kompakt
            beschriftung="Die drei Finanzierungen der KT Bank für Privatkunden: wofür, Betrag, Laufzeit und Vertrag"
            spalten={["Wofür", "Betrag", "Laufzeit", "Vertrag"]}
            zeilen={KT_PRODUKTE.map((p) => ({ schluessel: p.name, merkmal: p.name, werte: [p.wofuer, p.betrag, p.laufzeit, p.vertrag] }))}
            quelle={`Seiten der KT Bank zu Fahrzeug, Verbraucher und Immobilie und Gutachten des Ethikrats, Stand ${STAND_KT}.`}
          />
        </div>
        <Fliesstext>
          <p>Drei Punkte entscheiden oft, ob es für dich passt.</p>
          <ul>
            <li>
              <strong>Das Auto muss vom Händler kommen.</strong> {extern(KT_FIN_AUTO, "Privatverkäufe finanziert die Bank nicht")}.
            </li>
            <li>
              <strong>Die Immobilie muss schon stehen.</strong> {extern(KT_FIN_HAUS, "Neubau finanziert sie nicht")}, und Notar und Makler zahlst du selbst.
            </li>
            <li>
              <strong>Einen laufenden Kredit löst sie nicht ab.</strong> {extern(KT_FIN_KONSUM, "Umfinanzierungen und Bargeld sind ausgeschlossen")}.
            </li>
          </ul>
          <p>Was die Finanzierung kostet, hängt von Betrag und Laufzeit ab. Die Bank rechnet es dir auf ihrer Seite aus.</p>
        </Fliesstext>

        <H3 id={H.ktHalal.id}>{H.ktHalal.text}</H3>
        <Fliesstext>
          <p>
            Ihr Ethikrat hat für jede Finanzierung ein {extern(KT_GUTACHTEN, "islamrechtliches Gutachten")} geschrieben und hält sie für erlaubt. Er orientiert sich an den{" "}
            {extern(KT_ETHIKRAT, "AAOIFI-Standards")}, den Regeln einer internationalen Organisation für islamische Finanzen.
          </p>
          <p>Gelehrte sehen das nicht alle so. Ein Gelehrter, der in Deutschland zu Finanzen lehrt, sah die Immobilienfinanzierung der Bank im September 2025 nicht als halale Lösung.</p>
          <p>
            Beim Auto sagte er Ende 2025, aktuell sei keine Bank Eigentümerin der Autos, die sie finanziert. Sein Test ist die Haftung: Gehst du bei einem Mangel zur Bank oder zum Händler?
          </p>
          <p>
            Das Gutachten zur Verbraucherfinanzierung sagt selbst: Nach deutschem Recht hat die Bank beim Direkterwerb nur einen Anspruch auf das Eigentum. Islamrechtlich sieht der Ethikrat
            sie trotzdem als Eigentümerin.
          </p>
          <p>Bei der Immobilie verkauft die Bank dir ihre Anteile an der GbR mit einem Aufschlag. Gelehrte nennen für den gemeinsamen Kauf die Bedingung, dass der Partner seinen Anteil nicht teurer verkauft.</p>
          <p>Ob dir das Gutachten reicht, klärst du am besten mit einem Gelehrten, dem du vertraust. Nimm die Fragen von oben mit.</p>
        </Fliesstext>

        <H3 id={H.weitere.id}>{H.weitere.text}</H3>
        <Fliesstext>
          <p>Eine zweite Bank mit Finanzierungen ohne Zinskredit für Privatkunden haben wir in Deutschland nicht gefunden. Im Netz versprechen Vermittler eine halal Autofinanzierung.</p>
          <p>Frag dort, wer das Auto kauft, wer für Mängel haftet und welche Gelehrten das Gutachten unterschrieben haben.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.passt.id}>{H.passt.text}</H2>
        <Fliesstext>
          <p>Das hängt davon ab, was du kaufen willst. Beim Auto gibt es die meisten Wege, beim Haus die wenigsten.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Wofür"
            kompakt
            beschriftung="Was es für Auto, Wohnung oder Haus und Anschaffungen gibt, mit dem Beitrag dazu"
            spalten={["Was es gibt", "Mehr dazu"]}
            zeilen={WOFUER.map((x) => ({
              schluessel: x.fall,
              merkmal: x.fall,
              werte: [x.wege, <TL key={x.ziel} to={x.ziel}>{beitragName(x.ziel)}</TL>],
            }))}
          />
        </div>
        <Fliesstext>
          <p>
            <strong>Beim Auto</strong> fragst du zuerst den Händler nach einem Ratenkauf ohne Bank zu festem Preis. Viele machen das nicht, fragen lohnt sich trotzdem. Zum Leasing steht mehr unter{" "}
            <TL to="/blog/ist-leasing-haram">{beitragName("/blog/ist-leasing-haram")}</TL>.
          </p>
          <p>
            <strong>Beim Haus</strong> ist ein Ratenkauf direkt vom Eigentümer halal, weil er nur zwischen zwei Personen stattfindet. Das ist selten. Miete ist keine Schande, auch nicht für ein ganzes Leben.
          </p>
          <p>
            <strong>Bei Anschaffungen</strong> beginnt die KT Bank erst ab 5.000 €. Darunter bleibt der Ratenkauf beim Händler, wenn keine Bank dahintersteht.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.keiner.id}>{H.keiner.text}</H2>
        <Fliesstext>
          <p>Dann spar die Rate an, bevor du kaufst. So brauchst du keinen Vertrag, den jemand prüfen muss, und die Sache gehört dir sofort.</p>
          <p>Oder du leihst dir Geld von Familie oder Freunden. Kommt genau der Betrag zurück, den du bekommen hast, steckt kein Zins drin.</p>
          <p>
            Leg die Rate jeden Monat auf ein Girokonto ohne Zinsen und ohne Dispo. Welche das sind, siehst du unter <TL to={GIRO}>{ANKER_GIRO}</TL>. Wie der Wechsel geht, steht unter{" "}
            <TL to="/blog/girokonto-ohne-zinsen">{beitragName("/blog/girokonto-ohne-zinsen")}</TL>.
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
