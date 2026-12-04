import { Fragment, type ReactNode } from "react";
import { Link } from "react-router-dom";
import Seo from "@/components/Seo";
import { BIO, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE } from "@/components/blog/bausteine";
import { Fliesstext, FragenOffen, H2, H3, MATCH_ZIEL, RuhigeTabelle, TitelbildStartseiten, brotkrumenSchema, faqSchema, topDrei, type Frage, type StartseitenBild } from "@/components/blog/bausteine2";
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
  Base44TitelbildLogos,
  PartnerHinweis,
  SELBSTTEST_TEXT,
  type EintragFoto,
  type InhaltEintrag,
} from "@/components/blog/bestenlisteBase44";
import { ANKER_BEITRAG, ANKER_VERGLEICH } from "@/data/ankertexte";
import { kostenKurz } from "@/data/kostenKurz";
import { kreditSache, zinsHinweis } from "@/data/zinsHinweise";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { DEPOT_HALAL_SATZ, anzahl, depotAnzahl, depotOhneZinsen, depotReihe, tradeRepublic, tradeRepublicText } from "@/data/depotRatgeber";
import { fotoDa } from "@/lib/blogFotos";
import { FLATEX_RISIKO, flatexWertHinweis, istFlatexDepot, istFlatexLink } from "@/data/flatexHinweise";

/**
 * „Beste Trade Republic Alternative 2026: 6 Depots für Muslime“, Neubau SEO103-8 am 03.12.2026 nach dem Muster der Bestenlisten (/blog/halal-etf, /blog/bestes-bankkonto-fuer-muslime;
 * Elias SEO102-15: „die neue Blockvorlage ist die endgültige Vorlage … Nicht, dass du irgendwie einen Mix machst“). Die alte Seite (SEO82 bis SEO87, Kopf wie frontal, Karussell,
 * Google-Kasten, Anbieter-Kästen) ist ersetzt. Aufbau nach der Themenliste E2 (zite „12 Best Asana Alternatives“: die Alternativen auf einen Blick, warum Leute wechseln, welche passt,
 * Tabelle, je Platz „am besten für“, wie verglichen, Fragen) in der Ordnung der Muster: Einstieg, Block 1 (Top 3 des Depot-Vergleichs), Überblick mit Tabelle, Block 2 (Selbsttest),
 * die Liste, Block 3 („Platz 1 von N“ mit Partnerlink), danach Ruhe bis zum Schluss. Kein Google-Kasten (VG24-08), keine Knöpfe unter den Einträgen.
 *
 * Jede Zahl kommt aus den Daten des Depot-Vergleichs (`depotReihe`, `anzahl`, Werte des Anbieters, `zinsHinweis`, `kreditKurz`), nichts ist abgetippt: Die Alternativen sind die vordersten Depots
 * der Reihe vor Trade Republic, ohne Trade Republic. Ändert sich die Rangfolge oder ein Wert, zieht die Seite mit; was fest geschrieben ist und nur stimmt, solange die Daten es tragen,
 * hat eine Bedingung (Test tradeRepublicAlternative.test.tsx). Trade Republic wird nicht schlechtgeredet (memory/eigene-produkte-nie-schlechtreden.md): Es geht ohne Zinsen, der Haken ist die Auswahl.
 * Kein „getestet“: Elias hat noch nicht gesagt, wo er eigene Konten hat.
 *
 * Geprüfte Sätze der alten Seite, die wörtlich bleiben (Halal-Prüfer SEO82, Karte trade-republic-alternative.seo.json): der Zinssatz aus `zinsHinweis` („Trade Republic zahlt Zinsen auf dein
 * Cash erst, wenn du die Zinsfunktion in der App einschaltest. Lass sie aus.“), „Trade Republic kannst du ohne Zinsen nutzen, wenn die Zinsfunktion in der App aus ist.“, `DEPOT_HALAL_SATZ`,
 * „Zinsen sind Riba, und Riba ist im Islam verboten.“, „Bei X hat dein Guthaben 0 % Zinsen. Bei Y lässt du die Zinsen aus.“, der Kreditsatz bei flatex aus den Daten, der Depotübertrag
 * ohne Entgelt (BGH XI ZR 200/03). Kein neues Halal-Urteil, nur Sachsätze aus den Daten.
 */

const PFAD = "/blog/trade-republic-alternative";
const URL_VOLL = `${SITE}${PFAD}`;
const DEPOT = "/vergleich/depot";
const ANKER_DEPOT = ANKER_VERGLEICH[DEPOT];
const VEROEFFENTLICHT = { text: "25.11.2026", iso: "2026-11-25T09:00:00+01:00" };
// Am 03.12.2026 neu gebaut (Muster, Daten aus dem Depot-Vergleich).
const AKTUALISIERT = { text: "03.12.2026", iso: "2026-12-03T09:00:00+01:00" };
const RECHTSHINWEIS =
  "Dieser Beitrag dient zu Bildungszwecken, ist keine Fatwa und keine Anlageberatung. Die Reihenfolge folgt unserem Depot-Vergleich. Investitionen in Wertpapiere sind mit Risiken verbunden, bis hin zum Totalverlust.";

/** Tabellen in der weißen Karte (R7, Base44: „das Schwarz ist dicker“): Namen in der ersten Spalte fett und dunkel, Unterzeile lesbar. */
const TABELLE_KLASSE =
  "[&_tbody_th]:font-extrabold [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

/* ------------------------------------------------------------------ */
/* Daten, alle aus dem Depot-Vergleich                                 */
/* ------------------------------------------------------------------ */

const must = <T,>(x: T | null | undefined, was: string): T => {
  if (x == null) throw new Error(`Zählung fehlt: ${was}`);
  return x;
};

const tr = (tradeRepublic as RohAnbieter | undefined) ?? (depotReihe.find((a) => a.id === "trade-republic-depot") as RohAnbieter);
const TR_PLATZ = depotReihe.findIndex((a) => a.id === tr.id) + 1;
/** Alle Depots vor Trade Republic in der Reihenfolge des Vergleichs; die ersten sechs stehen in der Liste. */
const VORAN = depotReihe.slice(0, TR_PLATZ - 1);
export const MAX_LISTE = 6;
export const DEPOTS: RohAnbieter[] = VORAN.slice(0, MAX_LISTE);
const WEITERE: RohAnbieter[] = VORAN.slice(MAX_LISTE);
const N = DEPOTS.length;

const platzIm = (a: RohAnbieter) => depotReihe.findIndex((x) => x.id === a.id) + 1;
const kurzId = (a: RohAnbieter) => a.id.replace(/-(direkt-)?depot$|-free-broker$/, "");
const reihe = (teile: string[]) => (teile.length > 1 ? `${teile.slice(0, -1).join(", ")} und ${teile[teile.length - 1]}` : (teile[0] ?? ""));
const ZAHLWORT = ["null", "ein", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf"];
const zahlWort = (n: number) => ZAHLWORT[n] ?? String(n);
const gross = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const nbsp = (s: string) => s.replace(/(\d)\s?€/g, "$1 €");
/** Kosten ohne Kleingedrucktes (Tor S-KLEINGEDRUCKT, Elias SEO63): „ab 500€: 0€“ wird „von 500 € an kostenlos“. Der Betrag bleibt, nur die Form ändert sich. */
const sauber = (s: string) => s.replace(/\bab ([\d.]+) ?€: ?0 ?€/g, "von $1 € an kostenlos").replace(/\bab ([\d.]+) ?€/g, "von $1 € an");
const order = (a: RohAnbieter) => nbsp(sauber(kostenKurz(a.id, "orderkosten") ?? String(a.werte.orderkosten ?? "")));
const orderZahl = (a: RohAnbieter) => Number((order(a).match(/\d+(?:,\d+)?/)?.[0] ?? "NaN").replace(",", "."));
const euroZahl = (n: number) => `${n.toFixed(2).replace(".", ",").replace(",00", "")} €`;
const werteEuro = (a: RohAnbieter, feld: string) => String(a.werte[feld] ?? "").replace(/\s?€/g, " €");
/** Kleinste Sparrate aus „5€ bis 10.000€“ als Zahl und als Text. */
const sparrateMin = (a: RohAnbieter) => /^([\d.,]+)\s?€/.exec(String(a.werte.sparrate ?? ""))?.[1] ?? "";
const woechentlich = (a: RohAnbieter) => /Woche/.test(String(a.werte.intervalle ?? ""));
const taeglich = (a: RohAnbieter) => /Tag/.test(String(a.werte.intervalle ?? ""));

const etf = (a: RohAnbieter) => must(anzahl(a, "halalEtfsFonds"), `Halal ETFs ${a.name}`);
const sukuk = (a: RohAnbieter) => must(anzahl(a, "halalSukuk"), `Sukuk ${a.name}`);
const etc = (a: RohAnbieter) => must(anzahl(a, "halalEdelmetalle"), `ETCs ${a.name}`);
const etfPhrase = (a: RohAnbieter) => (etf(a).x === etf(a).y ? `alle ${etf(a).y}` : `${etf(a).x} der ${etf(a).y}`);
const sukukPhrase = (a: RohAnbieter) => (sukuk(a).x === sukuk(a).y ? `alle ${sukuk(a).y}` : `${sukuk(a).x} der ${sukuk(a).y}`);
const trE = etf(tr);
const trS = sukuk(tr);

const nr1 = topDrei()[0];
const NR_EINS = nr1.anbieter;
const NR_EINS_LOGO = { id: NR_EINS.id, name: NR_EINS.name, domain: NR_EINS.domain };
/** Titelbild und Block 1: die drei vordersten Depots der Liste, in der Reihenfolge des Vergleichs. */
const LOGOS3 = DEPOTS.slice(0, 3).map(({ id, name, domain }) => ({ id, name, domain }));

/** Nur Aussagen, die die Daten tragen (Bedingung; Test prüft jede). */
export const DATEN_AUSSAGEN = {
  /** Alle Alternativen haben mehr Halal ETFs und Fonds als Trade Republic. */
  alleMehrEtfs: DEPOTS.every((a) => etf(a).x > trE.x),
  /** Alle Alternativen haben mehr Sukuk als Trade Republic. */
  alleMehrSukuk: DEPOTS.every((a) => sukuk(a).x > trS.x),
  /** Bei allen kannst du das Guthaben ohne Zinsen lassen (Zins-Ampel grün). */
  alleOhneZinsen: DEPOTS.every((a) => a.werte.zinsfreiAbStart === "gut"),
  /** Depot kostet bei Trade Republic und allen Alternativen 0 €. */
  alleDepotNull: [tr, ...DEPOTS].every((a) => a.werte.depotgebuehr === "0€"),
  /** Trade Republic kaufst du ohne die vier HSBC Islamic ETFs, Comgest und den Franklin Fonds (6 Namen im Beleg). */
  trFehlenSechs: trE.y - trE.x === 6 && /Nicht im Angebot: HSBC MSCI World Islamic Screened, HSBC MSCI USA Islamic Screened, HSBC MSCI Europe Islamic Screened, HSBC MSCI Emerging Markets Islamic Screened Capped, Comgest Growth Europe, Franklin Shariah Technology Fund\./.test(String(tr.quellen?.halalEtfsFonds?.hinweis ?? "")),
  /** Der HSBC MSCI World Islamic fehlt bei Trade Republic (Szene im Einstieg). */
  trOhneHsbcWorld: /Nicht im Angebot: HSBC MSCI World Islamic Screened/.test(String(tr.quellen?.halalEtfsFonds?.hinweis ?? "")),
  /** Die Zinsen bei Trade Republic laufen erst nach eigener Aktivierung (Beleg Zinsseite des Anbieters). */
  trZinsenNurAufWunsch: /Zinsen laufen nicht ohne eigene Aktivierung/.test(String(tr.quellen?.zinsfreiAbStart?.hinweis ?? "")),
  /** Trade Republic ist eine Bank in Deutschland: für den Depotübertrag darf sie kein Entgelt verlangen (BGH XI ZR 200/03). */
  trBankInDeutschland: /GmbH/.test(String(tr.werte.bank ?? "")),
  /** Der Sparplan geht bei Trade Republic jede Woche. */
  trWoechentlich: woechentlich(tr),
};

const zinsTr = zinsHinweis("depot", tr) ?? "";
const trText = tradeRepublicText();
const mehrText = (trText?.mehr ?? []).map((m) => `${m.anbieter.name} ${m.zahl}`);

/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

/**
 * Titel (E2, Elias SEO102-15; Hauptwort „trade republic alternative“, 2.500 Suchen, Ahrefs 03.12.2026): „Beste“ vorn ist erlaubt, kein „getestet“, kein „N … im Vergleich“.
 * Title-Tag unter 60 Zeichen, gleich der H1. Die Zahl ist die der Depots in der Liste.
 */
export const TITEL = `${N} beste Trade Republic Alternativen für Muslime, die ich in 2026 verglichen und gerankt habe`;
/** SEO103 Nacht Schritt 2 (titel-korrektur.tsv, E2): H1 = Karte E2 mit „verglichen und gerankt“ statt „getestet und gerankt“ (Frage F1 an Elias), Title-Tag unter 60 Zeichen. */
export const TITLE_TAG = `Trade Republic Alternative 2026: ${N} beste Depots für Muslime`;
export const META = `Trade Republic Alternative für Muslime: ${N} Depots, bei denen du mehr Halal ETFs kaufst und dein Guthaben ohne Zinsen lässt. Mit Order, Sparplan und Kosten.`;

const H = {
  warum: { id: "warum-leute-von-trade-republic-wechseln", text: "Warum Leute von Trade Republic wechseln" },
  zinsAus: { id: "trade-republic-zinsen-deaktivieren", text: "Trade Republic Zinsen deaktivieren: so geht es" },
  verglichen: { id: "so-haben-wir-verglichen", text: "So haben wir verglichen" },
  kurz: { id: "kurz-gesagt", text: `Die ${N} Trade Republic Alternativen auf einen Blick` },
  tabelle: { id: "vergleichstabelle", text: "Vergleichstabelle" },
  liste: { id: "die-besten-alternativen", text: `Die ${N} besten Alternativen zu Trade Republic` },
  weitere: { id: "weitere-depots-vor-trade-republic", text: "Weitere Depots vor Trade Republic" },
  welche: { id: "welche-alternative-passt", text: "Welche Trade Republic Alternative passt zu dir?" },
  besser: { id: "was-ist-besser-als-trade-republic", text: "Was ist besser als Trade Republic?" },
  merkmale: { id: "worauf-es-ankommt", text: "Worauf es ankommt" },
  apps: { id: "apps-wie-trade-republic", text: "Apps wie Trade Republic" },
  wechsel: { id: "so-wechselst-du-von-trade-republic", text: "So wechselst du von Trade Republic" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zur Trade Republic Alternative" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.warum.id, titel: H.warum.text },
  { id: H.zinsAus.id, titel: "Zinsen deaktivieren", tief: true },
  { id: H.verglichen.id, titel: H.verglichen.text },
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.tabelle.id, titel: H.tabelle.text, tief: true },
  { id: H.liste.id, titel: H.liste.text },
  ...DEPOTS.map((a, i) => ({ id: kurzId(a), titel: `${String(i + 1).padStart(2, "0")}. ${a.name}`, tief: true })),
  { id: H.weitere.id, titel: H.weitere.text },
  { id: H.welche.id, titel: H.welche.text },
  { id: H.besser.id, titel: H.besser.text },
  { id: H.merkmale.id, titel: H.merkmale.text, tief: true },
  { id: H.apps.id, titel: H.apps.text, tief: true },
  { id: H.wechsel.id, titel: H.wechsel.text, tief: true },
  { id: H.fragen.id, titel: H.fragen.text },
];

/* ------------------------------------------------------------------ */
/* „Am besten für“, Fotos, Einträge                                    */
/* ------------------------------------------------------------------ */

/**
 * „Am besten für“ je Depot (Seiten-Prüfer SEO82 MUSS 1; Elias SEO102-01: „nicht Best …, sondern am besten für“): kurz, aus denselben Fakten wie der Eintrag. Jede Zeile hat
 * eine Bedingung aus den Daten; trifft sie nicht mehr zu, steht stattdessen die Zahl der Halal ETFs. Nie „du solltest“.
 */
const amBestenFuer = (a: RohAnbieter): string => {
  const e = etf(a);
  const bedingt: Record<string, () => string | null> = {
    "s-broker-direkt-depot": () => (e.x / e.y >= 0.9 && orderZahl(a) <= 1 ? "viele Halal ETFs und eine kleine Order" : null),
    "smartbroker-plus-depot": () => (sukuk(a).x === sukuk(a).y && etc(a).x === etc(a).y ? "ETFs, Sukuk und Gold in einer App" : null),
    "flatex-depot": () => (e.x === e.y ? "die volle Auswahl an Halal ETFs" : null),
    "traders-place-depot": () => (woechentlich(a) ? "einen Sparplan jede Woche" : null),
    "trading-212-depot": () => (orderZahl(a) === 0 ? "viele kleine Orders ohne Gebühr" : null),
    "scalable-capital-free-broker": () => (/ETF-Kauf ab [\d.]+\s?€: 0/.test(kostenKurz(a.id, "orderkosten") ?? "") ? "große ETF-Käufe ohne Ordergebühr" : null),
  };
  return bedingt[a.id]?.() ?? `${etfPhrase(a)} Halal ETFs`;
};

/**
 * flatex (financeAds, Mail 30.11.2026, Vault data/vergleiche-ausbau/vg17/flatex-compliance/LIESMICH.md: „Wir können nicht [sagen], dass wir die besten für etwas sind. Wir können
 * lediglich die Merkmale aufzeigen, welche Muslime an flatex mögen könnten.“; Prüfer SEO103-8 M1): bei flatex steht kein „am besten für“, sondern das Merkmal ohne Wertung,
 * in der Kurzliste, der Tabelle und im Eintrag. Alle anderen Depots behalten „am besten für“.
 */
const merkmalFlatex = (a: RohAnbieter) => `${etfPhrase(a)} Halal ETFs und Fonds`;
const passtText = (a: RohAnbieter) => (istFlatexDepot(a.id) ? merkmalFlatex(a) : amBestenFuer(a));
const passtLabelVon = (a: RohAnbieter) => (istFlatexDepot(a.id) ? "Was Muslime an flatex mögen könnten:" : "Am besten für:");

/** Ein Foto greift nur, wenn die Datei unter public/blog liegt (D11); sonst bleibt die Stelle leer, nie ein kaputtes Bild. */
const foto = (src: string, alt: string, breite = 1600, hoehe = 816): EintragFoto | null => (fotoDa(src) ? { src, alt, breite, hoehe } : null);

/**
 * Bildschirmfotos der Startseiten, unverändert (Elias SEO99-11 und SEO99-13: echte Screenshots), alle 1600 × 816. Die ersten drei liegen unter /blog/versus, die vier neuen
 * legt der Foto-Helfer ab (Smartbroker+ unter /blog/versus, flatex, Traders Place und Trading 212 unter /blog/depot); bis die Datei da ist, bleibt die Stelle leer.
 */
const FOTOS: Record<string, EintragFoto | null> = {
  "s-broker-direkt-depot": foto(
    "/blog/versus/s-broker-startseite.jpg",
    "Startseite von S Broker: Logo oben links, darunter „Neue Konditionen: Jetzt noch günstiger handeln!“ und „Ab 0,95 € pro Trade“",
  ),
  "smartbroker-plus-depot": foto("/blog/versus/smartbroker-plus-startseite.jpg", "Bildschirmfoto der Startseite von Smartbroker+"),
  "flatex-depot": foto("/blog/depot/flatex-startseite.jpg", "Bildschirmfoto der Startseite von flatex"),
  "traders-place-depot": foto("/blog/depot/traders-place-startseite.jpg", "Bildschirmfoto der Startseite von Traders Place"),
  "trading-212-depot": foto("/blog/depot/trading-212-startseite.jpg", "Bildschirmfoto der Startseite von Trading 212"),
  "scalable-capital-free-broker": foto(
    "/blog/versus/scalable-capital-startseite.jpg",
    "Startseite von Scalable Capital: Logo und Menü oben, groß die Überschrift „Der neue Ruhestandard“ und der Knopf „Konto eröffnen“",
  ),
};
/**
 * Titelbild (SEO103 Nacht Schritt 2, Bildart B1, wie bei den Versus-Beiträgen): die drei vordersten Depots der Liste nebeneinander als Startseiten-Screenshots, darüber ihr echter Platz im
 * Depot-Vergleich, Platz 1 in der Mitte. Es erscheint, sobald alle drei Fotos unter public/blog liegen; bis dahin bleibt das bisherige Logo-Titelbild. Stand: Smartbroker+ und flatex
 * fehlen noch (Lücke, nicht der nächste Platz). Der Zuschnitt von S Broker ist der aus den Versus-Beiträgen (weißer Balken oben und Zipfel unten fallen weg).
 */
const PODEST_LAGE: Record<string, { ausschnitt: string; oben?: number; unten?: number }> = {
  "s-broker-direkt-depot": { ausschnitt: "64%", oben: 0.125, unten: 0.09 },
};
const PODEST_BILDER: StartseitenBild[] | null = (() => {
  const drei = DEPOTS.slice(0, 3);
  if (drei.length < 3 || drei.some((a) => !FOTOS[a.id])) return null;
  return drei.map((a) => ({ src: FOTOS[a.id]!.src, name: a.name, domain: a.domain, platz: platzIm(a), ...(PODEST_LAGE[a.id] ?? { ausschnitt: "50%" }) }));
})();
const FOTO_TR = foto(
  "/blog/versus/trade-republic-startseite.jpg",
  "Startseite von Trade Republic: Logo oben links, ein Mann mit Zeitschrift vor einem Weihnachtsbaum und der Satz „Was bietet deine Bank?“",
);
/** Bild im Schluss (wie die Produktbilder bei Base44): die Seite der Nr. 1, zu der der Knopf führt. */
const SCHLUSS_BILD = NR_EINS.id === "s-broker-direkt-depot" ? foto("/blog/versus/s-broker-startseite.jpg", "Bildschirmfoto der Startseite von S Broker") : null;

/** Name im Text als Link: Partnerlink aus den Daten mit Sternchen, sonst (Trading 212) der Depot-Vergleich. */
const NameLink = ({ a }: { a: RohAnbieter }) =>
  a.link ? (
    <Base44Link href={a.link} partner>
      {a.name}*
    </Base44Link>
  ) : (
    <Base44Link href={DEPOT}>{a.name}</Base44Link>
  );
const Anker = ({ a }: { a: RohAnbieter }) => (
  <a href={`#${kurzId(a)}`} className="font-semibold text-foreground hover:text-primary">
    {a.name}
  </a>
);

/** Was bei einem Depot fehlt, aus dem Beleg der Halal-ETF-Zeile („Nicht im Angebot: …“). */
const fehlt = (a: RohAnbieter): string[] => {
  const m = /Nicht im Angebot: (.*?)\.?$/.exec(String(a.quellen?.halalEtfsFonds?.hinweis ?? ""));
  return m ? m[1].split(/, /).map((s) => s.replace(/ \(.*\)$/, "")) : [];
};

const eintragsText = (a: RohAnbieter): { absaetze: ReactNode[]; punkte: string[]; kosten: string } => {
  /** Pflicht-Fußnoten von flatex (financeAds) hinter „Depot 0 €“ und „ETF-Sparplan 0 €“, gleicher Wortlaut wie im Depot-Vergleich (`flatexWertHinweis`); bei anderen Depots leer. */
  const fussnote = (key: string) => {
    const h = flatexWertHinweis(a.id, key);
    return h ? ` (${h})` : "";
  };
  const e = etf(a);
  const zins = zinsHinweis("depot", a) ?? "";
  const kredit = kreditSache(a);
  const f = fehlt(a);
  const spar = sparrateMin(a);
  const sparText = `Sparplan schon mit ${spar} €${woechentlich(a) ? `, auch jede Woche${taeglich(a) ? " und jeden Tag" : ""}` : ""}`;
  const hsbcAlle = f.length > 0 && f.every((x) => /^HSBC/.test(x));
  const dritter =
    a.id === "scalable-capital-free-broker" && a.werte.handelsplaetze === "DE"
      ? "Du kaufst nur an deutschen Börsen."
      : hsbcAlle
        ? `Es fehlen die ${zahlWort(f.length)} Halal ETFs von HSBC.`
        : f.length === 1
          ? `Es fehlt nur der ${f[0]}.`
          : f.length === 2
            ? `Es fehlen ${f[0]} und ${f[1]}.`
            : f.length > 2
              ? `Es fehlen ${f.length} der ${e.y} Halal ETFs und Fonds.`
              : `Alle ${etc(a).y} Gold- und Silber-ETCs.`;
  const kosten = [
    `Depot ${werteEuro(a, "depotgebuehr")}${fussnote("depotgebuehr")}`,
    /^0\s?€$/.test(String(a.werte.etfSparplanKosten)) ? `ETF-Sparplan ${werteEuro(a, "etfSparplanKosten")}${fussnote("etfSparplanKosten")}` : "",
    `Order ${order(a)}`,
  ]
    .filter(Boolean)
    .join(", ");
  return {
    absaetze: [
      <>
        <NameLink a={a} /> liegt in unserem Vergleich auf Platz {platzIm(a)} von {depotAnzahl}. Dort kaufst du {etfPhrase(a)} Halal ETFs und Fonds, bei Trade Republic {trE.x}.
        {/* flatex (financeAds): am Link zu flatex steht der Risikohinweis, in der Größe des Textes (kein kleineres Kleingedrucktes). */}
        {istFlatexLink(a.link) && (
          <>
            {" "}
            <span data-flatex-risiko>{FLATEX_RISIKO}</span>
          </>
        )}
      </>,
      // Zins- und Kreditsatz stehen so in den Daten (Halal-Prüfer SEO82); bei flatex hängt der Kredit-Satz an.
      kredit && a.werte.kreditAbStart === "teils" ? `${zins} ${kredit}` : zins,
    ].filter(Boolean),
    punkte: [`${gross(sukukPhrase(a))} Sukuk, bei Trade Republic ${trS.x}`, sparText, dritter],
    kosten: `${kosten}.`,
  };
};

/* ------------------------------------------------------------------ */
/* Tabelle und Kurzliste                                               */
/* ------------------------------------------------------------------ */

const zeileTabelle = (a: RohAnbieter) => ({
  schluessel: a.id,
  merkmal: (
    <a href={`#${kurzId(a)}`} className="block hover:text-primary">
      {a.name}
    </a>
  ),
  werte: [passtText(a), `${etf(a).x} von ${etf(a).y}`, order(a), `${sparrateMin(a)} €`],
});

/* ------------------------------------------------------------------ */
/* „Welche passt?“, aus den Daten                                      */
/* ------------------------------------------------------------------ */

const nachEtf = [...DEPOTS].sort((p, q) => etf(q).x - etf(p).x || platzIm(p) - platzIm(q));
const nachOrder = [...DEPOTS].filter((a) => Number.isFinite(orderZahl(a))).sort((p, q) => orderZahl(p) - orderZahl(q) || platzIm(p) - platzIm(q));
const guenstigste = nachOrder.filter((a) => orderZahl(a) === orderZahl(nachOrder[0]));
const naechstTeurer = nachOrder.find((x) => orderZahl(x) > orderZahl(nachOrder[0]));
const zweitguenstigste = naechstTeurer ? nachOrder.filter((a) => orderZahl(a) === orderZahl(naechstTeurer)) : [];
const wocheDepots = DEPOTS.filter(woechentlich);
const alleSukukDepots = DEPOTS.filter((a) => sukuk(a).x === sukuk(a).y);

const ohneNull = DEPOTS.filter((a) => !/0 % Zinsen/.test(zinsHinweis("depot", a) ?? ""));
const mitNull = DEPOTS.filter((a) => /0 % Zinsen/.test(zinsHinweis("depot", a) ?? ""));

const orderMinTr = orderZahl(tr);
/** Pflicht-Fußnote von flatex zur Depotgebühr 0 €, wenn flatex in der Liste steht (financeAds): ein Satz hinter „überall 0 €“. */
const flatexInListe = DEPOTS.find((a) => istFlatexDepot(a.id));
const flatexDepotHinweis = flatexInListe ? `Bei flatex gilt das ${flatexWertHinweis(flatexInListe.id, "depotgebuehr")}. ` : "";
const etfMin = Math.min(...DEPOTS.map((a) => etf(a).x));
const etfMax = Math.max(...DEPOTS.map((a) => etf(a).x));
const bestIos = Math.max(...DEPOTS.map((a) => Number(String(a.werte.appIos).replace(",", ".").replace(" / 5", ""))));
const iosBest = DEPOTS.filter((a) => Number(String(a.werte.appIos).replace(",", ".").replace(" / 5", "")) === bestIos);
const iosTr = Number(String(tr.werte.appIos).replace(",", ".").replace(" / 5", ""));
const zahlDe = (n: number) => String(n).replace(".", ",");
const einsEuroSparplan = DEPOTS.filter((a) => sparrateMin(a) === "1");

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

const trKostenlos =
  tr.werte.depotgebuehr === "0€" && tr.werte.etfSparplanKosten === "0€"
    ? `Fast. Das Depot und der ETF-Sparplan kosten 0 €, eine einzelne Order ${order(tr)}.`
    : `Das Depot kostet ${tr.werte.depotgebuehr}, eine Order ${order(tr)}.`;

const FRAGEN: Frage[] = [
  {
    frage: "Welche Alternative zu Trade Republic passt für Muslime?",
    antwort: [
      `Das hängt davon ab, was du kaufen willst. Ohne Zinsen nutzen kannst du ${depotOhneZinsen} der ${depotAnzahl} Depots aus unserem Vergleich.`,
      DATEN_AUSSAGEN.alleMehrEtfs
        ? `Mehr Halal ETFs und Fonds als Trade Republic (${trE.x} von ${trE.y}) führen alle ${zahlWort(N)} hier, ${etfMin} bis ${etfMax}.`
        : `Mehr Halal ETFs und Fonds als Trade Republic führen ${reihe(mehrText)}.`,
    ],
  },
  { frage: "Ist Trade Republic kostenlos?", antwort: [trKostenlos] },
  {
    frage: "Ist Trade Republic halal?",
    antwort: [
      DEPOT_HALAL_SATZ,
      `Bei Trade Republic kaufst du ${trE.x} der ${trE.y} Halal ETFs und Fonds, ${trS.x} der ${trS.y} Sukuk und ${etc(tr).text}. ${zinsTr}`,
      "ETCs sind Wertpapiere auf Gold oder Silber, die du wie ETFs kaufst.",
    ],
  },
  {
    frage: "Sind Trade Republic Zinsen haram?",
    antwort: [`Zinsen sind Riba, und Riba ist im Islam verboten. ${zinsTr}`.trim()],
  },
  {
    frage: "Zahlt eine Trade Republic Alternative Zinsen?",
    antwort: [
      `Bei ${reihe(mitNull.map((a) => a.name))} hat dein Guthaben 0 % Zinsen. Bei ${reihe(ohneNull.map((a) => a.name))} lässt du die Zinsen aus. Was du dafür tust, steht oben bei jedem Depot.`,
    ],
  },
  {
    frage: "Kann ich Trade Republic behalten und ein zweites Depot eröffnen?",
    antwort: [
      "Ja. Du eröffnest das zweite Depot und behältst bei Trade Republic, was du schon hast. Willst du alles an einem Ort, beantragst du beim neuen Broker einen Depotübertrag. Trade Republic darf dafür kein Entgelt verlangen.",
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
      mainEntityOfPage: URL_VOLL,
      url: URL_VOLL,
      author: { "@id": `${SITE}/ueber-mich#elias` },
      publisher: { "@id": `${SITE}/#organization` },
      isPartOf: { "@type": "Blog", "@id": `${SITE}/blog#blog`, name: "finanzmuslim Blog", url: `${SITE}/blog` },
      datePublished: VEROEFFENTLICHT.iso,
      dateModified: AKTUALISIERT.iso,
      inLanguage: "de-DE",
      image: `${SITE}/og/blog--trade-republic-alternative.jpg`,
    },
    {
      "@type": "ItemList",
      "@id": `${URL_VOLL}#liste`,
      name: `Trade Republic Alternativen 2026: ${N} Depots für Muslime`,
      numberOfItems: N,
      // Die Reihenfolge ist die des Depot-Vergleichs (Platz 1 bis N unter den Depots vor Trade Republic).
      itemListOrder: "https://schema.org/ItemListOrderAscending",
      itemListElement: DEPOTS.map((a, i) => ({ "@type": "ListItem", position: i + 1, name: a.name, url: `${URL_VOLL}#${kurzId(a)}` })),
    },
    faqSchema(FRAGEN, URL_VOLL),
    // Dieselben Stufen wie der Pfad über dem Titel: „Blog / Titel“ (B1, keine Rubrik).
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
      knowsAbout: ["Halal Investieren", "Islamic Finance", "ETF", "Depot", "Riba"],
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
/* Schluss                                                             */
/* ------------------------------------------------------------------ */

/** Schluss und Karte rechts führen zur Nr. 1 des Depot-Vergleichs (Partnerlink aus den Daten), kurzer Knopf (Elias SEO102-14: „Ich möchte starten“). */
const SCHLUSS = {
  titel: "Mehr Halal ETFs als bei Trade Republic, ohne Zinsen aufs Guthaben",
  knopfText: "Ich möchte starten",
  ziel: NR_EINS.link!,
  partner: true,
};

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const TradeRepublicAlternative = () => {
  const links = "underline decoration-primary/40 underline-offset-4 hover:decoration-primary";
  const erste = DEPOTS[0];
  const zweite = nachEtf[1];
  return (
    <main className="bg-background">
      <Seo title={TITLE_TAG} description={META} path={PFAD} jsonLd={graph()} />
      <Base44Seite
        kopf={
          <Base44Kopf
            titel={TITEL}
            rubrik="Depot"
            bild={
              PODEST_BILDER ? (
                <TitelbildStartseiten
                  bilder={PODEST_BILDER}
                  alt={`Die Startseiten von ${PODEST_BILDER.map((b) => b.name).join(", ")} als Podest, ${PODEST_BILDER[0].name} auf Platz 1`}
                />
              ) : (
                <Base44TitelbildLogos
                  zahl={N}
                  bezeichnung="Depots"
                  anbieter={LOGOS3}
                  alt={`${N} Depots als Trade Republic Alternative, vorn ${LOGOS3.map((l) => l.name).join(", ")}, finanzmuslim`}
                />
              )
            }
            veroeffentlicht={VEROEFFENTLICHT}
            aktualisiert={AKTUALISIERT}
            url={URL_VOLL}
          />
        }
        inhalt={<Base44Inhalt eintraege={INHALT} immerKleben />}
        rechts={<Base44AufrufRechts {...SCHLUSS} logo={NR_EINS_LOGO} />}
        schluss={<Base44Schluss {...SCHLUSS} anbieter={NR_EINS.name} bild={SCHLUSS_BILD ?? undefined} logo={SCHLUSS_BILD ? undefined : NR_EINS_LOGO} />}
        fuss={<p className="max-w-[760px] text-[13px] leading-relaxed text-muted-foreground">{RECHTSHINWEIS}</p>}
      >
        {/* VG24-08: kein Google-Kasten. Einstieg wie beim Bankkonto: erste Zeile fett mit Link zum passenden Vergleich, dann die Szene und die Antwort. */}
        <Fliesstext>
          <p>
            <strong>
              Willst du gleich die Top 3 Depots für Muslime sehen?{" "}
              <Link to={DEPOT} className={links}>
                Zu den Top 3 →
              </Link>
            </strong>
          </p>
          <p>
            {DATEN_AUSSAGEN.trOhneHsbcWorld
              ? "Du hast Trade Republic auf dem Handy und willst einen Sparplan auf einen Halal ETF. Du suchst den HSBC MSCI World Islamic und findest ihn nicht. Also googelst du: alternative Trade Republic."
              : "Du hast Trade Republic auf dem Handy und suchst einen Halal ETF, den es dort nicht gibt. Also googelst du: alternative Trade Republic."}
          </p>
          <p>
            {DATEN_AUSSAGEN.trZinsenNurAufWunsch ? "Trade Republic kannst du ohne Zinsen nutzen, wenn die Zinsfunktion in der App aus ist. " : ""}
            Der Haken ist die Auswahl. Die erste Trade Republic Alternative in unserem Vergleich ist {erste.name}: Dort kaufst du {etfPhrase(erste)} Halal ETFs und Fonds.
          </p>
          <p>
            {DATEN_AUSSAGEN.alleMehrEtfs ? `Hier stehen die ${zahlWort(N)} Depots aus unserem Vergleich, die vor Trade Republic liegen und mehr Halal ETFs und Fonds haben.` : `Hier stehen die ${zahlWort(N)} Depots aus unserem Vergleich, die vor Trade Republic liegen.`}
          </p>
        </Fliesstext>

        {/* Block 1 (VG24-08): die Top 3 des Depot-Vergleichs direkt vor dem ersten Abschnitt. Gleiches Thema wie die Seite, darum passt es vorn (anders als beim Halal ETF). */}
        <Base44Aufruf form="top3" titel={`Die besten 3 Depots für Muslime aus ${depotAnzahl}`} knopfText="Zeig mir den Vergleich" ziel={DEPOT} stelle="text-frueh" />

        <section>
          <H2 id={H.warum.id}>{H.warum.text}</H2>
          <Fliesstext>
            <p>
              Trade Republic liegt in unserem Vergleich auf Platz {TR_PLATZ} von {depotAnzahl}. Das Depot kostet {werteEuro(tr, "depotgebuehr")}, der ETF-Sparplan {werteEuro(tr, "etfSparplanKosten")} und eine einzelne Order {order(tr)}.
            </p>
          </Fliesstext>
          {FOTO_TR && <Base44Foto foto={FOTO_TR} className="mt-6" />}
          <Fliesstext>
            <ul>
              <li>
                <strong>Die Auswahl:</strong> Bei Trade Republic kaufst du {trE.x} der {trE.y} Halal ETFs und Fonds aus unserem Vergleich.
                {DATEN_AUSSAGEN.trFehlenSechs ? " Es fehlen die vier Halal ETFs von HSBC, Comgest Growth Europe und der Franklin Shariah Technology Fund." : ""}
              </li>
              <li>
                <strong>Die Zinsen:</strong> {zinsTr}
              </li>
              <li>
                <strong>Die Sukuk:</strong> Sukuk sind islamische Anleihen. Trade Republic hat {trS.x} der {trS.y}.
              </li>
            </ul>
          </Fliesstext>
          <H3 id={H.zinsAus.id}>{H.zinsAus.text}</H3>
          <Fliesstext>
            <p>
              Öffne in der App den Tab „Cash“, tippe auf die Kachel „Zinsen“, dann auf „Verwalten“ und „Deaktivieren“. Wie viel Zinsen bei Trade Republic gerade gezahlt werden, ist für dich egal: Du lässt sie aus.
            </p>
          </Fliesstext>
        </section>

        <section>
          <H2 id={H.verglichen.id}>{H.verglichen.text}</H2>
          <Fliesstext>
            <p>
              Verglichen habe ich, was du beim Kauf merkst: Wie viele der {trE.y} Halal ETFs und Fonds gibt es? Wie viele der {trS.y} Sukuk, also islamischen Anleihen? Was kostet die Order, und mit wie viel Euro startet der Sparplan?
            </p>
            <p>
              Die Reihenfolge ist die unseres Depot-Vergleichs. Vor Trade Republic liegen {zahlWort(VORAN.length)} Depots, hier stehen die ersten {zahlWort(N)}.
            </p>
          </Fliesstext>
        </section>

        <section>
          <H2 id={H.kurz.id}>{H.kurz.text}</H2>
          <Fliesstext>
            <p>
              Diese {zahlWort(N)} Alternativen zu Trade Republic stehen in unserem Vergleich vorn.
              {DATEN_AUSSAGEN.alleOhneZinsen && " Bei allen kannst du dein Guthaben ohne Zinsen lassen."}
              {DATEN_AUSSAGEN.alleMehrSukuk && " Und bei allen kaufst du mehr Sukuk als bei Trade Republic."}
            </p>
            <ul data-liste="kurz-ueberblick">
              {DEPOTS.map((a) => (
                <li key={a.id}>
                  <a href={`#${kurzId(a)}`} className="font-semibold text-foreground hover:text-primary">
                    {a.name}:
                  </a>{" "}
                  {istFlatexDepot(a.id) ? `Platz ${platzIm(a)}, du kaufst ${merkmalFlatex(a)}` : `Platz ${platzIm(a)}, am besten für ${amBestenFuer(a)}`}
                </li>
              ))}
            </ul>
          </Fliesstext>
          <H3 id={H.tabelle.id}>{H.tabelle.text}</H3>
          <div className={TABELLE_KLASSE}>
            <RuhigeTabelle
              merkmalTitel="Name"
              kompakt
              beschriftung={`Die ${N} Alternativen mit ihrem Merkmal, Halal ETFs und Fonds, Order und kleinster Sparrate`}
              spalten={["Merkmal", "Halal ETFs und Fonds", "Order¹", "Kleinste Sparrate"]}
              zeilen={DEPOTS.map(zeileTabelle)}
              quelle={`¹ Preis einer einzelnen Order. Zum Vergleich Trade Republic: ${trE.x} von ${trE.y} Halal ETFs und Fonds, Order ${order(tr)}, kleinste Sparrate ${sparrateMin(tr)} €.`}
            />
          </div>
        </section>

        {/* Block 2 (VG24-08): unter dem Überblick mit Tabelle der Selbsttest, gleiche Stelle in allen Beiträgen. */}
        <Base44Aufruf form="match" titel={`Noch unsicher, welches der ${depotAnzahl} Depots passt?`} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL} stelle="text-kurz" />

        <section>
          <H2 id={H.liste.id}>{H.liste.text}</H2>
          <Base44Liste namen={DEPOTS.map((a) => ({ id: kurzId(a), text: a.name }))} />
          {DEPOTS.map((a, i) => {
            const t = eintragsText(a);
            return (
              <Fragment key={a.id}>
                <Base44Eintrag
                  id={kurzId(a)}
                  nummer={i + 1}
                  name={a.name}
                  foto={FOTOS[a.id] ?? null}
                  absaetze={
                    a.id === "scalable-capital-free-broker"
                      ? [
                          ...t.absaetze,
                          <>
                            Scalable Capital und Trade Republic nebeneinander: <TL to="/blog/scalable-capital-vs-trade-republic">{ANKER_BEITRAG["/blog/scalable-capital-vs-trade-republic"]}</TL>.
                          </>,
                        ]
                      : t.absaetze
                  }
                  passtZu={passtText(a)}
                  passtLabel={passtLabelVon(a)}
                  punkte={t.punkte}
                  kosten={t.kosten}
                />
                {/* Mitte der Liste: wie bei Base44 nur ein fetter Satz mit Link, kein Block (VG24-08: der Satz in der Mitte bleibt). */}
                {i === 2 && (
                  <Base44SatzAufruf frage={`Willst du alle ${depotAnzahl} Depots nebeneinander sehen?`} linkText={ANKER_DEPOT} ziel={DEPOT} stelle="text-mitte" />
                )}
              </Fragment>
            );
          })}
        </section>

        {/* Block 3 (VG24-08): die Nr. 1 des Depot-Vergleichs mit Platz und Zahl aus den Daten, Partnerlink. Danach bis zum Schluss kein Aufruf mehr. */}
        <Base44Aufruf
          form="eins"
          titel={`Platz ${nr1.platz} von ${depotAnzahl} Depots: ${NR_EINS.name}`}
          satz={`Dort kaufst du ${etfPhrase(NR_EINS)} Halal ETFs und Fonds, bei Trade Republic ${trE.x}.`}
          knopfText={`Zu ${NR_EINS.name}`}
          ziel={NR_EINS.link!}
          partner
          logos={[NR_EINS_LOGO]}
          stelle="text-nr1"
        />

        {WEITERE.length > 0 && (
          <section>
            <H2 id={H.weitere.id}>{H.weitere.text}</H2>
            <Fliesstext>
              <p>
                Direkt hinter den {zahlWort(N)} liegen {reihe(WEITERE.map((a) => `${a.name} (Platz ${platzIm(a)})`))}, alle vor Trade Republic.
              </p>
              <p>
                Halal ETFs und Fonds kaufst du dort so: {reihe(WEITERE.map((a) => `bei ${a.name} ${etfPhrase(a)}`))}. Alle {depotAnzahl} Depots findest du unter{" "}
                <TL to={DEPOT}>{ANKER_DEPOT}</TL>.
              </p>
            </Fliesstext>
          </section>
        )}

        <section>
          <H2 id={H.welche.id}>{H.welche.text}</H2>
          <Fliesstext>
            <p>
              <strong>Du willst möglichst viele Halal ETFs:</strong> <Anker a={nachEtf[0]} /> hat {etfPhrase(nachEtf[0])}, <Anker a={zweite} /> {etfPhrase(zweite)}.
            </p>
            {guenstigste.length > 0 && (
              <p>
                <strong>Du willst die kleinste Order:</strong> Bei {reihe(guenstigste.map((a) => a.name))} kostet sie {euroZahl(orderZahl(guenstigste[0]))}
                {zweitguenstigste.length > 0 ? `, bei ${reihe(zweitguenstigste.map((a) => a.name))} ${euroZahl(orderZahl(zweitguenstigste[0]))}` : ""}. Bei Trade Republic sind es {order(tr)}.
              </p>
            )}
            {wocheDepots.length > 0 && (
              <p>
                <strong>Du willst jede Woche sparen:</strong> Das geht bei {reihe(wocheDepots.map((a) => a.name))}
                {DATEN_AUSSAGEN.trWoechentlich ? ", wie bei Trade Republic" : ""}.
              </p>
            )}
            {alleSukukDepots.length > 0 && (
              <p>
                <strong>Du willst auch Sukuk:</strong> Alle {sukuk(alleSukukDepots[0]).y} gibt es bei {reihe(alleSukukDepots.map((a) => a.name))}.
              </p>
            )}
          </Fliesstext>
        </section>

        <section>
          <H2 id={H.besser.id}>{H.besser.text}</H2>
          <Fliesstext>
            <p>
              Besser ist das Depot, in dem du kaufen kannst, was du suchst.
              {` ${gross(etfPhrase(nachEtf[0]))} Halal ETFs und Fonds gibt es bei ${nachEtf[0].name}.`}
            </p>
          </Fliesstext>
          <H3 id={H.merkmale.id}>{H.merkmale.text}</H3>
          <Fliesstext>
            <ul>
              <li>
                <strong>Die Auswahl:</strong> Bei Trade Republic kaufst du {trE.x} der {trE.y} Halal ETFs und Fonds, bei den {zahlWort(N)} Alternativen {etfMin} bis {etfMax}. Welche Halal ETFs das sind und was sie kosten, steht unter{" "}
                <TL to="/blog/halal-etf">Beste Halal ETFs 2026</TL>.
              </li>
              <li>
                <strong>Die Zinsen:</strong> {DATEN_AUSSAGEN.alleOhneZinsen ? "Bei allen kannst du dein Guthaben ohne Zinsen lassen. " : ""}
                Ohne Zinsen nutzen kannst du {depotOhneZinsen} der {depotAnzahl} Depots aus unserem Vergleich.
              </li>
              <li>
                <strong>Die Kosten:</strong> {DATEN_AUSSAGEN.alleDepotNull ? `Bei der Trade Republic Konkurrenz kostet das Depot überall 0 €. ${flatexDepotHinweis}` : ""}
                Eine Order kostet bei Trade Republic {order(tr)}
                {nachOrder.length > 1 && orderZahl(nachOrder[0]) !== orderMinTr
                  ? `, bei ${nachOrder[0].name} ${order(nachOrder[0])} und bei ${nachOrder[nachOrder.length - 1].name} ${order(nachOrder[nachOrder.length - 1])}`
                  : ""}
                .
              </li>
              {DEPOTS.filter((a) => a.werte.kreditAbStart === "teils" && kreditSache(a)).map((a) => (
                <li key={a.id}>
                  <strong>Der Kredit des Brokers:</strong> {kreditSache(a)}
                </li>
              ))}
            </ul>
          </Fliesstext>
          <H3 id={H.apps.id}>{H.apps.text}</H3>
          <Fliesstext>
            <p>
              Alle {zahlWort(N)} haben eine App. Bei iOS bekommen {reihe(iosBest.map((a) => a.name))} {zahlDe(bestIos)} von 5 Sternen
              {bestIos === iosTr ? ", so viel wie Trade Republic" : `, Trade Republic ${zahlDe(iosTr)}`}.
            </p>
            {einsEuroSparplan.length > 0 && (
              <p>
                Wie bei Trade Republic startet der Sparplan bei {reihe(einsEuroSparplan.map((a) => a.name))} schon mit 1&nbsp;€.
              </p>
            )}
          </Fliesstext>
          <H3 id={H.wechsel.id}>{H.wechsel.text}</H3>
          <Fliesstext>
            <p>
              Du musst nichts verkaufen. Eröffne das neue Depot und beantrage dort den Depotübertrag.
              {DATEN_AUSSAGEN.trBankInDeutschland ? " Trade Republic darf für den Übertrag kein Entgelt verlangen, nur fremde Spesen." : ""}
            </p>
            <p>Oder du behältst Trade Republic und kaufst die fehlenden Halal ETFs im zweiten Depot.</p>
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
};

export default TradeRepublicAlternative;
