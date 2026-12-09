import { useState } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import Seo from "@/components/Seo";
import { kursStand } from "@/lib/kurse";
import { PLATZ1, polster, zahlAus } from "@/lib/polster";
import { BIO, Etikett, euro, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, Tauschbild, Video, videoClips, YOUTUBE } from "@/components/blog/bausteine";
import { Fliesstext, FragenOffen, H2, H3, MATCH_ZIEL, RuhigeTabelle, TOP3_ZIEL, brotkrumenSchema, faqSchema, topDrei, type Frage, Quellen, quellenZitate } from "@/components/blog/bausteine2";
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
import { KAPITEL_LEASING, VIDEO_LEASING } from "@/data/blogVideos";
import { rechnung } from "@/data/autoAboCheck";
import { depotAnzahl } from "@/data/depotRatgeber";
import { TITELBILD_F_JPG } from "@/data/titelbilder";
import { beitragName } from "@/data/wissenBeitraege";
import { quellenVon } from "@/data/beitragQuellen";

const QUELLEN_LISTE = quellenVon("ist-leasing-haram");

/**
 * /blog/ist-leasing-haram, Umbau in die Form „Wissensbeitrag und Erklärer“ im neuen Design (SEO107 Nacht, 06.12.2026, Helfer W1, Zeile L08 der Bauliste,
 * Blatt 05-system.md Abschnitt 3.4 und 4): Hauptwort „ist leasing haram“ (110 Suchen im Monat, Semrush) wortgleich vorn in Title, H1 und erstem Satz,
 * Antwort zuerst, die Frage der Zeile als H2, drei Aufrufe (Top 3, Selbsttest, Platz 1 der Depots), Karte rechts, Schluss. Gleiche Datei, gleicher
 * Export, gleiche Adresse; `IONIQ` und `polster` bleiben als Export, weil andere Seiten sie lesen. Es gibt keinen Leasing-Partner; die Aufrufe führen zum
 * Depot-Vergleich (aufruf_ziel der Zeile: Verweis /vergleich/depot), weil die Rate dort angelegt wird.
 * Religiöse Aussagen sind die des alten Beitrags in der Sache gleich, jede mit ihrer Quelle (docs/blog/pruefer-seo106/ist-leasing-haram.txt.belege.md,
 * Positionsdatei ~/hourani/positionen/mietvertrag-leasing.md); neu ist keine. Notiz: Vault data/seo/nacht-2026-12-06/bau-w1.md.
 */

const PFAD = "/blog/ist-leasing-haram";
const URL_VOLL = `${SITE}${PFAD}`;
const DEPOT = "/vergleich/depot";
const ETF_SPARPLAN = "/vergleich/etf-sparplan";
const VEROEFFENTLICHT = { text: "16.08.2026", iso: "2026-08-16T09:00:00+02:00" };
const AKTUALISIERT = { text: "09.12.2026", iso: "2026-12-09T09:00:00+01:00" };
const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

/**
 * H1: Hauptwort vorn, danach die gemessene Fassung (titel.tsv, Entscheid „zurück zur Fassung mit der besten Klickrate“: 10 Klicks bei 219 Einblendungen, 4,6 %),
 * mit Jahr in der H1 (05-system Regel 4, Muslim-Thema: Jahr nur in der H1).
 */
export const TITEL = "Ist Leasing haram? Wann es 2026 halal ist: 5 Punkte";
/**
 * Title-Tag: die gemessene Live-Fassung (titel.tsv, 4,6 % Klickrate) mit einem Wort mehr (SEO117 Runde 4, Funnel-Landkarte Rang 19): „Leasing“ statt „es“ bringt
 * „leasing halal“ (70, KD 6) wortgleich in den Title, der Haken „5 Punkte“ bleibt, 51 Zeichen. „halal leasing“ (70, KD 7) steht als Google-Frage in der FAQ.
 * Vorher „Ist Leasing haram? Wann es halal ist: 5 Punkte“.
 */
export const TITLE_TAG = "Ist Leasing haram? Wann Leasing halal ist: 5 Punkte";
export const META =
  "Ist Leasing haram? Fast immer ja, wegen einer Klausel, und auch Leasing ohne Zinsen ist nicht automatisch halal: Mit 5 Punkten prüfst du deinen Vertrag.";

const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  warum: { id: "warum", text: "Ist Leasing haram?" },
  punkte: { id: "fuenf-punkte", text: "Woran erkennst du, ob ein Leasingvertrag halal ist?" },
  ohneZins: { id: "leasing-ohne-zinsen", text: "Ist Leasing ohne Zinsen halal?" },
  wege: { id: "wege-zum-auto", text: "Welche Wege zum Auto gibt es?" },
  abo: { id: "auto-abo", text: "Ist ein Auto-Abo halal?" },
  kosten: { id: "kosten", text: "Was kostet ein Auto-Abo im Vergleich zu Leasing?" },
  restwert: { id: "restwert", text: "Was ist mit Restwert, Kauf am Ende und Ballonfinanzierung?" },
  ohneLeasing: { id: "ohne-leasing", text: "Wie kommst du ohne Leasing an ein Auto?" },
  rechner: { id: "rechner", text: "Leasingrate oder Depot: Was wäre aus deiner Rate geworden?" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zu Leasing im Islam" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.warum.id, titel: H.warum.text },
  { id: H.punkte.id, titel: H.punkte.text },
  { id: H.ohneZins.id, titel: H.ohneZins.text },
  { id: H.wege.id, titel: H.wege.text },
  { id: H.abo.id, titel: H.abo.text },
  { id: H.kosten.id, titel: H.kosten.text, tief: true },
  { id: H.restwert.id, titel: H.restwert.text },
  { id: H.ohneLeasing.id, titel: H.ohneLeasing.text },
  { id: H.rechner.id, titel: H.rechner.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

/* ------------------------------------------------------------------ */
/* Daten                                                               */
/* ------------------------------------------------------------------ */

type Ton = "gruen" | "rot";

/** Fünf Wege zum Auto, Einordnung wie in den Abschnitten unten (STATION-BEITRAG.md SEO48-04). `ziel` ist die Überschrift des Abschnitts. */
const WEGE: { weg: string; marke: string; ton: Ton; besonders: string; zahlst: string; haken: string; passt: string; ende: string; ziel: string }[] = [
  {
    weg: "Auto-Abo",
    marke: "geht mit Prüfung",
    ton: "gruen",
    besonders: "Die halal Form des Leasings",
    zahlst: "Eine Rate, Versicherung, Steuer und Wartung sind drin",
    haken: "Die Rate ist höher als beim Leasing",
    passt: "Wer neu fahren und nichts selbst regeln will",
    ende: "Das Auto geht zurück",
    ziel: H.abo.id,
  },
  {
    weg: "Gebraucht bar kaufen",
    marke: "klar erlaubt",
    ton: "gruen",
    besonders: "Keine Rate, kein Vertrag mit Haken",
    zahlst: "Einmal den Kaufpreis",
    haken: "Du brauchst den ganzen Preis auf einmal",
    passt: "Wer gespart hat und lange fährt",
    ende: "Das Auto gehört dir",
    ziel: H.ohneLeasing.id,
  },
  {
    weg: "Ratenkauf beim Händler",
    marke: "geht mit Prüfung",
    ton: "gruen",
    besonders: "Fester Preis, keine Bank dazwischen",
    zahlst: "Feste Raten, der Preis steht vorher fest",
    haken: "Der Preis ist höher als bar",
    passt: "Wer nicht alles auf einmal zahlen kann",
    ende: "Das Auto gehört dir",
    ziel: H.ohneLeasing.id,
  },
  {
    weg: "Leasing vom Autohaus",
    marke: "fällt weg",
    ton: "rot",
    besonders: "Kleine Rate, neues Auto",
    zahlst: "Rate, dazu Versicherung, Steuer und Wartung",
    haken: "Du haftest für ein fremdes Auto",
    passt: "Nur im Einzelfall, mit einem Gelehrten klären",
    ende: "Das Auto geht zurück",
    ziel: H.warum.id,
  },
  {
    weg: "Autokredit oder Ballonrate",
    marke: "fällt weg",
    ton: "rot",
    besonders: "Kleine Raten über eine Bank",
    zahlst: "Raten an die Bank, oft eine große Schlussrate",
    haken: "Ein Kredit mit Zins bei einer Bank",
    passt: "Keinen, der halal bleiben will",
    ende: "Das Auto gehört dir",
    ziel: H.restwert.id,
  },
];
const GEHT = WEGE.filter((w) => w.ton === "gruen").length;

/** Die fünf Punkte im Vertrag, Reihenfolge nach Gewicht (Haftung ist der Hauptpunkt). */
const PUNKTE: { punkt: string; gut: string; schlecht: string }[] = [
  {
    punkt: "1. Totalschaden oder Diebstahl",
    gut: "Ist das Auto weg, endet deine Rate. Den Schaden trägt der Eigentümer.",
    schlecht: "Du zahlst weiter, obwohl es das Auto nicht mehr gibt.",
  },
  {
    punkt: "2. Versicherung, Steuer, Wartung",
    gut: "Zahlt der Anbieter. Er darf die Kosten in die Rate einrechnen.",
    schlecht: "Du musst sie selbst abschließen und zahlen, oft mit Pflicht zur Vollkasko.",
  },
  {
    punkt: "3. Zu spät gezahlt",
    gut: "Keine Klausel, die den Betrag wegen Verzug erhöht.",
    schlecht: "Verzugszinsen oder ein Aufschlag, der mit der Zeit wächst.",
  },
  {
    punkt: "4. Kauf am Ende",
    gut: "Du gibst das Auto zurück.",
    schlecht: "Das Auto wird über eine Bank finanziert, du zahlst Raten und eine Schlussrate.",
  },
  {
    punkt: "5. Nach der Rückgabe",
    gut: "Keine Nachzahlung für Wertverlust oder Restwert.",
    schlecht: "Ist das Auto weniger wert als geplant, sollst du die Differenz zahlen.",
  },
];

/** Raten des Hyundai IONIQ 5 (63 kWh), gelesen aus dem Auto-Abo-Check (src/data/autoAboCheck.ts, `rechnung`), abgerufen 05.11.2026, nie von Hand getippt. */
const ABO_POSTEN = rechnung.wege[0].posten;
const LEASING_POSTEN = rechnung.wege[1].posten;
const jahresSumme = (posten: { betrag: number }[]) => posten.reduce((s, p) => s + p.betrag, 0);
export const IONIQ = { abo: ABO_POSTEN[0].betrag / 12, leasing: LEASING_POSTEN[0].betrag / 12, anzahlung: LEASING_POSTEN[1].betrag * 4 };
/** Wie viel das Abo im Jahr weniger kostet als Leasing, gerundet auf 10 €, gleiche Rechnung wie der Fazit-Satz des Auto-Abo-Checks. */
const ABO_GUENSTIGER = Math.round((jahresSumme(LEASING_POSTEN) - jahresSumme(ABO_POSTEN)) / 10) * 10;
export { polster };

const nr1 = topDrei()[0];
const NR_EINS = nr1.anbieter;
const NR_EINS_LOGO = { id: NR_EINS.id, name: NR_EINS.name, domain: NR_EINS.domain };
const NR_EINS_ETFS = String(NR_EINS.werte.halalEtfsFonds ?? "");

const SCHLUSS = {
  titel: "Statt Leasing: spar dein Auto im Depot an, ohne Zinsen aufs Guthaben",
  knopfText: "Ich möchte starten",
  ziel: NR_EINS.link!,
  partner: true,
};

const VIDEO = VIDEO_LEASING;
const KAPITEL = KAPITEL_LEASING;

/** Die Zahl im Rechner-Abschnitt: 300 € Rate, 36 Monate, keine Anzahlung, gerechnet aus den Kursen (polster), nie von Hand. */
const BEISPIEL = { rate: 300, monate: 36 };
const beispielWert = () => {
  const erg = polster(BEISPIEL.rate, BEISPIEL.monate, 0);
  return erg ? euro(Math.round(erg.wert / 100) * 100) : null;
};

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

/** FAQ: die Fragen des alten Beitrags, die Antwort steht in den ersten ein bis zwei Sätzen. */
export const FRAGEN: Frage[] = [
  {
    frage: "Ist Auto-Leasing haram?",
    antwort: [
      "Fast immer ja, so wie Autohäuser in Deutschland es anbieten.",
      "Leasing ist Miete und damit erlaubt, aber die Verträge schieben die Haftung auf dich. Damit wird der Vertrag ungültig.",
    ],
  },
  {
    frage: "Ist Leasing ohne Zinsen halal?",
    antwort: [
      "Nicht automatisch. Beim reinen Leasing ist der Zins gar nicht das große Problem.",
      "Es zählt, wer für das Auto haftet und wer Versicherung, Steuer und Wartung zahlt.",
    ],
  },
  {
    frage: "Ist ein Auto-Abo halal?",
    antwort: [
      "Vom Aufbau her ja: Der Anbieter zahlt Versicherung, Steuer und Wartung, du die Rate und den Sprit.",
      "Nicht jedes Auto-Abo ist automatisch halal, lies nach, wer bei einem Schaden zahlt.",
    ],
  },
  {
    // SEO117 R4: Frage wortgleich aus Googles „Ähnliche Fragen“ (Funnel-Landkarte Abschnitt 4), „halal leasing“ (70). Fundstellen: Hourani Ep. 20, 00:43:25
    // („Es gibt dieses islamische Leasing-Modell schon. Das nennt sich Auto-Abo.“) und 00:46:26 („ich kann nicht sagen, dass alle Autoabos … halal sind“).
    frage: "Gibt es in Deutschland Halal-Leasing?",
    antwort: [
      // SEO117 R4 Prüfung: zweiter Satz nicht mehr wortgleich mit „Ist ein Auto-Abo halal?“, nah an 00:46:26 („weil ich nicht alle Verträge geprüft habe“) und 00:46:44 („die gibt es oft“).
      "Ja. Das islamische Leasing-Modell heißt nach einem Gelehrten Auto-Abo, und das gibt es oft. Der Anbieter zahlt alles rund ums Auto, du nur die Rate und den Sprit.",
      "Er hat nicht jeden Vertrag gelesen. Schau darum bei deinem Abo nach, wer bei einem Schaden zahlt.",
    ],
  },
  {
    frage: "Wie viel teurer ist ein Auto-Abo als Leasing?",
    antwort: [
      "Die Rate ist deutlich höher, weil Versicherung, Steuer und Wartung schon drin sind.",
      `Rechnest du diese Kosten und die Anzahlung beim Leasing dazu, kostet das Abo im Beispiel im Jahr rund ${euro(ABO_GUENSTIGER)} weniger (Stand 05.11.2026).`,
    ],
  },
  {
    frage: "Ist Leasing für Selbstständige und Firmen erlaubt?",
    antwort: [
      "Für Gewerbetreibende kann es je nach Lage eine Möglichkeit geben.",
      "Das klärst du aber nur mit einem qualifizierten Gelehrten, der deine Situation und deinen Vertrag kennt.",
      // SEO118 R10 B5 (bauliste-runde10.md): Weg in den Geschäftskonto-Vergleich (bisher 2 Beitrags-Links), Linktext gleich Seitenname (ANKER_VERGLEICH).
      <>
        Das Geld deiner Firma liegt am besten auf einem Geschäftskonto ohne Zinsen: <TL to="/vergleich/geschaeftskonto">{ANKER_VERGLEICH["/vergleich/geschaeftskonto"]}</TL>.
      </>,
    ],
  },
  {
    frage: "Darf der Leasinggeber am Ende eine Nachzahlung verlangen?",
    antwort: [
      "Nein. Nach dem Ende des Vertrags darf er keine Summe mehr für Wertverlust oder Restwert verlangen, denn das Auto ist sein Eigentum.",
    ],
  },
  {
    frage: "Die Leasingfirma hat das Auto auf Kredit gekauft. Ist das mein Problem?",
    antwort: [
      "Beim reinen Leasing nicht. Wie der Leasinggeber sein Auto finanziert, ist sein Vertrag, nicht deiner.",
      "Das gilt nicht für Leasing mit Kauf am Ende.",
    ],
  },
  {
    frage: "Ich habe schon einen Leasingvertrag. Was jetzt?",
    antwort: [
      "Geh die fünf Punkte in deinem Vertrag durch und frag, ob du das Auto früher zurückgeben kannst.",
      "Was das für dich heißt, klärst du mit einem Gelehrten, dem du vertraust.",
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
      video: { "@id": `${URL_VOLL}#video` },
    },
    {
      "@type": "VideoObject",
      "@id": `${URL_VOLL}#video`,
      name: VIDEO.titel,
      description: "Elias erklärt in unter zehn Minuten, wann Leasing als Muslim geht und warum das Auto-Abo die Alternative ist.",
      duration: "PT9M11S",
      hasPart: videoClips(VIDEO.id, KAPITEL, VIDEO.dauer),
      thumbnailUrl: `${SITE}${VIDEO.bild}`,
      uploadDate: VIDEO.hochgeladen,
      embedUrl: `https://www.youtube-nocookie.com/embed/${VIDEO.id}`,
      contentUrl: `https://www.youtube.com/watch?v=${VIDEO.id}`,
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
      knowsAbout: ["Halal Investieren", "Islamic Finance", "Leasing", "Auto-Abo"],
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
/* Rechner „Leasingrate oder Depot“                                    */
/* ------------------------------------------------------------------ */

const LAUFZEITEN = [24, 36, 48];

const Feld = ({ id, titel, wert, setzen }: { id: string; titel: string; wert: string; setzen: (s: string) => void }) => (
  <div>
    <label htmlFor={id} className="block">
      <Etikett>{titel}</Etikett>
    </label>
    <div className="mt-1.5 flex items-center border border-border bg-background focus-within:border-foreground">
      <input
        id={id}
        inputMode="decimal"
        value={wert}
        onChange={(x) => setzen(x.target.value.replace(/[^\d.,]/g, ""))}
        className="w-full bg-transparent px-3 py-2.5 text-[16px] tabular-nums text-foreground outline-none"
      />
      <span className="pr-3 text-[16px] text-muted-foreground">€</span>
    </div>
  </div>
);

const Rechner = () => {
  const [rateText, setRateText] = useState("300");
  const [sonderText, setSonderText] = useState("0");
  const [monate, setMonate] = useState(36);
  const rate = zahlAus(rateText);
  const sonder = zahlAus(sonderText);
  const erg = polster(rate, monate, sonder);
  const gezahlt = sonder + rate * monate;
  const schalter = (an: boolean) =>
    `min-h-[44px] flex-1 px-3 py-2.5 text-[15px] font-semibold transition-colors ${an ? "bg-foreground text-background" : "bg-background text-foreground hover:bg-muted"}`;
  const farbe = erg && erg.wert < erg.eingezahlt ? "loss" : "gain";
  return (
    <div className="mt-6 border border-border bg-card p-4 md:p-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <Feld id="leasing-rate" titel="Rate im Monat" wert={rateText} setzen={setRateText} />
        <Feld id="leasing-sonder" titel="Anzahlung" wert={sonderText} setzen={setSonderText} />
      </div>
      <Etikett className="mt-4">Laufzeit</Etikett>
      <div className="mt-1.5 flex border border-border" role="group" aria-label="Laufzeit in Monaten">
        {LAUFZEITEN.map((m, i) => (
          <button key={m} type="button" aria-pressed={monate === m} onClick={() => setMonate(m)} className={`${i ? "border-l border-border " : ""}${schalter(monate === m)}`}>
            {m} Monate
          </button>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2" aria-live="polite">
        <div className="min-w-0 border border-border bg-background px-3 py-3 sm:px-4 sm:py-4">
          <Etikett>Leasing</Etikett>
          <p className="mt-1.5 text-[13px] text-muted-foreground sm:text-[14px]">Du zahlst</p>
          <p className="text-[18px] font-semibold tabular-nums text-foreground sm:text-[24px]">{euro(gezahlt)}</p>
          <p className="mt-2 text-[13px] text-muted-foreground sm:text-[14px]">Am Ende gehört dir</p>
          <p className="text-[18px] font-semibold tabular-nums text-loss sm:text-[24px]">0 €</p>
          <p className="mt-2 text-[13px] leading-snug text-muted-foreground">Das Auto geht zurück. Versicherung, Steuer und Wartung kommen oben drauf.</p>
        </div>
        <div className="min-w-0 border border-foreground bg-background px-3 py-3 shadow-[inset_0_0_0_1px_hsl(var(--foreground))] sm:px-4 sm:py-4">
          <Etikett>Im Depot gespart</Etikett>
          <p className="mt-1.5 text-[13px] text-muted-foreground sm:text-[14px]">Du zahlst ein</p>
          <p className="text-[18px] font-semibold tabular-nums text-foreground sm:text-[24px]">{euro(gezahlt)}</p>
          <p className="mt-2 text-[13px] text-muted-foreground sm:text-[14px]">Heute wert</p>
          <p className={`text-[18px] font-semibold tabular-nums sm:text-[24px] ${farbe === "loss" ? "text-loss" : "text-gain"}`}>{erg ? euro(erg.wert) : "keine Angabe"}</p>
          <p className="mt-2 text-[13px] leading-snug text-muted-foreground">Gestartet vor {monate / 12} Jahren, das Geld gehört dir.</p>
        </div>
      </div>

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
                  width={50}
                  tickFormatter={(v: number) => (v >= 10_000 ? `${Math.round(v / 1000)} Tsd.` : Math.round(v).toLocaleString("de-DE"))}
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

      <p className="mt-4 text-[14px] leading-relaxed text-muted-foreground">Ein ETF schwankt: Fällt der Kurs, ist weniger da. Monatskurse bis {kursStand}, ohne Depotkosten.</p>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const IstLeasingHaram = () => (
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
          rubrik="Depot"
          rubrikZiel={DEPOT}
        />
      }
      inhalt={<Base44Inhalt eintraege={INHALT} immerKleben />}
      rechts={<Base44AufrufRechts {...SCHLUSS} logo={NR_EINS_LOGO} />}
      schluss={<Base44Schluss {...SCHLUSS} anbieter={NR_EINS.name} logo={NR_EINS_LOGO} />}
      fuss={
        <div className="max-w-[760px] space-y-4 text-[13px] leading-relaxed text-muted-foreground">
          <p>Auto-Abo: MOCEAN, 12 Monate, 1.000 km im Monat. Leasing: Beispiel der Hyundai Finance, 48 Monate. Beide abgerufen am 05.11.2026.</p>
        </div>
      }
    >
      {/* Antwort zuerst: Hauptwort wortgleich vorn, Zahl und Name aus den Daten, unter 300 Zeichen; die Money Page (Depot-Vergleich) im zweiten Absatz. */}
      <Fliesstext>
        <p data-antwort-zuerst="">
          Ist Leasing haram? Beim üblichen Leasing aus dem Autohaus fast immer ja, denn du haftest für ein Auto, das dir nicht gehört. {GEHT} von {WEGE.length} Wegen zum Auto gehen, wenn der
          Vertrag stimmt, etwa das Auto-Abo.
        </p>
        <p>Auch Leasing ohne Zinsen ist nicht automatisch halal.</p>
        <p>
          Die Rate, die du nicht ans Autohaus zahlst, legst du halal an. Welches Depot dafür passt, siehst du unter <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            <li>
              <strong>Leasing ist Miete.</strong> Miete ist im Islam erlaubt, es kommt auf den Vertrag an.
            </li>
            <li>
              <strong>Die übliche Form fällt fast immer weg.</strong> In deutschen Verträgen haftest du für ein Auto, das dir nicht gehört.
            </li>
            <li>
              <strong>Kein Zins heißt noch nicht halal.</strong> Es zählt, wer haftet und wer Versicherung, Steuer und Wartung zahlt.
            </li>
            <li>
              <strong>Das Auto-Abo ist vom Aufbau her die halal Form.</strong> Der Anbieter zahlt die Nebenkosten. Die Rate ist höher, im Beispiel mit allen Kosten gerechnet kostet das Abo im Jahr aber {euro(ABO_GUENSTIGER)} weniger.
            </li>
            <li>
              <strong>Jede Rate, die du nicht zahlst, kann wachsen.</strong> Der Rechner weiter unten zeigt, wie viel im Depot daraus geworden wäre.
            </li>
          </ul>
        </Fliesstext>
      </section>

      {/* Aufruf 1 (05-system Regel 15 a): Top 3 der Depots, führt zum Freebie. */}
      <Base44Aufruf erster form="top3" titel={`Meine Top 3 Halal-Depots aus ${depotAnzahl}`} knopfText="Zu meiner Top 3" ziel={TOP3_ZIEL} stelle="text-frueh" />

      <section>
        <H2 id={H.warum.id}>{H.warum.text}</H2>
        <Fliesstext>
          <p>Beim üblichen Leasing aus dem Autohaus fast immer ja. Leasing heißt Miete: Jemandem gehört das Auto, du zahlst dafür, es zu nutzen.</p>
          <p>Weil das Auto ihm gehört, haftet der Vermieter dafür und darf die Haftung nicht auf dich schieben. Haftung heißt hier: Wer zahlt, wenn das Auto ohne deine Schuld kaputtgeht oder gestohlen wird?</p>
          <Tauschbild
            anbieter="Leasingfirma"
            beiDir
            pflichten={["Haftung bei Schaden", "Versicherung, Vollkasko", "Steuer und Wartung"]}
            notiz="Daran scheitert der Vertrag"
          />
          <p>
            Genau hier fallen die deutschen Verträge durch. Ein Gelehrter hat acht oder neun Leasingverträge gelesen, unter anderem von Mercedes, BMW, Audi, VW und Sixt, und keinen ohne die Klausel gefunden, dass du für das Auto
            haftest.
          </p>
          <p>Schiebt die Leasingfirma die Haftung auf dich ab, verliert sie ihr Recht auf die Rate.</p>
          <p>Der Zins ist dabei nicht der Kern. Hat die Leasingfirma das Auto auf Kredit gekauft, ist das ihr Vertrag, nicht deiner.</p>
          <p>Die Verträge der Hersteller sind oft fairer als die der Leasingfirmen, die Klausel zur Haftung steht trotzdem drin.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.punkte.id}>{H.punkte.text}</H2>
        <Fliesstext>
          <p>Nimm deinen Vertrag und geh diese fünf Punkte durch. Steht bei einem Punkt das Problem in deinem Vertrag, fällt der Vertrag durch.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Punkt"
            beschriftung="Fünf Punkte im Leasingvertrag: was in Ordnung ist und was ein Problem ist"
            spalten={["In Ordnung", "Problem"]}
            zeilen={PUNKTE.map((p) => ({ schluessel: p.punkt, merkmal: p.punkt, werte: [p.gut, p.schlecht] }))}
          />
        </div>
        <Fliesstext>
          <p>Wem das Auto gehört, der trägt sein Risiko. Schiebt der Vertrag es dir zu, ist es keine Miete mehr.</p>
          <p>
            Mehr zur Vollkasko beim Leasing steht unter <TL to="/blog/sind-versicherungen-haram">{beitragName("/blog/sind-versicherungen-haram")}</TL>.
          </p>
        </Fliesstext>
      </section>

      {/* Aufruf 2: Selbsttest, führt zum Check der Depots. */}
      <Base44Aufruf form="match" titel={selbsttestTitel("depot", depotAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL} stelle="text-kurz" />

      <section>
        <H2 id={H.ohneZins.id}>{H.ohneZins.text}</H2>
        <Fliesstext>
          <p>
            <strong>Nicht automatisch.</strong> Leasing ist Miete, und der Zins ist dabei gar nicht das große Problem.
          </p>
          <p>
            Es zählt, wer für das Auto haftet und wer Versicherung, Steuer und Wartung zahlt. Steht im Vertrag, dass du das trägst, wird er auch ohne Zinsen nicht halal.
          </p>
          <p>Ich zeige es dir in neun Minuten im Video.</p>
        </Fliesstext>
        <Video id={VIDEO.id} titel={VIDEO.titel} bild={VIDEO.bild} kapitel={KAPITEL} />
      </section>

      <section>
        <H2 id={H.wege.id}>{H.wege.text}</H2>
        <Fliesstext>
          <p>
            Fünf Wege führen zum Auto. {GEHT} gehen, zwei fallen weg. Mit einem Klick auf den Weg springst du zum Abschnitt.
          </p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            kompakt
            merkmalTitel="Weg"
            beschriftung="Fünf Wege zum Auto: Kurzbeschreibung mit Besonderheit und wem das Auto am Ende gehört, Einordnung, was du zahlst, Haken und für wen er passt"
            spalten={["Kurz", "Einordnung", "Du zahlst", "Haken", "Passt für"]}
            zeilen={WEGE.map((w) => ({
              schluessel: w.weg,
              merkmal: <a href={`#${w.ziel}`}>{w.weg}</a>,
              werte: [`${w.besonders}. ${w.ende}.`, w.marke, w.zahlst, w.haken, w.passt],
            }))}
          />
        </div>
      </section>

      <section>
        <H2 id={H.abo.id}>{H.abo.text}</H2>
        <Fliesstext>
          <p>Ja, vom Aufbau her ist das Auto-Abo die halal Form des Leasings. Du zahlst die Rate und bekommst das Auto.</p>
          <p>Versicherung, Steuer, Wartung und Reparaturen bleiben beim Anbieter, er rechnet sie in deine Rate ein.</p>
          <Tauschbild
            anbieter="Abo-Anbieter"
            beiDir={false}
            pflichten={["Haftung bei Schaden", "Versicherung", "Steuer und Wartung"]}
            notiz="In deiner Rate schon drin"
          />
          <p>Du zahlst nur, was du selbst verbrauchst oder verursachst: Sprit oder Strom und einen Schaden, den du mit Absicht oder grob fahrlässig baust, also sehr leichtsinnig.</p>
          <p>
            Nicht jedes Auto-Abo ist automatisch halal. Geh vor der Unterschrift die fünf Punkte von oben durch, vor allem: Wer zahlt bei einem Schaden, den du nicht verursacht hast, und was kostet es,
            wenn du zu spät zahlst?
          </p>
        </Fliesstext>

        <H3 id={H.kosten.id}>{H.kosten.text}</H3>
        <Fliesstext>
          <p>
            Die Abo-Rate ist höher. Beim Hyundai IONIQ 5 sind es {euro(IONIQ.abo)} im Monat im Abo gegen {euro(IONIQ.leasing)} Leasingrate.
          </p>
          <p>Beim Leasing kommen aber zusätzliche Kosten dazu: {euro(IONIQ.anzahlung)} Anzahlung, Versicherung, Steuer und Werkstatt. Im Abo ist das schon drin.</p>
          <p>
            Rechnest du alles zusammen, ist deine monatliche Belastung im Abo am Ende kleiner. In diesem Beispiel kostet das Abo im Jahr rund {euro(ABO_GUENSTIGER)} weniger als Leasing (Stand 05.11.2026). Dazu trägst du kein Risiko für ein Auto, das dir nicht gehört.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.restwert.id}>{H.restwert.text}</H2>
        <Fliesstext>
          <p>
            <strong>Nachzahlung für den Restwert.</strong> Steht so eine Klausel drin, fällt der Vertrag durch, siehe Punkt 5 oben.
          </p>
          <p>
            <strong>Ballonfinanzierung.</strong> Anzahlung, kleine Raten, am Ende eine große Schlussrate. Das ist kein Leasing, sondern ein Kredit.
          </p>
          <p>Ein Auto über eine Bank zu finanzieren, ob über deine Bank oder die Bank des Herstellers, ist haram.</p>
          <p>
            <strong>Leasing mit Kauf am Ende.</strong> Hier wirst du am Ende Eigentümer. Läuft der Kauf über eine Bank, ist es eine Finanzierung mit Zins.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.ohneLeasing.id}>{H.ohneLeasing.text}</H2>
        <Fliesstext>
          <p>
            <strong>Gebraucht bar kaufen.</strong> Kaufen ist Handel, und Handel ist erlaubt. Ein bezahltes Auto gehört dir, es gibt keine Rate und keine Klausel, die dich an eine fremde Haftung bindet.
          </p>
          <p>
            <strong>Ratenkauf direkt beim Händler.</strong> Für Raten darf der Händler mehr verlangen als bar, wenn der Preis vor der Unterschrift feststeht. Zum Beispiel 10.000&nbsp;€ bar oder
            12.000&nbsp;€ in Raten, und dabei bleibt es.
          </p>
          <p>
            Mehr dazu unter <TL to="/blog/ratenzahlung-haram">{beitragName("/blog/ratenzahlung-haram")}</TL>.
          </p>
          <p>
            <strong>Erst sparen, dann kaufen.</strong> Wer die Rate ein paar Jahre zur Seite legt, hat den Preis eines guten Gebrauchten zusammen. Was das im Depot bringt, zeigt der{" "}
            <a href={`#${H.rechner.id}`}>Rechner unten</a>.
          </p>
          <p>
            Auch über den Händler und ohne Bank kommst du an ein Auto: <TL to="/blog/auto-kaufen-ohne-zinsen">{beitragName("/blog/auto-kaufen-ohne-zinsen")}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.rechner.id}>{H.rechner.text}</H2>
        <Fliesstext>
          <p>
            Gib deine Leasingrate ein. Links steht, was dir beim Leasing am Ende gehört. Rechts, was dieselbe Rate als Sparplan in {PLATZ1.name} gebracht hätte.
          </p>
          <p>Gerechnet ist mit einem Halal ETF, also einem Fonds, der viele Firmen auf einmal kauft und sie nach Shariah-Regeln auswählt.</p>
          {beispielWert() && (
            <p>
              Bei {BEISPIEL.rate}&nbsp;€ Rate über {BEISPIEL.monate} Monate gehört dir beim Leasing am Ende nichts. Als Sparplan wären es heute rund {beispielWert()}.
            </p>
          )}
        </Fliesstext>
        <Rechner />
        <Fliesstext>
          <p>
            Die Rate, die du nicht ans Autohaus zahlst, legst du jeden Monat an. Welche Depots einen Sparplan ohne Kosten bieten, siehst du unter <TL to={ETF_SPARPLAN}>{ANKER_VERGLEICH[ETF_SPARPLAN]}</TL>.
          </p>
        </Fliesstext>
      </section>

      {/* Aufruf 3: Platz 1 des Depot-Vergleichs, direkt zum Partner. Danach kein Aufruf mehr (05-system Regel 15 c). */}
      <Base44Aufruf
        form="eins"
        titel={`Platz ${nr1.platz} von ${depotAnzahl} Depots: ${NR_EINS.name}`}
        satz={NR_EINS_ETFS ? `${NR_EINS_ETFS} Halal-ETFs und Fonds.` : undefined}
        knopfText={`Zu ${NR_EINS.name}`}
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

export default IstLeasingHaram;
