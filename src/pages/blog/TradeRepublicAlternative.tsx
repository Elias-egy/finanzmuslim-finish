import { Fragment, type ReactNode } from "react";
import Seo from "@/components/Seo";
import { BIO, ExternLink, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, Video, YOUTUBE } from "@/components/blog/bausteine";
import { Fliesstext, FragenOffen, H2, H3, MATCH_ZIEL, RuhigeTabelle, TOP3_ZIEL, brotkrumenSchema, faqSchema, topDrei, type Frage, Quellen, quellenZitate } from "@/components/blog/bausteine2";
import {
  Base44Aufruf,
  Base44AufrufRechts,
  Base44Eintrag,
  Base44Inhalt,
  Base44Kopf,
  Base44Link,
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
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import { kostenKurz } from "@/data/kostenKurz";
import { TITELBILD } from "@/data/titelbilder";
import { VIDEO_DEPOT_EROEFFNEN } from "@/data/blogVideos";
import { anzahl, depotAnzahl, depotOhneZinsen, depotReihe, tradeRepublic } from "@/data/depotRatgeber";
import { kreditKurz, kreditSache, zinsHinweis } from "@/data/zinsHinweise";
import { FLATEX_RISIKO, flatexWertHinweis, istFlatexDepot, istFlatexLink } from "@/data/flatexHinweise";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { fotoDa } from "@/lib/blogFotos";
import { beitragName } from "@/data/wissenBeitraege";
import { quellenVon } from "@/data/beitragQuellen";
import { DEPOT_TOP3_AUFRUF, DEPOT_TOP3_RECHTS, PLATZ_EINS_GRUND_DEPOT } from "@/pages/blog/aufrufEnde";

const QUELLEN_LISTE = quellenVon("trade-republic-alternative");

/**
 * /blog/trade-republic-alternative, eigener Beitrag (SEO116, 08.12.2026). Bauauftrag 1 aus Vault data/seo/seo116/semrush-runde2.md: Hauptwort
 * „trade republic alternative“ (Semrush DE 1.600 Suchen, KD 18; Platz 1 bis 3 reddit.com AS 0, finanztip.de AS 53, computerbild.de AS 0). Die Muslim-Formen
 * („trade republic alternative muslime“, „… halal“) haben keine Suchzahl und werden über die Hauptform getroffen: Titel ohne Muslim-Wort, die Antwort für
 * Muslime im Text. Vorher (B1 Paket 1, 05.12.2026) war die Adresse eine Weiterleitung auf /blog/trade-republic-halal.
 *
 * Abgrenzung (Kannibalisierung, Regelbuch seo-und-blog „Ein Hauptbegriff je Seite“): /blog/trade-republic-halal trägt seit SEO107 Z04 das Hauptwort
 * „trade republic zinsen deaktivieren“ und die Frage „Ist Trade Republic halal?“: wer Trade Republic behalten will. Diese Seite trägt „trade republic alternative“:
 * wer weg will oder ein zweites Depot sucht. Die Liste der Alternativen, „Welche passt zu dir?“, „Apps wie Trade Republic“, die KI-Frage und die ItemList stehen nur
 * hier; die Halal-Seite verweist mit einem Satz hierher.
 *
 * Aufbau nach dem Zitierbar-Fundament (memory/zitierbar-fundament-seo115.md): erster Satz beantwortet die Frage mit Name und Zahl, „Kurz gesagt“ mit Zahlen, Tabelle
 * mit Beschriftung, Tabelle „Wenn du …, nimm …“ (nie ein Depot mit Kredit-Hinweis unter „nimm“), Quelle je Zahl. Bauart der Einträge wie die Bestenlisten (Base44Eintrag),
 * Aufrufe in der Ordnung Top 3, Selbsttest, Platz 1. Jede Zahl und jeder Name kommt aus dem Depot-Vergleich (rangfolge über depotRatgeber.ts), nichts ist abgetippt.
 *
 * Trading 212 steht nicht als Empfehlung auf dieser Seite (Auftrag SEO116: fliegt mit dem nächsten Release aus dem DE-Vergleich); die Zählung „vor Trade Republic
 * liegen N Depots“ bleibt die des Vergleichs. Trade Republic wird nicht schlechtgeredet: Es geht ohne Zinsen, der Haken ist die Auswahl. Kein eigenes Halal-Urteil.
 */

const PFAD = "/blog/trade-republic-alternative";
const URL_VOLL = `${SITE}${PFAD}`;
const DEPOT = "/vergleich/depot";
const RUBRIK = { rubrik: "Depot", ziel: DEPOT };
const VEROEFFENTLICHT = { text: "08.12.2026", iso: "2026-12-08T09:00:00+01:00" };
const AKTUALISIERT = { text: "09.12.2026", iso: "2026-12-09T09:00:00+01:00" };
/** Stand der Vergleichsdaten in den Tabellen (zuletzt am 06.12.2026 gesammelt). */
const DATEN_STAND = "06.12.2026";
const RECHTSHINWEIS = "Zahlen und Reihenfolge stammen aus unserem Depot-Vergleich.";

const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

/* ------------------------------------------------------------------ */
/* Daten, alle aus dem Depot-Vergleich                                 */
/* ------------------------------------------------------------------ */

const must = <T,>(x: T | null | undefined, was: string): T => {
  if (x == null) throw new Error(`Daten fehlen: ${was}`);
  return x;
};
const tr = must(tradeRepublic as RohAnbieter | undefined, "Trade Republic im Depot-Vergleich");
const platzIm = (a: RohAnbieter) => depotReihe.findIndex((x) => x.id === a.id) + 1;
export const TR_PLATZ = platzIm(tr);
const trE = must(anzahl(tr, "halalEtfsFonds"), "Halal ETFs Trade Republic");
const trS = must(anzahl(tr, "halalSukuk"), "Sukuk Trade Republic");
const euroWert = (s: unknown) => String(s ?? "").replace(/\s?€/g, " €");
const reihe = (teile: string[], und = "und") => (teile.length > 1 ? `${teile.slice(0, -1).join(", ")} ${und} ${teile[teile.length - 1]}` : (teile[0] ?? ""));

/** „Nicht im Angebot: …“ aus dem Beleg der Wertpapierliste von Trade Republic (quellen.halalEtfsFonds.hinweis). */
const fehltBei = (a: RohAnbieter): string[] => {
  const m = /Nicht im Angebot: (.*?)\.?$/.exec(String(a.quellen?.halalEtfsFonds?.hinweis ?? ""));
  return m ? m[1].split(/, /).map((s) => s.replace(/ \(.*\)$/, "")) : [];
};
const TR_FEHLT = fehltBei(tr);
/** Wertpapierliste von Trade Republic (Instrument Universe), Quelle der Halal-ETF- und Sukuk-Zahlen im Depot-Vergleich. */
export const TR_LISTE_QUELLE = String(tr.quellen?.halalEtfsFonds?.url ?? "");

/** Ausgenommen (Auftrag SEO116, 08.12.2026): Trading 212 wird hier nicht empfohlen. */
export const NICHT_EMPFOHLEN = ["trading-212-depot"];
/** Alle Depots vor Trade Republic, in der Reihenfolge des Vergleichs. */
const VORAN = depotReihe.slice(0, TR_PLATZ - 1);
export const MAX_LISTE = 6;
export const ALTERNATIVEN: RohAnbieter[] = VORAN.filter((a) => !NICHT_EMPFOHLEN.includes(a.id)).slice(0, MAX_LISTE);
const N = ALTERNATIVEN.length;

const etfVon = (a: RohAnbieter) => must(anzahl(a, "halalEtfsFonds"), `Halal ETFs ${a.name}`);
const sukukVon = (a: RohAnbieter) => must(anzahl(a, "halalSukuk"), `Sukuk ${a.name}`);
const etcVon = (a: RohAnbieter) => must(anzahl(a, "halalEdelmetalle"), `ETCs ${a.name}`);
const etfPhrase = (a: RohAnbieter) => (etfVon(a).x === etfVon(a).y ? `alle ${etfVon(a).y}` : `${etfVon(a).x} der ${etfVon(a).y}`);
const sukukPhrase = (a: RohAnbieter) => (sukukVon(a).x === sukukVon(a).y ? `alle ${sukukVon(a).y}` : `${sukukVon(a).x} der ${sukukVon(a).y}`);
const kurzId = (a: RohAnbieter) => a.id.replace(/-(direkt-)?depot$|-free-broker$/, "");
const ZAHLWORT = ["null", "ein", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf"];
const zahlWort = (n: number) => ZAHLWORT[n] ?? String(n);
const gross = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
/** Kosten ohne Kleingedrucktes: „ab 500 €: 0 €“ wird „von 500 € an kostenlos“, der Betrag bleibt. */
const sauber = (s: string) => s.replace(/\bab ([\d.]+) ?€: ?0 ?€/g, "von $1 € an kostenlos").replace(/\bab ([\d.]+) ?€/g, "von $1 € an");
const order = (a: RohAnbieter) => euroWert(sauber(String(kostenKurz(a.id, "orderkosten") ?? a.werte.orderkosten ?? "")));
const orderZahl = (a: RohAnbieter) => Number((order(a).match(/\d+(?:,\d+)?/)?.[0] ?? "NaN").replace(",", "."));
const euroZahl = (n: number) => `${n.toFixed(2).replace(".", ",").replace(",00", "")} €`;
const sparrateMin = (a: RohAnbieter) => /^([\d.,]+)\s?€/.exec(String(a.werte.sparrate ?? ""))?.[1] ?? "";
const istWoechentlich = (a: RohAnbieter) => /Woche/.test(String(a.werte.intervalle ?? ""));
const istTaeglich = (a: RohAnbieter) => /Tag/.test(String(a.werte.intervalle ?? ""));
const iosZahl = (a: RohAnbieter) => Number(String(a.werte.appIos).replace(",", ".").replace(" / 5", ""));
const zahlDe = (n: number) => String(n).replace(".", ",");

const nr1 = topDrei()[0];
const NR_EINS = nr1.anbieter;
const NR_EINS_LOGO = { id: NR_EINS.id, name: NR_EINS.name, domain: NR_EINS.domain };
const nrEinsE = must(anzahl(NR_EINS, "halalEtfsFonds"), "Halal ETFs der Nr. 1");
const TOP3_NAMEN = topDrei().map((t) => t.anbieter.name);

/* „Welche passt zu dir?“ und Fragen, alles aus den Daten */
const nachEtf = [...ALTERNATIVEN].sort((p, q) => etfVon(q).x - etfVon(p).x || platzIm(p) - platzIm(q));
const meisteEtf = nachEtf.filter((a) => etfVon(a).x === etfVon(nachEtf[0]).x);
const nachOrder = [...ALTERNATIVEN].filter((a) => Number.isFinite(orderZahl(a))).sort((p, q) => orderZahl(p) - orderZahl(q) || platzIm(p) - platzIm(q));
const guenstigste = nachOrder.filter((a) => orderZahl(a) === orderZahl(nachOrder[0]));
const wocheDepots = ALTERNATIVEN.filter(istWoechentlich);
const alleSukukDepots = ALTERNATIVEN.filter((a) => sukukVon(a).x === sukukVon(a).y);
/** Guthaben ohne Zins: „0 % Zinsen“ oder „nicht verzinst“ (tradegate.direct), dort gibt es nichts auszulassen. */
const OHNE_ZINS = /0 % Zinsen|nicht verzinst/;
const mitNull = ALTERNATIVEN.filter((a) => OHNE_ZINS.test(zinsHinweis("depot", a) ?? ""));
const ohneNull = ALTERNATIVEN.filter((a) => !OHNE_ZINS.test(zinsHinweis("depot", a) ?? ""));
const bestIos = Math.max(...ALTERNATIVEN.map(iosZahl));
const iosBest = ALTERNATIVEN.filter((a) => iosZahl(a) === bestIos);
const iosTr = iosZahl(tr);
const einsEuroSparplan = ALTERNATIVEN.filter((a) => sparrateMin(a) === "1");
/**
 * SEO118 R11 A4 (Guide D21: „kostenlose“ Alternative als Frage): Depots der Liste mit Depotführung 0 € aus dem Feld depotgebuehr, in der Reihenfolge der Liste.
 * Pflicht-Fußnote von flatex (financeAds 30.11.2026) hinter „0 €“, sobald flatex mitgezählt wird. Keine Kosten von Hand.
 */
const ohneDepotgebuehr = ALTERNATIVEN.filter((a) => /^0\s?€$/.test(String(a.werte.depotgebuehr ?? "").trim()));
const orderKostetUeberall = [...ALTERNATIVEN, tr].every((a) => Number.isFinite(orderZahl(a)) && orderZahl(a) > 0);
export const KOSTENLOS_DATEN = { anzahl: ohneDepotgebuehr.length, erster: ohneDepotgebuehr[0]?.id ?? null, orderKostetUeberall };
/** Für „Wenn du …, nimm …“ nur Depots ohne Kredit-Hinweis (Zitierbar-Fundament: nie ein Depot mit Kredit-Hinweis unter „nimm“). */
const ohneKredit = ALTERNATIVEN.filter((a) => !kreditKurz("depot", a));

/** Aussagen, die fest im Text stehen und nur gelten, solange die Daten sie tragen (Test tradeRepublicAlternative.test.tsx). */
export const DATEN_AUSSAGEN = {
  /** Trade Republic liegt nicht auf Platz 1 (sonst gäbe es keine Alternative davor) */
  nichtPlatzEins: TR_PLATZ > 1,
  /** sechs Alternativen, alle mit mehr Halal ETFs als Trade Republic und ohne Zinsen nutzbar */
  sechsMitMehrEtfs: N === MAX_LISTE && ALTERNATIVEN.every((a) => etfVon(a).x > trE.x && a.werte.zinsfreiAbStart === "gut"),
  /** jede Alternative hat einen Zins-Satz aus den Daten (was dort mit Zinsen ist und was du einstellst) */
  alleMitZinsSatz: ALTERNATIVEN.every((a) => Boolean(zinsHinweis("depot", a))),
  /** die Nr. 1 des Depot-Vergleichs steht in der Liste, hat einen Partnerlink und mehr Halal ETFs als Trade Republic */
  nrEinsInListe: ALTERNATIVEN.some((a) => a.id === NR_EINS.id) && Boolean(NR_EINS.link) && nrEinsE.x > trE.x,
  /** keine der empfohlenen Depots ist ausgenommen, auch nicht die Top 3 */
  ohneAusgenommene: [...ALTERNATIVEN, ...topDrei().map((t) => t.anbieter)].every((a) => !NICHT_EMPFOHLEN.includes(a.id)),
  /** „Trade Republic kannst du ohne Zinsen nutzen, wenn die Zinsfunktion in der App aus ist“: Zins-Ampel grün, Zinsen nur auf Wunsch */
  trOhneZinsen: tr.werte.zinsfreiAbStart === "gut" && /Zinsen laufen nicht ohne eigene Aktivierung/.test(String(tr.quellen?.zinsfreiAbStart?.hinweis ?? "")),
};

/* ------------------------------------------------------------------ */
/* Einträge                                                            */
/* ------------------------------------------------------------------ */

/** „Am besten für“ je Depot: jede Zeile hat eine Bedingung aus den Daten; trifft sie nicht zu, steht die Zahl der Halal ETFs. Nie „du solltest“. */
const amBestenFuer = (a: RohAnbieter): string => {
  const e = etfVon(a);
  const bedingt: Record<string, () => string | null> = {
    "s-broker-direkt-depot": () => (e.x / e.y >= 0.9 && orderZahl(a) <= 1 ? "viele Halal ETFs und eine kleine Order" : null),
    "smartbroker-plus-depot": () => (sukukVon(a).x === sukukVon(a).y && etcVon(a).x === etcVon(a).y ? `alle ${sukukVon(a).y} Sukuk und alle Gold-ETCs in einer App` : null),
    "traders-place-depot": () => (istWoechentlich(a) ? "einen Sparplan jede Woche" : null),
    "bbbank-depot": () => (e.x === e.y && a.werte.filialen === true ? "alle Halal ETFs und eine Filiale" : null),
    "scalable-capital-free-broker": () => (/ETF-Kauf ab [\d.]+\s?€: 0/.test(kostenKurz(a.id, "orderkosten") ?? "") ? "große ETF-Käufe ohne Ordergebühr" : null),
  };
  return bedingt[a.id]?.() ?? `${etfPhrase(a)} Halal ETFs`;
};
/** flatex (financeAds, Mail 30.11.2026): kein „am besten für“, nur das Merkmal ohne Wertung. */
const passtText = (a: RohAnbieter) => (istFlatexDepot(a.id) ? `${etfPhrase(a)} Halal ETFs und Fonds` : amBestenFuer(a));
const passtLabelVon = (a: RohAnbieter) => (istFlatexDepot(a.id) ? "Was Muslime an flatex mögen könnten:" : "Am besten für:");

/** Ein Foto greift nur, wenn die Datei unter public/blog liegt; sonst bleibt die Stelle leer. */
const foto = (src: string, alt: string, breite = 1600, hoehe = 816): EintragFoto | null => (fotoDa(src) ? { src, alt, breite, hoehe } : null);
const FOTOS: Record<string, EintragFoto | null> = {
  "s-broker-direkt-depot": foto(
    "/blog/versus/s-broker-startseite.jpg",
    "Startseite von S Broker: Logo oben links, darunter „Neue Konditionen: Jetzt noch günstiger handeln!“ und „Ab 0,95 € pro Trade“",
  ),
  "smartbroker-plus-depot": foto("/blog/versus/smartbroker-plus-startseite.jpg", "Bildschirmfoto der Startseite von Smartbroker+"),
  "flatex-depot": foto("/blog/depot/flatex-startseite.jpg", "Bildschirmfoto der Startseite von flatex"),
  "traders-place-depot": foto("/blog/depot/traders-place-startseite.jpg", "Bildschirmfoto der Startseite von Traders Place"),
};

/** Name im Text als Link: Partnerlink aus den Daten mit Sternchen, sonst der Depot-Vergleich. */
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

const eintragsText = (a: RohAnbieter): { absaetze: ReactNode[]; punkte: string[]; kosten: string } => {
  /** Pflicht-Fußnoten von flatex (financeAds) hinter „Depot 0 €“ und „ETF-Sparplan 0 €“, Wortlaut wie im Depot-Vergleich; bei anderen Depots leer. */
  const fussnote = (key: string) => {
    const h = flatexWertHinweis(a.id, key);
    return h ? ` (${h})` : "";
  };
  const zins = zinsHinweis("depot", a) ?? "";
  const kredit = kreditSache(a);
  const f = fehltBei(a);
  const spar = sparrateMin(a);
  const sparText = `Sparplan schon mit ${spar} €${istWoechentlich(a) ? `, auch jede Woche${istTaeglich(a) ? " und jeden Tag" : ""}` : ""}`;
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
              ? `Es fehlen ${f.length} der ${etfVon(a).y} Halal ETFs und Fonds.`
              : `Alle ${etcVon(a).y} Gold- und Silber-ETCs.`;
  const kosten = [
    `Depot ${euroWert(a.werte.depotgebuehr)}${fussnote("depotgebuehr")}`,
    /^0\s?€$/.test(String(a.werte.etfSparplanKosten)) ? `ETF-Sparplan ${euroWert(a.werte.etfSparplanKosten)}${fussnote("etfSparplanKosten")}` : "",
    `Order ${order(a)}`,
  ]
    .filter(Boolean)
    .join(", ");
  return {
    absaetze: [
      <>
        <NameLink a={a} /> liegt in unserem Vergleich auf Platz {platzIm(a)} von {depotAnzahl}. Dort kaufst du {etfPhrase(a)} Halal ETFs und Fonds, bei Trade Republic {trE.x}.
        {istFlatexLink(a.link) && (
          <>
            {" "}
            <span data-flatex-risiko>{FLATEX_RISIKO}</span>
          </>
        )}
      </>,
      kredit && a.werte.kreditAbStart === "teils" ? `${zins} ${kredit}` : zins,
    ].filter(Boolean),
    punkte: [`${gross(sukukPhrase(a))} Sukuk, bei Trade Republic ${trS.x}`, sparText, dritter],
    kosten: `${kosten}.`,
  };
};

/** Tabelle „Wenn du …, nimm …“: je Lage das erste Depot der Liste ohne Kredit-Hinweis, das dazu passt; fehlt eines, fällt die Zeile weg. */
export const WENN_NIMM: { wenn: string; a: RohAnbieter }[] = [
  { wenn: "möglichst viele Halal ETFs willst", pass: (a: RohAnbieter) => etfVon(a).x === Math.max(...ohneKredit.map((x) => etfVon(x).x)) },
  { wenn: "die kleinste Order willst", pass: (a: RohAnbieter) => orderZahl(a) === Math.min(...ohneKredit.map(orderZahl).filter(Number.isFinite)) },
  { wenn: "jede Woche sparen willst", pass: istWoechentlich },
  { wenn: "alle Sukuk willst", pass: (a: RohAnbieter) => sukukVon(a).x === sukukVon(a).y },
  { wenn: "mit 1 € im Monat starten willst", pass: (a: RohAnbieter) => sparrateMin(a) === "1" },
].flatMap((r) => {
  const a = ohneKredit.find(r.pass);
  return a ? [{ wenn: r.wenn, a }] : [];
});

/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

/** H1 beginnt Wort für Wort mit der Adresse (S-TITEL-ADRESSE), Jahr in Title und H1, Zahl aus den Daten. */
export const TITEL = `Trade Republic Alternative 2026: ${N} Depots mit mehr Halal ETFs`;
/** Title-Tag unter 60 Zeichen, Hauptwort vorn. */
export const TITLE_TAG = `Trade Republic Alternative 2026: ${N} Depots im Vergleich`;
export const META = `Trade Republic Alternative: ${N} Depots, bei denen du mehr Halal ETFs kaufst als bei Trade Republic. Mit Kosten je Order und was du bei den Zinsen einstellst.`;

const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt: Trade Republic Alternative" },
  passt: { id: "welche-alternative-passt", text: "Welche Trade Republic Alternative passt zu dir?" },
  warum: { id: "warum-wechseln", text: "Warum suchen Muslime eine Alternative zu Trade Republic?" },
  liste: { id: "trade-republic-alternativen", text: `${gross(zahlWort(N))} Trade Republic Alternativen mit mehr Halal ETFs` },
  apps: { id: "apps-wie-trade-republic", text: "Apps wie Trade Republic" },
  wechsel: { id: "behalten-oder-wechseln", text: "Trade Republic behalten oder wechseln?" },
  kiFrage: { id: "gute-trade-republic-alternative", text: "Was ist eine gute Trade Republic Alternative für Muslime?" },
  fazit: { id: "fazit", text: "Fazit" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zur Trade Republic Alternative" },
};

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.passt.id, titel: H.passt.text },
  { id: H.warum.id, titel: H.warum.text },
  { id: H.liste.id, titel: H.liste.text },
  ...ALTERNATIVEN.map((a, i) => ({ id: kurzId(a), titel: `${String(i + 1).padStart(2, "0")}. ${a.name}`, tief: true })),
  { id: H.apps.id, titel: H.apps.text, tief: true },
  { id: H.wechsel.id, titel: H.wechsel.text },
  { id: H.kiFrage.id, titel: H.kiFrage.text },
  { id: H.fazit.id, titel: H.fazit.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

const FRAGEN: Frage[] = [
  ...(DATEN_AUSSAGEN.alleMitZinsSatz && mitNull.length > 0 && ohneNull.length > 0
    ? [
        {
          frage: "Zahlt eine Trade Republic Alternative Zinsen?",
          antwort: [
            `Bei ${reihe(mitNull.map((a) => a.name))} hat dein Guthaben 0 % Zinsen. Bei ${reihe(ohneNull.map((a) => a.name))} lässt du die Zinsen aus. Was du dafür tust, steht oben bei jedem Depot.`,
          ],
        },
      ]
    : []),
  {
    frage: "Welche Trade Republic Alternative hat die meisten Halal ETFs?",
    antwort: [
      `${reihe(meisteEtf.map((a) => a.name))} ${meisteEtf.length > 1 ? "führen" : "führt"} ${etfPhrase(meisteEtf[0])} Halal ETFs und Fonds aus unserem Vergleich, Trade Republic ${trE.x}.`,
    ],
  },
  /* Prüfung A Runde 9: Die Frage „günstiger als bei Trade Republic“ steht nur, wenn die Daten das tragen. */
  ...(guenstigste.length > 0 && orderZahl(guenstigste[0]) < orderZahl(tr)
    ? [
        {
          frage: "Wo ist die Order günstiger als bei Trade Republic?",
          antwort: [
            `Unter den ${zahlWort(N)} hier kostet eine Order bei ${reihe(guenstigste.map((a) => a.name))} ${euroZahl(orderZahl(guenstigste[0]))}. Bei Trade Republic sind es ${order(tr)}.`,
          ],
        },
      ]
    : []),
  /* SEO118 R11 A4a: „kostenlose“ Alternative (D21), erster Satz mit der Zahl aus depotgebuehr, dann das erste dieser Depots mit Platz in der Liste und im Vergleich (flatex nie „vorn“). */
  ...(ohneDepotgebuehr.length > 0
    ? [
        {
          frage: "Gibt es eine kostenlose Trade Republic Alternative?",
          antwort: [
            `Ja, bei ${ohneDepotgebuehr.length === N ? `allen ${zahlWort(N)}` : `${zahlWort(ohneDepotgebuehr.length)} der ${zahlWort(N)}`} Depots dieser Liste kostet die Depotführung 0 €${ohneDepotgebuehr.some((a) => istFlatexDepot(a.id)) ? ` (bei flatex ${flatexWertHinweis("flatex-depot", "depotgebuehr")})` : ""}. ${ohneDepotgebuehr[0].name} steht auf Platz ${ALTERNATIVEN.indexOf(ohneDepotgebuehr[0]) + 1} der Liste und auf Platz ${platzIm(ohneDepotgebuehr[0])} von ${depotAnzahl} in unserem Vergleich.`,
            ...(orderKostetUeberall ? ["Für eine Order zahlst du bei allen etwas, so wie bei Trade Republic. Was sie kostet, steht oben bei jedem Depot."] : []),
          ],
        },
      ]
    : []),
  ...(einsEuroSparplan.length > 0
    ? [
        {
          frage: "Gibt es eine Trade Republic Alternative mit Sparplan ab 1 €?",
          antwort: [`Ja. Bei ${reihe(einsEuroSparplan.map((a) => a.name))} startet der Sparplan wie bei Trade Republic mit 1 €.`],
        },
      ]
    : []),
];

/* ------------------------------------------------------------------ */
/* Schema                                                              */
/* ------------------------------------------------------------------ */

const TITELBILD_DATEI = TITELBILD.alternativeTradeRepublic;

const graph = () => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": `${URL_VOLL}#beitrag`,
      headline: TITEL,
      description: META,
      image: `${SITE}${TITELBILD_DATEI.src}`,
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
    {
      "@type": "ItemList",
      "@id": `${URL_VOLL}#liste`,
      name: `Trade Republic Alternative: ${N} Depots aus unserem Vergleich`,
      numberOfItems: N,
      itemListOrder: "https://schema.org/ItemListOrderAscending",
      itemListElement: ALTERNATIVEN.map((a, i) => ({ "@type": "ListItem", position: i + 1, name: a.name, url: `${URL_VOLL}#${kurzId(a)}` })),
    },
    faqSchema(FRAGEN, URL_VOLL),
    brotkrumenSchema({ rubrik: RUBRIK.rubrik, rubrikZiel: RUBRIK.ziel, titel: TITEL, url: URL_VOLL, pfadName: "Blog" }),
    {
      "@type": "Person",
      "@id": `${SITE}/ueber-mich#elias`,
      name: "Elias El-Gendy",
      jobTitle: "Gründer von finanzmuslim",
      description: BIO,
      url: `${SITE}/ueber-mich`,
      image: `${SITE}/elias-el-gendy.webp`,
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
      sameAs: [INSTAGRAM, "https://www.tiktok.com/@finanz.muslim", YOUTUBE, LINKEDIN_FIRMA],
    },
    {
      "@type": "VideoObject",
      "@id": `${URL_VOLL}#video`,
      name: VIDEO_DEPOT_EROEFFNEN.titel,
      description: "Elias zeigt Schritt für Schritt, wie du ein Depot eröffnest.",
      duration: "PT10M",
      thumbnailUrl: `${SITE}${VIDEO_DEPOT_EROEFFNEN.bild}`,
      uploadDate: VIDEO_DEPOT_EROEFFNEN.hochgeladen,
      embedUrl: `https://www.youtube-nocookie.com/embed/${VIDEO_DEPOT_EROEFFNEN.id}`,
      contentUrl: `https://www.youtube.com/watch?v=${VIDEO_DEPOT_EROEFFNEN.id}`,
    },
  ],
});

/* ------------------------------------------------------------------ */
/* Schluss                                                             */
/* ------------------------------------------------------------------ */

const SCHLUSS = {
  titel: `${nrEinsE.x} von ${nrEinsE.y} Halal ETFs, ohne Zinsen aufs Guthaben`,
  knopfText: "Ich möchte starten",
  ziel: NR_EINS.link!,
  partner: true,
  // SEO118-09: der Schluss erklärt, warum Platz 1 Platz 1 ist, bevor der Knopf zu ihm führt.
  grund: PLATZ_EINS_GRUND_DEPOT,
};
const SCHLUSS_BILD =
  NR_EINS.id === "s-broker-direkt-depot" && fotoDa("/blog/versus/s-broker-startseite.jpg")
    ? { src: "/blog/versus/s-broker-startseite.jpg", alt: "Bildschirmfoto der Startseite von S Broker", breite: 1600, hoehe: 816 }
    : undefined;

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const TradeRepublicAlternative = () => (
  <main className="bg-background">
    <Seo title={TITLE_TAG} description={META} path={PFAD} image={`${SITE}${TITELBILD_DATEI.src}`} jsonLd={graph()} />
    <Base44Seite
      kopf={
        <Base44Kopf
          titel={TITEL}
          bild={<Base44TitelbildFoto {...TITELBILD_DATEI} />}
          veroeffentlicht={VEROEFFENTLICHT}
          aktualisiert={AKTUALISIERT}
          url={URL_VOLL}
          rubrik={RUBRIK.rubrik}
          rubrikZiel={RUBRIK.ziel}
        />
      }
      inhalt={<Base44Inhalt eintraege={INHALT} immerKleben />}
      rechts={<Base44AufrufRechts {...DEPOT_TOP3_RECHTS} />}
      schluss={<Base44Schluss {...SCHLUSS} anbieter={NR_EINS.name} bild={SCHLUSS_BILD} logo={SCHLUSS_BILD ? undefined : NR_EINS_LOGO} />}
      fuss={<p className="max-w-[760px] text-[13px] leading-relaxed text-muted-foreground">{RECHTSHINWEIS}</p>}
    >
      <Fliesstext>
        {/* Hook (Elias SEO118-09): der Pain Point der Leser, kein Link, danach „Hier siehst du …“. */}
        <p data-hook="">
          Viele Muslime sind bei Trade Republic und finden dort nur {trE.x} von {trE.y} Halal ETFs. Hier siehst du Depots, bei denen du mehr davon kaufst.
        </p>
        {/* Antwort zuerst: Hauptwort „Trade Republic Alternative“ im Satz, Name und Zahl der Nr. 1 aus dem Depot-Vergleich, die Zahl von Trade Republic aus der Wertpapierliste. */}
        <p data-antwort-zuerst="">
          Als Trade Republic Alternative liegt {NR_EINS.name} in meinem Vergleich für Muslime auf Platz {nr1.platz} von {depotAnzahl}: Du kaufst dort {nrEinsE.x} der {nrEinsE.y} Halal ETFs und
          Fonds, bei Trade Republic {trE.x}.
        </p>
        <p>
          {DATEN_AUSSAGEN.trOhneZinsen ? "Trade Republic kannst du ohne Zinsen nutzen, wenn die Zinsfunktion in der App aus ist. Der Haken ist die Auswahl. " : ""}Das beste Depot, um als
          Muslim langfristig ein gutes Portfolio aufzubauen, findest du im <TL to={DEPOT}>Halal Depot Vergleich</TL>.
        </p>
      </Fliesstext>

      <Base44Aufruf erster form="top3" titel={`Meine Top 3 Halal-Depots aus ${depotAnzahl}`} knopfText="Zu meiner Top 3" ziel={TOP3_ZIEL} stelle="text-vorn" />

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul data-liste="kurz-gesagt">
            <li>
              <strong>Vorn:</strong> {NR_EINS.name} mit {nrEinsE.x} der {nrEinsE.y} Halal ETFs und Fonds, Order {order(NR_EINS)}.
            </li>
            {DATEN_AUSSAGEN.sechsMitMehrEtfs && (
              <li>
                <strong>Mehr Auswahl:</strong> Bei allen {N} Depots hier kaufst du mehr Halal ETFs und Fonds als bei Trade Republic mit {trE.x} von {trE.y}.
              </li>
            )}
            {DATEN_AUSSAGEN.alleMitZinsSatz && (
              <li>
                <strong>Ohne Zinsen:</strong> Bei allen {N} Depots hier lässt du dein Guthaben ohne Zinsen. Was du dafür tust, steht bei jedem Depot.
              </li>
            )}
            {guenstigste.length > 0 && (
              <li>
                <strong>Kleinste Order:</strong> {euroZahl(orderZahl(guenstigste[0]))} bei {reihe(guenstigste.map((a) => a.name))}, bei Trade Republic {order(tr)}.
              </li>
            )}
            <li>
              <strong>Trade Republic:</strong> Platz {TR_PLATZ} von {depotAnzahl} in unserem Vergleich, {depotOhneZinsen} der {depotAnzahl} Depots lassen sich ohne Zinsen nutzen.
            </li>
          </ul>
        </Fliesstext>
        <div className={TABELLE_KLASSE} data-liste="tr-alternativen">
          <RuhigeTabelle
            merkmalTitel="Depot"
            beschriftung={`${N} Depots aus unserem Vergleich und Trade Republic, mit Halal ETFs und Fonds, Sukuk und Kosten je Order`}
            spalten={["Halal ETFs und Fonds", "Sukuk", "Order"]}
            zeilen={[
              ...ALTERNATIVEN.map((a) => ({
                schluessel: a.id,
                merkmal: (
                  <a href={`#${kurzId(a)}`} className="block hover:text-primary">
                    {a.name}
                  </a>
                ),
                werte: [`${etfVon(a).x} von ${etfVon(a).y}`, `${sukukVon(a).x} von ${sukukVon(a).y}`, order(a)],
              })),
              { schluessel: tr.id, merkmal: "Trade Republic", werte: [`${trE.x} von ${trE.y}`, `${trS.x} von ${trS.y}`, order(tr)] },
            ]}
            quelle={
              <>
                Angaben der Anbieter aus dem Depot-Vergleich, Stand {DATEN_STAND}. Trade Republic: <ExternLink href={TR_LISTE_QUELLE}>Wertpapierliste von Trade Republic</ExternLink>.
              </>
            }
          />
        </div>
      </section>

      <Base44Aufruf form="match" titel={selbsttestTitel("depot", depotAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL} stelle="text-kurz" />

      <section>
        <H2 id={H.passt.id}>{H.passt.text}</H2>
        <Fliesstext>
          <p>Je Wunsch ein Depot aus der Liste, nur Depots ohne Kredit ab Start.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE} data-liste="wenn-nimm">
          <RuhigeTabelle
            merkmalTitel="Wenn du …"
            beschriftung="Je Wunsch ein Depot aus der Liste, mit Halal ETFs und Fonds und Kosten je Order"
            spalten={["nimm", "Halal ETFs und Fonds", "Order"]}
            zeilen={WENN_NIMM.map((l) => ({
              schluessel: l.wenn,
              merkmal: `… ${l.wenn}`,
              werte: [<NameLink key={l.a.id} a={l.a} />, `${etfVon(l.a).x} von ${etfVon(l.a).y}`, order(l.a)],
            }))}
            quelle={`Angaben der Anbieter aus dem Depot-Vergleich, Stand ${DATEN_STAND}.`}
          />
        </div>
      </section>

      <section>
        <H2 id={H.warum.id}>{H.warum.text}</H2>
        <Fliesstext>
          <p>
            Bei Trade Republic kaufst du {trE.x} der {trE.y} Halal ETFs und Fonds aus unserem Vergleich und {trS.x === 1 ? "einen" : trS.x} der {trS.y} Sukuk. Das steht in der{" "}
            <ExternLink href={TR_LISTE_QUELLE}>Wertpapierliste von Trade Republic</ExternLink>.
          </p>
          {TR_FEHLT.length > 0 && <p>Es fehlen {reihe(TR_FEHLT)}.</p>}
          <p>Reichen dir {trE.x} Halal ETFs, bleib bei Trade Republic. Willst du mehr, brauchst du ein zweites Depot.</p>
          {/* SEO117 R1: „was ist besser als trade republic“ 400, „trade republic konkurrenz“ (Karte trade-republic-alternative, live 0 Mal); Aussage wie die Überschrift der Liste unten. */}
          <p>Was besser ist als Trade Republic, hängt darum an deiner Halal-Auswahl.{DATEN_AUSSAGEN.sechsMitMehrEtfs && " Jedes Depot der Trade Republic Konkurrenz unten führt mehr Halal ETFs."}</p>
          <p>
            Wie du bei Trade Republic die Zinsen ausschaltest, steht in <TL to="/blog/trade-republic-halal">{beitragName("/blog/trade-republic-halal")}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.liste.id}>{H.liste.text}</H2>
        <Fliesstext>
          <p>
            Vor Trade Republic liegen in unserem Vergleich {VORAN.length} Depots. {gross(zahlWort(N))} davon stehen hier, in der Reihenfolge des Vergleichs.
          </p>
          {DATEN_AUSSAGEN.alleMitZinsSatz && <p>Bei allen {zahlWort(N)} kannst du dein Guthaben ohne Zinsen lassen. Was du dafür tust, steht bei jedem Depot.</p>}
        </Fliesstext>
        {ALTERNATIVEN.map((a, i) => {
          const e = eintragsText(a);
          return (
            <Fragment key={a.id}>
              <Base44Eintrag
                id={kurzId(a)}
                nummer={i + 1}
                name={a.name}
                foto={FOTOS[a.id] ?? null}
                absaetze={e.absaetze}
                passtZu={passtText(a)}
                passtLabel={passtLabelVon(a)}
                punkte={e.punkte}
                kosten={e.kosten}
              />
              {i === 2 && (
                <Base44SatzAufruf frage={`Willst du alle ${depotAnzahl} Depots nebeneinander sehen?`} linkText={ANKER_VERGLEICH[DEPOT]} ziel={DEPOT} stelle="text-mitte" />
              )}
            </Fragment>
          );
        })}
        <H3 id={H.apps.id}>{H.apps.text}</H3>
        <Fliesstext>
          <p>
            Wie Trade Republic sind alle {zahlWort(N)} Online-Broker mit eigener App. Den Kauf und Verkauf deiner Aktien und ETFs erledigst du per App. Allgemein bewertet {iosBest.length === 1 ? "bekommt" : "bekommen"} {reihe(iosBest.map((a) => a.name))} bei iOS {zahlDe(bestIos)} von 5 Sternen
            {bestIos === iosTr ? ", so viel wie Trade Republic" : `, Trade Republic ${zahlDe(iosTr)}`}.
          </p>
          {einsEuroSparplan.length > 0 && <p>Wie bei Trade Republic startet der Sparplan bei {reihe(einsEuroSparplan.map((a) => a.name))} schon mit 1&nbsp;€.</p>}
          {wocheDepots.length > 0 && <p>Jede Woche sparen geht bei {reihe(wocheDepots.map((a) => a.name))}.</p>}
          {alleSukukDepots.length > 0 && (
            <p>
              Alle {sukukVon(alleSukukDepots[0]).y} Sukuk gibt es bei {reihe(alleSukukDepots.map((a) => a.name))}.
            </p>
          )}
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.wechsel.id}>{H.wechsel.text}</H2>
        <Fliesstext>
          {/* SEO117 R4 (funnel-landkarte Rang 1): „alternative trade republic“ 170 im Satz; „alternative zu trade republic“ 390 trägt die H2 „Warum suchen Muslime …“. Title bleibt (keine Titel-Zahl in Rang 1). */}
          <p>Deine Alternative: Trade Republic behalten und ein zweites Depot dazunehmen. Kündigen musst du nichts. Was du bei Trade Republic hast, bleibt dort.</p>
          <p>Neue Sparpläne legst du dann im neuen Depot an. Wie die Eröffnung abläuft, zeige ich dir im Video.</p>
        </Fliesstext>
        <Video id={VIDEO_DEPOT_EROEFFNEN.id} titel={VIDEO_DEPOT_EROEFFNEN.titel} bild={VIDEO_DEPOT_EROEFFNEN.bild} />
        <Fliesstext>
          {/* SEO117 Runde 8 (interne Links): Kontextlink auf eine schwach verlinkte Geldseite, Linktext = Name aus dem Register (beitragName). */}
          <p>
            Zum Nachlesen: <TL to="/blog/depot-eroeffnen">{beitragName("/blog/depot-eroeffnen")}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.kiFrage.id}>{H.kiFrage.text}</H2>
        <Fliesstext>
          <p>
            Eine gute Trade Republic Alternative ist {NR_EINS.name} auf Platz {nr1.platz} von {depotAnzahl} in unserem Vergleich, mit {nrEinsE.x} der {nrEinsE.y} Halal ETFs und Fonds, bei
            Trade Republic {trE.x}.
          </p>
          <p>
            Meine Top 3 im <TL to={DEPOT}>Halal Depot Vergleich</TL> sind {reihe(TOP3_NAMEN)}.
          </p>
        </Fliesstext>
      </section>

      {/* SEO118-09 (Elias: der Aufruf direkt zu Platz 1 in der Mitte ist „kein guter Call to Action“): Top-3-Block statt Platz 1. Der Grund für Platz 1 steht im Schluss. */}
      <Base44Aufruf {...DEPOT_TOP3_AUFRUF} />

      <section>
        <H2 id={H.fazit.id}>{H.fazit.text}</H2>
        <Fliesstext>
          <p>
            {DATEN_AUSSAGEN.trOhneZinsen ? "Trade Republic geht ohne Zinsen, der Haken ist die Auswahl" : "Der Haken bei Trade Republic ist die Auswahl"} mit {trE.x} der {trE.y} Halal ETFs und Fonds. Bei {NR_EINS.name} sind es {nrEinsE.x}.
          </p>
          <p>
            Alle {depotAnzahl} Depots nebeneinander: <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>.
          </p>
          {/* SEO117 Runde 8: „trade republic österreich“ 6.600 (Semrush AT). Wer in Österreich wohnt, braucht die Liste für Österreich; Linktext = Titel der Seite (oesterreich.ts). */}
          <p>
            Wohnst du in Österreich, findest du deine Depots hier: <TL to="/at/vergleich/depot">Depot Vergleich Österreich 2026</TL>.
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

export { PFAD };
export default TradeRepublicAlternative;
