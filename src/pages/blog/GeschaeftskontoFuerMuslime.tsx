import { TITELBILD_F_JPG } from "@/data/titelbilder";
import { GESCHAEFT_PLAETZE } from "@/data/geschaeftskontoFreebie";
import type { ReactNode } from "react";
import Seo from "@/components/Seo";
import { BIO, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, YOUTUBE } from "@/components/blog/bausteine";
import { Fliesstext, FragenOffen, H2, H3, RuhigeTabelle, brotkrumenSchema, faqSchema, type Frage } from "@/components/blog/bausteine2";
import {
  Base44Aufruf,
  Base44AufrufRechts,
  Base44Eintrag,
  Base44Inhalt,
  Base44Kopf,
  Base44Link,
  Base44Schluss,
  Base44Seite,
  Base44Titelbild,
  PartnerHinweis,
  SELBSTTEST_TEXT,
  type InhaltEintrag,
  selbsttestTitel,
} from "@/components/blog/bestenlisteBase44";
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import { geschaeftskontoAnzeige } from "@/data/anzeige/geschaeftskonto";
import { GESCHAEFT_FINANZ_MAX } from "@/data/finanzMax";
import { zinsHinweis } from "@/data/zinsHinweise";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { rangfolge } from "@/lib/rangfolge";
import { nachHaus } from "@/lib/hausGruppen";
import { geschaeftCheckLink } from "@/data/geschaeftskontoCheckPfad";
import { fuerWenSatz, geschaeftsBargeldFrei, geschaeftsWasPasst, vividBestFuer } from "@/data/geschaeftsRatgeber";
import { TITLE_TAG as TITEL_GIRO_OHNE_ZINSEN } from "@/pages/wissen/GirokontoOhneZinsen";
import { TITLE_TAG as TITEL_ZINSEN_IM_ISLAM } from "@/pages/wissen/ZinsenImIslam";

/**
 * Kaufseite „geschäftskonto für muslime“ (SEO84, 25.11.2026, Elias SEO83-03: „Du kannst vielleicht für das Geschäftskonto noch einen
 * Blog machen. Geschäftskonto für Muslime oder so.“). Karte im Vault fundament/research/quellen/SEO-GUIDE-Z2aCQ5YKaTU/beitraege/geschaeftskonto-fuer-muslime.seo.json.
 *
 * SEO107 Nacht, Bau-Helfer Z (06.12.2026), Z07: Umbau auf die Form der Bestenliste (05-system.md 3.1, Abschnitt 4) auf `Base44Seite`, Hauptwort „geschäftskonto eröffnen“
 * (8.100 Suchen, KD 46, Bauliste Z07) wortgleich vorn in Title, H1 und erstem Satz, die ki_frage „Welches Geschäftskonto ist für Muslime geeignet?“ als H2, drei Blöcke
 * top3, match, eins, Karte rechts, ein PartnerHinweis. Der Titel „Bestes Geschäftskonto für Muslime 2026“ fällt weg (Regel 33: nie „der Beste“, Regel 3: „für Muslime“ kein Pflichtteil).
 * Die Datei ist weiter ohne Route und wird nirgends importiert. Empfehlung der Hauptsitzung in data/seo/nacht-2026-12-06/bau-z.md: keine eigene Route, Wörter und Muslim-Teile
 * unter den Geschäftskonto-Vergleich (Elias SEO84-03: „Das musst du eher unter den neuen Geschäftskonto-Vergleich packen … wir dürfen nicht, dass sie sich kannibalisieren“).
 *
 * Jede Zahl kommt aus denselben Daten wie der Geschäftskonto-Vergleich (src/data/geschaeftskontoVergleich.ts über src/data/anzeige/geschaeftskonto.ts und
 * src/lib/rangfolge.ts), nichts ist abgetippt. Ändert sich die Rangfolge, zieht diese Seite mit.
 */

const PFAD = "/blog/geschaeftskonto-fuer-muslime";
const URL_VOLL = `${SITE}${PFAD}`;
const VERGLEICH = "/vergleich/geschaeftskonto";
/** Das Top-3-Freebie der Geschäftskonten (Route in App.tsx, „Meine Top 3 Geschäftskonten“). */
const TOP3_ZIEL_GESCHAEFT = "/vorlagen/geschaeftskonto-vergleich";
/* VG23-09: „Selbsttest starten“ führt in die Geschäftskonto-Runde mit der Herkunft „blog“ (Kennung fgbl…), nicht in den Vergleich. */
const SELBSTTEST = geschaeftCheckLink("blog");
const ANKER_GESCHAEFT = ANKER_VERGLEICH["/vergleich/geschaeftskonto"] ?? "Geschäftskonto-Vergleich";
/** Regel 7: Rubrik als Props am Kopf und im Schema. */
const RUBRIK = { rubrik: "Geschäftskonto", ziel: VERGLEICH };

export const TITEL = "Geschäftskonto eröffnen als Muslim: welches Konto ohne Zinsen passt?";
export const TITLE_TAG = "Geschäftskonto eröffnen 2026: welches Konto ohne Zinsen?";
const VEROEFFENTLICHT = { text: "25.11.2026", iso: "2026-11-25T09:00:00+01:00" };
const AKTUALISIERT = { text: "06.12.2026", iso: "2026-12-06T09:00:00+01:00" };
const RECHTSHINWEIS =
  "Die Reihenfolge ist die unseres Geschäftskonto-Vergleichs.";

/* ------------------------------------------------------------------ */
/* Daten, alle aus dem Geschäftskonto-Vergleich                        */
/* ------------------------------------------------------------------ */

const ANZAHL = geschaeftskontoAnzeige.length;
const ANBIETER = new Set(geschaeftskontoAnzeige.map((a) => a.haus ?? a.id)).size;
const RANG = rangfolge(geschaeftskontoAnzeige, "geschaeftskonto", { finanzMax: GESCHAEFT_FINANZ_MAX }).gerankt;
/** Ein Platz je Haus wie im Vergleich (VG21-03, `src/lib/hausGruppen.ts`): Platz 1 bis 24 zählen die Häuser mit ihrem besten Tarif. */
const HAEUSER = nachHaus(RANG.map((b) => b.anbieter));
const platzVon = (id: string) => {
  const i = HAEUSER.findIndex((g) => g.haupt.id === id);
  return i >= 0 ? i + 1 : undefined;
};
const OHNE_ZINSEN = geschaeftskontoAnzeige.filter((a) => a.werte.zinsfreiAbStart === "gut").length;

/**
 * Je Anbieter das erste Konto der Rangfolge (eigener Vorschlag SEO84: zwei N26-Tarife nebeneinander helfen dem Leser nicht,
 * die Reihenfolge der Häuser bleibt die des Vergleichs). Nur Konten ohne Guthabenzins, ohne Dispo ab Start und mit Karte ohne Kredit.
 */
const JE_HAUS: RohAnbieter[] = (() => {
  const gesehen = new Set<string>();
  const aus: RohAnbieter[] = [];
  for (const b of RANG) {
    const a = b.anbieter;
    const haus = a.haus ?? a.id;
    if (gesehen.has(haus)) continue;
    gesehen.add(haus);
    if (a.werte.zinsfreiAbStart === "gut" && a.werte.keinDispoAbStart === "gut" && a.werte.karteOhneKredit === "gut") aus.push(a);
  }
  return aus;
})();
const TOP = JE_HAUS.slice(0, 5);
const KT = geschaeftskontoAnzeige.find((a) => a.haus === "kt-bank");

const name = (a: RohAnbieter) => `${a.name} ${a.produkt ?? ""}`.trim();
const anker = (a: RohAnbieter) => `konto-${a.haus ?? a.id}`;
const w = (a: RohAnbieter, k: string) => String(a.werte[k] ?? "");
const reihe = (teile: string[]) => (teile.length > 1 ? `${teile.slice(0, -1).join(", ")} und ${teile[teile.length - 1]}` : teile[0] ?? "");

/** „Für wen“ in Alltagswörtern: Freiberufler und Gewerbe, sonst die Rechtsformen aus den Daten. */
const fuerWen = (a: RohAnbieter) => w(a, "fuerWen").replace(/, /g, ", ");
const kontofuehrung = (a: RohAnbieter) => (w(a, "kontofuehrung") === "0 €" ? "0 € im Monat" : `${w(a, "kontofuehrung")} im Monat`);
const unterkonten = (a: RohAnbieter) => {
  const u = w(a, "unterkonten");
  return u === "Unbegrenzt" ? "beliebig viele" : u === "Keine" ? "keine" : u;
};

/** „Am besten für“ je Haus (höchstens sechs Wörter), aus Rechtsform und Kosten der Daten. */
const BEST_FUER: Record<string, (a: RohAnbieter) => string> = {
  n26: () => "Freiberufler mit Unterkonten",
  vivid: (a) => vividBestFuer(a),
  accountable: () => "Freiberufler, Gewerbe und GbR",
  bunq: () => "Bargeld einzahlen ohne Gebühr",
  ing: () => "OHG und KG mit Bargeld",
};
const bestFuer = (a: RohAnbieter) => BEST_FUER[a.haus ?? ""]?.(a) ?? fuerWenSatz(a);

/** Punkte je Konto, nur Werte aus der Tabelle des Vergleichs. */
const punkte = (a: RohAnbieter): string[] => [
  `Kontoführung: ${kontofuehrung(a)}`,
  `Buchungen: ${w(a, "buchungen")}`,
  `Debitkarte: ${w(a, "debitkarte")}`,
  `Unterkonten: ${unterkonten(a)}`,
  `Für: ${fuerWen(a)}`,
];

const ERSTES = TOP[0];



const must = <T,>(x: T | null | undefined, was: string): T => {
  if (x == null) throw new Error(`Geschäftskonto-Daten fehlen: ${was}`);
  return x;
};
/** Platz 1 der Konten mit Partnerlink für Block 3, Karte rechts und Schluss (Name und Link aus den Daten, nie von Hand). */
const NR_EINS = must(ERSTES, "Platz 1 der Geschäftskonten");
const NR_EINS_LOGO = { id: NR_EINS.id, name: NR_EINS.name, domain: NR_EINS.domain };
const NR_EINS_LINK = must(NR_EINS.link, "Partnerlink von Platz 1");
const SCHLUSS = {
  titel: `Keine Zinsen, kein Dispo: mein Platz 1 unter ${ANZAHL} Geschäftskonten`,
  knopfText: "Ich möchte starten",
  ziel: NR_EINS_LINK,
  partner: true,
};
/** Die Logos im Block 1 sind die drei Konten der Top 3 (Freebie /vorlagen/geschaeftskonto-vergleich, Ziel des Knopfs), seit VW6D (16.12.2026) die echte Top 3, auch ohne Partnerlink. */
const TOP_LOGOS = GESCHAEFT_PLAETZE.map((a) => ({ id: a.id, name: a.name, domain: a.domain }));

/** Daten, die fest im Text stehen und nur gelten, solange der Vergleich sie trägt (Test). */
export const DATEN_AUSSAGEN = {
  /** „5 Konten vorn“: genug Häuser mit Zinsfreiheit, ohne Dispo und mit Karte ohne Kredit */
  fuenfVorn: TOP.length === 5,
  /** Alle fünf haben laut Daten eine Debitkarte (Satz unter „Kreditkarte oder Debitkarte“) */
  alleDebitkarte: TOP.every((a) => w(a, "debitkarte") !== ""),
  /** Die drei Logos im Block 1 sind die drei Konten der Top 3 im Freebie */
  dreiLogos: TOP_LOGOS.length === 3,
  /** Platz 1 hat einen Partnerlink */
  nrEinsMitLink: Boolean(NR_EINS.link),
  /** Die KT Bank steht im Vergleich */
  ktDa: Boolean(KT),
};

/** Antwort zuerst (Regel 1, 5): beginnt wortgleich mit dem Hauptwort, Name und Zahl aus den Daten, unter 300 Zeichen. */
export const ANTWORT_ZUERST = `Geschäftskonto eröffnen als Muslim: Bei ${OHNE_ZINSEN} von ${ANZAHL} Konten in unserem Vergleich läuft das Konto ohne Zinsen. Platz 1 hat ${name(NR_EINS)}.`;
export const META = `Geschäftskonto eröffnen und dabei auf Zinsen und Dispo achten: ${OHNE_ZINSEN} von ${ANZAHL} Konten laufen ohne Zinsen. Die fünf vorn im Vergleich, mit Kosten und Unterkonten.`;

const WICHTIGSTES: { lead: string; text: ReactNode }[] = [
  {
    lead: `${OHNE_ZINSEN} von ${ANZAHL} Konten gehen ohne Zinsen.`,
    text: "Bei diesen Konten zahlt das Hauptkonto keinen Guthabenzins.",
  },
  { lead: "Kein Dispo ab Start.", text: "Ein Dispo ist ein Kredit mit Zinsen. Bei den Konten vorn gibt es keinen." },
  {
    lead: `Platz 1 ist ${name(NR_EINS)}.`,
    text: `${kontofuehrung(NR_EINS)}, ${unterkonten(NR_EINS)} Unterkonten, für ${fuerWenSatz(NR_EINS)}.`,
  },
  {
    lead: "Die KT Bank hat ein Geschäftskonto ohne Zinsen.",
    text: "Es läuft laut Antrag unverzinslich und ohne Dispo, die Eröffnung geht nur in der Filiale.",
  },
];

/**
 * Tabelle „Was passt zu wem“ (Seiten-Prüfer SEO84 MUSS 4): je Bedarf das Konto mit dem besten Platz, das laut Daten dazu passt
 * (Rechtsform aus fuerWen, Kosten aus kontofuehrung, Bargeld aus einzahlen). Fehlt ein Konto in den Daten, fällt die Zeile weg.
 */
/* Seit 07.12.2026 (Regel 20 in `rangfolge.ts`) steht hier kein Kontoname mehr von Hand: Die ersten drei Zeilen sind die der Tabelle des Vergleichs (`geschaeftsWasPasst`,
   aus der Rangfolge), die vierte das beste Konto der Rangfolge mit kostenlosem Bargeld-Einzahlen. */
const zeileVon = (wenn: string) => geschaeftsWasPasst.find((z) => z.wenn === wenn)?.a;
const GBR_KONTO = zeileVon("eine GbR, UG oder GmbH führst");
const WAS_PASST: { wenn: string; a: RohAnbieter | undefined }[] = [
  "Freiberufler oder Gewerbe bist und Unterkonten für die Steuer willst",
  "Freiberufler oder Gewerbe bist und im Monat nichts zahlen willst",
  "eine GbR, UG oder GmbH führst",
]
  .map((wenn) => ({ wenn, a: zeileVon(wenn) }))
  .concat([{ wenn: "Bargeld einzahlen willst, ohne dafür zu zahlen", a: geschaeftsBargeldFrei() }]);


const FRAGEN: Frage[] = [
  {
    // ki_frage der Zeile Z07 wörtlich; Antwort nur aus den Daten des Vergleichs.
    frage: "Welches Geschäftskonto ist für Muslime geeignet?",
    antwort: [
      `Geeignet sind Konten, die ohne Zinsen auf dem Guthaben und ohne Dispo ab Start laufen. In unserem Vergleich sind das ${OHNE_ZINSEN} von ${ANZAHL} Konten.`,
      `Platz 1 hat ${name(NR_EINS)}, am besten für ${fuerWenSatz(NR_EINS)}. Für eine GbR, UG oder GmbH steht ${GBR_KONTO ? name(GBR_KONTO) : "ein anderes Konto"} am weitesten vorn.`,
    ],
  },
  {
    frage: "Gibt es ein islamisches Geschäftskonto in Deutschland?",
    antwort: [
      "Die KT Bank schreibt über sich, sie sei die „erste und einzige Bank in Deutschland und in der Eurozone mit islamkonformem Geschäftsmodell“.",
      "Ihr Geschäftskonto wird laut Antrag unverzinslich und ohne Dispo geführt, eröffnen kannst du es in einer Filiale. Daneben gibt es Konten anderer Banken, die ohne Zinsen und ohne Dispo laufen.",
    ],
  },
  {
    frage: "Ist ein Geschäftskonto mit Zinsen haram?",
    antwort: [
      "Zinsen gelten im Islam als Riba, mehr dazu im Beitrag Zinsen im Islam. Darum stehen in unserem Vergleich zuerst Konten, deren Guthaben nicht verzinst wird.",
      "Zahlt ein Anbieter Zinsen auf das Guthaben, steht sein Konto ganz hinten.",
    ],
  },
  {
    frage: "Gibt es ein Geschäftskonto mit Dispo ohne Zinsen?",
    antwort: [
      "Ein Dispo ist ein Kredit mit Sollzinsen. Bei den Konten vorn in unserem Vergleich gibt es nach der Eröffnung keinen.",
      "Die KT Bank schreibt im Antrag: „Ein Dispositionskredit wird nicht eingeräumt.“",
    ],
  },
  {
    frage: "Wie kann ich ein KT Bank Geschäftskonto eröffnen?",
    antwort: [
      "Nur persönlich in einer Filiale der KT Bank. Die Bank schreibt, dass ihre Geschäftskundenberater dort die Eröffnung mit dir machen.",
      "Eine Online-Eröffnung für das Geschäftskonto nennt sie nicht.",
    ],
  },
  {
    frage: "Was mache ich mit Tagesgeld und Unterkonten mit Zins?",
    antwort: [
      "Eröffne sie nicht. Bei vielen Geschäftskonten läuft der Zins nur über so ein eigenes Konto.",
      "Bei den fünf Konten vorn auf dieser Seite entsteht es nur, wenn du es selbst eröffnest.",
    ],
  },
  {
    frage: "Kann ich als Freiberufler mein Privatkonto nutzen?",
    antwort: [
      "Für Freiberufler und Einzelunternehmer ist ein eigenes Geschäftskonto keine Pflicht. Es trennt aber Privates und Geschäftliches.",
      "Eine GmbH oder UG braucht ein Konto auf den Namen der Gesellschaft.",
    ],
  },
];

/** Inhaltsverzeichnis wie bei Base44: alle H2, dazu die Einträge als H3. */
const EINTRAEGE: InhaltEintrag[] = [
  { id: "kurz-gesagt", titel: "Kurz gesagt" },
  { id: "geeignet", titel: "Welches Geschäftskonto ist für Muslime geeignet?" },
  { id: "worauf-achten", titel: "Worauf achtest du als Muslim beim Geschäftskonto?" },
  { id: "konten", titel: "Welche fünf Geschäftskonten liegen in unserem Vergleich vorn?" },
  ...TOP.map((a, i) => ({ id: anker(a), titel: `${String(i + 1).padStart(2, "0")}. ${name(a)}`, tief: true })),
  ...(KT ? [{ id: "kt-bank", titel: "Gibt es ein islamisches Geschäftskonto? Das KT Bank Geschäftskonto" }] : []),
  { id: "was-passt", titel: "Welches Geschäftskonto ohne Zinsen passt zu dir?" },
  { id: "haeufige-fragen", titel: "Häufige Fragen" },
];

/* ------------------------------------------------------------------ */
/* Schema                                                              */
/* ------------------------------------------------------------------ */

export const graph = () => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": `${URL_VOLL}#beitrag`,
      headline: TITEL,
      description: META,
      mainEntityOfPage: URL_VOLL,
      url: URL_VOLL,
      author: { "@id": `${SITE}/ueber-mich#elias` },
      publisher: { "@id": `${SITE}/#organization` },
      isPartOf: { "@type": "Blog", "@id": `${SITE}/blog#blog`, name: "finanzmuslim Blog", url: `${SITE}/blog` },
      datePublished: VEROEFFENTLICHT.iso,
      dateModified: AKTUALISIERT.iso,
      inLanguage: "de",
      image: `${SITE}${TITELBILD_F_JPG}`,
    },
    {
      "@type": "ItemList",
      "@id": `${URL_VOLL}#liste`,
      name: "Geschäftskonten ohne Zinsen und ohne Dispo ab Start im Vergleich",
      numberOfItems: TOP.length,
      itemListOrder: "https://schema.org/ItemListOrderAscending",
      itemListElement: TOP.map((a, i) => ({ "@type": "ListItem", position: i + 1, name: name(a), url: `${URL_VOLL}#${anker(a)}` })),
    },
    faqSchema(FRAGEN, URL_VOLL),
    brotkrumenSchema({ rubrik: RUBRIK.rubrik, rubrikZiel: RUBRIK.ziel, titel: TITEL, url: URL_VOLL }),
    {
      "@type": "Person",
      "@id": `${SITE}/ueber-mich#elias`,
      name: "Elias El-Gendy",
      jobTitle: "Gründer von finanzmuslim",
      description: BIO,
      url: `${SITE}/ueber-mich`,
      image: `${SITE}/elias-el-gendy.webp`,
      worksFor: { "@id": `${SITE}/#organization` },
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

const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

/** Ein Konto als Eintrag wie bei Base44: Platz aus dem Vergleich, was du für 0 % Zinsen tust, Partnerlink mit Sternchen; keine Fotos (nur Haupt-Screenshots von Anbieterseiten, liegen nicht vor). */
const Konto = ({ a, nummer }: { a: RohAnbieter; nummer: number }) => {
  const tun = zinsHinweis("geschaeftskonto", a);
  const platz = platzVon(a.id);
  return (
    <Base44Eintrag
      id={anker(a)}
      nummer={nummer}
      name={name(a)}
      foto={null}
      absaetze={[
        `${platz ? `Platz ${platz} von ${ANBIETER} im Vergleich. ` : ""}Keine Zinsen auf dem Guthaben und kein Dispo ab Start.`,
        ...(tun ? [`Was du für 0 % Zinsen tust: ${tun}`] : []),
        ...(a.link
          ? [
              <Base44Link key="eroeffnen" href={a.link} partner>
                {a.name} Geschäftskonto eröffnen*
              </Base44Link>,
            ]
          : []),
      ]}
      passtLabel="Am besten für:"
      passtZu={bestFuer(a)}
      punkte={[`Debitkarte: ${w(a, "debitkarte")}`, `Unterkonten: ${unterkonten(a)}`, `Für: ${fuerWen(a)}`]}
      kosten={`${kontofuehrung(a)}, Buchungen: ${w(a, "buchungen")}.`}
    />
  );
};

const GeschaeftskontoFuerMuslime = () => (
  <main className="bg-background">
    <Seo title={TITLE_TAG} description={META} path={PFAD} noindex image={`${SITE}${TITELBILD_F_JPG}`} jsonLd={graph()} />
    <Base44Seite
      kopf={
        <Base44Kopf
          titel={TITEL}
          bild={<Base44Titelbild alt="Das Zeichen von finanzmuslim auf blauer Fläche" />}
          veroeffentlicht={VEROEFFENTLICHT}
          aktualisiert={AKTUALISIERT}
          url={URL_VOLL}
          rubrik={RUBRIK.rubrik}
          rubrikZiel={RUBRIK.ziel}
        />
      }
      inhalt={<Base44Inhalt eintraege={EINTRAEGE} immerKleben />}
      rechts={<Base44AufrufRechts {...SCHLUSS} logo={NR_EINS_LOGO} />}
      schluss={<Base44Schluss {...SCHLUSS} anbieter={NR_EINS.name} logo={NR_EINS_LOGO} />}
      fuss={<p className="max-w-[760px] text-[13px] leading-relaxed text-muted-foreground">{RECHTSHINWEIS}</p>}
    >
      {/* Antwort zuerst (Regel 5). */}
      <Fliesstext>
        <p>{ANTWORT_ZUERST}</p>
      </Fliesstext>

      <section>
        <H2 id="kurz-gesagt">Kurz gesagt</H2>
        <Fliesstext>
          <ul>
            {WICHTIGSTES.map((x) => (
              <li key={x.lead}>
                <strong>{x.lead}</strong> {x.text}
              </li>
            ))}
          </ul>
          {/* Regel 25: die Money Page im ersten Drittel. */}
          <p>
            Alle {ANZAHL} Konten nebeneinander siehst du unter <Base44Link href={VERGLEICH}>{ANKER_GESCHAEFT}</Base44Link>.
          </p>
        </Fliesstext>
      </section>

      {/* Block 1 (Regel 15 a): Top 3 der Geschäftskonten, zum Freebie, vor der ersten Antwort-H2. */}
      <Base44Aufruf erster form="top3" titel={`Meine Top 3 Geschäftskonten aus ${ANZAHL}`} knopfText="Zu meiner Top 3" ziel={TOP3_ZIEL_GESCHAEFT} logos={TOP_LOGOS} stelle="text-frueh" />

      <section>
        <H2 id="geeignet">Welches Geschäftskonto ist für Muslime geeignet?</H2>
        <Fliesstext>
          <p>
            Geeignet sind Konten, die ohne Zinsen und ohne Dispo ab Start laufen. Hier die fünf Anbieter vorn in unserem Vergleich, jeder mit seinem Konto auf dem
            besten Platz.
          </p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Konto"
            beschriftung="Die fünf Geschäftskonten vorn im Vergleich: für wen, Kontoführung und Unterkonten"
            spalten={["Für", "Kontoführung", "Unterkonten"]}
            zeilen={TOP.map((a) => ({
              schluessel: a.id,
              merkmal: name(a),
              werte: [fuerWen(a), w(a, "kontofuehrung"), unterkonten(a)],
            }))}
          />
        </div>
      </section>

      {/* Block 2 (Regel 15 b): Selbsttest zum Check, unter der Tabelle. */}
      <Base44Aufruf form="match" art="konto" titel={selbsttestTitel("konto", ANZAHL)} knopfText={SELBSTTEST_TEXT} ziel={SELBSTTEST} stelle="text-kurz" />

      <section>
        <H2 id="worauf-achten">Worauf achtest du als Muslim beim Geschäftskonto?</H2>
        <Fliesstext>
          <p>
            Ich habe {ANZAHL} Geschäftskonten von {ANBIETER} Anbietern verglichen. Bei jedem habe ich auf vier Dinge geachtet: Zinsen auf dem Guthaben, Dispo ab Start, eine Karte ohne
            Kredit und die Kosten. Wo die Bank nichts Klares schreibt, haben wir nachgefragt.
          </p>
        </Fliesstext>
        <H3>Zinsen auf dem Guthaben</H3>
        <Fliesstext>
          <p>
            Zinsen gelten im Islam als Riba. Zahlt ein Geschäftskonto Zinsen auf dein Guthaben, steht es in unserem Vergleich ganz hinten.
          </p>
          <p>
            Oft stecken die Zinsen auf Geschäftskonto-Guthaben aber in einem zweiten Konto: Tagesgeld, Zinskonto oder ein Geldmarktfonds. Die eröffnest du nicht.
          </p>
          <p>
            Mehr dazu erklärt der Beitrag „<Base44Link href="/blog/zinsen-im-islam">{TITEL_ZINSEN_IM_ISLAM}</Base44Link>“.
          </p>
        </Fliesstext>
        <H3>Dispo und Kreditrahmen</H3>
        <Fliesstext>
          <p>
            Ein Dispo ist ein Kredit mit Sollzinsen. Ob es beim Geschäftskonto Dispo ab der Eröffnung gibt, steht in den Bedingungen der Bank.
          </p>
          <p>Bei den Konten vorn in unserem Vergleich gibt es keinen: Einen Kredit gibt es dort höchstens auf deinen Antrag.</p>
        </Fliesstext>
        <H3>Kreditkarte oder Debitkarte</H3>
        <Fliesstext>
          <p>Eine Kreditkarte ist ein Kredit, den du später zurückzahlst. Mit einer Debitkarte zahlst du nur von deinem Guthaben.</p>
          <p>Alle fünf Konten vorn haben eine Debitkarte.</p>
          <p>
            Dein Privatkonto stellst du um, wie es der Beitrag „<Base44Link href="/blog/girokonto-ohne-zinsen">{TITEL_GIRO_OHNE_ZINSEN}</Base44Link>“ beschreibt.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id="konten">Welche fünf Geschäftskonten liegen in unserem Vergleich vorn?</H2>
        <Fliesstext>
          <p>
            Diese {TOP.length} Anbieter stehen in unserem <Base44Link href={VERGLEICH}>{ANKER_GESCHAEFT}</Base44Link> vorn. Je Anbieter zeige ich das Konto mit dem besten Platz.
          </p>
        </Fliesstext>
        {TOP.map((a, i) => (
          <Konto key={a.id} a={a} nummer={i + 1} />
        ))}
      </section>

      {KT && (
        <section>
          <H2 id="kt-bank">Gibt es ein islamisches Geschäftskonto? Das KT Bank Geschäftskonto</H2>
          <Fliesstext>
            <p>
              Die KT Bank schreibt über sich, sie sei die „erste und einzige Bank in Deutschland und in der Eurozone mit islamkonformem Geschäftsmodell“. In unserem Vergleich ist ihr
              Geschäftskonto als Islamic-Konto markiert.
            </p>
            <p>{zinsHinweis("geschaeftskonto", KT) ?? ""} Im Antrag steht auch: „Ein Dispositionskredit wird nicht eingeräumt.“</p>
            <p>
              Die Kontoführung kostet {w(KT, "kontofuehrung")}, Buchungen ohne Papier sind frei. Die Debitkarte: {w(KT, "debitkarte")}. Eröffnen kannst du das Konto nur in einer Filiale.
            </p>
          </Fliesstext>
        </section>
      )}

      <section>
        <H2 id="was-passt">Welches Geschäftskonto ohne Zinsen passt zu dir?</H2>
        <Fliesstext>
          <p>Das passende Konto hängt vor allem an deiner Rechtsform und daran, ob du Bargeld einzahlst.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Wenn du …"
            beschriftung="Welches Geschäftskonto zu welcher Rechtsform und welchem Bedarf passt, mit Kontoführung"
            spalten={["Nimm", "Kontoführung"]}
            zeilen={WAS_PASST.filter((z) => z.a).map(({ wenn, a }) => ({
              schluessel: `wenn-${a!.id}`,
              merkmal: wenn,
              werte: [
                a!.link ? (
                  <Base44Link key="nimm" href={a!.link} partner>
                    {name(a!)}*
                  </Base44Link>
                ) : (
                  <Base44Link key="nimm" href={VERGLEICH}>
                    {name(a!)}
                  </Base44Link>
                ),
                w(a!, "kontofuehrung"),
              ],
            }))}
          />
        </div>
        <Fliesstext>
          <p>
            Willst du ein Konto bei der KT Bank und hast eine Filiale in der Nähe, lies oben den Abschnitt zur KT Bank. Konten für jede Rechtsform findest du unter{" "}
            <Base44Link href={VERGLEICH}>{ANKER_GESCHAEFT}</Base44Link>.
          </p>
        </Fliesstext>
      </section>

      {/* Block 3 (Regel 15 c): Platz 1 aus den Daten, direkt zum Partner. Danach im Text kein Aufruf mehr. */}
      <Base44Aufruf
        form="eins"
        titel={`Platz ${platzVon(NR_EINS.id) ?? 1} von ${ANBIETER} Anbietern: ${NR_EINS.name}`}
        satz={`${kontofuehrung(NR_EINS)}, ${unterkonten(NR_EINS)} Unterkonten, keine Zinsen und kein Dispo ab Start.`}
        knopfText={`Zu ${NR_EINS.name}`}
        ziel={NR_EINS_LINK}
        partner
        logos={[NR_EINS_LOGO]}
        stelle="text-nr1"
      />

      <PartnerHinweis />

      <section>
        <H2 id="haeufige-fragen">Häufige Fragen</H2>
        <FragenOffen fragen={FRAGEN} />
      </section>
    </Base44Seite>
  </main>
);

export default GeschaeftskontoFuerMuslime;
