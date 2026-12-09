import { Fragment } from "react";
import { Link } from "react-router-dom";
import Seo from "@/components/Seo";
import { cn } from "@/lib/utils";
import {
  BIO,
  ExternLink,
  INSTAGRAM,
  LINKEDIN_FIRMA,
  PROFILE,
  SITE,
  TL,
  Video,
  YOUTUBE,
} from "@/components/blog/bausteine";
import { EtfRechner } from "@/components/blog/EtfRechner";
import { VIDEO_ETF } from "@/data/blogVideos";
import {
  Fliesstext,
  FragenOffen,
  H2,
  H3,
  MATCH_ZIEL,
  RuhigeTabelle,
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
  Base44Eintrag,
  Base44Inhalt,
  Base44Kopf,
  Base44Liste,
  Base44SatzAufruf,
  Base44Schluss,
  Base44Seite,
  Base44Titelbild,
  PartnerHinweis,
  SELBSTTEST_TEXT,
  type EintragFoto,
  type InhaltEintrag,
  selbsttestTitel,
} from "@/components/blog/bestenlisteBase44";
import { kursFuerIsin } from "@/lib/kurse";
import { ANKER_OESTERREICH, ANKER_VERGLEICH } from "@/data/ankertexte";
import { TITELBILD_F_JPG } from "@/data/titelbilder";
import { depotAnzahl, depotOhneZinsen, depotReihe, depotSparplanAb, depotSparplanFrei, depotVorn } from "@/data/depotRatgeber";
import { ANLAGEN_KAUFBAR } from "@/data/anlagenKaufbar";
import { halalAnlagen } from "@/data/halalAnlagen";
import { fotoDa } from "@/lib/blogFotos";
import { beitragName } from "@/data/wissenBeitraege";
import {
  anker,
  anlageVon,
  etfListe as etfListeAlle,
  etfsBei,
  etfsMitSpendeBeleg,
  gepruefteDepots,
  kaufbarBei,
  KALENDERJAHRE,
  RENDITE_JAHR,
  RENDITE_JAHR_ABRUF,
  RENDITE_STAND,
  sparplanAnzahl,
  sparplanAuf,
  WELT_OHNE_FILTER,
  WORLD_ISLAMIC_TECHNOLOGIE,
  type EtfEintrag,
} from "@/data/halalEtfListe";
import { quellenVon } from "@/data/beitragQuellen";

const QUELLEN_LISTE = quellenVon("halal-etf");

/**
 * „Halal ETF 2026: die 7 besten im ganzen Überblick“ (vor Runde 4: die 8 besten), Umbau SEO100 am 03.12.2026: die Bestenliste eins zu eins nach
 * base44.com/guides/best-ai-website-builders (Prüfliste B1 bis B24 in ~/.claude/handoffs/seo100-setup/pruefliste-bestenliste-base44.md,
 * Baubericht bau-bestenliste.md). Elias SEO99-18: „Entweder machst du die da nach dem Beispiel oder gar nicht. Mach keine eigenen Sachen.“
 * Die Bausteine stehen in bestenlisteBase44.tsx. Texte, Zahlen und Halal-Sätze kommen aus dem Beitrag vor dem Umbau (Fassung SEO99, a4bf845)
 * und aus src/data/halalEtfListe.ts, nie von Hand; neue Sätze nur dort, wo die Prüfliste eine Stelle verlangt (B8, B10, B11, B15).
 * Nacharbeit (03.12.2026, B16): Renditerechner und Video sind raus, weil Base44 beides nicht hat; Rendite und „Wo kaufen“ stehen in den
 * Abschnitten „Weitere Halal ETFs“, „So wählst du den passenden Halal ETF“ und „Was einen guten Halal ETF ausmacht“.
 * Runde 2 (Elias SEO100-06, 03.12.2026): Kopf mit Rubrik-Pille, weiße Mitte, Inhalt links mit allen Einträgen, Aufruf rechts, vier blaue
 * Aufrufe (R6), Fotos nur von Anbieterseiten (R8), Text rund ein Drittel kürzer (R9: höchstens zwei kurze Absätze je Eintrag, drei Punkte).
 * Kein Halal-Satz und keine Zahl ist weggefallen (Vergleich gegen HEAD 9827199 in ~/.claude/handoffs/seo100-setup/bau-runde2.md).
 * Runde 3 (Elias SEO100-09, SEO101-01, 03.12.2026): Titelbild als Podest mit den echten Anbieter-Fotos der ersten drei Plätze (nur, wo die Datei
 * liegt), Depot-Aufrufe mit der Rangfolge und dem Ziel des Depot-Vergleichs (S Broker vorn), kein Etikett „Werbung“ mehr (ein Hinweis unten über den
 * Fragen), Google-Kasten oben, Aufrufe mit wechselnden Titeln und Knöpfen, Fotos der vier neuen ETFs, sobald die Dateien da sind.
 * Runde 4 (Elias SEO102-01 und SEO102-02, 03.12.2026, H1 bis H5): Titelbild in blau mit den Logos aller Anbieter der Liste statt des Podests („Nicht immer alles
 * gleich“, Podest bleibt nur beim Versus), der frühe Aufruf „Top 3 Depots“ weg (oben geht es um die Anlagen, wer überspringen will, springt zur Liste), „Wo kaufst
 * du diese ETFs?“ erst nach der erklärten Liste, jeder ETF mit „Am besten für“ und ein Satz über der Liste, der diese Ordnung nennt, der iShares USD Sukuk nicht
 * mehr in der Liste („fällt aus der Struktur raus“, sieben Plätze, keine neuen ETFs bis Elias die Themen gibt), der Schluss führt zur Nr. 1 statt in den ganzen Vergleich.
 */

/**
 * Runde 4, H4 (Elias SEO102-01: „zu Cook würde ich nicht reinpacken, weil [der Sukuk] aus der Struktur rausfällt … ich würde immer mit ETFs gehen“): Der Beitrag zeigt nur
 * die Aktien-ETFs, nicht den iShares USD Sukuk (IE000929U2U9). Die Daten in halalEtfListe.ts bleiben unverändert (andere Seiten zählen die ganze Liste); nur was dieser
 * Beitrag zeigt, ist die Auswahl. Neue ETFs (HSBC Europe und USA) kommen erst nach Elias' Wort („ob 7 oder 10, später, wenn ich dir die Themen gebe“).
 */
const NICHT_IM_BEITRAG = ["IE000929U2U9"];
/** Die Liste dieses Beitrags: die Daten ohne den Sukuk-ETF, in der Reihenfolge der Daten. */
export const etfListe = etfListeAlle.filter((e) => !NICHT_IM_BEITRAG.includes(e.isin));

/* Titel wörtlich nach B3: Hauptwort vorn, Doppelpunkt (Elias SEO99-17), die Zahl ist die der ETFs, die der Beitrag wirklich listet. */
const PFAD = "/blog/halal-etf";
const URL_VOLL = `${SITE}${PFAD}`;
/** H1 nach Karte A2 der Themenliste (SEO103 Nacht Schritt 2, titel-korrektur.tsv): „N beste Halal ETFs in 2026: der komplette Vergleich“, N aus der Liste. */
/* SEO106 K-Titel (Vault data/seo/quellen/semrush-2026-12/beitragsplan/titel/titel.tsv): Title und H1 nach Spalte empfehlung und h1_empfehlung. */
export const TITEL = `Halal ETF: die ${etfListe.length} besten Islamic ETFs in 2026, der komplette Vergleich`;
/** Title-Tag unter 60 Zeichen (54), „islamic etf“ (210 Suchen) als zweites Wort. */
export const TITLE_TAG = `Halal ETF 2026: die ${etfListe.length} besten Islamic ETFs im Vergleich`;
/* SEO106 (Umbau-Karte halal-etf): Meta ohne Viererreihe, „Halal ETF Vergleich“ und „Islamic ETFs“ vorn. */
const META = `Halal ETF Vergleich 2026: ${etfListe.length} Islamic ETFs mit Kosten in Euro bei 10.000 € und Rendite über 5 Jahre. Dazu siehst du, bei wie vielen Depots du jeden ETF kaufst.`;
/** Teilen- und Schema-Bild (M9, Runde 4 Nacharbeit): das neue blaue Titelbild „7 Halal ETFs“ mit den Logos (aus der Seite gerendert), nicht mehr das alte mit „8“ und dem Sukuk. Die alte Datei liegt unverändert daneben. */
/** Teilen-Bild = Titelbild (SEO104, Elias SEO103-01/02): das F-Bild als JPG, vorher stand hier noch „7 Halal ETFs“. */
const TITELBILD = TITELBILD_F_JPG;
const VEROEFFENTLICHT = { text: "16.08.2026", iso: "2026-08-16T09:00:00+02:00" };
// VG24-08: am 03.12. geändert (Aufrufe, Kopf am Handy). SEO106: am 05.12. Meta, UCITS, Shariah-compliant, Ankertexte.
const AKTUALISIERT = { text: "09.12.2026", iso: "2026-12-09T09:00:00+01:00" };
/** SEO107 Regel 7: Rubrik über die Props an den Kopf, nicht über RUBRIK_JE_BEITRAG; dieselbe Stufe im Schema der Brotkrumen. */
const RUBRIK = { rubrik: "Halal ETF", ziel: "/vergleich/etf-sparplan" };


/** Tabellen in der weißen Karte (R7, Base44: „das Schwarz ist dicker“): Namen in der ersten Spalte fett und dunkel, Unterzeile lesbar. */
const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";


/* ------------------------------------------------------------------ */
/* Zahlen und Namen aus den Daten                                       */
/* ------------------------------------------------------------------ */

const euro = (n: number) => `${Math.round(n).toLocaleString("de-DE")} €`;
const prozent = (r: string) => Number(r.replace(/[^\d,-]/g, "").replace(",", ".")) / 100;
/** Fondsgröße kurz: ab 1.000 Mio. in Mrd. mit einer Stelle. */
const groesseKurz = (mio: number) =>
  mio >= 1000 ? `${(mio / 1000).toLocaleString("de-DE", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} Mrd. €` : `${mio.toLocaleString("de-DE")} Mio. €`;
const MONATE_LANG = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
/** „07.12.2007“ wird „Dezember 2007“. */
const monatJahr = (datum: string) => {
  const [, m, j] = datum.split(".").map(Number);
  return `${MONATE_LANG[m - 1]} ${j}`;
};
const ZAHLWORT = ["null", "ein", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf"];
const zahlWort = (n: number) => ZAHLWORT[n] ?? String(n);
const aufzaehlungOder = (teile: string[]) => teile.join(" oder ");
const aufzaehlung = (teile: string[]) => (teile.length > 1 ? `${teile.slice(0, -1).join(", ")} und ${teile[teile.length - 1]}` : (teile[0] ?? ""));
const platzVon = (n: number) => etfListe.find((e) => e.platz === n)!;
const kosten = (e: EtfEintrag) => anlageVon(e.isin).kosten;
const kostenEuro = (e: EtfEintrag) => euro(kosten(e) * 100);
const zahlDe = (n: number) => n.toLocaleString("de-DE");
/** Kosten als „0,30“ (zwei Stellen, Komma), aus der Zahl des Datenfelds. */
const prozentZahl = (n: number) => n.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const anlageNachSlug = (slug: string) => {
  const a = halalAnlagen.find((x) => x.slug === slug);
  if (!a) throw new Error(`Anlage ${slug} fehlt in halalAnlagen`);
  return a;
};

const PLATZ_EINS = platzVon(1);
const kostenMin = Math.min(...etfListe.map(kosten));
const kostenMax = Math.max(...etfListe.map(kosten));
const guenstigste = etfListe.filter((e) => kosten(e) === kostenMin);
const teuerster = etfListe.filter((e) => kosten(e) === kostenMax)[0];
const ohneTeuersten = etfListe.filter((e) => e !== teuerster);
const tradeRepublicZahl = etfListe.filter((e) => kaufbarBei(e.isin).includes("Trade Republic")).length;
const ohneTradeRepublic = etfListe.filter((e) => !kaufbarBei(e.isin).includes("Trade Republic")).map((e) => e.name);
const depots = gepruefteDepots(etfListe);
const alleAnbieter = [...new Set(etfListe.flatMap((e) => kaufbarBei(e.isin)))];
const alleAcht = alleAnbieter.filter((d) => etfsBei(d, etfListe) === etfListe.length).sort((x, y) => x.localeCompare(y, "de"));
const anbieterName = (e: EtfEintrag) => e.kurz ?? e.name;
/** Zwei Depots, die alle ETFs der Liste führen, als Beispiel (Traders Place und Consorsbank, wenn die Daten sie dort führen, sonst die ersten zwei). */
const beispielDepots = aufzaehlungOder(
  ["Traders Place", "Consorsbank"].filter((d) => alleAcht.includes(d)).length === 2 ? ["Traders Place", "Consorsbank"] : alleAcht.slice(0, 2),
);

/**
 * „Weitere Halal ETFs“ (Abschnitt unter der Liste): was es in Deutschland außer den Einträgen der Liste noch gibt. Die Gesamtzahl „in Deutschland“ ist
 * Liste plus diese Zeilen, überall im Beitrag dieselbe Zahl (Nacharbeit N8: vorher stand im Einstieg „alle acht“, in den Fragen „12“).
 */
const WEITERE = [
  { slug: "hsbc-msci-usa-islamic-screened", name: "HSBC MSCI USA Islamic Screened" },
  { slug: "hsbc-msci-europe-islamic-screened", name: "HSBC MSCI Europe Islamic Screened" },
  { slug: "hsbc-msci-emerging-markets-islamic-screened-capped", name: "HSBC MSCI Emerging Markets Islamic Screened" },
];
export const GESAMT_DE = etfListe.length + WEITERE.length;

/**
 * SEO116 (08.12.2026, Bauauftrag 5 aus Vault data/seo/seo116/semrush-runde2.md): SPUS („spus etf halal“ 30, „etf spus halal“ 20 Suchen; KI-Thema „SPUS und scharia-konforme
 * ETFs“ 27.300 KI-Volumen, wir 0 Erwähnungen) und die Frage „Sind ETFs halal?“ (40). Nur Tatsachen der Quellen, kein eigenes Halal-Urteil:
 * Name, Index, Kosten, AAOIFI-Satz und Zertifikat von der Fondsseite https://www.sp-funds.com/spus/ (gelesen 08.12.2026), Prüfer aus dem Prüfbericht von Raqaba LLC vom
 * 15.09.2026 („The Independent Shari'a Auditor's Report on SPUS“, Zeitraum 01.07.2025 bis 31.07.2026, gelesen 08.12.2026); Kauf in Deutschland: ohne
 * Basisinformationsblatt dürfen Privatkunden ETFs nicht kaufen (LYNX, Seite Basisinformationsblatt, gelesen 08.12.2026; PRIIPs-Verordnung). Ein UCITS ETF mit US-Aktien aus der Liste: iShares MSCI USA Islamic.
 */
export const SPUS = {
  name: "SP Funds S&P 500 Sharia Industry Exclusions ETF",
  kosten: "0,45 %",
  aktien: "rund 200",
  pruefer: "Raqaba LLC",
  seite: "https://www.sp-funds.com/spus/",
  bericht: "https://www.sp-funds.com/wp-content/uploads/SPUS-Shariah-Auditors-Report-2026-SP-Funds.pdf",
  berichtDatum: "15. September 2026",
  bib: "https://www.lynxbroker.de/service/produkte-und-regularien/regularien/basisinformationsblatt/",
} as const;
/** UCITS ETF mit US-Aktien aus der Liste dieses Beitrags (Daten halalEtfListe.ts), sonst null. */
const USA_UCITS = etfListe.find((e) => e.isin === "IE00B296QM64") ?? null;
const hsbcKosten = WEITERE.map((w) => anlageNachSlug(w.slug).kosten);
/** „0,30 bis 0,35 %“ der drei HSBC-ETFs unter „Weitere“, aus den Daten. */
const hsbcSpanne = `${prozentZahl(Math.min(...hsbcKosten))} bis ${prozentZahl(Math.max(...hsbcKosten))}\u00a0%`;
/** Der aktive Shariah-Fonds aus der Datenbank (Franklin Shariah Technology Fund): Kosten im Jahr und einmaliger Ausgabeaufschlag, aus halalAnlagen. */
const AKTIV_FONDS = halalAnlagen.find((a) => a.isin === "LU2458330086")!;
const aktivFondsAufschlag = /^([\d,]+)\s?%/.exec(AKTIV_FONDS.ausgabeaufschlag ?? "")?.[1] ?? null;
/**
 * Die ETFs, bei denen laut Verkaufsprospekt der Fonds den unreinen Anteil selbst spendet (SEO102 O4): nur die mit Datenfeld `spendeBeleg`, nicht „vier iShares“
 * von Hand. Ohne Beleg sagt der Beitrag zur Spende eines ETFs nichts.
 */
const spendeEtfs = etfsMitSpendeBeleg(etfListe);
const spendeZahl = spendeEtfs.length;
const spendeNurIShares = spendeEtfs.every((e) => e.name.startsWith("iShares"));
const SPENDE_FONDS_SATZ =
  spendeZahl > 0
    ? ` Bei ${spendeNurIShares ? `den ${zahlWort(spendeZahl)} iShares-ETFs` : `${zahlWort(spendeZahl)} ETFs`} dieser Liste spendet ihn der Fonds selbst, das steht im Verkaufsprospekt.`
    : "";
/** Wie viele ETFs der Liste das vorderste Depot des Depot-Vergleichs führt (N9), aus anlagenKaufbar.ts über etfsBei. */
/** Die Nr. 1 des Depot-Vergleichs mit Partnerlink (/out/…) für „Entdecke unsere Nr. 1“ und den Schluss (A4); Name und Link aus den Daten. */
const NR_EINS = topDrei()[0].anbieter;
/**
 * Antwort zuerst (SEO107, 05-system Regel 5): erster Satz mit dem Hauptwort „Halal ETF“ wortgleich vorn, dann der erste Eintrag der Liste mit Kosten in Prozent und Euro
 * aus den Daten. Kein „der beste“: die Liste ordnet nach „am besten für“ (Elias SEO102-01).
 */
export const ANTWORT_ZUERST = `Halal ETF: Ein Islamic ETF kauft nur Aktien oder Sukuk, die eine Shariah-Prüfung bestehen. Vorn in unserer Liste von ${zahlWort(etfListe.length)} Islamic ETFs steht der ${PLATZ_EINS.name}. Er kostet ${anlageVon(PLATZ_EINS.isin).kostenLabel.replace(" %", "\u00a0%")} im Jahr, bei 10.000 € also ${kostenEuro(PLATZ_EINS)}.`;
const vornDepot = NR_EINS.name;
const NR_EINS_LOGO = { id: NR_EINS.id, name: NR_EINS.name, domain: NR_EINS.domain };
/** Schluss (A3, A4, H5): Titel aus Elias' Wortlaut, Knopf mit dem Namen der Nr. 1 aus den Daten. Die Karte rechts wiederholt ihn wie bei Base44 (Runde 5). */
const SCHLUSS = {
  // R1.46, R1.64 (kein „das beste“ als Urteil): der Platz aus den Daten, neutral.
  titel: `Platz ${topDrei()[0].platz} von ${depotAnzahl} in unserem Depot-Vergleich: ${NR_EINS.name}`,
  // Runde 5 (Elias SEO102-14: „Das ist zu lang … Bei Base44 ist der Startknopf … der ist kurz. Ich möchte starten oder so“).
  knopfText: "Ich möchte starten",
  ziel: NR_EINS.link!,
  partner: true,
};
/** Bild im Schluss (Runde 5, wie die Produktbilder bei Base44): die Seite der Nr. 1, zu der der Knopf führt. Gilt nur, solange die Nr. 1 S Broker ist (Test). */
export const SCHLUSS_BILD = NR_EINS.id === "s-broker-direkt-depot" ? { src: "/blog/versus/s-broker-startseite.jpg", alt: "Bildschirmfoto der Startseite von S Broker", breite: 1600, hoehe: 816 } : undefined;
const vornFuehrt = etfsBei(vornDepot, etfListe);
export const VORN_SATZ = vornFuehrt > 0 ? `${vornDepot} führt ${vornFuehrt === etfListe.length ? "alle" : vornFuehrt} ${vornFuehrt === etfListe.length ? etfListe.length : `der ${etfListe.length}`} ETFs dieser Liste.` : null;

/**
 * „Am besten für“ (Runde 4, H3, Elias SEO102-01: „Ich würde nicht sagen Best Halal ETF, sondern am besten für. Und dann Emerging Markets, Schwellenländer … aber nie sagen,
 * du solltest haben, sondern ey, das passt zu diesem Anlegertyp“): Jeder ETF trägt in der Liste, im Eintrag und in der Kurzliste die Zeile aus dem Datenfeld
 * `amBestenFuer` (halalEtfListe.ts), nie „der beste ETF“, nie „du solltest“. Die Daten stehen so im Feld, der Beitrag setzt nur „Am besten für“ davor.
 */
const amBestenFuer = (e: EtfEintrag) => e.amBestenFuer;

/**
 * SEO117 Runde 3 (Vault data/seo/seo117/wettbewerb-runde3.md, halal etf Punkt 1): die Vergleichstabelle bekommt ISIN, Ertrag, Domizil, Sparplan und Shariah-Prüfung.
 * Ertrag und Domizil aus halalAnlagen.ts (Felder ertrag, domizil, Angaben der Anbieter), Sparplan aus sparplanAnzahl (Eigenbeleg je Depot). Die Prüfung in wenigen Wörtern,
 * wortgleich zu den Einträgen und den Belegen in halalEtfListe.ts und beitragQuellen.ts: iShares-Gremium mit Fatwa (Verkaufsprospekt iShares II plc), Amanie-Zertifikat für 2023
 * (Invesco) und 2025 (HANetf), Shariah-Ausschuss bei HSBC (Factsheet 31.10.2026), bei Platz 6 nur die Firmenliste des Index (MSCI-Methodik). Kein eigenes Urteil.
 */
const PRUEFUNG_KURZ: Record<string, string> = {
  IE00B27YCN58: "Gremium bei iShares",
  IE000UOXRAM8: "Amanie, Zertifikat für 2023",
  IE00B296QM64: "Gremium bei iShares",
  IE00B27YCP72: "Gremium bei iShares",
  IE000X9FTI22: "Ausschuss bei HSBC",
  IE000LFC57H7: "nur der Index (MSCI)",
  IE00BMYMHS24: "Amanie, Zertifikat für 2025",
};
const pruefungKurz = (e: EtfEintrag) => {
  const t = PRUEFUNG_KURZ[e.isin];
  if (!t) throw new Error(`Keine Prüfung für ${e.isin} in PRUEFUNG_KURZ (HalalEtf.tsx)`);
  return t;
};
const ertragKurz = (e: EtfEintrag) => {
  const t = anlageVon(e.isin).ertrag;
  if (!t) throw new Error(`Kein Feld ertrag für ${e.isin} in halalAnlagen.ts`);
  return t === "ausschuettend" ? "ausschüttend" : "thesaurierend";
};
/** ETFs, bei denen laut Daten nur der Index zertifiziert ist (Eintrag: „Zertifiziert ist die Firmenliste, der er folgt, nicht der Fonds selbst.“). */
const NUR_INDEX = etfListe.filter((e) => PRUEFUNG_KURZ[e.isin]?.startsWith("nur der Index"));

/**
 * SEO118 R11 A2: Antwort auf die KI-Frage „Woher weiß ich, ob ein Halal-ETF auch halal bleibt?“ nur aus den Daten. Vierteljährlich: Feld `zertifizierer` der MSCI-Islamic-Einträge
 * in halalAnlagen.ts („Indexwerte vierteljährlich bescheinigt“, Methodik der MSCI Islamic Index Series). Jährlich: iShares-Gremium (Verkaufsprospekt iShares II plc, beitragQuellen
 * „prüft jährlich“; ein ausgestelltes Zertifikat ist nicht gefunden, darum „prüft“, nicht „bescheinigt“) und Ausschuss bei HSBC (Factsheet 31.10.2026, „bescheinigt jährlich“). Datum: `zertifikatHinweis` des HANetf-ETF (Zertifikat für 2025, ausgestellt am 22.05.2026).
 * Kein eigenes Urteil, kein „bleibt immer halal“.
 */
const MSCI_VIERTELJAEHRLICH = etfListe.some((e) => /vierteljährlich bescheinigt/.test(anlageVon(e.isin).zertifizierer));
const ISHARES_JAEHRLICH = etfListe.filter((e) => PRUEFUNG_KURZ[e.isin] === "Gremium bei iShares");
const HSBC_JAEHRLICH = etfListe.find((e) => PRUEFUNG_KURZ[e.isin] === "Ausschuss bei HSBC");
const ZERTIFIKAT_BEISPIEL = (() => {
  for (const e of etfListe) {
    const h = anlageVon(e.isin).zertifikatHinweis ?? "";
    const jahr = /Geschäftsjahr (\d{4}), ausgestellt am (\d{2}\.\d{2}\.\d{4})/.exec(h);
    if (anlageVon(e.isin).zertifikatArt === "produkt" && jahr) return { name: anlageVon(e.isin).name, jahr: jahr[1], am: jahr[2] };
  }
  return null;
})();
export const BLEIBT_HALAL_DATEN = { MSCI_VIERTELJAEHRLICH, ISHARES: ISHARES_JAEHRLICH.length, HSBC: Boolean(HSBC_JAEHRLICH), BEISPIEL: ZERTIFIKAT_BEISPIEL };
const jaehrlichWer = [ISHARES_JAEHRLICH.length > 0 ? `bei den ${zahlWort(ISHARES_JAEHRLICH.length)} iShares-ETFs` : "", HSBC_JAEHRLICH ? "beim HSBC-ETF" : ""].filter(Boolean);

/**
 * „Halal ETF Sparplan“ (wettbewerb-runde3.md, halal etf Punkt 3): die Depots vorn im Depot-Vergleich in seiner Reihenfolge, nur die, bei denen nachgesehen wurde, auf welche
 * ETFs sie einen Sparplan haben (wie sparplanZeilen in depotRatgeber.ts). Gezählt über die ETFs dieses Beitrags, Scalable PRIME+ zählt als Scalable Capital. Traders Place:
 * Elias hat im eigenen Depot 6 der 8 ETFs der Datenliste gesehen (sparplanAuf, SEO31), ohne Aufteilung; ohne den Sukuk-ETF sind es also mindestens eins weniger.
 */
const sparplanAufListe = (name: string): string | null => {
  if (name === "Traders Place") {
    const n = sparplanAuf(name);
    return n === null ? null : `mind. ${n - 1} von ${etfListe.length}`;
  }
  const n = etfListe.filter((e) => (name === "Scalable Capital" ? e.sparplanBei.some((x) => x.startsWith("Scalable")) : e.sparplanBei.includes(name))).length;
  return n === 0 ? null : `${n} von ${etfListe.length}`;
};
/** Sparplan-Gebühr kurz aus dem Feld etfSparplanKosten: „0€“ wird „0 €“; „0€ bei …, iShares …, sonst 0,50€“ wird „0 € bei iShares, sonst 0,50 €“. */
const sparplanGebuehr = (roh: string) => {
  const t = roh.replace(/(\d)\s?€/g, "$1\u00a0€");
  if (/^0\u00a0€$/.test(t)) return t;
  const sonst = /sonst ([\d,]+\u00a0€)/.exec(t)?.[1];
  return /^0\u00a0€ bei .*iShares/.test(t) && sonst ? `0\u00a0€ bei iShares, sonst ${sonst}` : t;
};
const rateAb = (roh: string) => /^([\d.,]+)\s?€/.exec(roh)?.[1] ?? null;
export const SPARPLAN_ZEILEN = depotVorn
  .map((a) => ({ a, auf: sparplanAufListe(a.name), ab: rateAb(String(a.werte.sparrate ?? "")) }))
  .filter((z): z is { a: (typeof depotVorn)[number]; auf: string; ab: string | null } => z.auf !== null);
const SPARPLAN_AB = depotSparplanAb();

/**
 * SEO117 Runde 5 (Vault data/seo/seo117/messung-runde3.md, ChatGPT P1 „ISIN-Broker-Matrix“: jede ISIN mit Einzelkauf und Sparplan bei jedem untersuchten Depot):
 * Zeilen sind die ETFs dieses Beitrags mit ISIN, Spalten die vorderen Depots des Depot-Vergleichs in seiner Reihenfolge (Namen einmal, Scalable FREE und PRIME+ als
 * Scalable Capital) und Trade Republic (Google schlägt „halal etf trade republic“ vor, funnel-landkarte.md). Nur Belegtes:
 * „Kauf“ und „nein“ aus ANLAGEN_KAUFBAR (kaufbar mit Einzelbeleg des Depots, nichtImAngebot), „Sparplan“ aus sparplanBei (Sparplan-Angebot des Depots, dieselbe
 * Quelle wie die Tabelle „Halal ETF Sparplan je Depot“), sonst „offen“. Traders Place: Elias hat den Sparplan im eigenen Depot gesehen (SEO31), ohne Aufteilung je ETF,
 * darum dort nur „Kauf“ und ein Satz darunter. Kein Halal-Urteil: ob ein Depot eine Anlage führt, ist ein Anbieter-Fakt.
 */
const MATRIX_ZAHL = 6;
export const MATRIX_DEPOTS: string[] = (() => {
  const namen = [...new Set(depotReihe.map((a) => a.name))].slice(0, MATRIX_ZAHL);
  return namen.includes("Trade Republic") ? namen : [...namen, "Trade Republic"];
})();
export type MatrixZelle = "Sparplan" | "Kauf" | "nein" | "offen";
const sparplanBeiDepot = (e: EtfEintrag, depot: string) =>
  depot === "Scalable Capital" ? e.sparplanBei.some((x) => x.startsWith("Scalable")) : e.sparplanBei.includes(depot);
export const matrixZelle = (e: EtfEintrag, depot: string): MatrixZelle => {
  if (sparplanBeiDepot(e, depot)) return "Sparplan";
  if (kaufbarBei(e.isin).includes(depot)) return "Kauf";
  if ((ANLAGEN_KAUFBAR[e.isin]?.nichtImAngebot ?? []).includes(depot)) return "nein";
  return "offen";
};
/** Depots der Matrix, die jeden ETF dieses Beitrags führen (Kauf oder Sparplan). */
const MATRIX_ALLE = MATRIX_DEPOTS.filter((d) => etfListe.every((e) => ["Kauf", "Sparplan"].includes(matrixZelle(e, d))));
/** Depot der Matrix mit den meisten Sparplänen; bei Gleichstand das vordere im Depot-Vergleich. */
const MATRIX_SPARPLAN = MATRIX_DEPOTS.map((d) => ({ d, n: etfListe.filter((e) => matrixZelle(e, d) === "Sparplan").length })).reduce((a, b) => (b.n > a.n ? b : a));
/** Neuester Stand der Kauf-Belege über die ETFs dieses Beitrags. */
const MATRIX_STAND = etfListe
  .map((e) => ANLAGEN_KAUFBAR[e.isin]?.stand ?? "")
  .filter(Boolean)
  .sort((a, b) => a.split(".").reverse().join("").localeCompare(b.split(".").reverse().join("")))
  .at(-1)!;
const TRADERS_PLACE_SPARPLAN = sparplanAuf("Traders Place");
/* Prüfung R6: kein Satz „Sparplan bei Scalable nur für PRIME+“ (Elias SEO42, 03.11.2026: „Das macht alles gar keinen Sinn. Das stimmt ja gar nicht.“; Prüfung 6a). */


/* ------------------------------------------------------------------ */
/* Überschriften und Inhalt                                             */
/* ------------------------------------------------------------------ */

/** Die Überschriften stehen hier einmal, im Text und im Inhaltsverzeichnis (B17: ganze Überschriften, wie bei Base44). */
const H = {
  verglichen: { id: "so-haben-wir-verglichen", text: "Wie haben wir die Halal ETFs verglichen?" },
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt: die besten Halal ETFs" },
  tabelle: { id: "vergleichstabelle", text: "Vergleichstabelle" },
  liste: { id: "die-besten-halal-etfs", text: `Die ${etfListe.length} besten Halal ETFs` },
  weitere: { id: "weitere-halal-etfs", text: "Welche weiteren Halal ETFs gibt es?" },
  welcher: { id: "welcher-passt", text: "Welcher Halal ETF passt zu dir?" },
  rendite: { id: "rendite", text: "Rendite über 1, 3 und 5 Jahre und je Jahr" },
  sparplan: { id: "halal-etf-sparplan", text: "Halal ETF Sparplan: bei welchem Depot ab wie viel Euro?" },
  matrix: { id: "etf-bei-welchem-depot", text: "Welchen ETF bekommst du bei welchem Depot?" },
  ausmacht: { id: "was-macht-gute-halal-etfs-aus", text: "Was macht einen guten Halal ETF aus?" },
  merkmale: { id: "darauf-achten", text: "Darauf achten" },
  vorNachteile: { id: "vorteile-und-nachteile", text: "Vorteile und Nachteile von Halal ETFs" },
  sindEtfsHalal: { id: "sind-etfs-halal", text: "Sind ETFs halal?" },
  spus: { id: "spus", text: "SPUS: der ETF mit Shariah-Zertifikat aus den USA" },
  was: { id: "was-ist-ein-halal-etf", text: "Was ist ein Halal ETF?" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zu Halal ETFs" },
} as const;

const nummer = (e: EtfEintrag) => String(e.platz).padStart(2, "0");

/**
 * Inhaltsverzeichnis wie bei Base44 (R5): alle H2, die H3 „Vergleichstabelle“ und „Darauf achten“ und die acht Einträge (H3 „01. …“),
 * so lang wie bei Base44; die Spalte darf über die Seite laufen und scrollt mit.
 */
const INHALT: InhaltEintrag[] = [
  { id: H.verglichen.id, titel: H.verglichen.text },
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.tabelle.id, titel: H.tabelle.text, tief: true },
  { id: H.liste.id, titel: H.liste.text },
  ...etfListe.map((e) => ({ id: anker(e), titel: `${String(e.platz).padStart(2, "0")}. ${e.kurz ?? e.name}`, tief: true })),
  { id: H.weitere.id, titel: H.weitere.text },
  { id: H.welcher.id, titel: H.welcher.text },
  { id: H.sparplan.id, titel: "Halal ETF Sparplan" },
  { id: H.matrix.id, titel: H.matrix.text },
  { id: H.ausmacht.id, titel: H.ausmacht.text },
  { id: H.merkmale.id, titel: H.merkmale.text, tief: true },
  { id: H.vorNachteile.id, titel: H.vorNachteile.text },
  { id: H.sindEtfsHalal.id, titel: H.sindEtfsHalal.text },
  { id: H.spus.id, titel: "SPUS aus den USA", tief: true },
  { id: H.was.id, titel: H.was.text },
  { id: H.fragen.id, titel: H.fragen.text },
  { id: "quellen-liste", titel: "Quellen" },
];

/**
 * Fragen mit Links im Antworttext (FragenOffen aus bausteine2.tsx); das FAQ-Schema bekommt daraus den reinen Text.
 * Jede Antwort steht in zwei kurzen Absätzen, am Handy je höchstens sechs Zeilen (Prüfer Muster 3, S7; Leser-Skill Regel 16).
 * Halal-Sätze stehen wortgleich wie in der Fassung vor dem Umbau (a4bf845).
 */
const FRAGEN: Frage[] = [
  /* SEO107 (ki_fragen der Bauliste, Zeile L03): „Welche Halal ETFs kann ich in Deutschland kaufen und bei welchem Broker?“ wörtlich als Frage, die Antwort im ersten Satz mit Zahl und Namen aus den Daten. */
  {
    frage: "Welche Halal ETFs kann ich in Deutschland kaufen und bei welchem Broker?",
    antwort: [
      `In unserer Datenbank stehen ${GESAMT_DE} Halal ETFs auf Aktien, die du in Deutschland kaufen kannst, ${zahlWort(etfListe.length)} davon stehen in dieser Liste. ${beispielDepots} führen alle ${zahlWort(etfListe.length)}.`,
      <>
        {VORN_SATZ ? `${VORN_SATZ} ` : ""}
        <TL to="/vergleich/depot">{ANKER_VERGLEICH["/vergleich/depot"]}</TL>
      </>,
    ],
  },
  {
    frage: "Sind ETFs haram?",
    antwort: [
      "Ein normaler ETF kauft auch Banken und Versicherungen. Ein Islamic ETF kauft nur Aktien oder Sukuk, die eine Shariah-Prüfung bestehen.",
      <>
        Raus fliegt auch, wer zu viele Schulden auf Zinsen hat. Welche Grenzen gelten, steht im Beitrag <TL to="/blog/sind-aktien-haram">{beitragName("/blog/sind-aktien-haram")}</TL>.
      </>,
    ],
  },
  {
    frage: "Bekomme ich diese ETFs bei Trade Republic?",
    antwort: [
      `Bei Trade Republic kannst du ${tradeRepublicZahl} der ${etfListe.length} ETFs dieser Liste kaufen, alle außer ${ohneTradeRepublic.join(", ")}. ${ohneTradeRepublic.length === 1 ? "Den" : "Sie"} bekommst du zum Beispiel bei ${beispielDepots}, die alle ${zahlWort(etfListe.length)} führen.`,
      <>
        Wie du bei Trade Republic die Zinsen abschaltest: <TL to="/blog/trade-republic-halal">{beitragName("/blog/trade-republic-halal")}</TL> Alle Depots nebeneinander:{" "}
        <TL to="/vergleich/depot">{ANKER_VERGLEICH["/vergleich/depot"]}</TL>
      </>,
    ],
  },
  {
    frage: "Ist der MSCI World halal?",
    antwort: [
      "Der normale MSCI World filtert nicht nach islamischen Regeln. Die geprüfte Fassung ist der MSCI World Islamic, den du mit Platz 1 kaufst.",
      <>
        <TL to={`/halal-anlagen/${anker(PLATZ_EINS)}`}>{PLATZ_EINS.name} ansehen</TL>
      </>,
    ],
  },
  {
    frage: "Welche ETFs sind scharia-konform?",
    antwort: [
      `So nennen sich ETFs mit Islamic oder Shariah im Namen. Auf Englisch heißen sie Shariah-compliant. Alle ${zahlWort(etfListe.length)} in dieser Liste kaufen nur, was eine Shariah-Prüfung besteht.`,
      `In unserer Datenbank stehen ${GESAMT_DE} Aktien-ETFs, die du in Deutschland kaufen kannst, ${zahlWort(etfListe.length)} davon stehen hier.`,
    ],
  },
  /* SEO117 Runde 3 (wettbewerb-runde3.md, halal etf Punkt 5): drei Fragen, die extraETF und justETF beantworten, Antwort im ersten Satz, Zahlen aus halalEtfListe.ts
     (RENDITE_JAHR, WELT_OHNE_FILTER, WORLD_ISLAMIC_TECHNOLOGIE, Quellen dort). Kein Halal-Urteil: nur Kauf, Streuung und Rendite. */
  {
    frage: "Können Nicht-Muslime in Halal ETFs investieren?",
    antwort: [
      `Ja. Das sind normale ETFs nach EU-Regeln (UCITS) an der Börse, die jeder in seinem Depot kaufen kann, Platz 1 zum Beispiel bei ${kaufbarBei(PLATZ_EINS.isin).length} Depots.`,
      "Die Shariah-Prüfung betrifft nur die Firmen im Fonds, nicht dich als Käufer.",
    ],
  },
  {
    frage: "Warum sind Halal ETFs weniger diversifiziert?",
    antwort: [
      `Weil Banken, Versicherungen und Firmen mit zu vielen Schulden auf Zinsen rausfallen. Der ${PLATZ_EINS.name} hält ${zahlDe(PLATZ_EINS.positionen)} Aktien, der ${WELT_OHNE_FILTER.name} ohne Shariah-Prüfung ${zahlDe(WELT_OHNE_FILTER.positionen)}.`,
      `Dafür wiegt Technologie schwerer: ${WORLD_ISLAMIC_TECHNOLOGIE.anteil} im ${PLATZ_EINS.name}. Im ${WELT_OHNE_FILTER.name} stecken ${WELT_OHNE_FILTER.finanzen} in Finanzen, beides aus justETF, Stand ${WELT_OHNE_FILTER.sektorStand}.`,
    ],
  },
  {
    frage: "Wie hat sich ein Halal ETF 2022 geschlagen?",
    antwort: [
      `Im Minus, aber weniger als der normale Welt-ETF: 2022 lag der ${PLATZ_EINS.name} bei minus ${RENDITE_JAHR[PLATZ_EINS.isin][2022]!.replace(/^-/, "")}, der ${WELT_OHNE_FILTER.name} bei minus ${WELT_OHNE_FILTER.jahr2022.replace(/^-/, "")}.`,
      `Beides in Euro mit Ausschüttungen, Quelle justETF. Vergangene Rendite ist kein Versprechen, alle Jahre stehen in der Renditetabelle oben.`,
    ],
  },
  {
    frage: "Wie prüfe ich, ob ein ETF halal ist?",
    antwort: [
      <>
        Such die ISIN, nicht den Namen, in unserer Datenbank. Dort steht bei jeder Anlage, wer sie prüft.{" "}
        <TL to="/halal-anlagen">Zur Datenbank der Halal-Anlagen</TL>
      </>,
      `Bei Platz 1 ist das ${PLATZ_EINS.isin}.`,
    ],
  },
  /* SEO118 R11 A2a: KI-Frage wortgleich (ai-visibility.md Abschnitt 4, 0 Treffer vorher). Zwei Absätze unter 240 Zeichen (N12), Zahlen und Namen aus BLEIBT_HALAL_DATEN. */
  {
    frage: "Woher weiß ich, ob ein Halal-ETF auch halal bleibt?",
    antwort: [
      `Daran, dass er regelmäßig neu geprüft wird.${MSCI_VIERTELJAEHRLICH ? " Die Firmenlisten der MSCI Islamic Indizes werden vierteljährlich bescheinigt" : ""}${jaehrlichWer.length ? `${MSCI_VIERTELJAEHRLICH ? `, ${jaehrlichWer.join(" und ")}` : ` B${jaehrlichWer.join(" und ").slice(1)}`} prüft ein Shariah-Gremium den Fonds selbst jedes Jahr` : ""}.`,
      ZERTIFIKAT_BEISPIEL
        ? `Für welches Jahr ein Zertifikat gilt, steht oben in der Tabelle unter Shariah-Prüfung. Beim ${ZERTIFIKAT_BEISPIEL.name} gilt es für ${ZERTIFIKAT_BEISPIEL.jahr} und wurde am ${ZERTIFIKAT_BEISPIEL.am} ausgestellt.`
        : "Für welches Jahr ein Zertifikat gilt, steht oben in der Tabelle unter Shariah-Prüfung.",
    ],
  },
  {
    frage: "Was kostet ein Halal ETF im Jahr?",
    antwort: [
      `Auf dieser Liste ${anlageVon(guenstigste[0].isin).kostenLabel.replace(/\s*%$/, "")} bis ${anlageVon(teuerster.isin).kostenLabel} im Jahr, bei 10.000 € also ${zahlDe(kostenMin * 100)} bis ${kostenEuro(teuerster)}. Dazu kommen die Gebühren deines Depots, bei vielen sind es 0\u00a0€.`,
      `Ein aktiver Shariah-Fonds aus unserer Datenbank kostet ${AKTIV_FONDS.kostenLabel} im Jahr, bei 10.000 € also ${euro(AKTIV_FONDS.kosten * 100)}. Am günstigsten sind hier ${aufzaehlung(guenstigste.map((e) => `Platz ${e.platz}`))} mit je ${anlageVon(guenstigste[0].isin).kostenLabel}.`,
    ],
  },
  /* SEO107 (ki_fragen, Zeile L03): „Ich habe 100 Euro im Monat übrig. Wo kann ich das als Muslim halal anlegen?“ */
  {
    frage: "Ich habe 100 Euro im Monat übrig. Wo kann ich das als Muslim halal anlegen?",
    antwort: [
      `Mit 100 € im Monat startest du einen Sparplan auf einen Halal ETF, zum Beispiel auf den ${PLATZ_EINS.name}. Einen Sparplan darauf bieten ${sparplanAnzahl(PLATZ_EINS)} Depots.`,
      <>
        Welches Depot dafür passt, zeigt der <TL to="/vergleich/etf-sparplan">{ANKER_VERGLEICH["/vergleich/etf-sparplan"]}</TL>.
      </>,
    ],
  },
  /* SEO117 Runde 2, P1 (seo116/dm-themen.md Zeile 16: „Muss ich auf meinen Halal-ETF Steuern zahlen?“). Quellen, gelesen 08.12.2026:
     https://www.gesetze-im-internet.de/estg/__32d.html (§ 32d Abs. 1 EStG, 25 %), https://www.gesetze-im-internet.de/estg/__20.html (§ 20 Abs. 9 EStG, 1.000 €),
     https://www.gesetze-im-internet.de/invstg_2018/__16.html (§ 16 Abs. 1 InvStG: Ausschüttungen, Vorabpauschalen, Veräußerungsgewinne), https://www.gesetze-im-internet.de/invstg_2018/__20.html
     (§ 20 Abs. 1 InvStG: „Steuerfrei sind bei Aktienfonds 30 Prozent der Erträge“), Prüfung R2 08.12.2026. Kein Halal-Urteil, nur Steuerrecht. */
  {
    frage: "Muss ich auf einen Halal ETF Steuern zahlen?",
    antwort: [
      "Ja, wie bei jedem ETF. Du zahlst 25 % Abgeltungsteuer plus Solidaritätszuschlag auf Ausschüttungen und Verkaufsgewinne, bei thesaurierenden ETFs auch auf die jährliche Vorabpauschale. Bei einem Aktien-ETF sind 30 % der Erträge steuerfrei.",
      <>
        Mit einem Freistellungsauftrag bleiben bis 1.000 € im Jahr frei, darüber zieht ein deutsches Depot die Steuer meist selbst ab. Liegt dein Depot im Ausland, trägst du die Erträge selbst ein:{" "}
        <TL to="/vergleich/steuersoftware">Steuersoftware im Vergleich</TL>
      </>,
    ],
  },
  {
    frage: "Muss ich die Erträge eines Halal ETFs reinigen?",
    antwort: [
      `Ja, den kleinen unreinen Anteil gibst du als Spende weiter, wenn der Fonds es nicht selbst tut.${SPENDE_FONDS_SATZ}`,
      <>
        Bei den anderen sieh im Verkaufsprospekt nach, ob der Fonds spendet. Wenn nicht, gibst du den Anteil selbst weiter.{" "}
        <TL to="/blog/ertraege-reinigen">{beitragName("/blog/ertraege-reinigen")}</TL>
      </>,
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Schema als ein @graph                                                */
/* ------------------------------------------------------------------ */

const graph = () => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": `${URL_VOLL}#beitrag`,
      headline: TITEL,
      description: META,
      image: `${SITE}${TITELBILD}`,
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
      "@type": "ItemList",
      "@id": `${URL_VOLL}#liste`,
      name: "Die besten Halal ETFs 2026",
      numberOfItems: etfListe.length,
      // Runde 4 Nacharbeit (M3): Die Plätze bleiben (Elias SEO102-01: „Jedes hat seine gewissen Vor- und Nachteile, deswegen kann man das gut ranken“), die Liste ist geordnet.
      itemListOrder: "https://schema.org/ItemListOrderAscending",
      itemListElement: etfListe.map((e) => ({
        "@type": "ListItem",
        position: e.platz,
        name: e.name,
        url: `${URL_VOLL}#${anker(e)}`,
      })),
    },
    faqSchema(FRAGEN, URL_VOLL),
    // Dieselben Stufen wie der Pfad über dem Titel: „Blog / Rubrik / Titel“.
    brotkrumenSchema({ rubrik: RUBRIK.rubrik, rubrikZiel: RUBRIK.ziel, titel: TITEL, url: URL_VOLL, pfadName: "Blog" }),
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
      knowsAbout: ["Halal Investieren", "Islamic Finance", "ETF", "Sukuk", "Riba"],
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
    },    {
      "@type": "VideoObject",
      "@id": `${URL_VOLL}#video`,
      name: VIDEO_ETF.titel,
      description: "Elias erklärt, woran du erkennst, ob ein ETF halal ist.",
      duration: "PT10M",
      thumbnailUrl: `${SITE}${VIDEO_ETF.bild}`,
      uploadDate: VIDEO_ETF.hochgeladen,
      embedUrl: `https://www.youtube-nocookie.com/embed/${VIDEO_ETF.id}`,
      contentUrl: `https://www.youtube.com/watch?v=${VIDEO_ETF.id}`,
    },
  ],
});


/* ------------------------------------------------------------------ */
/* Einträge                                                             */
/* ------------------------------------------------------------------ */

/**
 * Echte Bildschirmfotos der Produktseite (Elias SEO99-13: „die Bilder müssen echte Screenshots sein“), Runde 2 (Elias SEO100-06: „Es sollen
 * einfach diese Haupt-Screenshots sein, die bei iShares sind schon gut. Der justETF-Screenshot macht keinen Sinn“): nur die Hauptseite des
 * Anbieters. Alle Fotos sind unverändert, aufgenommen in Elias' Chrome am 02.12.2026 bei 1470 px Breite, nichts ausgeblendet oder überdeckt,
 * nur zugeschnitten (16:9, 1280 × 720). Keine Unterzeile.
 * Ein Foto steht nur, wenn die Datei in public/blog/halal-etf liegt (D11, `fotoDa`). Stand Nacharbeit Runde 3: Es fehlt nur HSBC (Platz 5,
 * IE000X9FTI22: assetmanagement.hsbc.de ist in Chrome gesperrt); die Fotos von Invesco und HANetf liegen unter den festen Namen unten. Alle sind echte
 * Seiten der Anbieter, keine justETF-Fotos.
 */
const ANBIETER_BILD: Record<string, { datei: string; quelle: string; alt?: string }> = {
  IE00B27YCN58: { datei: "ishares-msci-world-islamic", quelle: "iShares" },
  IE00B296QM64: { datei: "ishares-msci-usa-islamic", quelle: "iShares" },
  IE00B27YCP72: { datei: "ishares-msci-em-islamic", quelle: "iShares" },
  IE000929U2U9: { datei: "ishares-usd-sukuk", quelle: "iShares" },
  /* Runde 3 (D11): Fotos, die ein zweiter Helfer unter diesen Namen ablegt. Ein Eintrag greift nur, wenn die Datei wirklich in
     public/blog/halal-etf liegt (fotoDa); bis dahin bleibt die Stelle leer. */
  IE000UOXRAM8: { datei: "invesco-dow-jones-islamic", quelle: "Invesco" },
  IE000LFC57H7: { datei: "invesco-msci-acwi-islamic", quelle: "Invesco" },
  IE00BMYMHS24: { datei: "hanetf-saturna-al-kawthar", quelle: "HANetf" },
  /* SEO112 Schlussprüfung: assetmanagement.hsbc.de ist in Chrome gesperrt. Das Bild ist deshalb der Kopf unserer Datenbank-Ansicht (stand vorher live,
     public/bilder/blog/halal-etf/hsbc-msci-world-islamic-screened.webp), auf 16:9 zugeschnitten; darum steht im Alt-Text nicht „auf HSBC“. */
  IE000X9FTI22: { datei: "hsbc-msci-world-islamic", quelle: "HSBC", alt: "Ansicht des HSBC MSCI World Islamic Screened in unserer Datenbank" },
};
export const fotoAdresse = (isin: string): string | null => {
  const b = ANBIETER_BILD[isin];
  const src = b ? `/blog/halal-etf/${b.datei}.jpg` : null;
  return src && fotoDa(src) ? src : null;
};
const fotoVon = (e: EtfEintrag): EintragFoto | null => {
  const src = fotoAdresse(e.isin);
  return src ? { src, alt: ANBIETER_BILD[e.isin].alt ?? `Bildschirmfoto der Seite des ${e.name} auf ${ANBIETER_BILD[e.isin].quelle}`, breite: 1280, hoehe: 720 } : null;
};

/**
 * Text je Eintrag nach Base44 (B15): zwei Absätze, „Passt zu“, drei bis vier Punkte „Das Wichtigste“, „Kosten“. Alle Sätze stammen
 * wortgleich aus dem Beitrag vor dem Umbau (Halal-Sätze eingeschlossen), nur gekürzt und umgeordnet; jede Zahl kommt aus den Daten.
 */
const eintragsText = (e: EtfEintrag): { absaetze: string[]; punkte: string[] } => {
  const a = anlageVon(e.isin);
  const gr = groesseKurz(e.groesseMio);
  const pos = zahlDe(e.positionen);
  const spar = sparplanAnzahl(e);
  const seit = monatJahr(a.auflage!);
  const sparSatz = `Einen Sparplan bieten ${spar} Depots.`;
  const groesseSeit = `Er ist seit ${seit} am Markt und ${gr} groß.`;
  switch (e.platz) {
    case 1:
      return {
        absaetze: [e.absaetze[0], `Seit ${seit} am Markt, mit ${gr} der größte Fonds dieser Liste.`],
        punkte: [
          `Einen Sparplan darauf bieten ${spar} Depots, so viele wie bei keinem anderen ETF hier.`,
          "Er schüttet zweimal im Jahr aus.",
          e.spendeBeleg ? "Ein eigenes Gremium bei iShares prüft ihn, den kleinen unreinen Anteil spendet der Fonds selbst." : "Ein eigenes Gremium bei iShares prüft ihn.",
        ],
      };
    case 2:
      return {
        absaetze: [e.absaetze[0], "Er schüttet nicht aus, Gewinne bleiben im Fonds."],
        punkte: [
          `Mit ${pos} Aktien hält er mehr als jeder andere ETF der Liste.`,
          `Mit ${gr} der zweitgrößte Fonds der Liste, am Markt seit ${seit}. ${sparSatz}`,
          "Sein Shariah-Zertifikat gilt für genau diesen ETF. Letztes Zertifikat gilt für 2023.",
        ],
      };
    case 3:
      return {
        absaetze: [`${e.absaetze[0]} ${groesseSeit}`, "Alles steckt in einem Land. Läuft es in den USA schlecht, trifft es den ganzen Fonds."],
        punkte: [
          sparSatz,
          "Er schüttet aus, das Geld legst du selbst wieder an.",
          `Über 5 Jahre hat er mit ${e.rendite5J} am meisten gebracht, für den Platz zählt das nicht.`,
        ],
      };
    case 4:
      return {
        absaetze: [e.absaetze[0], e.absaetze[1]],
        punkte: [groesseSeit, sparSatz, "Er schüttet aus, und allein deckt er nur einen Teil der Welt ab."],
      };
    case 5:
      return {
        absaetze: [
          "Er kauft wie Platz 1 Firmen aus Industrieländern nach islamischen Regeln und kostet genauso viel.",
          "Anders als Platz 1 schüttet er nicht aus, Gewinne bleiben im Fonds. Ein Shariah-Ausschuss bei HSBC prüft den Fonds selbst.",
        ],
        punkte: [
          groesseSeit,
          `In 3 Jahren steht er bei ${e.rendite3J}, Platz 1 bei ${PLATZ_EINS.rendite3J}.`,
          "Trade Republic führt ihn als einzigen ETF dieser Liste nicht. Zusammen mit Platz 6 ist er am seltensten zu haben.",
        ],
      };
    case 6:
      return {
        absaetze: [
          `ACWI heißt All Country World, also die ganze Welt. Der ETF nimmt Industrie- und Schwellenländer zusammen, du brauchst keinen zweiten ETF dafür. Drin stecken ${pos} Aktien.`,
          `Er ist der jüngste der Liste, aufgelegt im ${seit}. Seitdem steht er bei plus ${e.seitAuflage!.replace(/^\+/, "")}, für 1, 3 oder 5 Jahre gibt es noch keine Zahlen.`,
        ],
        punkte: ["Er schüttet nicht aus.", "Zertifiziert ist die Firmenliste, der er folgt, nicht der Fonds selbst.", `Er ist ${gr} groß.`],
      };
    case 7:
      return {
        absaetze: [
          `Der volle Name ist ${e.name}. Dieser ETF ist aktiv: Ein Fondsmanagement wählt die Firmen selbst aus, statt einem Index zu folgen.`,
          `Das hat seinen Preis: ${a.kostenLabel.replace(" %", "\u00a0%")} im Jahr. Mit ${gr} ist er außerdem der kleinste Fonds der Liste.`,
        ],
        punkte: [`Er hält nur ${pos} Aktien.`, `Am Markt seit ${seit}, sein Shariah-Zertifikat gilt für 2025.`, sparSatz],
      };
    default:
      throw new Error(`Kein Eintragstext für Platz ${e.platz} (${e.name}) in HalalEtf.tsx`);
  }
};

const EintragBlock = ({ e }: { e: EtfEintrag }) => {
  const a = anlageVon(e.isin);
  const t = eintragsText(e);
  // Geschütztes Leerzeichen, damit „0,40“ und „%“ nicht über zwei Zeilen brechen.
  const k = a.kostenLabel.replace(" %", "\u00a0%");
  return (
    <Base44Eintrag
      id={anker(e)}
      nummer={e.platz}
      name={anbieterName(e)}
      foto={fotoVon(e)}
      absaetze={t.absaetze}
      passtZu={amBestenFuer(e)}
      passtLabel="Am besten für:"
      punkte={t.punkte}
      kosten={
        <>
          {k} im Jahr, bei 10.000 € also {kostenEuro(e)}. Kaufbar bei {kaufbarBei(e.isin).length} Depots. ISIN{" "}
          <Link to={`/halal-anlagen/${a.slug}`} className="font-medium text-primary hover:underline">
            {e.isin}
          </Link>
        </>
      }
    />
  );
};

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

/**
 * Rechnung im Einstieg (B8): 100 € jeden Monat über 5 Jahre in Platz 1, je Monatskurs eine Rate (die letzten 60 Einträge der Kursreihe).
 * Der Rechner mit Kurve ist seit der Nacharbeit zu B16 raus (Base44 hat keinen); die Zahl kommt weiter aus derselben Kursreihe.
 */
const startwertMonat = (e: EtfEintrag, betrag: number, jahre: number) => {
  const reihe = kursFuerIsin(e.isin)?.reihe ?? [];
  const n = jahre * 12;
  if (reihe.length < n) return null;
  let anteile = 0;
  for (const [, kurs] of reihe.slice(-n)) anteile += betrag / kurs;
  return { eingezahlt: n * betrag, wert: anteile * reihe[reihe.length - 1][1] };
};

const HalalEtf = () => {
  /*
   * Einstieg wie Base44 (B8): erste Zeile fett mit Link, dann der Hook-Absatz („Jeder macht gerade …“, Leser-Skill; Elias: „Ah, ich habe
   * auch nur 100 Euro“) und die Rechnung des Rechners weiter unten mit seinen Startwerten (100 € im Monat, Platz 1, 5 Jahre), also immer
   * dieselbe Zahl wie dort.
   */
  const startwert = startwertMonat(PLATZ_EINS, 100, 5);
  /** „Platz 1 passt, wenn …“ statt Befehlsform (Nacharbeit N12; Leser-Skill: kein Produkt wird „das beste für dich“). */
  const passtWenn = (platz: number, rest: string) => `Platz ${platz} (${anbieterName(platzVon(platz))}) passt, ${rest}`;
  const kostenOhneTeuersten = `${zahlDe(Math.round(Math.min(...ohneTeuersten.map(kosten)) * 100))} bis ${euro(Math.max(...ohneTeuersten.map(kosten)) * 100)}`;
  const links = "underline decoration-primary/40 underline-offset-4 hover:decoration-primary";

  return (
    <main className="bg-background">
      <Seo title={TITLE_TAG} description={META} path={PFAD} image={`${SITE}${TITELBILD}`} jsonLd={graph()} />
      <Base44Seite
        kopf={
          <Base44Kopf
            titel={TITEL}
            bild={
              // SEO103-01/02 (Elias 05.12.: „das ganz normale Finanzmuslim-Logo im Base44 Stil benutzen. Bei Halal ETFs auch.“): F-Bild statt „7 Halal ETFs“ mit Logos.
              <Base44Titelbild alt="Das Zeichen von finanzmuslim auf blauer Fläche" />
            }
            veroeffentlicht={VEROEFFENTLICHT}
            aktualisiert={AKTUALISIERT}
            url={URL_VOLL}
            rubrik={RUBRIK.rubrik}
            rubrikZiel={RUBRIK.ziel}
          />
        }
        inhalt={<Base44Inhalt eintraege={INHALT} immerKleben />}
        rechts={<Base44AufrufRechts {...SCHLUSS} logo={NR_EINS_LOGO} />}
        schluss={<Base44Schluss {...SCHLUSS} anbieter={NR_EINS.name} bild={SCHLUSS_BILD} />}
      >
        {/* VG24-08 (Elias: „nimm dieses bevorzugte Quelle raus. Ist egal jetzt“): kein Google-Kasten, in allen drei Beiträgen gleich. */}
        <Fliesstext>
          {/* SEO107 Regel 5 (Antwort zuerst, Hauptwort „Halal ETF“ vorn im ersten Satz, Name und Zahl aus den Daten, unter 300 Zeichen); die Zeile mit dem Sprung zur Liste folgt (ENDSYSTEM 4: erste Zeile fett mit Link). */}
          <p data-antwort-zuerst="">{ANTWORT_ZUERST}</p>
          {/* H2 (Elias SEO102-02: „Top 3 Depots macht keinen Sinn, wenn man oben eigentlich um die Anlagen geht … dann musst du es irgendwie anders überspringen“): wer überspringen will, springt zur Liste der ETFs, gleiches Thema. */}
          <p>
            <strong>
              Willst du gleich die {zahlWort(etfListe.length)} Halal ETFs sehen?{" "}
              <a href={`#${H.liste.id}`} className={links}>
                Zur Liste der besten Halal ETFs →
              </a>
            </strong>
          </p>
          <p>Jeder legt gerade Geld an, auch mit nur 100 € im Monat. Die Frage ist, in welchen Halal ETF.</p>
          <p>
            {startwert ? (
              <>
                Hättest du vor fünf Jahren mit 100 € im Monat im {PLATZ_EINS.name} angefangen, wären aus {euro(startwert.eingezahlt)} heute{" "}
                {euro(startwert.wert)} geworden.{" "}
              </>
            ) : null}
          </p>
          <p>
            In unserer Datenbank stehen {GESAMT_DE} Halal ETFs auf Aktien, die du in Deutschland kaufen kannst. Hier stehen die {zahlWort(etfListe.length)} aus unserer Liste.
          </p>
        </Fliesstext>

        <section>
          <H2 id={H.verglichen.id}>{H.verglichen.text}</H2>
          <Fliesstext>
            <p>
              Verglichen habe ich, was du beim Kauf merkst: die Kosten im Jahr in Prozent und in Euro bei 10.000 €, die Größe des Fonds, die Zahl der
              Aktien und bei wie vielen von {depots} Depots du den ETF kaufen kannst.
            </p>
            <p>
              Alle {depotAnzahl} Depots mit ihrer Rangfolge siehst du unter <TL to="/vergleich/depot">{ANKER_VERGLEICH["/vergleich/depot"]}</TL>.
            </p>
            <p>
              Die {zahlWort(etfListe.length)} ETFs hier kaufen nur, was eine Shariah-Prüfung besteht. Wie ich prüfe, steht in der{" "}
              <TL to="/vergleiche/methodik">Methodik</TL>.
            </p>
            <p>
              Die Rendite entscheidet nicht über den Platz, vergangene Rendite ist kein Versprechen für die Zukunft. Darum steht sie in einer eigenen Tabelle
              weiter unten.
            </p>
          </Fliesstext>
        </section>

        {/* SEO103-04 (Elias: „deren erster [Aufruf] … ein bisschen später“): eine Stelle später, nach „So habe ich verglichen“; die Reihenfolge der Aufrufe bleibt. */}
        {/* Block 1 (VG24-08, Reihenfolge wie beim Versus: Einstieg, dann der erste Aufruf vor dem ersten Abschnitt): der Selbsttest wie im Release. Kein „Top 3 Depots“ vorn
            (SEO102-02: „macht keinen Sinn, wenn man oben eigentlich um die Anlagen geht“). */}
        <Base44Aufruf erster form="match" titel={selbsttestTitel("depot", depotAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL} stelle="text-vorn" />

        <section>
          <H2 id={H.kurz.id}>{H.kurz.text}</H2>
          <Fliesstext>
            <p>
              Hier siehst du in einer Zeile, wozu jeder der {zahlWort(etfListe.length)} ETFs passt. Kosten, Größe und Zahl der Aktien stehen in der Tabelle darunter.
            </p>
            {/* Wie die TL;DR-Liste bei Base44 („Base44: Best overall for …“): je ETF der Kurzname fett und wozu er passt. */}
            <ul data-liste="kurz-ueberblick">
              {etfListe.map((e) => (
                <li key={e.isin}>
                  <a href={`#${anker(e)}`} className="font-semibold text-foreground hover:text-primary">
                    {anbieterName(e)}:
                  </a>{" "}
                  am besten für {amBestenFuer(e)}
                </li>
              ))}
            </ul>
          </Fliesstext>
          <H3 id={H.tabelle.id}>{H.tabelle.text}</H3>
          <div className={TABELLE_KLASSE}>
            <RuhigeTabelle
              merkmalTitel="Name"
              kompakt
              beschriftung={`Die ${zahlWort(etfListe.length)} ETFs mit Kosten im Jahr, Ertrag, Sparplan, Shariah-Prüfung, Größe, Zahl der Aktien, Domizil, ISIN und wofür sie am besten passen`}
              spalten={["Kosten¹", "Ertrag", "Sparplan bei²", "Shariah-Prüfung", "Größe", "Aktien", "Domizil", "ISIN", "Am besten für"]}
              zeilen={etfListe.map((e) => ({
                schluessel: e.isin,
                merkmal: (
                  <a href={`#${anker(e)}`} className="block hover:text-primary">
                    {anbieterName(e)}
                  </a>
                ),
                werte: [
                  `${anlageVon(e.isin).kostenLabel} · ${kostenEuro(e)}`.replace(/ /g, "\u00a0"),
                  ertragKurz(e),
                  sparplanAnzahl(e) > 1 ? `${sparplanAnzahl(e)}\u00a0Depots` : sparplanAnzahl(e) === 1 ? "1\u00a0Depot" : "nur Einmalkauf",
                  pruefungKurz(e),
                  groesseKurz(e.groesseMio),
                  zahlDe(e.positionen),
                  anlageVon(e.isin).domizil ?? "k.\u00a0A.",
                  <Link key="isin" to={`/halal-anlagen/${anlageVon(e.isin).slug}`} className="hover:text-primary">
                    {e.isin}
                  </Link>,
                  amBestenFuer(e),
                ],
              }))}
              quelle={
                <>
                  ¹ Die Kosten gelten im Jahr, in Prozent und in Euro bei 10.000 €. ² Bei so vielen Depots gibt es einen Sparplan auf den ETF. Angaben der Anbieter, je ETF in unserer{" "}
                  <TL to="/halal-anlagen">Datenbank der Halal-Anlagen</TL>, Stand 06.12.2026. Thesaurierend heißt: Gewinne bleiben im Fonds.
                </>
              }
            />
          </div>
        </section>

        {/* Block 2 (SEO102-09: „unter kurz gesagt, mindestens“): wer die Kurzliste gesehen hat, fragt, wo er kauft. W13 (Elias VG24-09: „Meine Top 3 aus über 70 Depots … Zu meiner Top 3“), die Zahl aus den Daten, Ziel das Top-3-Freebie. */}
        <Base44Aufruf form="top3" titel={`Meine Top 3 Halal-Depots aus ${depotAnzahl}`} knopfText="Zu meiner Top 3" stelle="text-kurz" />

        <section>
          <H2 id={H.liste.id}>{H.liste.text}</H2>
          {/*
            H3 (Elias SEO102-01: „Wonach sortiere ich? … nicht Best Halal ETF, sondern am besten für … Jedes hat seine gewissen Vor- und Nachteile, deswegen kann man das gut
            ranken“): ein Satz über der Liste nennt die Ordnung. Das ist Elias' eigene Ordnung (die Plätze stehen von Hand in halalEtfListe.ts, „Vorschlag SEO23“), nicht eine
            Rechenregel im Code; darum steht hier nur „am besten für“, nie Rendite oder Kosten als Grund (O3, Prüfer-Fund 1).
          */}
          <Fliesstext>
            <p>
              Die Liste ordnet nach „am besten für“. Vorn steht der bekannteste Einstieg, danach folgen ETFs mit eigenem Schwerpunkt. Jeder hat Vor- und Nachteile, darum
              steht bei jedem, wofür er am besten passt.
            </p>
          </Fliesstext>
          <Base44Liste namen={etfListe.map((e) => ({ id: anker(e), text: anbieterName(e) }))} />
          {etfListe.map((e) => (
            <Fragment key={e.isin}>
              <EintragBlock e={e} />
              {/* SEO112 (Elias: „Google mag, wenn man Videos einbringt, wie bei Leasing“; Prüfer A): sein Video stand live unter Eintrag 1. */}
              {e.platz === 1 && (
                <>
                  <Fliesstext>
                    <p>Lieber hören als lesen? Im Video erkläre ich, woran du erkennst, ob ein ETF halal ist.</p>
                  </Fliesstext>
                  <Video id={VIDEO_ETF.id} titel={VIDEO_ETF.titel} bild={VIDEO_ETF.bild} />
                </>
              )}
              {/* Runde 5, Mitte: wie Base44 zwischen zwei Plätzen nur ein fetter Satz mit Link, kein Block. */}
              {e.platz === 4 && alleAcht.length > 0 && (
                <Base44SatzAufruf
                  frage={`Willst du alle ${depotAnzahl} Depots nebeneinander sehen?`}
                  linkText={ANKER_VERGLEICH["/vergleich/depot"]}
                  stelle="text-mitte"
                />
              )}
            </Fragment>
          ))}
        </section>

        {/* Block 3 (wie beim Versus nach den Kandidaten, VG24-08: „Platz 1 von 70. Doch das ist gut … komm für eine Zeit nichts und dann noch einer ganz unten“): die Nr. 1 des
            Depot-Vergleichs mit Platz und Zahl aus den Daten, Partnerlink. Danach bis zum Schluss kein Aufruf mehr. */}
        <Base44Aufruf
          form="eins"
          titel={`Platz ${topDrei()[0].platz} von ${depotAnzahl} Depots: ${NR_EINS.name}`}
          satz={VORN_SATZ ?? undefined}
          knopfText={`Zu ${NR_EINS.name}`}
          ziel={SCHLUSS.ziel}
          partner
          logos={[NR_EINS_LOGO]}
          stelle="text-nr1"
        />

        <section>
          <H2 id={H.weitere.id}>{H.weitere.text}</H2>
          <Fliesstext>
            <p>
              Außerdem in Deutschland zu haben sind der <TL to={`/halal-anlagen/${WEITERE[0].slug}`}>{WEITERE[0].name}</TL>, der{" "}
              <TL to={`/halal-anlagen/${WEITERE[1].slug}`}>{WEITERE[1].name}</TL> und der <TL to={`/halal-anlagen/${WEITERE[2].slug}`}>{WEITERE[2].name}</TL>, je{" "}
              {hsbcSpanne} im Jahr.
            </p>
          </Fliesstext>
        </section>

        <section>
          <H2 id={H.welcher.id}>{H.welcher.text}</H2>
          <Fliesstext>
            <p>
              Für die meisten reicht ein einziger ETF. {passtWenn(1, "wenn du mit einem Sparplan anfängst.")} Wozu die anderen passen, steht oben in der Liste.
            </p>
            {/* SEO106 (Linkplan): schlichter Textlink zum ETF-Sparplan-Vergleich an der Stelle, wo es um den Sparplan geht, kein Kasten.
                K-Korr4 (Prüfung 5, M1): Hinführung in Elias' freigegebenem Wortlaut (Regelbuch seo-und-blog, Gilt „CTA-Text“, SEO28, 02.11.);
                „Wo du … kaufst, siehst du im …“ war der gestrichene Aufruf in neuer Form (Nie: „Wo du ETFs ohne Zinsen kaufst, zum Depotvergleich“). */}
            <p>
              Das beste Depot, um als Muslim langfristig ein gutes Portfolio aufzubauen, findest du im <TL to="/vergleich/etf-sparplan">{ANKER_VERGLEICH["/vergleich/etf-sparplan"]}</TL>.
            </p>
            <p>
              Die Rendite über 1, 3 und 5 Jahre steht in der Tabelle darunter, dazu jedes Jahr seit 2022. Sie entscheidet nicht über den Platz.
            </p>
            {/* SEO117 Runde 3 (wettbewerb-runde3.md, halal etf Punkt 2): ein Satz mit Zahl zum Jahr 2022, Werte aus RENDITE_JAHR und WELT_OHNE_FILTER (justETF, abgerufen 08.12.2026). */}
            <p>
              2022 lag der {PLATZ_EINS.name} bei minus {RENDITE_JAHR[PLATZ_EINS.isin][2022]!.replace(/^-/, "")}, der {WELT_OHNE_FILTER.name} ohne Shariah-Prüfung bei minus{" "}
              {WELT_OHNE_FILTER.jahr2022.replace(/^-/, "")}.
            </p>
          </Fliesstext>
          <div id={H.rendite.id} className={cn("scroll-mt-24", TABELLE_KLASSE)}>
            <RuhigeTabelle
              merkmalTitel="Name"
              beschriftung={`Rendite der ${zahlWort(etfListe.length)} Halal ETFs über 1, 3 und 5 Jahre und in den Kalenderjahren ${KALENDERJAHRE[KALENDERJAHRE.length - 1]} bis ${KALENDERJAHRE[0]}`}
              spalten={["1 Jahr", "3 Jahre", "5 Jahre", ...KALENDERJAHRE.map(String)]}
              zeilen={etfListe.map((e) => ({
                schluessel: e.isin,
                merkmal: (
                  <a href={`#${anker(e)}`} className="block hover:text-primary">
                    {anbieterName(e)}
                  </a>
                ),
                werte: [e.rendite1J, e.rendite3J, e.rendite5J, ...KALENDERJAHRE.map((j) => RENDITE_JAHR[e.isin]?.[j] ?? null)].map((r) => r ?? "k. A."),
              }))}
              quelle={
                <>
                  In Euro mit Ausschüttungen, Quelle <ExternLink href="https://www.justetf.com/de/">justETF</ExternLink>: 1, 3 und 5 Jahre Stand {RENDITE_STAND}, die Kalenderjahre abgerufen am{" "}
                  {RENDITE_JAHR_ABRUF}. k. A. heißt: So lange gibt es den Fonds noch nicht. Vergangene Rendite ist kein Versprechen.
                </>
              }
            />
          </div>
          {/* SEO112 M2 (Prüfer A, Leser-Regel 6): der Rechner stand live vor der Liste, hier nach der Renditetabelle, ohne die alte Depot-Liste. */}
          <EtfRechner etfListe={etfListe} />
        </section>

        {/*
          SEO117 Runde 3 (wettbewerb-runde3.md, halal etf Punkt 3): „halal etf sparplan“ als H2, Antwort im ersten Satz mit den Zahlen des Depot-Vergleichs (depotSparplanAb,
          depotSparplanFrei), Tabelle wie „Halal ETFs im Sparplan je Depot“ im Depot-Vergleich, nur gezählt über die ETFs dieses Beitrags.
        */}
        <section>
          <H2 id={H.sparplan.id}>{H.sparplan.text}</H2>
          <Fliesstext>
            <p>
              {SPARPLAN_AB !== null ? `Einen Halal ETF Sparplan startest du ab ${SPARPLAN_AB} € im Monat. ` : ""}Bei {depotSparplanFrei} der {depotAnzahl} Depots in unserem Vergleich
              kostet jede Sparplan-Rate 0 € Gebühr.
            </p>
            <p>
              Auf den {PLATZ_EINS.name} bieten {sparplanAnzahl(PLATZ_EINS)} Depots einen Sparplan. Die Tabelle zeigt die Depots vorn in unserem Vergleich, bei denen ich nachgesehen habe,
              auf welche dieser {zahlWort(etfListe.length)} ETFs es einen Sparplan gibt.
            </p>
          </Fliesstext>
          <div className={TABELLE_KLASSE}>
            <RuhigeTabelle
              merkmalTitel="Depot"
              kompakt
              beschriftung={`Halal ETF Sparplan je Depot: Gebühr je Ausführung, kleinste Rate und auf wie viele der ${zahlWort(etfListe.length)} ETFs ein Sparplan geht`}
              spalten={["Gebühr je Rate", "Rate ab", `Halal ETFs im Sparplan`]}
              zeilen={SPARPLAN_ZEILEN.map((z) => ({
                schluessel: z.a.id,
                merkmal: z.a.name,
                werte: [sparplanGebuehr(String(z.a.werte.etfSparplanKosten ?? "")), z.ab ? `${z.ab}\u00a0€` : "k.\u00a0A.", z.auf],
              }))}
              quelle={<>Reihenfolge, Gebühr und Rate wie unter <TL to="/vergleich/depot">{ANKER_VERGLEICH["/vergleich/depot"]}</TL>, Sparplan je ETF aus dem Angebot des Depots, Stand 06.12.2026.</>}
            />
          </div>
          <Fliesstext>
            <p>
              Alle Depots mit ihren Sparplan-Kosten: <TL to="/vergleich/etf-sparplan">{ANKER_VERGLEICH["/vergleich/etf-sparplan"]}</TL>.
              {/* SEO118 R10 B5: Weg nach Österreich im selben Absatz (kein dritter Link-Absatz, Prüfung 8b), Linktext gleich Title der Seite. */}
              {" "}Wohnst du in Österreich, findest du deinen Sparplan hier:{" "}
              <TL to="/at/vergleich/etf-sparplan">{ANKER_OESTERREICH["/at/vergleich/etf-sparplan"]}</TL>.
            </p>
            {/* SEO117 Runde 8 (interne Links): Kontextlink auf eine schwach verlinkte Geldseite, Linktext = Name aus dem Register (beitragName).
                Prüfung 8b: der zweite neue Link (Depot eröffnen) ist raus, drei Link-Absätze hintereinander waren eine Häufung. */}
            <p>
              Für dein Kind sparst du im eigenen Depot auf seinen Namen: <TL to="/blog/kinderdepot">{beitragName("/blog/kinderdepot")}</TL>.
            </p>
          </Fliesstext>
        </section>

        {/* SEO117 Runde 5: ETF und Depot als Matrix mit ISIN, Daten und Belege siehe MATRIX_DEPOTS und matrixZelle oben. Antwort im ersten Satz aus den Daten. */}
        <section>
          <H2 id={H.matrix.id}>{H.matrix.text}</H2>
          <Fliesstext>
            <p data-matrix-antwort>
              {MATRIX_ALLE.length > 0
                ? `${aufzaehlung(MATRIX_ALLE)} ${MATRIX_ALLE.length === 1 ? "führt" : "führen"} alle ${zahlWort(etfListe.length)} ETFs dieser Liste. `
                : ""}
              {MATRIX_SPARPLAN.n > 0 ? `Einen Sparplan auf die meisten hat ${MATRIX_SPARPLAN.d}, auf ${MATRIX_SPARPLAN.n} von ${etfListe.length}.` : ""}
            </p>
            <p>Die Tabelle zeigt jede ISIN mit den vorderen Depots aus unserem Vergleich und Trade Republic. So siehst du auf einen Blick, wo du alles in einem Depot hast.</p>
          </Fliesstext>
          <div className={TABELLE_KLASSE} data-matrix>
            <RuhigeTabelle
              merkmalTitel="ETF und ISIN"
              kompakt
              beschriftung={`Welcher der ${zahlWort(etfListe.length)} ETFs bei welchem Depot als Sparplan oder Einzelkauf zu haben ist, je ISIN`}
              spalten={MATRIX_DEPOTS}
              zeilen={etfListe.map((e) => ({
                schluessel: e.isin,
                merkmal: (
                  <>
                    {e.kurz ?? e.name}
                    <span className="block text-[13px] font-normal leading-5 text-muted-foreground">{e.isin}</span>
                  </>
                ),
                werte: MATRIX_DEPOTS.map((d) => matrixZelle(e, d)),
              }))}
              quelle={
                <>
                  Kauf heißt: einzeln kaufbar, einen Sparplan haben wir dort noch nicht gesehen. Kauf und nein aus der Wertpapiersuche oder Produktliste jedes Depots, Stand {MATRIX_STAND}.
                  Sparplan aus dem Sparplan-Angebot des Depots, Stand 06.12.2026. Offen heißt noch nicht nachgesehen.
                </>
              }
            />
          </div>
          {TRADERS_PLACE_SPARPLAN !== null && MATRIX_DEPOTS.includes("Traders Place") && (
            <Fliesstext>
              <p>
                Bei Traders Place gibt es den Sparplan auf mindestens {TRADERS_PLACE_SPARPLAN - 1} der {zahlWort(etfListe.length)} ETFs, das habe ich im eigenen Depot gesehen. In der
                Tabelle steht dort Kauf, bis ich jeden ETF einzeln nachgesehen habe.
              </p>
            </Fliesstext>
          )}
        </section>

        <section>
          <H2 id={H.ausmacht.id}>{H.ausmacht.text}</H2>
          <H3 id={H.merkmale.id}>{H.merkmale.text}</H3>
          {/* Wie „Key qualities to look for“ bei Base44: fette Punkte. */}
          <Fliesstext>
            <ul>
              <li>
                <strong>Kosten:</strong> Am teuersten ist Platz {teuerster.platz} mit {kostenEuro(teuerster)} im Jahr, er ist aktiv. Die anderen folgen einem
                Index, also einer festen Firmenliste, und kosten {kostenOhneTeuersten} im Jahr.
              </li>
              <li>
                <strong>ETF oder Fonds:</strong> Ein Halal Fonds wird meist aktiv gemanagt, ein Team wählt die Firmen aus. Ein aktiver Shariah-Fonds aus unserer
                Datenbank kostet {AKTIV_FONDS.kostenLabel} im Jahr, bei 10.000 € also {euro(AKTIV_FONDS.kosten * 100)}. Platz 1 kostet {kostenEuro(PLATZ_EINS)}.
              </li>
              {aktivFondsAufschlag && (
                <li>
                  <strong>Ausgabeaufschlag:</strong> Kaufst du so einen Fonds direkt bei der Fondsgesellschaft, zahlst du beim Kauf einmal {aktivFondsAufschlag} % dazu.
                </li>
              )}
              <li>
                <strong>Verlust möglich:</strong> Ein Halal ETF ist nicht sicher, denn halal heißt erlaubt, nicht ohne Risiko. Er schwankt wie jeder Aktienfonds, ein Verlust ist
                jederzeit möglich.
              </li>
              <li>
                <strong>Wo du kaufen kannst:</strong> Für die {zahlWort(etfListe.length)} ETFs habe ich bei {depots} Depots nachgesehen.{" "}
                {alleAcht.length > 0
                  ? `Alle ${zahlWort(etfListe.length)} gibt es bei ${zahlWort(alleAcht.length)} Depots.`
                  : `Kein Depot führt alle ${zahlWort(etfListe.length)}.`}{" "}
                Trade Republic führt {tradeRepublicZahl} von {etfListe.length}, es fehlt der {ohneTradeRepublic.join(", ")}.
              </li>
              {vornFuehrt > 0 && (
                <li>
                  <strong>Platz 1 im Depot-Vergleich:</strong> {vornDepot} liegt auf Platz {topDrei()[0].platz} von {depotAnzahl} und führt{" "}
                  {vornFuehrt === etfListe.length ? `alle ${etfListe.length}` : `${vornFuehrt} der ${etfListe.length}`} ETFs dieser Liste.
                </li>
              )}
              <li>
                <strong>Das Depot:</strong> Schau auch, ob dein Depot Zinsen aufs Guthaben zahlt. Unter{" "}
                <TL to="/vergleich/depot">{ANKER_VERGLEICH["/vergleich/depot"]}</TL> siehst du je Depot, welche Halal ETFs es hat und wie es mit Zinsen umgeht.
              </li>
            </ul>
          </Fliesstext>
        </section>

        {/*
          SEO117 Runde 3 (wettbewerb-runde3.md, halal etf Punkt 4): Vorteile und Nachteile mit je einer Zahl. Zahlen aus halalEtfListe.ts (Kosten, Aktien, RENDITE_JAHR,
          WELT_OHNE_FILTER und WORLD_ISLAMIC_TECHNOLOGIE mit justETF-Quelle), depotRatgeber.ts (Sparplan ab) und halalAnlagen.ts (aktiver Shariah-Fonds). Die Nachteile sagen nur,
          was die Daten zeigen (Elias SEO102-01: „Jedes hat seine gewissen Vor- und Nachteile“), kein Halal-Urteil.
        */}
        <section>
          <H2 id={H.vorNachteile.id}>{H.vorNachteile.text}</H2>
          <Fliesstext>
            <p>Jeder dieser ETFs hat Vor- und Nachteile. Hier stehen die wichtigsten, jeweils mit Zahl.</p>
            <p>
              <strong>Vorteile</strong>
            </p>
            <ul>
              <li>
                <strong>Geprüft für dich:</strong> Alle {zahlWort(etfListe.length)} ETFs dieser Liste kaufen nur, was eine Shariah-Prüfung besteht. Du musst keine Firma selbst prüfen.
              </li>
              <li>
                <strong>Viele Firmen auf einmal:</strong> Der {PLATZ_EINS.name} hält {zahlDe(PLATZ_EINS.positionen)} Aktien in einem Kauf.
              </li>
              <li>
                <strong>Günstiger als ein aktiver Fonds:</strong> Platz 1 kostet {kostenEuro(PLATZ_EINS)} im Jahr bei 10.000 €, ein aktiver Shariah-Fonds aus unserer Datenbank{" "}
                {euro(AKTIV_FONDS.kosten * 100)}.
              </li>
              {SPARPLAN_AB !== null && (
                <li>
                  <strong>Klein anfangen:</strong> Einen Sparplan startest du ab {SPARPLAN_AB} € im Monat.
                </li>
              )}
            </ul>
            <p>
              <strong>Nachteile</strong>
            </p>
            <ul>
              <li>
                {/* Prüfung R3a: Platz 1 statt Spanne bis zum aktiven Fonds (memory eigene-produkte-nie-schlechtreden: keine Zahl, die eine Halal-Anlage schlechter aussehen lässt, als sie ist). */}
                <strong>Etwas teurer:</strong> Platz 1 kostet {kostenEuro(PLATZ_EINS)} im Jahr bei 10.000 €, der {WELT_OHNE_FILTER.name} ohne Shariah-Prüfung{" "}
                {euro(WELT_OHNE_FILTER.kosten * 100)}.
              </li>
              <li>
                <strong>Weniger Branchen:</strong> Banken und Versicherer fehlen. Im {WELT_OHNE_FILTER.name} macht der Finanzsektor {WELT_OHNE_FILTER.finanzen} aus, im {PLATZ_EINS.name}{" "}
                stecken dafür {WORLD_ISLAMIC_TECHNOLOGIE.anteil} in Technologie.
              </li>
              <li>
                <strong>Weniger Aktien:</strong> Der {WELT_OHNE_FILTER.name} hält {zahlDe(WELT_OHNE_FILTER.positionen)} Aktien, der {PLATZ_EINS.name} {zahlDe(PLATZ_EINS.positionen)}.
              </li>
              {NUR_INDEX.length > 0 && (
                <li>
                  <strong>Prüfung nicht überall gleich:</strong> Bei {aufzaehlung(NUR_INDEX.map((e) => `Platz ${e.platz}`))} ist nur die Firmenliste des Index zertifiziert, nicht der
                  Fonds selbst. Welche Prüfung jeder ETF hat, steht in der Vergleichstabelle oben.
                </li>
              )}
            </ul>
          </Fliesstext>
        </section>


        <section>
          <H2 id={H.sindEtfsHalal.id}>{H.sindEtfsHalal.text}</H2>
          <Fliesstext>
            {/* Sätze wortgleich aus den Fragen dieses Beitrags (Halal-Sätze der Fassung a4bf845), kein neues Urteil. */}
            <p>
              Sind ETFs halal? Das hängt vom ETF ab: Ein normaler ETF kauft auch Banken und Versicherungen. Ein Islamic ETF kauft nur Aktien oder Sukuk, die eine Shariah-Prüfung bestehen.
            </p>
            <p>
              Alle {zahlWort(etfListe.length)} ETFs dieser Liste sind solche Islamic ETFs. Wer sie prüft, steht bei jedem ETF in unserer <TL to="/halal-anlagen">Datenbank der Halal-Anlagen</TL>.
            </p>
          </Fliesstext>
          <H3 id={H.spus.id}>{H.spus.text}</H3>
          <Fliesstext>
            <p>
              SPUS ist der {SPUS.name}. Er kauft {SPUS.aktien} Aktien aus dem S&amp;P 500, die die Shariah-Prüfung seines Index bestehen, und kostet {SPUS.kosten} im Jahr.
            </p>
            <p>
              Der Fonds folgt den Richtlinien der AAOIFI, der Organisation für islamische Finanzstandards. Auf der <ExternLink href={SPUS.seite}>Seite von SP Funds</ExternLink> steht
              dazu das Zertifikat „Certificate of Sharia Accreditation“.
            </p>
            <p>
              Geprüft wird SPUS von {SPUS.pruefer}, einem unabhängigen Shariah-Prüfer. Sein letzter <ExternLink href={SPUS.bericht}>Prüfbericht</ExternLink> ist vom {SPUS.berichtDatum}.
            </p>
            <p>
              SPUS ist ein ETF aus den USA, kein UCITS ETF. Ohne ein Basisinformationsblatt des Anbieters, also das Pflicht-Infoblatt der EU, dürfen Privatkunden in der EU so einen ETF nicht kaufen, siehe die{" "}
              <ExternLink href={SPUS.bib}>Erklärung von LYNX</ExternLink>.
            </p>
            {USA_UCITS && (
              <p>
                US-Aktien mit Shariah-Prüfung kaufst du in Deutschland zum Beispiel mit dem <a href={`#${anker(USA_UCITS)}`}>{USA_UCITS.name}</a>, Platz {USA_UCITS.platz} dieser Liste, bei{" "}
                {kaufbarBei(USA_UCITS.isin).length} Depots zu haben.
              </p>
            )}
          </Fliesstext>
        </section>

        <section>
          <H2 id={H.was.id}>{H.was.text}</H2>
          <Fliesstext>
            <p>
              {/* SEO106 (Umbau-Karte halal-etf): Sukuk verlinkt; UCITS geprüft am 05.12.2026 für alle sieben (justETF-Profile und halalAnlagen.ts). */}
              {/* SEO117 Runde 3 (halal etf Punkt 6): „Scharia-konforme ETFs“ und „islamkonforme ETFs“ im ersten Satz des Abschnitts. */}
              Ein Halal ETF, auch Scharia-konformer ETF oder islamkonformer ETF genannt, ist ein Fonds, der nur Aktien oder <TL to="/blog/sukuk">Sukuk</TL> kauft, die eine
              Shariah-Prüfung bestehen.
            </p>
            <p>Andere Namen dafür sind islamische ETFs, auf Englisch Islamic ETF. Wie jeder ETF wird er an der Börse gehandelt.</p>
            <p>Manche suchen auch nach ETF halal oder Helal ETF, gemeint ist dasselbe.</p>
            <p>Die ETFs dieser Liste tragen im vollen Namen den Zusatz UCITS ETF, also Fonds nach den Regeln der EU.</p>
            <p>
              Raus fliegt, womit eine Firma ihr Geld nicht verdienen darf: Banken, Versicherungen, Alkohol, Glücksspiel. Raus fliegt auch, wer zu viele
              Schulden auf Zinsen hat.
            </p>
            <p>
              Welche Grenzen gelten, steht im Beitrag <TL to="/blog/sind-aktien-haram">{beitragName("/blog/sind-aktien-haram")}</TL>.
            </p>
            {/* 03.12.2026 (SEO103-8, Tor S-LINKS-OBEN, Elias SEO54 „oben nur der passende Vergleich“): der Absatz stand im Einstieg vor dem ersten Anbieter-Link, jetzt hier, wortgleich. */}
            <p>
              Mehr dazu: <TL to="/blog/ertraege-reinigen">{beitragName("/blog/ertraege-reinigen")}</TL> und{" "}
              <TL to="/blog/halal-investieren">{beitragName("/blog/halal-investieren")}</TL>.
            </p>
            <p>
              Welche Fehler am Anfang Geld kosten, steht unter <TL to="/blog/haeufige-fehler">{beitragName("/blog/haeufige-fehler")}</TL>.
            </p>
            {/* SEO117 R1: eingehender Link auf /blog/halal-aktien (neu, schwach verlinkt) mit dem Nebenwort „halal aktien liste“ (50) als Linktext. */}
            <p>
              Willst du lieber einzelne Firmen kaufen, schau in meine <TL to="/blog/halal-aktien">Halal Aktien Liste</TL>.
            </p>
            {/* SEO117 R1: eingehender Link auf /blog/trade-republic-alternative (neu, schwach verlinkt). */}
            <p>
              Willst du bei Trade Republic mehr Halal ETFs, schau in <TL to="/blog/trade-republic-alternative">{beitragName("/blog/trade-republic-alternative")}</TL>.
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
};

export default HalalEtf;
