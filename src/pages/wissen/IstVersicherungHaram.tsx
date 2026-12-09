import { useState } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import Seo from "@/components/Seo";
import { kursStand } from "@/lib/kurse";
import { PLATZ1, polster, zahlAus } from "@/lib/polster";
import {
  BIO,
  Etikett,
  euro,
  INSTAGRAM,
  LINKEDIN_FIRMA,
  Person,
  Pfeil,
  PROFILE,
  SITE,
  TL,
  Video,
  videoClips,
  type VideoKapitel,
  YOUTUBE,
} from "@/components/blog/bausteine";
import {
  Fliesstext,
  FragenOffen,
  H2,
  RuhigeTabelle,
  TOP3_ZIEL,
  brotkrumenSchema,
  faqSchema,
  topDrei,
  type Frage,
  Quellen,
  quellenZitate,
} from "@/components/blog/bausteine2";
import {
  Base44Aufruf,
  Base44AufrufRechts,
  Base44Inhalt,
  Base44Kopf,
  Base44Schluss,
  Base44Seite,
  Base44Titelbild,
  PartnerHinweis,
  type InhaltEintrag,
} from "@/components/blog/bestenlisteBase44";
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import { depotAnzahl } from "@/data/depotRatgeber";
import { ANKER_GIRO, GIRO } from "@/pages/blog/bankDaten";
import { GiroBruecke } from "@/pages/blog/GiroBruecke";
import { TITELBILD_F_JPG } from "@/data/titelbilder";
import { beitragName } from "@/data/wissenBeitraege";
import { quellenVon } from "@/data/beitragQuellen";

const QUELLEN_LISTE = quellenVon("sind-versicherungen-haram");

/**
 * /blog/sind-versicherungen-haram, Umbau in die Form „Guide“ im neuen Design (SEO107 Nacht, 06.12.2026, Helfer W1, Zeile L07 der Bauliste, Blatt
 * 05-system.md Abschnitt 3.4, 3.5 und 4): Hauptwort „sind versicherungen haram“ (40 Suchen im Monat, Semrush) wortgleich vorn in Title, H1 und erstem
 * Satz, Antwort zuerst, die Frage der Zeile als erste FAQ-Frage, Takaful als Abschnitt, drei Aufrufe (Top 3, Selbsttest, Platz 1 der Depots), Karte
 * rechts, Schluss. Gleiche Datei, gleicher Export, gleiche Adresse. Es gibt keinen Versicherungs-Partner; die Aufrufe führen zum Depot-Vergleich
 * (aufruf_ziel der Zeile: Verweis /vergleich/depot), weil das gesparte Geld dort angelegt wird.
 * Religiöse Aussagen sind die des alten Beitrags in der Sache gleich, jede mit ihrer Quelle (docs/blog/pruefer-seo106/ist-versicherung-haram.txt.belege.md,
 * Positionsdatei ~/hourani/positionen/versicherungen.md); neu ist keine. Notiz: Vault data/seo/nacht-2026-12-06/bau-w1.md.
 */

const PFAD = "/blog/sind-versicherungen-haram";
const URL_VOLL = `${SITE}${PFAD}`;
const DEPOT = "/vergleich/depot";
const ETF_SPARPLAN = "/vergleich/etf-sparplan";
const VEROEFFENTLICHT = { text: "15.08.2026", iso: "2026-08-15T09:00:00+02:00" };
const AKTUALISIERT = { text: "09.12.2026", iso: "2026-12-09T09:00:00+01:00" }; // SEO117 Runde 5: Brücke zum Girokonto; SEO118 Runde 13: verständlicher
const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

/**
 * H1 und Title-Tag: die gemessene Live-Fassung (titel.tsv, Entscheid „gemessene Live-Fassung halten“: 11 Klicks bei 515 Einblendungen, 2,1 %), das
 * Hauptwort steht wortgleich vorn. Das Jahr steht auch im Title-Tag, weil die gemessene Fassung es trägt (05-system Regel 4 wollte es bei Muslim-Themen nur in der H1).
 */
export const TITEL = "Sind Versicherungen haram? Der komplette Guide 2026";
/** Title-Tag gleich der H1 (Prüfung SEO117 R2): Elias' Titelform „Sind Aktien haram? Der komplette Guide 2026“ (Regelbuch seo-und-blog, Titel) und gemessen gehalten (11 Klicks bei 515 Einblendungen); die Semrush-Notiz „Title gleich H1“ bleibt hier bewusst. */
export const TITLE_TAG = TITEL;
export const META =
  "Sind Versicherungen haram? Freiwillige sieht die große Mehrheit der Gelehrten als haram, Pflicht ist ausgenommen. Mit Übersicht, Rechner, Takaful und Video.";

const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  uebersicht: { id: "uebersicht", text: "Welche Versicherungen gibt es auf einen Blick?" },
  warum: { id: "warum", text: "Warum sind Versicherungen haram?" },
  pflicht: { id: "pflicht", text: "Welche Versicherungen sind Pflicht und damit ausgenommen?" },
  kranken: { id: "krankenversicherung", text: "Ist die Krankenversicherung haram?" },
  rechner: { id: "rechner", text: "Beitrag oder Halal Investments: Was wäre aus deinem Beitrag geworden?" },
  notfall: { id: "notfall", text: "Wann ist eine freiwillige Versicherung erlaubt?" },
  leben: { id: "lebensversicherung", text: "Ist eine Lebensversicherung haram?" },
  bu: { id: "berufsunfaehigkeit", text: "Ist die Berufsunfähigkeitsversicherung haram?" },
  beigabe: { id: "beigabe", text: "Ist eine Versicherung im Mitgliedsbeitrag erlaubt?" },
  anlegen: { id: "beitrag-halal-anlegen", text: "Wie lege ich meinen Beitrag stattdessen halal an?" },
  takaful: { id: "takaful", text: "Gibt es eine islamische Versicherung (Takaful) in Deutschland?" },
  schon: { id: "schon-versichert", text: "Ich habe schon Versicherungen. Was jetzt?" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zu Versicherungen im Islam" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.uebersicht.id, titel: H.uebersicht.text },
  { id: H.warum.id, titel: H.warum.text },
  { id: H.pflicht.id, titel: H.pflicht.text },
  { id: H.kranken.id, titel: H.kranken.text, tief: true },
  { id: H.rechner.id, titel: H.rechner.text },
  { id: H.notfall.id, titel: H.notfall.text },
  { id: H.leben.id, titel: H.leben.text },
  { id: H.bu.id, titel: H.bu.text },
  { id: H.beigabe.id, titel: H.beigabe.text },
  { id: H.anlegen.id, titel: H.anlegen.text },
  { id: H.takaful.id, titel: H.takaful.text },
  { id: H.schon.id, titel: H.schon.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

/* ------------------------------------------------------------------ */
/* Daten                                                               */
/* ------------------------------------------------------------------ */

/** Zehn Versicherungen. `pflicht` ist die Spalte „Pflicht oder freiwillig“, `marke` die Einordnung nach den Abschnitten unten. */
const ARTEN: { art: string; besonders: string; pflicht: string; marke: string; warum: string; tun: string; ziel: string }[] = [
  {
    art: "Kranken- und Pflegeversicherung",
    besonders: "Gesetzlich vorgeschrieben",
    pflicht: "Pflicht für jeden",
    marke: "Pflicht, ausgenommen",
    warum: "Du hast keine Wahl, der Zwang hebt das Urteil auf",
    tun: "Pflicht behalten",
    ziel: H.kranken.id,
  },
  {
    art: "Kfz-Haftpflicht",
    besonders: "Ohne sie fährst du nicht",
    pflicht: "Pflicht mit Auto",
    marke: "Pflicht, ausgenommen",
    warum: "Für jedes Auto vorgeschrieben",
    tun: "Nur die Pflicht abschließen, Extras weglassen",
    ziel: H.pflicht.id,
  },
  {
    art: "Berufshaftpflicht",
    besonders: "Wo dein Beruf sie verlangt",
    pflicht: "Pflicht je nach Beruf",
    marke: "Pflicht, ausgenommen",
    warum: "Etwa für Ärzte oder Vermittler von Geldanlagen vorgeschrieben",
    tun: "Nur, was der Beruf verlangt",
    ziel: H.pflicht.id,
  },
  {
    art: "Versicherung im Vereinsbeitrag",
    besonders: "Mieterbund, Gewerkschaft, Paket",
    pflicht: "freiwillig",
    marke: "geht",
    warum: "Du trittst wegen der Sache bei, nicht wegen der Versicherung",
    tun: "Nicht wegen der Versicherung beitreten",
    ziel: H.beigabe.id,
  },
  {
    art: "Teilkasko",
    besonders: "Diebstahl, Hagel, Vandalismus",
    pflicht: "freiwillig",
    marke: "je nach Lage",
    warum: "Kann eine Notlage sein, wenn du den Schaden nicht tragen kannst",
    tun: "Mit einem Gelehrten klären",
    ziel: H.notfall.id,
  },
  {
    art: "Vollkasko",
    besonders: "Schäden am eigenen Auto",
    pflicht: "freiwillig",
    marke: "fällt weg",
    warum: "Nie durch eine Notlage gedeckt",
    tun: "Ersparnisse für Reparaturen anlegen",
    ziel: H.notfall.id,
  },
  {
    art: "Private Haftpflicht",
    besonders: "Freiwillig, der Schaden kann groß sein",
    pflicht: "freiwillig",
    marke: "nur in Notlage",
    warum: "Eine Notlage nur, wenn ein Schaden absehbar ist, den du nicht tragen könntest",
    tun: "Mit einem Gelehrten klären",
    ziel: H.notfall.id,
  },
  {
    art: "Berufsunfähigkeit",
    besonders: "Bringt Maklern die höchste Provision",
    pflicht: "freiwillig",
    marke: "nur in Notlage",
    warum: "Freiwillig, und um die Leistung wird oft gestritten",
    tun: "Eigene Ersparnisse aufbauen, Notlage mit einem Gelehrten klären",
    ziel: H.bu.id,
  },
  {
    art: "Lebensversicherung",
    besonders: "Geld gegen mehr Geld",
    pflicht: "freiwillig",
    marke: "nur in Notlage",
    warum: "Beiträge werden verzinst angelegt, zurück kommt mehr Geld",
    tun: "Sparplan auf einen Halal ETF",
    ziel: H.leben.id,
  },
  {
    art: "Zahnzusatz, Handy, Rechtsschutz",
    besonders: "Alles, was du freiwillig dazukaufst",
    pflicht: "freiwillig",
    marke: "nur in Notlage",
    warum: "Freiwillig, folgt demselben System, nur in einer Notlage über einen Gelehrten",
    tun: "Ersparnisse statt Police",
    ziel: H.warum.id,
  },
];
const PFLICHT_ANZAHL = ARTEN.filter((a) => a.pflicht.startsWith("Pflicht")).length;

const nr1 = topDrei()[0];
const NR_EINS = nr1.anbieter;
const NR_EINS_LOGO = { id: NR_EINS.id, name: NR_EINS.name, domain: NR_EINS.domain };
const NR_EINS_ETFS = String(NR_EINS.werte.halalEtfsFonds ?? "");

const SCHLUSS = {
  titel: "Deine Ersparnisse halal anlegen",
  knopfText: "Ich möchte starten",
  ziel: NR_EINS.link!,
  partner: true,
};

const VIDEO = { id: "6omtkXGP9tk", titel: "Sind Versicherungen als Muslim erlaubt? (Die einzige Erklärung, die du brauchst)", hochgeladen: "2026-04-13", dauer: 1838 };

/**
 * Kapitelmarken (SEO91): Startsekunden aus den Untertiteln des Videos (yt-dlp, 26.11.2026, Sekunde auf die erste Zeile des Themas);
 * Kapitel in YouTube selbst hat das Video nicht. Titel in Alltagswörtern, ohne neue Aussage.
 */
const KAPITEL: VideoKapitel[] = [
  { s: 0, titel: "Worum es geht" },
  { s: 45, titel: "Wie sich die Gemeinde früher abgesichert hat" },
  { s: 170, titel: "Nicht für alles eine Versicherung: Tawakkul" },
  { s: 260, titel: "Die Versicherung in Deutschland ist ein Kaufvertrag" },
  { s: 339, titel: "Riba und Gharar kurz erklärt" },
  { s: 804, titel: "Was die Versicherung damit zu tun hat" },
  { s: 1128, titel: "Ausnahme Pflicht: Krankenkasse, Kfz-Haftpflicht" },
  { s: 1208, titel: "Wenn die Versicherung nur Beigabe ist" },
  { s: 1404, titel: "Gibt es eine Notlage, die es erlaubt?" },
  { s: 1496, titel: "Teilkasko und Vollkasko" },
  { s: 1615, titel: "Gibt es eine Alternative in Deutschland?" },
  { s: 1705, titel: "Was du stattdessen tun kannst" },
];
/** Sprung ins Video für Verweise im Text (Kapitel `s`). */
const imVideo = (s: number) => `https://www.youtube.com/watch?v=${VIDEO.id}&t=${s}s`;
const VideoLink = ({ s, children }: { s: number; children: string }) => (
  <a href={imVideo(s)} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
);

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

/** FAQ: die Frage der Zeile zuerst, danach die Fragen des alten Beitrags, die Antwort steht in den ersten ein bis zwei Sätzen. */
export const FRAGEN: Frage[] = [
  {
    frage: "Sind Versicherungen haram?",
    antwort: [
      "Freiwillige Versicherungen sieht die große Mehrheit der Gelehrten als haram, außer in einer Notlage. Pflicht ist ausgenommen.",
      "Eine Versicherung auf Gegenseitigkeit, bei der alle in einen gemeinsamen Topf zahlen, nennt ein Gelehrter bei richtigem Aufbau „im erlaubten Rahmen“.",
    ],
  },
  {
    frage: "Ist die Krankenversicherung haram?",
    antwort: [
      "Nein, die gesetzliche Krankenversicherung ist Pflicht. Für Pflichten gilt das Urteil über freiwillige Versicherungen nicht, du hast keine Wahl.",
      "Eine Zahnzusatzversicherung oder private Krankenversicherung schließt du freiwillig ab. Dafür gilt das Urteil für freiwillige Versicherungen.",
    ],
  },
  {
    frage: "Warum ist eine Versicherung haram?",
    antwort: [
      "Du zahlst sicher und weißt nicht, ob, wann und wie viel zurückkommt. Für die einen Gelehrten ist das Geld gegen mehr Geld, für die anderen ein Vertrag voller Unbekannter, und beide sagen haram.",
    ],
  },
  {
    frage: "Ist die Kfz-Versicherung haram?",
    antwort: [
      "Die Kfz-Haftpflicht ist Pflicht und darum ausgenommen. Die Teilkasko kann in einer Notlage erlaubt sein, das klärst du mit einem Gelehrten.",
    ],
  },
  {
    frage: "Ist Vollkasko haram?",
    antwort: ["Die Vollkasko ist freiwillig und zählt nie als Notlage. Darum gilt die Ausnahme für Notlagen bei ihr nicht."],
  },
  {
    frage: "Ist eine private Haftpflichtversicherung haram?",
    antwort: [
      "Sie ist freiwillig. Ist ein Schaden absehbar und könntest du ihn selbst nicht tragen, schildere das einem Gelehrten.",
      "Ob es bei dir eine Notlage ist, kann nur er einschätzen.",
    ],
  },
  {
    frage: "Ist eine Zahnzusatzversicherung haram?",
    antwort: [
      "Sie ist freiwillig und folgt dem System jeder freiwilligen Versicherung.",
      "Steht eine teure Behandlung schon an, ist der Abschluss noch problematischer: Du zahlst wenig und bekommst viel mehr zurück.",
    ],
  },
  {
    frage: "Ist eine Lebensversicherung haram?",
    antwort: [
      "Die kapitalbildende Lebensversicherung ja, denn sie ist Geld gegen mehr Geld.",
      "Für dich oder deine Familie vorsorgen kannst du stattdessen mit einem Sparplan auf einen Halal ETF.",
    ],
  },
  {
    frage: "Ist die Rechtsschutzversicherung haram?",
    antwort: [
      "Sie ist freiwillig und folgt demselben System.",
      "Steckt sie in einem Vereinsbeitrag, etwa im Mieterbund, zählt, ob du wegen der Sache beigetreten bist und nicht wegen der Versicherung.",
    ],
  },
  {
    frage: "Ist die Handyversicherung haram?",
    antwort: [
      "Sie ist freiwillig und folgt dem System jeder freiwilligen Versicherung.",
      "Ob bei dir eine Notlage vorliegt, kann nur ein Gelehrter einschätzen.",
    ],
  },
  {
    frage: "Was ist eine Takaful Versicherung?",
    antwort: [
      "Takaful ist die Versicherung auf Gegenseitigkeit, wie sie das islamische Recht kennt. Alle zahlen in einen gemeinsamen Topf, wer einen Schaden hat, bekommt daraus etwas.",
      "Ein Gelehrter nennt sie bei richtigem Aufbau „im erlaubten Rahmen“. Der Islam drängt nicht dazu.",
    ],
  },
  {
    frage: "Brauche ich beim Leasing eine Vollkasko?",
    antwort: [
      <>
        Beim Leasing verlangt der Geber eine Vollkasko. Warum, steht unter <TL to="/blog/ist-leasing-haram">{beitragName("/blog/ist-leasing-haram")}</TL>.
      </>,
    ],
  },
  {
    frage: "Ist die private Krankenversicherung haram?",
    antwort: [
      "Die private Krankenversicherung ist freiwillig. Wer sie wählt, um Geld zu sparen, schließt freiwillig ab, und dafür gilt das Urteil für freiwillige Versicherungen.",
    ],
  },
  {
    frage: "Ist die Berufsunfähigkeitsversicherung haram?",
    antwort: [
      "Sie ist freiwillig und folgt demselben System wie jede andere Versicherung.",
      "Eigene Ersparnisse gehören dir dagegen in jedem Fall.",
    ],
  },
  {
    frage: "Was mache ich mit meinen freiwilligen Versicherungen?",
    antwort: [
      "Frag dich bei jedem Vertrag: Ist ein Schaden absehbar, den du selbst nicht tragen könntest? Dann schildere das einem Gelehrten.",
      "Wenn nicht, klär mit ihm, wie du am besten rauskommst.",
    ],
  },
  {
    frage: "Was mache ich mit einer Auszahlung aus einer Pflichtversicherung?",
    antwort: [
      "Bekommst du aus einer Pflichtversicherung mehr zurück, als du eingezahlt hast, sagen manche Gelehrte: Behalte nur, was du eingezahlt hast, den Rest gibst du weiter.",
      "Frag einen Gelehrten, bevor du entscheidest.",
    ],
  },
  {
    frage: "Darf ich eine Versicherung im Mitgliedsbeitrag nutzen?",
    antwort: [
      "Ja, wenn du wegen der Sache beitrittst, etwa zum Mieterbund oder zur Gewerkschaft.",
      "Trittst du bei, um an die Versicherung zu kommen, ist es dieselbe Sünde wie ein Abschluss.",
    ],
  },
  {
    frage: "Ist eine Versicherung auf Gegenseitigkeit erlaubt?",
    antwort: [
      "Mit richtigem Aufbau nennt ein Gelehrter sie „im erlaubten Rahmen“. Der Islam fördert Zusammenhalt, drängt aber nicht zu ihr.",
      "Ob der Aufbau stimmt, klärst du mit einem Gelehrten.",
    ],
  },
  {
    frage: "Gibt es eine islamische Versicherung in Deutschland?",
    antwort: [
      "Kaufen konntest du eine Takaful-Versicherung in Deutschland im April 2026 nicht. Große Versicherer bieten sie nur im Ausland an.",
      "Eine Versicherung auf Gegenseitigkeit gibt es hier nur sehr vereinzelt, etwa als Sterbekasse in einem Verein.",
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
      description: "Elias erklärt, warum die übliche Versicherung als Kauf gilt, welche Ausnahmen es gibt und was Takaful ist.",
      duration: "PT30M38S",
      hasPart: videoClips(VIDEO.id, KAPITEL, VIDEO.dauer),
      thumbnailUrl: `${SITE}/bilder/blog/ist-versicherung-haram/video-versicherung-vorschau.webp`,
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
      knowsAbout: ["Halal Investieren", "Islamic Finance", "Versicherung", "Takaful"],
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
/* Grafiken im Stil der Tausch-Bilder aus dem Leasing-Beitrag (Elias SEO57: schwarz-weiß, gestrichelt, frei stehend) */
/* ------------------------------------------------------------------ */

const ROT = "hsl(var(--loss))";

/** Du zahlst sicher, zurück kommt vielleicht nichts, vielleicht viel: die Unsicherheit und das Mehr an Geld, rot markiert. */
const Wettbild = () => (
  <figure className="mt-7 max-w-[460px]">
    <svg
      viewBox="0 0 360 114"
      className="h-auto w-full text-foreground"
      role="img"
      aria-label="Versicherung: Du zahlst jeden Monat sicher. Zurück kommt vielleicht nichts, vielleicht viel mehr. Was zurückkommt, weiß beim Abschluss keiner."
    >
      <Person x={44} />
      <Person x={316} />
      <text x={44} y={98} textAnchor="middle" className="fill-foreground text-[14px] font-semibold">Du</text>
      <text x={312} y={98} textAnchor="middle" className="fill-foreground text-[14px] font-semibold">Versicherung</text>
      <text x={180} y={21} textAnchor="middle" className="fill-muted-foreground text-[14px]">40 € jeden Monat, sicher</text>
      <Pfeil von={72} bis={288} y={30} />
      <circle cx={180} cy={57} r={15} fill="none" stroke={ROT} strokeWidth={1.4} strokeDasharray="3 3" />
      <text x={180} y={63} textAnchor="middle" className="text-[17px] font-semibold" fill={ROT}>?</text>
      <g stroke={ROT} strokeWidth={1.4} fill="none">
        <line x1={272} y1={84} x2={72} y2={84} strokeDasharray="4 3" />
        <path d="M79 79.5 L72 84 L79 88.5" />
      </g>
      <text x={172} y={104} textAnchor="middle" className="text-[14px]" fill={ROT}>zurück: 0 € oder 5.000 €?</text>
    </svg>
    <figcaption className="mt-2 text-[14px] leading-snug">
      <span className="block font-semibold text-loss">Was zurückkommt, weiß beim Abschluss keiner</span>
      <span className="block text-muted-foreground">und oft ist es mehr Geld, als du gezahlt hast</span>
    </figcaption>
  </figure>
);

/** Takaful: viele zahlen in einen gemeinsamen Topf, wer einen Schaden hat, bekommt daraus. */
const Topfbild = () => {
  const oben = [40, 100, 160, 220];
  return (
    <figure className="mt-7 max-w-[460px]">
      <svg
        viewBox="0 0 360 168"
        className="h-auto w-full text-foreground"
        role="img"
        aria-label="Takaful: Alle zahlen in einen gemeinsamen Topf. Wer einen Schaden hat, bekommt daraus etwas. Der Topf dient allen, nicht dem Gewinn einer Firma."
      >
        {oben.map((x) => (
          <g key={x} fill="none" stroke="currentColor" strokeWidth={1.4}>
            <circle cx={x} cy={18} r={7} />
            <path d={`M${x - 12} 42 Q${x - 12} 29 ${x} 29 Q${x + 12} 29 ${x + 12} 42`} />
            <line x1={x} y1={50} x2={x} y2={78} strokeDasharray="3 3" />
            <path d={`M${x - 4} 72 L${x} 78 L${x + 4} 72`} />
          </g>
        ))}
        <rect x={16} y={86} width={228} height={52} rx={8} fill="none" stroke="currentColor" strokeWidth={1.4} strokeDasharray="5 4" />
        <text x={130} y={117} textAnchor="middle" className="fill-foreground text-[14px] font-semibold">Gemeinsamer Topf</text>
        <Pfeil von={252} bis={292} y={112} />
        <g fill="none" stroke="currentColor" strokeWidth={1.4}>
          <circle cx={320} cy={98} r={8} />
          <path d="M306 126 Q306 111 320 111 Q334 111 334 126" />
        </g>
        <text x={320} y={146} textAnchor="middle" className="fill-foreground text-[14px]">hat einen</text>
        <text x={320} y={161} textAnchor="middle" className="fill-foreground text-[14px]">Schaden</text>
      </svg>
      <figcaption className="mt-2 text-[14px] font-semibold leading-snug text-gain">Der Topf dient allen, nicht dem Gewinn einer Firma</figcaption>
    </figure>
  );
};

/* ------------------------------------------------------------------ */
/* Rechner „Beitrag oder Polster“                                      */
/* ------------------------------------------------------------------ */

const LAUFZEITEN = [12, 36, 60];

const Rechner = () => {
  const [beitragText, setBeitragText] = useState("40");
  const [monate, setMonate] = useState(60);
  const beitrag = zahlAus(beitragText);
  const erg = polster(beitrag, monate);
  const gezahlt = beitrag * monate;
  const schalter = (an: boolean) =>
    `min-h-[44px] flex-1 px-3 py-2.5 text-[15px] font-semibold transition-colors ${an ? "bg-foreground text-background" : "bg-background text-foreground hover:bg-muted"}`;
  const farbe = erg && erg.wert < erg.eingezahlt ? "loss" : "gain";
  return (
    <div className="mt-6 border border-border bg-card p-4 md:p-5">
      <div className="sm:max-w-[50%]">
        <label htmlFor="versicherung-beitrag" className="block">
          <Etikett>Beitrag im Monat</Etikett>
        </label>
        <div className="mt-1.5 flex items-center border border-border bg-background focus-within:border-foreground">
          <input
            id="versicherung-beitrag"
            inputMode="decimal"
            value={beitragText}
            onChange={(x) => setBeitragText(x.target.value.replace(/[^\d.,]/g, ""))}
            className="w-full bg-transparent px-3 py-2.5 text-[16px] tabular-nums text-foreground outline-none"
          />
          <span className="pr-3 text-[16px] text-muted-foreground">€</span>
        </div>
      </div>
      <Etikett className="mt-4">Zeitraum</Etikett>
      <div className="mt-1.5 flex border border-border" role="group" aria-label="Zeitraum in Jahren">
        {LAUFZEITEN.map((m, i) => (
          <button key={m} type="button" aria-pressed={monate === m} onClick={() => setMonate(m)} className={`${i ? "border-l border-border " : ""}${schalter(monate === m)}`}>
            {m / 12} {m === 12 ? "Jahr" : "Jahre"}
          </button>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2" aria-live="polite">
        <div className="min-w-0 border border-border bg-background px-3 py-3 sm:px-4 sm:py-4">
          <Etikett>Versicherung</Etikett>
          <p className="mt-1.5 text-[13px] text-muted-foreground sm:text-[14px]">Du zahlst</p>
          <p className="text-[18px] font-semibold tabular-nums text-foreground sm:text-[24px]">{euro(gezahlt)}</p>
          <p className="mt-2 text-[13px] text-muted-foreground sm:text-[14px]">Ohne Schaden zurück</p>
          <p className="text-[18px] font-semibold tabular-nums text-loss sm:text-[24px]">0 €</p>
          <p className="mt-2 text-[13px] leading-snug text-muted-foreground">Der Beitrag gehört der Versicherung.</p>
        </div>
        <div className="min-w-0 border border-foreground bg-background px-3 py-3 shadow-[inset_0_0_0_1px_hsl(var(--foreground))] sm:px-4 sm:py-4">
          <Etikett>Halal Investments</Etikett>
          <p className="mt-1.5 text-[13px] text-muted-foreground sm:text-[14px]">Du zahlst ein</p>
          <p className="text-[18px] font-semibold tabular-nums text-foreground sm:text-[24px]">{euro(gezahlt)}</p>
          <p className="mt-2 text-[13px] text-muted-foreground sm:text-[14px]">Heute wert</p>
          <p className={`text-[18px] font-semibold tabular-nums sm:text-[24px] ${farbe === "loss" ? "text-loss" : "text-gain"}`}>{erg ? euro(erg.wert) : "keine Angabe"}</p>
          <p className="mt-2 text-[13px] leading-snug text-muted-foreground">Gehört dir, auch für den Schaden, der kommt.</p>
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

      <p className="mt-4 text-[14px] leading-relaxed text-muted-foreground">Ein ETF schwankt: Fällt der Kurs, wenn der Schaden kommt, ist weniger da. Monatskurse bis {kursStand}, ohne Depotkosten.</p>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const IstVersicherungHaram = () => (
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
    >
      {/* Antwort zuerst: Hauptwort wortgleich vorn, Name und Zahl, unter 300 Zeichen; die Money Page (Depot-Vergleich) im zweiten Absatz. */}
      <Fliesstext>
        <p data-antwort-zuerst="">
          Sind Versicherungen haram? Eine freiwillige Versicherung sieht die große Mehrheit der Gelehrten als haram. {PFLICHT_ANZAHL} der {ARTEN.length} gängigen Arten sind Pflicht und
          ausgenommen, etwa die Krankenversicherung.
        </p>
        <p>Eine islamische Versicherung gab es in Deutschland im April 2026 nicht zu kaufen. Was du sonst als Beitrag zahlst, legst du halal an.</p>
        <p>
          Wo du das anlegst, siehst du unter <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            <li>
              <strong>Zusammenhalt unterstützt der Islam.</strong> Gegenseitige Hilfe bei Schäden kannten die Menschen schon zur Zeit des Propheten ﷺ.
            </li>
            <li>
              <strong>Die übliche Versicherung ist ein Kauf.</strong> Du zahlst Geld für ein Versprechen, das vielleicht nie eingelöst wird. Darum sieht die große Mehrheit der Gelehrten sie
              als haram.
            </li>
            <li>
              <strong>Pflicht ist ausgenommen.</strong> Krankenkasse, Kfz-Haftpflicht und vorgeschriebene Berufsversicherungen schließt du ab, weil du keine Wahl hast.
            </li>
            <li>
              <strong>Freiwillig nur in einer Notlage.</strong> Die Vollkasko ist nie eine, bei der Teilkasko kann es eine sein. Das klärst du mit einem Gelehrten.
            </li>
            <li>
              <strong>Ersparnisse gehören dir.</strong> Was du sonst als Beitrag zahlst, legst du halal an. Der Rechner weiter unten zeigt, was daraus wird.
            </li>
          </ul>
        </Fliesstext>
      </section>

      {/* Aufruf 1 (05-system Regel 15 a): Top 3 der Depots, führt zum Freebie. */}
      <Base44Aufruf erster form="top3" titel={`Meine Top 3 Halal-Depots aus ${depotAnzahl}`} knopfText="Zu meiner Top 3" ziel={TOP3_ZIEL} stelle="text-frueh" />

      <section>
        <H2 id={H.uebersicht.id}>{H.uebersicht.text}</H2>
        <Fliesstext>
          <p>
            Pflicht sind nur die Kranken- und Pflegeversicherung, mit Auto die Kfz-Haftpflicht und in manchen Berufen die Berufshaftpflicht. Alles andere schließt du freiwillig ab.
          </p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            kompakt
            merkmalTitel="Versicherung"
            beschriftung="Zehn Versicherungen: Pflicht oder freiwillig, Besonderheit, Einordnung, Grund und was du tust"
            spalten={["Pflicht oder freiwillig", "Kurz", "Einordnung", "Warum", "Was du tust"]}
            zeilen={ARTEN.map((a) => ({
              schluessel: a.art,
              merkmal: <a href={`#${a.ziel}`}>{a.art}</a>,
              werte: [a.pflicht, a.besonders, a.marke, a.warum, a.tun],
            }))}
          />
        </div>
      </section>

      <section>
        <H2 id={H.warum.id}>{H.warum.text}</H2>
        <Fliesstext>
          <p>Eine kommerzielle Versicherung, wie du sie in Deutschland abschließt, ist ein Kauf. Du zahlst Geld und bekommst das Versprechen, dass sie bei einem Schaden zahlt.</p>
          <p>Dein Beitrag gehört ab dann der Versicherung.</p>
        </Fliesstext>
        <Wettbild />
        <Fliesstext>
          <p>Die Gelehrten nennen dafür zwei Gründe.</p>
          <p>Für die einen ist es Geld gegen mehr Geld, also Zins: Du zahlst 40 € und hoffst, später 5.000 € zu bekommen.</p>
          <p>Für die anderen ist es ein Vertrag voller Unbekannter, ähnlich wie eine Wette: Ob, wann und wie viel zurückkommt, weiß keiner.</p>
          <p>
            Beide kommen zum selben Ergebnis, haram. Gelehrte sagen das seit fast 400 Jahren, und auch Gelehrtenräte kamen darauf. Wichtig wird der Unterschied erst bei den Ausnahmen weiter
            unten.
          </p>
          <p>Ich erkläre es in 30 Minuten im Video. Mit einem Klick auf ein Kapitel springst du an die Stelle, die dich betrifft.</p>
        </Fliesstext>
        <Video id={VIDEO.id} titel={VIDEO.titel} bild="/bilder/blog/ist-versicherung-haram/video-versicherung-vorschau.webp" kapitel={KAPITEL} />
        {/*
          SEO117 Runde 5 (pruefung-runde4b.md, Offen „Brücken laut Landkarte Abschnitt 5“; memory ferne-themen-bruecke-zum-girokonto, Elias SEO116-09; funnel-landkarte.md
          Abschnitt 5: „Versicherungsfrage geklärt, aber das Girokonto, von dem die Beiträge abgehen, zahlt Zinsen“; Regelbuch seo-und-blog 05.11.: Versicherung mit
          „Girokonten ohne Zinsfalle“): Brücke vom Zins in der Police zum eigenen Girokonto, danach der Block Platz 1 der Girokonten an der Stelle des Selbsttests.
          Karte rechts und Schluss behalten Elias' Wort „Deine Ersparnisse halal anlegen“ (SEO60, Regelbuch: Erklär-Beiträge wie Versicherung führen zum Anlegen).
        */}
        <GiroBruecke>
          <p>Und Zinsen stecken nicht nur in der Police. Die Beiträge gehen jeden Monat von deinem Girokonto ab, und dort schaut kaum jemand hin.</p>
          <p>
            Die wenigsten Muslime wissen, dass sie über ihr eigenes Girokonto tagtäglich mit Zinsen arbeiten. Dafür reicht schon ein Dispo, also der Rahmen, mit dem die Bank dich ins Minus
            lässt, oder Zinsen aufs Guthaben.
          </p>
          <p>Ändern kannst du das mit einem kurzen Check und zehn Minuten Wechsel.</p>
        </GiroBruecke>
      </section>

      <section>
        <H2 id={H.pflicht.id}>{H.pflicht.text}</H2>
        <Fliesstext>
          <p>Zu manchen Versicherungen zwingt dich der Staat oder dein Beruf. Dann hast du keine Wahl, und der Zwang hebt das Urteil auf.</p>
          <p>
            <strong>Kranken- und Pflegeversicherung.</strong> In Deutschland für jeden Pflicht, genau wie die übrige Sozialversicherung. <a href={`#${H.kranken.id}`}>Mehr zur Krankenversicherung</a>.
          </p>
          <p>
            <strong>Kfz-Haftpflicht.</strong> Hast du ein Auto, musst du sie abschließen.
          </p>
          <p>
            <strong>Berufshaftpflicht, wo vorgeschrieben.</strong> Ärzte oder Finanzanlagenvermittler, also Vermittler von Geldanlagen, brauchen sie für ihren Beruf.
          </p>
          <p>Der Zwang macht eine Versicherung nicht halal. Er nimmt dir nur die Entscheidung ab.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.kranken.id}>{H.kranken.text}</H2>
        <Fliesstext>
          <p>
            <strong>Nein, die gesetzliche Krankenversicherung ist Pflicht.</strong> Für Pflichten gilt das Urteil über freiwillige Versicherungen nicht, du hast keine Wahl.
          </p>
          <p>
            <strong>Freiwillig ist, was du dazukaufst.</strong> Eine Zahnzusatzversicherung schließt du freiwillig ab. Die private Krankenversicherung ist freiwillig.
          </p>
          {/* Fundstelle im eigenen Video: Video ab Minute 19:10 (s=1150) */}
          <p>
            Wer sie wählt, um Geld zu sparen, schließt freiwillig ab, und dafür gilt das Urteil für freiwillige Versicherungen. So erkläre ich es im{" "}
            <VideoLink s={1150}>Video an dieser Stelle</VideoLink>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.rechner.id}>{H.rechner.text}</H2>
        <Fliesstext>
          <p>
            Gib ein, was du im Monat für freiwillige Versicherungen zahlst. Links steht, was davon übrig ist, wenn kein Schaden kommt. Rechts, was derselbe Betrag als Sparplan in {PLATZ1.name}{" "}
            gebracht hätte.
          </p>
          <p>Gerechnet ist mit einem Halal ETF, also einem Fonds, der viele Firmen auf einmal kauft und sie nach Shariah-Regeln auswählt.</p>
        </Fliesstext>
        <Rechner />
        <Fliesstext>
          <p>
            So liest du den Rechner: Er nimmt jeden Monat denselben Betrag, kauft davon Anteile und rechnet mit den echten Monatskursen. Die Linie im Bild zeigt, wie der Wert über die Jahre wächst.
          </p>
          <p>Fällt der Kurs stark, kann der Wert unter dem Eingezahlten liegen. Dann färbt sich die Zahl rot.</p>
          <p>
            Den gesparten Beitrag legst du jeden Monat an. Welche Depots einen Sparplan ohne Kosten bieten, siehst du unter <TL to={ETF_SPARPLAN}>{ANKER_VERGLEICH[ETF_SPARPLAN]}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.notfall.id}>{H.notfall.text}</H2>
        <Fliesstext>
          <p>Nur in einer Notlage, und ob eine vorliegt, sagt dir ein Gelehrter. Fragen solltest du ihn, wenn ein Schaden absehbar ist, den du selbst nicht tragen könntest.</p>
          <p>
            <strong>Vollkasko.</strong> Sie zählt nie als Notlage.
          </p>
          <p>
            <strong>Teilkasko.</strong> Kann eine Notlage sein, weil sie Diebstahl, Vandalismus und Hagel abdeckt. Etwa wenn du ein gestohlenes Auto nicht einfach ersetzen könntest und dann keins
            mehr hättest.
          </p>
          <p>Wie eng die Ausnahme ist, hängt vom Grund des Verbots ab.</p>
          <p>
            Gelehrte, die darin Geld gegen mehr Geld sehen, erlauben sie nur in echter Not. Wer sie als Vertrag voller Unbekannter sieht, lässt schon eine dringende Lage gelten, etwa die bei der
            Teilkasko oben.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.leben.id}>{H.leben.text}</H2>
        <Fliesstext>
          <p>
            <strong>Geld gegen mehr Geld.</strong> Bei der kapitalbildenden Lebensversicherung zahlst du über Jahre ein, die Versicherung legt das Geld verzinst an, und am Ende bekommst du oder
            deine Familie mehr Geld zurück.
          </p>
          <p>
            Für dich oder deine Familie vorsorgen kannst du stattdessen mit einem Sparplan auf einen Halal ETF. Das Geld bleibt deins, und du siehst jederzeit, was es wert ist.
          </p>
          <p>
            Wer für die Familie vorsorgt, regelt auch das Erbe: <TL to="/blog/erbe">{beitragName("/blog/erbe")}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.bu.id}>{H.bu.text}</H2>
        <Fliesstext>
          <p>Sie ist freiwillig und folgt demselben System wie jede andere Versicherung. Für Makler bringt sie die höchste Provision.</p>
          <p>
            Gerade in Berufen, die den Körper verschleißen, zahlt die Versicherung oft nicht, obwohl du einen Grund für die Berufsunfähigkeit hast. Eigene Ersparnisse gehören dir dagegen in jedem Fall.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.beigabe.id}>{H.beigabe.text}</H2>
        <Fliesstext>
          <p>
            Ja, wenn du wegen der Sache beitrittst. Im Mieterbund steckt oft ein Rechtsschutz, in der Gewerkschaft auch. Steckt eine Versicherung in einem Paket mit drin, gilt dasselbe, solange dein
            Ziel nicht die Versicherung ist.
          </p>
          <p>Trittst du bei, um an die Versicherung zu kommen, ist es dieselbe Sünde wie ein Abschluss.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.anlegen.id}>{H.anlegen.text}</H2>
        <Fliesstext>
          <p>Du brauchst ein Depot und einen Sparplan auf einen Halal ETF. Das Geld bleibt deins und arbeitet für dich, auch wenn kein Schaden kommt.</p>
          <p>
            <strong>Depot wählen.</strong> Im Vergleich siehst du {depotAnzahl} Depots. Platz {nr1.platz} ist {NR_EINS.name}, mit {NR_EINS_ETFS} Halal-ETFs und Fonds.
          </p>
          <p>
            <strong>Sparplan einrichten.</strong> Wähle einen Halal ETF und trag den Betrag ein, den du sonst als Beitrag zahlst. Der Sparplan zieht ihn danach jeden Monat von deinem Girokonto ab.
          </p>
          <p>
            Welche Fonds es gibt, steht unter <TL to="/blog/halal-etf">{beitragName("/blog/halal-etf")}</TL>. Die Grundlagen findest du unter <TL to="/blog/halal-investieren">{beitragName("/blog/halal-investieren")}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.takaful.id}>{H.takaful.text}</H2>
        <Fliesstext>
          <p>
            <strong>Nein, kaufen konntest du sie im April 2026 nicht.</strong> Eine islamische, also islamkonforme Versicherung heißt Takaful.
          </p>
          <p>
            Die Takaful-Versicherung ist eine Versicherung auf Gegenseitigkeit. Ein Gelehrter nennt sie bei richtigem Aufbau „im erlaubten Rahmen“.
          </p>
          <p>
            Erlaubt heißt nach ihm: Du kannst sie nehmen, wenn es unbedingt sein muss, also bei einem Schaden, den keiner allein tragen könnte, und nur in Maßen. Der Islam drängt nicht dazu.
          </p>
          <p>Alle zahlen in einen gemeinsamen Topf, und wer einen Schaden hat, bekommt daraus etwas. Es geht um Hilfe untereinander, nicht um Gewinn.</p>
        </Fliesstext>
        <Topfbild />
        <Fliesstext>
          {/* Fundstelle im eigenen Video: Video ab Minute 27:10 (s=1630) */}
          <p>
            Ein Anbieter aus Luxemburg hat es mit einer Lebensversicherung versucht und um 2018 aufgehört, weil kaum jemand sie wollte. Auch ich sage im{" "}
            <VideoLink s={1630}>Video an dieser Stelle</VideoLink>: Eine Alternative zur üblichen Versicherung gibt es hier nicht.
          </p>
          <p>
            Große Versicherer bieten Takaful nur im Ausland an. Eine Versicherung auf Gegenseitigkeit gibt es hier nur sehr vereinzelt, etwa als Sterbekasse in einem Verein. Ob der Aufbau stimmt,
            klärst du mit einem Gelehrten.
          </p>
          {/* Fundstelle im eigenen Video: Das erkläre ich im Video von Minute 2:36 bis 3:02 (s=156) */}
          <p>
            Man braucht nicht für alles eine Takaful, man soll auf Allah vertrauen (Tawakkul). Das erkläre ich im <VideoLink s={156}>Video an dieser Stelle</VideoLink>.
          </p>
          <p>
            Mehr zum unsicheren Vertrag steht unter{" "}
            <TL to="/blog/gharar">{beitragName("/blog/gharar")}</TL> und <TL to="/blog/zinsen-im-islam">{beitragName("/blog/zinsen-im-islam")}</TL>.
          </p>
          <p>
            Wo das Glücksspiel beginnt, steht unter <TL to="/blog/maysir">{beitragName("/blog/maysir")}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.schon.id}>{H.schon.text}</H2>
        <Fliesstext>
          <p>
            <strong>Pflicht behalten.</strong> Krankenkasse, Pflegeversicherung und Kfz-Haftpflicht bleiben, wie sie sind.
          </p>
          <p>
            <strong>Freiwillige durchgehen.</strong> Frag dich bei jedem Vertrag: Ist ein Schaden absehbar, den du selbst nicht tragen könntest? Dann frag einen Gelehrten. Wenn nicht, klär mit ihm,
            wie du am besten rauskommst.
          </p>
          <p>
            <strong>Girokonto prüfen.</strong> Dein Geld auf dem Girokonto soll dir keine Zinsen bringen. Wie du das umstellst, steht unter{" "}
            <TL to="/blog/girokonto-ohne-zinsen">{beitragName("/blog/girokonto-ohne-zinsen")}</TL>, die Konten unter <TL to={GIRO}>{ANKER_GIRO}</TL>.
          </p>
          <p>
            <strong>Ersparnisse aufbauen.</strong> Was du sonst als Beitrag zahlst, legst du als Sparplan an. Was das bringt, zeigt der <a href={`#${H.rechner.id}`}>Rechner oben</a>.
          </p>
          <p>
            <strong>Bei einer Auszahlung.</strong> Bekommst du aus einer Pflichtversicherung mehr zurück, als du eingezahlt hast, sagen manche Gelehrte: Behalte nur, was du eingezahlt hast, den Rest
            gibst du weiter. Frag einen Gelehrten, bevor du entscheidest.
          </p>
          <p>
            Weitere Verträge aus dem Alltag ordnet der <TL to="/vorlagen/vertrags-ampel/voll-6kd2">Halal Vertrags-Check</TL> ein.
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

export default IstVersicherungHaram;
