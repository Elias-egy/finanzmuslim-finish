import { useState } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import Seo from "@/components/Seo";
import { kursStand } from "@/lib/kurse";
import { PLATZ1, polster, zahlAus } from "@/lib/polster";
import { konsumzins } from "@/data/rechnerQuellen";
import { BIO, Etikett, euro, INSTAGRAM, LINKEDIN_FIRMA, Person, Pfeil, PROFILE, SITE, TL, Video, YOUTUBE } from "@/components/blog/bausteine";
import { Fliesstext, FragenOffen, H2, RuhigeTabelle, brotkrumenSchema, faqSchema, topDrei, type Frage } from "@/components/blog/bausteine2";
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
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import { depotAnzahl } from "@/data/depotRatgeber";
import { giroOhneDispo, giroOhneZinsen, giroTop3 } from "@/data/giroRatgeber";
import { TITELBILD_F_JPG } from "@/data/titelbilder";
import { zinsHinweis } from "@/data/zinsHinweise";
import { TOP3_ZIEL_KONTO } from "@/config/top3Ziel";
import { ANKER_GIRO, GIRO, GIRO_LOGOS, MATCH_ZIEL_KONTO, NR_EINS, NR_EINS_LOGO, artikel, daten, giroAnzahl, kontoGratis, platzVon, w } from "@/pages/blog/bankDaten";
import { beitragName } from "@/data/wissenBeitraege";

/**
 * /blog/halal-kredit, Umbau in die Form „Guide“ (SEO107 Nacht, 06.12.2026, Helfer W2, Zeile L13 der Bauliste, Blatt 05-system.md Abschnitt 3.5 und 4).
 * Hauptwort „halal kredit“ (250 Suchen, Ahrefs 07.11.2026, Semrush 260) wortgleich vorn in Title, H1 und erstem Satz. Nebenwörter der Zeile als H2 und im Text:
 * „kredit ohne zinsen halal“ (H2, die der Test paket1Titel.test.tsx erwartet), „islamischer kredit“, „islamische bank kredit“ (nur mit der KT Bank, die sich so nennt),
 * „kredit ohne zinsen“ (Title). Die KI-Frage „Ist ein Kredit haram und welche halal Alternativen gibt es?“ steht wortgleich als erste H2, die Antwort in den ersten zwei Sätzen.
 * Aufruf-Ziel ist der Girokonto-Vergleich (Bündel Konto). Drei Blöcke (Top 3, Selbsttest, Platz 1), Karte rechts, Schluss „Ich möchte starten“.
 * Gleiche Datei, gleicher Export, gleiche Adresse. Zahlen kommen aus dem Girokonto-Vergleich (giroRatgeber, bankDaten), nie von Hand; die Beispielzahlen des Ratenkaufs
 * und des Rechners stehen als Konstanten oben. Religiöse Aussagen sind die des alten Beitrags in der Sache gleich, mit ihrer Quelle (docs/blog/pruefer-seo106/halal-kredit.txt.belege.md);
 * neu ist keine. Notiz: Vault data/seo/nacht-2026-12-06/bau-w2.md.
 */

const PFAD = "/blog/halal-kredit";
const URL_VOLL = `${SITE}${PFAD}`;
const DEPOT = "/vergleich/depot";
const VEROEFFENTLICHT = { text: "16.08.2026", iso: "2026-08-16T09:00:00+02:00" };
const AKTUALISIERT = { text: "06.12.2026", iso: "2026-12-06T09:00:00+01:00" };
const RECHTSHINWEIS =
  "Dieser Beitrag ist keine Fatwa und keine Kredit- oder Anlageberatung. Ob bei dir eine Notlage vorliegt, klärst du mit einem Gelehrten. Vergangene Kursentwicklung ist kein Versprechen für die Zukunft. Zu einzelnen Punkten gibt es unter Gelehrten abweichende Auffassungen.";
const TABELLE_KLASSE =
  "[&_tbody_th]:font-extrabold [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

const SCHLUSS = {
  titel: "Sparen statt Kredit: ein Konto ohne Dispo, laut Anbieter ohne Zinsen",
  knopfText: "Ich möchte starten",
  ziel: NR_EINS.link!,
  partner: true,
};

/* ------------------------------------------------------------------ */
/* Daten                                                               */
/* ------------------------------------------------------------------ */

const NR_EINS_GRATIS = kontoGratis(NR_EINS.id);
const NR_EINS_ZINS = zinsHinweis("girokonto", daten(NR_EINS.id)) ?? "";
/** Erstes Depot des Depot-Vergleichs (für den Sparplan), nie von Hand. */
const DEPOT_EINS = topDrei()[0];
/** Beispiel Ratenkauf: Auto bar und in Raten (Beispielzahlen, keine Daten eines Anbieters). */
const BEISPIEL_BAR = 10_000;
const BEISPIEL_RATEN = 12_000;

/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

/** H1 (titel.tsv, SEO106 K-Titel): Hauptwort „Halal Kredit“ vorn, „kredit ohne zinsen“ (1.300 Suchen) dahinter, das Jahr nur in der H1 (05-system Regel 4). */
export const TITEL = "Halal Kredit in 2026: der komplette Guide zum Kredit ohne Zinsen";
/** Title-Tag, 56 Zeichen, ohne Jahr. */
export const TITLE_TAG = "Halal Kredit: der komplette Guide zum Kredit ohne Zinsen";
export const META =
  "Halal Kredit ohne Zinsen: Warum ein Kredit von der Bank auch mit 0 % ein Problem bleibt und welcher Ratenkauf erlaubt ist. Mit Rechner für Kredit oder Sparplan.";

const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  haram: { id: "kredit-haram-alternativen", text: "Ist ein Kredit haram und welche halal Alternativen gibt es?" },
  warum: { id: "warum", text: "Warum ist ein Kredit haram?" },
  nullProzent: { id: "null-prozent", text: "Ist ein Kredit mit 0 Prozent halal?" },
  ohneZinsen: { id: "kredit-ohne-zinsen", text: "Kredit ohne Zinsen halal?" },
  ratenkauf: { id: "ratenkauf", text: "Ist der Ratenkauf beim Händler erlaubt?" },
  rechner: { id: "rechner", text: "Was kostet ein Kredit im Vergleich zum Sparplan?" },
  sparen: { id: "sparen", text: "Wie komme ich zu Auto oder Möbeln, ohne einen Kredit zu nehmen?" },
  murabaha: { id: "kauf-ueber-die-bank", text: "Wann ist ein Kauf über die Bank kein Kredit?" },
  erkennen: { id: "zinsen-erkennen", text: "Woran erkenne ich Zinsen in einem Angebot?" },
  islamisch: { id: "islamischer-kredit", text: "Gibt es einen islamischen Kredit?" },
  deutschland: { id: "halal-kredit-deutschland", text: "Gibt es in Deutschland einen halal Kredit?" },
  notlage: { id: "notlage", text: "Darf ich in einer Notlage einen Kredit nehmen?" },
  schon: { id: "schon-kredit", text: "Ich habe schon einen Kredit. Was jetzt?" },
  konto: { id: "konto-statt-dispo", text: "Welches Konto nehme ich statt Dispo und Kredit?" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.haram.id, titel: H.haram.text },
  { id: H.warum.id, titel: H.warum.text },
  { id: H.nullProzent.id, titel: H.nullProzent.text, tief: true },
  { id: H.ohneZinsen.id, titel: H.ohneZinsen.text },
  { id: H.ratenkauf.id, titel: H.ratenkauf.text },
  { id: H.rechner.id, titel: H.rechner.text, tief: true },
  { id: H.sparen.id, titel: H.sparen.text },
  { id: H.murabaha.id, titel: H.murabaha.text },
  { id: H.erkennen.id, titel: H.erkennen.text },
  { id: H.islamisch.id, titel: H.islamisch.text },
  { id: H.deutschland.id, titel: H.deutschland.text },
  { id: H.notlage.id, titel: H.notlage.text },
  { id: H.schon.id, titel: H.schon.text },
  { id: H.konto.id, titel: H.konto.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

/** Sieben Wege zu Auto oder Wohnung: Einordnung, Grund und Handgriff, aus dem alten Beitrag; `ziel` ist der Abschnitt dazu. */
const WEGE: { weg: string; marke: string; warum: string; tun: string; ziel: string }[] = [
  { weg: "Erst sparen, dann kaufen", marke: "ohne Zins", warum: "Kein Zins, und alles gehört dir", tun: "Sparplan und Girokonto ohne Zinsen", ziel: H.sparen.id },
  { weg: "Geld von Familie oder Freunden", marke: "ohne Aufschlag kein Zins", warum: "So wie gegeben, so bekommen", tun: "Kein Geschenk, bis alles zurück ist", ziel: H.ohneZinsen.id },
  { weg: "Ratenkauf beim Händler", marke: "erlaubt", warum: "Ein Kauf zwischen zwei Personen, kein Darlehen", tun: "Preis vor der Unterschrift festmachen", ziel: H.ratenkauf.id },
  { weg: "Kauf über die Bank (Murabaha)", marke: "je nach Vertrag", warum: "Nur erlaubt, wenn die Bank wirklich Eigentümerin ist", tun: "Nach dem Zertifikat fragen", ziel: H.murabaha.id },
  { weg: "Kredit von der Bank", marke: "haram", warum: "Die Bank bekommt mehr zurück, als sie dir gegeben hat", tun: "Nicht unterschreiben, erst sparen", ziel: H.warum.id },
  { weg: "0-Prozent-Finanzierung", marke: "haram, wenn eine Bank dazwischen ist", warum: "Sobald eine Bank dazwischen ist, bleibt es Zins", tun: "Nach dem Ratenpreis ohne Bank fragen", ziel: H.nullProzent.id },
  { weg: "Kreditkarte in Raten", marke: "haram", warum: "Fürs Aufschieben verlangt die Bank Zinsen", tun: "Mit Debitkarte zahlen, sie bucht sofort ab", ziel: H.fragen.id },
];

const VIDEO = { id: "rtiipeOk5zw", titel: "Der Schnellste Weg als Muslim raus aus Schulden zu Kommen", hochgeladen: "2026-05-11" };
const VIDEO_BILD = "/bilder/blog/halal-kredit/video-schulden-vorschau.jpg";

/** Die drei vorderen Konten des Girokonto-Vergleichs mit Platz, Kontoführung und Zinsangabe des Anbieters. */
const KONTEN_ZEILEN = giroTop3.map((a) => ({
  id: a.id,
  name: a.name,
  platz: platzVon(a.id),
  kosten: w(daten(a.id), "kontofuehrung").replace(/\s?€/g, " €"),
  zins: zinsHinweis("girokonto", daten(a.id)) ?? "",
}));

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

export const FRAGEN: Frage[] = [
  {
    frage: "Gibt es einen halal Kredit?",
    antwort:
      "Nicht von einer Bank, die mit Zinsen arbeitet. Erlaubt sind der Ratenkauf beim Verkäufer und ein Kauf über die Bank, wenn sie wirklich Eigentümerin wird und der Vertrag sonst stimmt. Am einfachsten: erst sparen, dann bar kaufen.",
  },
  {
    frage: "Wann steckt kein Zins im Kredit?",
    antwort: "Wenn du genau den Betrag zurückzahlst, den du bekommen hast. Bekommt der Geldgeber mehr zurück, ist es Zins. So etwas findest du unter Menschen, nicht bei einer Bank.",
  },
  {
    frage: "Ist ein Kredit halal, wenn er von einer Bank kommt, die sich islamisch nennt?",
    antwort: [
      "Nicht, wenn sie dir Geld gegen mehr Geld leiht. Auch eine Bank, die sich islamisch nennt, darf das nicht. Möglich ist ein Kauf mit offenem Aufschlag wie bei Murabaha, wenn die Bank wirklich Eigentümerin wird und für Mängel haftet.",
      <>
        Was die KT Bank über sich sagt, steht unter <TL to="/blog/islamische-bank-deutschland">Islamische Bank Deutschland 2026: Es gibt nur eine, die KT Bank</TL>.
      </>,
    ],
  },
  {
    frage: "Welche Bank gibt Kredit ohne Zinsen?",
    antwort: "2025 kannte ein Gelehrter in Deutschland keine Bank, die ein Auto oder ein Haus halal finanziert. Eine 0-Prozent-Finanzierung, bei der eine Bank dazwischen ist, bleibt ein Kredit und damit haram.",
  },
  {
    frage: "Halal Kredit Auto: Wie kaufe ich ein Auto ohne Zinsen?",
    antwort: [
      "Spar die Rate vorher an und kauf bar, oder kauf direkt beim Händler in Raten zu einem festen Preis. Ein Autokredit über die Bank des Herstellers oder eine andere Bank ist haram.",
      <>
        Alle Wege stehen unter <TL to="/blog/auto-kaufen-ohne-zinsen">{beitragName("/blog/auto-kaufen-ohne-zinsen")}</TL>.
      </>,
    ],
  },
  {
    frage: "Halal Kredit Haus: Gibt es eine halal Baufinanzierung?",
    antwort: [
      "Bei Banken in Deutschland gab es im September 2025 keine. Möglich sind ein Ratenkauf vom Eigentümer oder ein gemeinsamer Kauf mit einem Partner, bei dem du Anteil für Anteil übernimmst.",
      <>
        Mehr dazu unter <TL to="/blog/haus-kaufen-ohne-zinsen">{beitragName("/blog/haus-kaufen-ohne-zinsen")}</TL>.
      </>,
    ],
  },
  {
    frage: "Ist Ratenzahlung haram?",
    antwort: [
      "Nicht, wenn du direkt beim Verkäufer kaufst und der Preis vor der Unterschrift feststeht. Steckt eine Bank dahinter, ist es ein Kredit und haram.",
      <>
        Auch zu Klarna und PayPal findest du Antworten unter <TL to="/blog/ratenzahlung-haram">{beitragName("/blog/ratenzahlung-haram")}</TL>.
      </>,
    ],
  },
  {
    frage: "Ist die Kreditkarte haram?",
    antwort: [
      "Zahlst du mit der Kreditkarte in Raten, verlangt die Bank Zinsen, und das ist haram.",
      "Gelehrte sehen die Karte selbst unterschiedlich: Nach der strengeren Meinung ist sie haram, die andere lässt sie nur bei echter Dringlichkeit zu. Die Debitkarte bucht sofort von deinem Konto ab und reicht fast immer.",
      <>
        Mehr dazu unter <TL to="/blog/kreditkarte-halal">{beitragName("/blog/kreditkarte-halal")}</TL>.
      </>,
    ],
  },
  {
    frage: "Darf ich Geld von meiner Familie leihen?",
    antwort: "Wenn du genau den Betrag zurückgibst, steckt kein Zins drin. Bis alles zurückgezahlt ist, nimmt der Geldgeber kein Geschenk von dir an. Wer sicher sein will, fragt einen Gelehrten.",
  },
  {
    frage: "Was ist Murabaha?",
    antwort: "Die Bank kauft die Sache selbst und verkauft sie dir mit einem offenen Aufschlag in Raten weiter. Erlaubt ist das nur, wenn sie wirklich Eigentümerin wird und für Mängel haftet.",
  },
];

/* ------------------------------------------------------------------ */
/* Rechnung                                                            */
/* ------------------------------------------------------------------ */

/** Monatsrate eines Kredits zum Effektivzins: Monatszins aus (1 + Jahreszins)^(1/12), Annuität wie im Kreditkostenrechner. */
const kreditRate = (betrag: number, zinsProzent: number, monate: number) => {
  const i = Math.pow(1 + zinsProzent / 100, 1 / 12) - 1;
  return i === 0 ? betrag / monate : (betrag * i) / (1 - Math.pow(1 + i, -monate));
};

/** Beispiel im Bild: 10.000 € über 5 Jahre zum Durchschnittszins der Bundesbank, dieselbe Rechnung wie im Rechner. */
const BEISPIEL = { betrag: 10_000, monate: 60 };
const BEISPIEL_ZURUECK = kreditRate(BEISPIEL.betrag, konsumzins.prozent, BEISPIEL.monate) * BEISPIEL.monate;
const BEISPIEL_RATE = BEISPIEL_ZURUECK / BEISPIEL.monate;

/** Muster der Daten: jede fest geschriebene Aussage des Beitrags wird von den Daten getragen (Test). */
export const DATEN_AUSSAGEN = {
  "Konten ohne Zinsen laut Anbieter liegen unter allen Konten": giroOhneZinsen > 0 && giroOhneZinsen <= giroAnzahl,
  "Konten ohne Dispo ab Start liegen unter allen Konten": giroOhneDispo > 0 && giroOhneDispo <= giroAnzahl,
  "Platz 1 der Konten hat einen Partnerlink": Boolean(NR_EINS.link) && platzVon(NR_EINS.id) === 1,
  "Die drei vorderen Konten haben eine Zinsangabe des Anbieters": KONTEN_ZEILEN.length === 3 && KONTEN_ZEILEN.every((k) => k.zins.length > 0),
  "Platz 1 der Depots hat einen Partnerlink": Boolean(DEPOT_EINS.anbieter.link),
  "Der Ratenpreis im Beispiel liegt über dem Barpreis": BEISPIEL_RATEN > BEISPIEL_BAR,
  "Der Kredit im Bild kostet mehr als er bringt": BEISPIEL_ZURUECK > BEISPIEL.betrag,
  "Sieben Wege, die ersten vier nicht haram, die letzten drei zuletzt (Elias 07.11.: nicht die ersten drei haram)": WEGE.length === 7 && WEGE.slice(0, 4).every((x) => !x.marke.startsWith("haram")) && WEGE.slice(4).every((x) => x.marke.startsWith("haram")),
};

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
      aria-label={`Kredit: Die Bank gibt dir heute ${euro(BEISPIEL.betrag)}. Zurück zahlst du in fünf Jahren ${euro(BEISPIEL_ZURUECK)}. Das Mehr ist der Zins.`}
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
        {euro(BEISPIEL_ZURUECK)} in 5 Jahren
      </text>
    </svg>
    <figcaption className="mt-2 text-[14px] leading-snug">
      <span className="block font-semibold text-loss">{euro(BEISPIEL_ZURUECK - BEISPIEL.betrag)} mehr: das ist der Zins</span>
      <span className="block text-muted-foreground">bei {konsumzins.prozent.toLocaleString("de-DE")} % im Jahr, dem Durchschnitt der Bundesbank für Privatkredite</span>
    </figcaption>
  </figure>
);

/* ------------------------------------------------------------------ */
/* Rechner „Kredit oder Sparplan“ (Karte, Kopfkarte eigenes_stueck)    */
/* ------------------------------------------------------------------ */

const LAUFZEITEN = [12, 36, 60];
/** Eingabe ohne Kappung, damit eine gekappte Zahl beim Verlassen des Feldes sichtbar zurückgeschrieben wird. */
const roh = (t: string) => Number(t.replace(/\./g, "").replace(",", ".")) || 0;

const Rechner = () => {
  const [betragText, setBetragText] = useState("10000");
  const [zinsText, setZinsText] = useState(konsumzins.prozent.toLocaleString("de-DE"));
  const [monate, setMonate] = useState(60);
  const betrag = zahlAus(betragText);
  const zins = Math.min(zahlAus(zinsText), 30);
  const rate = betrag ? kreditRate(betrag, zins, monate) : 0;
  const zurueck = rate * monate;
  const erg = polster(rate, monate);
  const schalter = (an: boolean) => `min-h-[44px] flex-1 px-3 py-2.5 text-[15px] font-semibold transition-colors ${an ? "bg-foreground text-background" : "bg-background text-foreground hover:bg-muted"}`;
  const farbe = erg && erg.wert < erg.eingezahlt ? "loss" : "gain";
  const feld = "mt-1.5 flex items-center border border-border bg-background focus-within:border-foreground";
  const eingabe = "w-full bg-transparent px-3 py-2.5 text-[16px] tabular-nums text-foreground outline-none";
  return (
    <div data-vorlage="rechner-kredit-sparplan" className="mt-5 border border-border bg-card p-4 md:p-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="kredit-betrag" className="block">
            <Etikett>Preis</Etikett>
          </label>
          <div className={feld}>
            <input
              id="kredit-betrag"
              inputMode="decimal"
              placeholder="10.000"
              value={betragText}
              onChange={(x) => setBetragText(x.target.value.replace(/[^\d.,]/g, ""))}
              onBlur={() => roh(betragText) > 100_000 && setBetragText("100000")}
              className={eingabe}
            />
            <span className="pr-3 text-[16px] text-muted-foreground">€</span>
          </div>
        </div>
        <div>
          <label htmlFor="kredit-zins" className="block">
            <Etikett>Zins im Jahr</Etikett>
          </label>
          <div className={feld}>
            <input
              id="kredit-zins"
              inputMode="decimal"
              value={zinsText}
              onChange={(x) => setZinsText(x.target.value.replace(/[^\d.,]/g, ""))}
              onBlur={() => roh(zinsText) > 30 && setZinsText("30")}
              className={eingabe}
            />
            <span className="pr-3 text-[16px] text-muted-foreground">%</span>
          </div>
        </div>
      </div>
      <Etikett className="mt-4">Laufzeit</Etikett>
      <div className="mt-1.5 flex border border-border" role="group" aria-label="Laufzeit in Jahren">
        {LAUFZEITEN.map((m, i) => (
          <button key={m} type="button" aria-pressed={monate === m} onClick={() => setMonate(m)} className={`${i ? "border-l border-border " : ""}${schalter(monate === m)}`}>
            {m / 12} {m === 12 ? "Jahr" : "Jahre"}
          </button>
        ))}
      </div>

      <p className="mt-5 text-[15px] text-foreground">
        Rate im Monat: <span className="font-semibold tabular-nums">{euro(rate)}</span>
      </p>
      <div className="mt-3 grid grid-cols-2 gap-2" aria-live="polite">
        <div className="min-w-0 border border-border bg-background px-3 py-3 sm:px-4 sm:py-4">
          <Etikett>Kredit</Etikett>
          <p className="mt-1.5 text-[13px] text-muted-foreground sm:text-[14px]">Du zahlst zurück</p>
          <p className="text-[18px] font-semibold tabular-nums text-foreground sm:text-[24px]">{euro(zurueck)}</p>
          <p className="mt-2 text-[13px] text-muted-foreground sm:text-[14px]">Davon Zinsen</p>
          <p className="text-[18px] font-semibold tabular-nums text-loss sm:text-[24px]">{euro(zurueck - betrag)}</p>
          {zins === 0 ? (
            <a href={`#${H.nullProzent.id}`} className="mt-2 block text-[13px] leading-snug text-foreground underline underline-offset-[3px] hover:text-primary">
              Mit Bank dazwischen bleibt auch 0 % haram.
            </a>
          ) : (
            <p className="mt-2 text-[13px] leading-snug text-muted-foreground">Die Zinsen gehören der Bank.</p>
          )}
        </div>
        <div className="min-w-0 border border-foreground bg-background px-3 py-3 shadow-[inset_0_0_0_1px_hsl(var(--foreground))] sm:px-4 sm:py-4">
          <Etikett>Sparplan</Etikett>
          <p className="mt-1.5 text-[13px] text-muted-foreground sm:text-[14px]">Du zahlst ein</p>
          <p className="text-[18px] font-semibold tabular-nums text-foreground sm:text-[24px]">{euro(zurueck)}</p>
          <p className="mt-2 text-[13px] text-muted-foreground sm:text-[14px]">Wäre heute wert</p>
          <p className={`text-[18px] font-semibold tabular-nums sm:text-[24px] ${farbe === "loss" ? "text-loss" : "text-gain"}`}>{euro(erg ? erg.wert : 0)}</p>
          <p className="mt-2 text-[13px] leading-snug text-muted-foreground">Gehört dir, danach kaufst du bar.</p>
        </div>
      </div>

      {erg && (
        <p className="mt-4 text-[15px] leading-relaxed text-foreground">
          {erg.renditeJahr >= 0
            ? `Der Fonds legte in diesem Zeitraum rund ${(erg.renditeJahr * 100).toLocaleString("de-DE", { maximumFractionDigits: 1 })} % im Jahr zu. Ein ETF schwankt, es kann auch weniger werden.`
            : `Der Fonds verlor in diesem Zeitraum rund ${(-erg.renditeJahr * 100).toLocaleString("de-DE", { maximumFractionDigits: 1 })} % im Jahr. Ein ETF schwankt.`}
        </p>
      )}

      {erg && (
        <div className="mt-5 border border-border bg-background px-2 pb-2 pt-3 sm:px-3">
          <div className="flex flex-wrap gap-x-5 gap-y-1 px-1 text-[13px] text-muted-foreground" aria-hidden>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/70" /> Eingezahlt
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className={`h-2.5 w-2.5 rounded-full ${farbe === "gain" ? "bg-gain" : "bg-loss"}`} /> Wert im Depot
            </span>
          </div>
          <div className="mt-2 h-[180px] sm:h-[220px]" role="img" aria-label={`Eingezahlt ${euro(erg.eingezahlt)}, heute wert ${euro(erg.wert)}`}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={erg.kurve.map((p) => ({ ...p, wert: Math.round(p.wert) }))} margin={{ top: 6, right: 8, bottom: 0, left: 0 }}>
                <CartesianGrid stroke="hsl(var(--border))" vertical={false} />
                <XAxis
                  dataKey="x"
                  ticks={erg.kurve.filter((d) => d.x.endsWith("-01")).map((d) => d.x)}
                  interval={0}
                  tickFormatter={(x: string) => x.slice(0, 4)}
                  tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  width={56}
                  tickFormatter={(v: number) => Math.round(v).toLocaleString("de-DE")}
                  tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                  axisLine={false}
                  tickLine={false}
                  domain={[0, "auto"]}
                />
                <Tooltip formatter={(v: number, n: string) => [euro(v), n === "wert" ? "Wert im Depot" : "Eingezahlt"]} contentStyle={{ fontSize: 13, borderRadius: 4 }} />
                <Area type="monotone" dataKey="eingezahlt" stroke="hsl(var(--muted-foreground))" fill="hsl(var(--muted))" strokeWidth={1.5} isAnimationActive={false} />
                <Area type="monotone" dataKey="wert" stroke={`hsl(var(--${farbe}))`} fill={`hsl(var(--${farbe}-soft))`} fillOpacity={0.7} strokeWidth={2} isAnimationActive={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      <p className="mt-4 text-[14px] leading-relaxed text-muted-foreground">
        Zins vorab: Durchschnitt der Bundesbank für Privatkredite, {konsumzins.monat}. Monatskurse bis {kursStand}, ohne Depotkosten.
      </p>
    </div>
  );
};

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
      inLanguage: "de-DE",
      video: { "@id": `${URL_VOLL}#video` },
    },
    {
      "@type": "VideoObject",
      "@id": `${URL_VOLL}#video`,
      name: VIDEO.titel,
      description: "Elias zeigt, wie du als Muslim aus Schulden herauskommst.",
      thumbnailUrl: `${SITE}${VIDEO_BILD}`,
      uploadDate: VIDEO.hochgeladen,
      embedUrl: `https://www.youtube-nocookie.com/embed/${VIDEO.id}`,
      contentUrl: `https://www.youtube.com/watch?v=${VIDEO.id}`,
    },
    faqSchema(FRAGEN, URL_VOLL),
    brotkrumenSchema({ rubrik: "Bankkonto", rubrikZiel: GIRO, titel: TITEL, url: URL_VOLL, pfadName: "Blog" }),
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
          rubrik="Bankkonto"
          rubrikZiel={GIRO}
        />
      }
      inhalt={<Base44Inhalt eintraege={INHALT} immerKleben />}
      rechts={<Base44AufrufRechts {...SCHLUSS} logo={NR_EINS_LOGO} />}
      schluss={<Base44Schluss {...SCHLUSS} anbieter={NR_EINS.name} logo={NR_EINS_LOGO} />}
      fuss={<p className="max-w-[760px] text-[13px] leading-relaxed text-muted-foreground">{RECHTSHINWEIS}</p>}
    >
      {/* Antwort zuerst: Hauptwort wortgleich vorn, Name und Zahl aus den Daten, unter 300 Zeichen. */}
      <Fliesstext>
        <p data-antwort-zuerst="">
          Halal Kredit: Von einer Bank gibt es keinen, auch nicht mit 0 %. Erlaubt ist der Ratenkauf beim Verkäufer. Zum Sparen liegt {artikel(NR_EINS.name)} auf Platz{" "}
          {platzVon(NR_EINS.id)} von {giroAnzahl} Konten.
        </p>
        <p>
          Alle {giroAnzahl} Konten mit Kosten und Karten siehst du im <TL to={GIRO}>{ANKER_GIRO}</TL>.
        </p>
        <p>
          Das Auto ist kaputt, oder die Familie braucht eine größere Wohnung. Die Bank bietet dir einen Kredit an, das Autohaus sogar 0 %. Du suchst einen halal Kredit ohne Zinsen, den du als
          Muslim unterschreiben darfst.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            <li>
              <strong>Zinsen sind haram, darüber sind sich die Gelehrten einig.</strong> Jeder Kredit, der dem Geldgeber mehr zurückbringt, ist Zins, auch wenn es nur ein Cent ist.
            </li>
            <li>
              <strong>0 % ändert nichts, wenn eine Bank dazwischen ist.</strong> Dann bleibt es haram, egal was auf dem Schild steht.
            </li>
            <li>
              <strong>Erlaubt ist der Ratenkauf ohne Bank.</strong> Du kaufst direkt beim Verkäufer, und der Preis steht vor der Unterschrift fest.
            </li>
            <li>
              <strong>2025 kannte ein Gelehrter in Deutschland kein geprüftes Angebot.</strong> Weder für das Auto noch für das Haus. Frag bei jedem Anbieter nach dem Zertifikat einer anerkannten Stelle.
            </li>
            <li>
              <strong>Sparen kostet keinen Zins, der Dispo ist ein Kredit.</strong> Was du sonst an Zinsen zahlst, bleibt bei dir. Rutschst du ins Minus, laufen Zinsen. Welche Konten ohne Zinsen und ohne Dispo auskommen, siehst du unter{" "}
              <TL to={GIRO}>{ANKER_GIRO}</TL>.
            </li>
          </ul>
        </Fliesstext>
      </section>

      {/* Aufruf 1 (05-system Regel 15 a): Top 3 der Konten, führt zum Freebie. */}
      <Base44Aufruf erster form="top3" titel={`Meine Top 3 Konten aus ${giroAnzahl}`} knopfText="Zu meiner Top 3" ziel={TOP3_ZIEL_KONTO} logos={GIRO_LOGOS} stelle="text-frueh" />

      <section>
        <H2 id={H.haram.id}>{H.haram.text}</H2>
        <Fliesstext>
          <p>
            Ja, ein Kredit mit Zinsen ist haram. Erlaubt sind der Ratenkauf beim Verkäufer und das zinsfreie Darlehen unter Menschen. Am meisten bleibt dir beim Sparen, vorn liegt {artikel(NR_EINS.name)}{" "}
            (Platz {platzVon(NR_EINS.id)} von {giroAnzahl} Konten).
          </p>
          <p>Zinsen sind haram, darüber sind sich die Gelehrten einig. Jeder Kredit, der dem Geldgeber mehr zurückbringt, ist Zins, auch wenn es nur ein Cent ist.</p>
          <p>Entscheidend ist eine Frage: Bekommt jemand mehr Geld zurück, als er dir gegeben hat? Dann ist es Zins.</p>
          <p>Die Tabelle zeigt sieben Wege zu Auto oder Wohnung und wie jeder eingeordnet wird.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Weg"
            kompakt
            beschriftung="Sieben Wege zu Auto oder Wohnung mit Einordnung, Grund und dem, was du tust"
            spalten={["Einordnung", "Warum", "Was du tust"]}
            zeilen={WEGE.map((a) => ({
              schluessel: a.weg,
              merkmal: (
                <a href={`#${a.ziel}`} className="block hover:text-primary">
                  {a.weg}
                </a>
              ),
              werte: [a.marke, a.warum, a.tun],
            }))}
          />
        </div>
      </section>

      {/* Aufruf 2: Selbsttest, führt zum Check der Konten. */}
      <Base44Aufruf form="match" art="konto" titel={selbsttestTitel("konto", giroAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL_KONTO} stelle="text-kurz" />

      <section>
        <H2 id={H.warum.id}>{H.warum.text}</H2>
        <Fliesstext>
          <p>Bei einem Kredit gibt dir die Bank Geld und bekommt mehr Geld zurück. Dieses Mehr ist Zins. Ein Zinskredit ist ein Riba-Vertrag.</p>
        </Fliesstext>
        <Geldbild />
        <Fliesstext>
          <p>Eine Grenze nach unten gibt es nicht, auch ein Cent ist haram. Und Zinsen sind die einzige Sünde, für die Allah im Koran einen Krieg erklärt.</p>
          <p>
            <strong>Ein Kredit ist Geld gegen mehr Geld. Daran ändert kein Name etwas.</strong>
          </p>
          <p>Auch ein Dispo ist ein Kredit: Rutscht dein Konto ins Minus, zahlst du der Bank Zinsen. Darum fängt Sparen bei einem Konto ohne Dispo an.</p>
          <p>
            Wie das Verbot begründet wird, steht unter <TL to="/blog/zinsen-im-islam">{beitragName("/blog/zinsen-im-islam")}</TL>
          </p>
        </Fliesstext>

        <H2 id={H.nullProzent.id}>{H.nullProzent.text}</H2>
        <Fliesstext>
          <p>
            Nicht, wenn eine Bank dazwischen ist. Das Autohaus schreibt 0 % drauf, bezahlt wird aber oft über eine Bank: Sie überweist dem Händler den Preis, und du zahlst ihr in Raten zurück. Dann ist es
            ein Kredit, und der bleibt haram.
          </p>
          <p>
            Zahlst du ohne Bank direkt beim Verkäufer in Raten, ist das ein Kauf. Mehr dazu steht unter <TL to="/blog/ratenzahlung-haram">{beitragName("/blog/ratenzahlung-haram")}</TL>.
          </p>
          <p>Der Händler kann dafür von der Bank eine Provision bekommen. Ob die Bank ihren Aufschlag als Prozent oder als festen Betrag nimmt, ändert nichts.</p>
          <p>
            Auch „Halal Finanzierung“ auf dem Schild sagt allein nichts. Das Wort halal ist in Deutschland nicht geschützt, und ein Händler kann es draufschreiben, obwohl es Zins bleibt.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.ohneZinsen.id}>{H.ohneZinsen.text}</H2>
        <Fliesstext>
          <p>
            Von einer Bank nicht. Unter Menschen geht ein zinsfreies Darlehen: Es steckt kein Zins drin, wenn genau der Betrag zurückkommt, den du geliehen hast. So wie gegeben, so bekommen.
          </p>
          <p>Leihst du dir Geld bei Familie oder Freunden, nimmt der Geldgeber bis zur Rückzahlung kein Geschenk von dir an. Sonst wird aus der Hilfe ein Vorteil für ihn.</p>
          <p>Ein islamischer Kredit von einer Bank kann darum kein Darlehen sein. Möglich ist ein Kauf. Wie das geht, steht weiter unten bei Murabaha.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.ratenkauf.id}>{H.ratenkauf.text}</H2>
        <Fliesstext>
          <p>Ja, wenn du direkt beim Verkäufer kaufst und der Preis vor der Unterschrift feststeht. Ohne Bank ist es Handel, mit Bank dazwischen wird es haram.</p>
          <p>Kaufst du direkt beim Verkäufer in Raten, ist das ein Kauf zwischen zwei Personen. Er darf dafür einen höheren Preis verlangen als bei Barzahlung.</p>
          <p>
            <strong>Ein Beispiel.</strong> Das Auto kostet bar {euro(BEISPIEL_BAR)}, in Raten {euro(BEISPIEL_RATEN)}. Du wählst vor der Unterschrift, danach steht der Preis fest.
          </p>
          <p>
            <strong>Kein Aufschlag bei Verspätung.</strong> Zahlst du später, kommt nichts dazu. Eine Gebühr fürs Zuspätkommen wäre Zins.
          </p>
          <p>Viele Händler machen das nicht, weil ihnen dann das Geld fehlt. Fragen lohnt sich trotzdem.</p>
          <p>
            <TL to="/blog/ratenzahlung-haram">{beitragName("/blog/ratenzahlung-haram")}</TL>. Dort geht es auch um Klarna und PayPal.
          </p>
        </Fliesstext>

        <H2 id={H.rechner.id}>{H.rechner.text}</H2>
        <Fliesstext>
          <p>
            Gib den Preis ein. Links steht, was ein Kredit zum Durchschnittszins kostet. Rechts, was dieselbe Rate als Sparplan in {PLATZ1.name} gebracht hätte.
          </p>
          <p>Das ist ein zertifizierter Halal ETF, also ein Fonds, der viele Firmen auf einmal kauft.</p>
        </Fliesstext>
        <Rechner />
        <Fliesstext>
          <p>
            Läuft bei dir schon ein Kredit? Der <TL to="/kreditkostenrechner">Kreditkostenrechner</TL> nimmt deinen eigenen Zins und deine Laufzeit und zeigt, was dich der Kredit bis zur letzten Rate
            kostet.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.sparen.id}>{H.sparen.text}</H2>
        <Fliesstext>
          <p>Du sparst die Rate, die du sonst der Bank zahlen würdest, und kaufst später bar.</p>
          <p>Dieser Weg macht am wenigsten Spaß und bringt am meisten. Du brauchst keinen Vertrag, den jemand prüfen muss, und die Zinsen bleiben bei dir.</p>
          <p>Gibt es keine halale Möglichkeit, verzichten wir lieber, als Zinsen zu nehmen. Das fällt schwer, wenn alle um dich herum finanzieren.</p>
          <p>Leg jeden Monat die Rate, die du sonst der Bank zahlen würdest, auf ein Girokonto ohne Zinsen oder in einen Sparplan. So bezahlst du später Auto oder Möbel bar.</p>
          <p>
            Für den Sparplan liegt in unserem Vergleich {DEPOT_EINS.anbieter.name} auf Platz {DEPOT_EINS.platz} von {depotAnzahl} Depots. Alle siehst du unter{" "}
            <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.murabaha.id}>{H.murabaha.text}</H2>
        <Fliesstext>
          <p>Bei einem Kauf über die Bank (Murabaha) leiht dir die Bank kein Geld, sie kauft die Sache selbst. Danach verkauft sie dir das Auto mit einem Aufschlag, den du kennst, und du zahlst in Raten.</p>
          <p>
            Wie Murabaha beim Haus aussieht und unter welchen Bedingungen es gilt, steht unter <TL to="/blog/haus-kaufen-ohne-zinsen">{beitragName("/blog/haus-kaufen-ohne-zinsen")}</TL>.
          </p>
          <p>
            <strong>Die Bank wird Eigentümerin.</strong> Sie kauft das Auto ganz, bevor sie es dir verkauft.
          </p>
          <p>
            <strong>Die Bank haftet für Mängel.</strong> Ist etwas mit dem Auto, gehst du zur Bank und nicht zum Händler.
          </p>
          <p>
            <strong>Die Schuld wächst nicht.</strong> Zahlst du zu spät, kommt nichts dazu.
          </p>
          <p>
            <strong>Der einfachste Test: Wer haftet für einen Mangel? Ist es nicht die Bank, war sie nur Geldgeber.</strong>
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.erkennen.id}>{H.erkennen.text}</H2>
        <Fliesstext>
          <p>Stell dir bei jedem Angebot vier Fragen.</p>
          <ul>
            <li>
              <strong>Wer gibt das Geld?</strong> Überweist eine Bank dem Händler den Preis und du zahlst ihr in Raten zurück, ist es ein Kredit. Kaufst du direkt beim Verkäufer, ist es ein Kauf.
            </li>
            <li>
              <strong>Was kommt zurück?</strong> Bekommt der Geldgeber mehr, als er gegeben hat, ist es Zins. Mit einer Bank dazwischen gilt das auch bei 0 %.
            </li>
            <li>
              <strong>Was passiert bei Verspätung?</strong> Wächst die Schuld, ist es Zins. Beim Ratenkauf zu festem Preis kommt nichts dazu.
            </li>
            <li>
              <strong>Wer haftet für einen Mangel?</strong> Bei Murabaha die Bank. Ist sie es nicht, war sie nur Geldgeber.
            </li>
          </ul>
          <p>Auf das Schild kommt es nicht an: Das Wort halal ist in Deutschland nicht geschützt. Frag nach dem Zertifikat einer anerkannten Stelle.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.islamisch.id}>{H.islamisch.text}</H2>
        <Fliesstext>
          <p>Auch eine Bank, die sich islamisch nennt, darf dir kein Geld gegen mehr Geld leihen. Möglich ist ein Kauf mit offenem Aufschlag wie bei Murabaha.</p>
          <p>Murabaha ist einer der Verträge des islamischen Finanzwesens, auf Englisch Islamic Banking.</p>
          <p>Ein Gelehrter sagte im September 2025, die Baufinanzierung einer Bank, die sich islamisch nennt, sei keine halale Lösung. Einen Namen nannte er nicht.</p>
          <p>
            In Deutschland nennt sich die KT Bank in Frankfurt selbst islamisch. Was sie über sich schreibt und was ihr Konto kostet, steht unter{" "}
            <TL to="/blog/islamische-bank-deutschland">{beitragName("/blog/islamische-bank-deutschland")}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.deutschland.id}>{H.deutschland.text}</H2>
        <Fliesstext>
          <p>
            <strong>Auto.</strong> Ende 2025 kannte ein Gelehrter in Deutschland kein Unternehmen, das Autos halal finanziert. Einen geprüften Halal-Bank-Kredit kannte er also nicht.
          </p>
          <p>Manche Anbieter nennen es islamkonforme Finanzierung. Frag nach dem Zertifikat einer anerkannten Stelle, hinter der vertrauenswürdige Gelehrte stehen, und fehlt es, lass die Finger davon.</p>
          <p>
            Die Wege zum Auto stehen unter <TL to="/blog/auto-kaufen-ohne-zinsen">{beitragName("/blog/auto-kaufen-ohne-zinsen")}</TL>, zum Leasing unter <TL to="/blog/ist-leasing-haram">{beitragName("/blog/ist-leasing-haram")}</TL>.
          </p>
          <p>Die KT Bank bietet laut eigener Seite eine Fahrzeugfinanzierung an. Was sie dazu schreibt und welche zwei Fragen du ihr stellst, steht in der Anleitung zum Autokauf, die oben verlinkt ist.</p>
          <p>
            <strong>Haus.</strong> Eine halale Baufinanzierung bei einer Bank gab es im September 2025 nicht.
          </p>
          <p>
            Ein Weg, den Gelehrte beschreiben, ist ein echter gemeinsamer Kauf mit einem Partner, bei dem du Anteil für Anteil übernimmst. Mehr dazu in{" "}
            <TL to="/blog/haus-kaufen-ohne-zinsen">{beitragName("/blog/haus-kaufen-ohne-zinsen")}</TL>.
          </p>
          <p>
            <strong>Miete ist keine Schande.</strong> Wohnst du dein Leben lang zur Miete, bist du als Muslim deshalb nicht arm dran.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.notlage.id}>{H.notlage.text}</H2>
        <Fliesstext>
          <p>
            Der Kredit bleibt haram. Beim Haus kennen Gelehrte eine Ausnahme für echte Not, etwa für eine Familie, der die Wohnung gekündigt wurde und die keine neue findet.
          </p>
          <p>Ob du in einer bist, entscheidet ein Gelehrter. Darüber sind Gelehrte nicht einig.</p>
          <p>Du gehst zu einem Gelehrten, der sich damit auskennt, und schilderst ihm alles.</p>
          <p>Ein Wunsch reicht nicht: „Ich hätte gern ein Haus“ ist keine Notlage. Im bekannten Fall war die Auflage: so schnell wie möglich abzahlen.</p>
          <p>
            <strong>Die Ausnahme macht den Zins nicht halal. Sie ist ein Notausgang für den Einzelfall.</strong>
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.schon.id}>{H.schon.text}</H2>
        <Fliesstext>
          <p>
            Nimm keinen neuen dazu, und sprich mit einem Gelehrten über deinen Weg raus. Jeder Euro, den du früher zurückzahlst, spart dir Zinsen. Was dich dein Kredit kostet, rechnet der{" "}
            <TL to="/kreditkostenrechner">Kreditkostenrechner</TL> aus.
          </p>
          <p>
            Wie du aus dem Minus am Konto kommst, steht unter <TL to="/blog/dispo-und-schulden">{beitragName("/blog/dispo-und-schulden")}</TL>. Wie du aus Schulden rauskommst, zeige ich dir im Video.
          </p>
        </Fliesstext>
        <Video id={VIDEO.id} titel={VIDEO.titel} bild={VIDEO_BILD} />
      </section>

      <section>
        <H2 id={H.konto.id}>{H.konto.text}</H2>
        <Fliesstext>
          <p>
            {giroOhneZinsen} von {giroAnzahl} Konten in unserem Vergleich nutzt du laut Anbieter ohne Zinsen auf dem Guthaben. Bei {giroOhneDispo} wird dir nach der Eröffnung kein Dispo eingeräumt.
          </p>
          <p>
            Leg die Rate, die du sonst der Bank zahlen würdest, auf ein Konto ohne Dispo und ohne Zinsen. So kommt das Geld für Auto oder Hochzeit zusammen, und du schuldest niemandem etwas.
          </p>
          <p>
            Im Beispiel von oben wollte die Bank {euro(BEISPIEL_RATE)} im Monat. Legst du sie stattdessen zur Seite, hast du nach fünf Jahren rund {euro(BEISPIEL_ZURUECK)} und hast keinen Cent Zinsen gezahlt.
          </p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Konto"
            kompakt
            beschriftung={`Die drei vorderen Konten aus dem Girokonto-Vergleich mit Platz, Kontoführung und Zinsen auf dem Guthaben laut Anbieter`}
            spalten={["Platz", "Kontoführung", "Zinsen laut Anbieter"]}
            zeilen={KONTEN_ZEILEN.map((k) => ({
              schluessel: k.id,
              merkmal: k.name,
              werte: [`${k.platz} von ${giroAnzahl}`, k.kosten, k.zins],
            }))}
          />
        </div>
        <Fliesstext>
          <p>
            {NR_EINS_GRATIS ? `Die ${NR_EINS.name} kostet 0 € im Monat, ohne Bedingung. ` : ""}
            Alle Konten und ihre Preise siehst du im <TL to={GIRO}>{ANKER_GIRO}</TL>.
          </p>
          <p>
            Wie du dein Konto in zehn Minuten umstellst, steht unter <TL to="/blog/girokonto-ohne-zinsen">{beitragName("/blog/girokonto-ohne-zinsen")}</TL>.
          </p>
        </Fliesstext>
      </section>

      {/* Aufruf 3: Platz 1 des Girokonto-Vergleichs, direkt zum Partner. Danach kein Aufruf mehr (05-system Regel 15 c). */}
      <Base44Aufruf
        form="eins"
        titel={`Platz 1 von ${giroAnzahl} Konten: ${NR_EINS.name}`}
        satz={NR_EINS_ZINS ? `Laut Anbieter: ${NR_EINS_ZINS}` : undefined}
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

export default HalalKreditOhneZinsen;
