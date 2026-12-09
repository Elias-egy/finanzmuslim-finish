import { useState } from "react";
import { Link } from "react-router-dom";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import Seo from "@/components/Seo";
import { normalerLink } from "@/lib/anbieterZiel";
import { kursFuerIsin, kursStand } from "@/lib/kurse";
import { nisabEuro } from "@/lib/nisab";
import { rangfolge } from "@/lib/rangfolge";
import { halalAnlagen } from "@/data/halalAnlagen";
import { kaufbarBei } from "@/data/halalEtfListe";
import { ANLAGEN_KAUFBAR } from "@/data/anlagenKaufbar";
import { ROYAL_MINT } from "@/data/royalMint";
import { edelmetallAnzeige } from "@/data/anzeige/edelmetall";
import { EDELMETALL_FINANZ_MAX } from "@/data/finanzMax";
import nisab from "@/data/nisab.json";
import { BIO, Etikett, euro, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE } from "@/components/blog/bausteine";
import { Fliesstext, FragenOffen, H2, H3, MATCH_ZIEL, RuhigeTabelle, TOP3_ZIEL, brotkrumenSchema, faqSchema, type Frage, Quellen, quellenZitate } from "@/components/blog/bausteine2";
import {
  Base44Aufruf,
  Base44AufrufRechts,
  Base44Eintrag,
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
import { TITELBILD_F_JPG } from "@/data/titelbilder";
import { beitragName } from "@/data/wissenBeitraege";
import { quellenVon } from "@/data/beitragQuellen";
import { DEPOT_TOP3_AUFRUF, DEPOT_TOP3_RECHTS } from "@/pages/blog/aufrufEnde";
import { vornEdelmetalle } from "@/data/antwortZuerst";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { EDELMETALL_WEGE } from "@/data/edelmetallVergleich";

const QUELLEN_LISTE = quellenVon("halal-gold-kaufen");

/**
 * /blog/halal-gold-kaufen, Umbau in die Form „Bestenliste und Vergleich“ im neuen Design (SEO107 Nacht, 06.12.2026, Helfer W1, Zeile L12 der Bauliste,
 * Blatt 05-system.md Abschnitt 3.1 und 4): Hauptwort „ist gold haram“ (20 Suchen im Monat, Semrush) wortgleich vorn in Title, H1 und erstem Satz, dahinter
 * die gemessene Fassung „Halal Gold kaufen: 5 Wege im Vergleich“. Antwort zuerst mit Platz 1 aus den Daten des Edelmetall-Vergleichs, Überblick der fünf Wege,
 * die Gold-ETCs mit Zertifikat als Einträge, drei Aufrufe (Top 3, Selbsttest, Platz 1 für Gold), Karte rechts, Schluss. Gleiche Datei, gleicher Export,
 * gleiche Adresse. Religiöse Aussagen sind die des alten Beitrags in der Sache gleich, jede mit ihrer Quelle (docs/blog/pruefer-seo106/halal-gold-kaufen.txt.belege.md,
 * Positionsdatei ~/hourani/positionen/gold-silber.md); neu ist keine. Notiz: Vault data/seo/nacht-2026-12-06/bau-w1.md.
 */

const PFAD = "/blog/halal-gold-kaufen";
const URL_VOLL = `${SITE}${PFAD}`;
const EDELMETALLE = "/vergleich/edelmetalle";
const VEROEFFENTLICHT = { text: "16.08.2026", iso: "2026-08-16T09:00:00+02:00" };
const AKTUALISIERT = { text: "09.12.2026", iso: "2026-12-09T09:00:00+01:00" }; // SEO117 Runde 3, Runde 8
const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

/**
 * H1: Hauptwort „Ist Gold haram?“ wortgleich vorn (Auftrag Bauliste L12), danach die gemessene Live-Fassung „Halal Gold kaufen: 5 Wege im Vergleich“, mit Jahr in der H1
 * (05-system Regel 4, Muslim-Thema: Jahr nur in der H1).
 */
export const TITEL = "Ist Gold haram? Halal Gold kaufen 2026: 5 Wege im Vergleich";
/** Title-Tag: Hauptwort vorn, dahinter die gemessene Live-Fassung, 53 Zeichen, ohne Jahr. */
export const TITLE_TAG = "Ist Gold haram? Halal Gold kaufen: 5 Wege im Vergleich";
export const META =
  "Ist Gold haram? Gold kaufen ist erlaubt, wenn Zahlung und Übergabe zusammenfallen. Die 5 Wege im Vergleich, von Barren bis Gold-ETC, mit Zertifikat und Kosten.";

/**
 * „Wo kaufst du halal Gold?“ (SEO117 Runde 3): je Weg nur Werte mit Beleg in den Daten. Royal-Mint-ETC: Kurs aus kurse.json (Quelle, Stand dort), Lagerung, Zertifikat und Auslieferung
 * aus EDELMETALL_WEGE „zertifizierter-etc“ (HANetf); INAIA: Rate ab 25 € von https://www.inaia.finance/de/sparplan/ (gelesen 08.12.2026), Lagerung, Prüfung und Auslieferung aus
 * EDELMETALL_WEGE „goldsparplan-mit-zuteilung“ (Seite von INAIA); Barren beim Händler: einstieg und aufbewahrung aus „barren-beim-haendler“. Ein Aufschlag in Prozent steht in den
 * Daten bei keinem Händler, darum keine Spalte „Aufschlag“.
 */
const KAUF_WEGE = (() => {
  const w = (id: string, k: string) => String(EDELMETALL_WEGE.find((x) => x.id === id)?.werte[k] ?? "");
  const rmKurs = kursFuerIsin(ROYAL_MINT)?.kurs ?? null;
  return [
    {
      weg: "Gold-ETC der Royal Mint im Depot",
      ab: rmKurs ? `ein Anteil, am ${kursStand} rund ${Math.round(rmKurs)}\u00a0€` : "ein Anteil",
      lager: "Tresor der Royal Mint in Wales",
      pruefung: "jährliches Zertifikat von Amanie Advisors",
      liefern: "Barren und Münzen",
    },
    { weg: "Gold Dinar bei INAIA", ab: "Sparplan ab 25\u00a0€ im Monat", lager: "1\u00a0€ im Monat, Tresor in Deutschland oder der Schweiz", pruefung: "Minhaj Shari'ah Financial Advisory", liefern: "auf Wunsch" },
    { weg: "Barren oder Münzen beim Händler", ab: w("barren-beim-haendler", "einstieg"), lager: w("barren-beim-haendler", "aufbewahrung"), pruefung: "bei sofortiger Zahlung kein Zertifikat nötig", liefern: "sofort, in deiner Hand" },
  ];
})();

const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  /** SEO117 Runde 3 (wettbewerb-runde3.md, halal gold kaufen Punkte 1 und 3): „Wo kaufst du halal Gold?“ mit Tabelle je Weg und vier Schritten, als Frage (jede H2 eine Frage). */
  kaufen: { id: "wo-halal-gold-kaufen", text: "Wo und wie kann ich halal Gold kaufen?" },
  regel: { id: "die-regel", text: "Ist Gold haram?" },
  wege: { id: "gold-wege", text: "Welche Wege zum Gold gibt es?" },
  online: { id: "online-kaufen", text: "Darf ich Gold online kaufen?" },
  etc: { id: "gold-etc", text: "Ist ein Gold-ETF oder Gold-ETC halal?" },
  liste: { id: "gold-etc-liste", text: "Welche Gold-ETCs haben ein Shariah-Zertifikat?" },
  sparplan: { id: "sparplan", text: "Worauf achte ich beim Gold-Sparvertrag mit dem Händler?" },
  altgold: { id: "altgold", text: "Darf ich Altgold beim Juwelier in Zahlung geben?" },
  weg: { id: "was-wegfaellt", text: "Was fällt bei Gold klar weg?" },
  rechner: { id: "rechner", text: "Was wäre aus deinem Geld in Gold geworden?" },
  steuer: { id: "steuer-zakat", text: "Wie versteuerst du Gold und wann zahlst du Zakat?" },
  methode: { id: "wie-verglichen", text: "Wie habe ich verglichen?" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zu Gold im Islam" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.kaufen.id, titel: H.kaufen.text },
  { id: H.regel.id, titel: H.regel.text },
  { id: H.wege.id, titel: H.wege.text },
  { id: H.online.id, titel: H.online.text },
  { id: H.etc.id, titel: H.etc.text },
  { id: H.liste.id, titel: H.liste.text },
  { id: H.sparplan.id, titel: H.sparplan.text },
  { id: H.altgold.id, titel: H.altgold.text },
  { id: H.weg.id, titel: H.weg.text },
  { id: H.rechner.id, titel: H.rechner.text },
  { id: H.steuer.id, titel: H.steuer.text },
  { id: H.methode.id, titel: H.methode.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

/* ------------------------------------------------------------------ */
/* Daten                                                               */
/* ------------------------------------------------------------------ */

/** Platz 1 des Edelmetall-Vergleichs, aus den Daten (dieselbe Rangfolge wie /vergleich/edelmetalle). */
const NR_EINS = rangfolge(edelmetallAnzeige, "edelmetall", { finanzMax: EDELMETALL_FINANZ_MAX }).gerankt[0].anbieter;
const NR_EINS_LOGO = { id: NR_EINS.id, name: NR_EINS.name, domain: NR_EINS.domain };
const ANZAHL_DEPOTS = edelmetallAnzeige.length;
const NR_EINS_RM = String(NR_EINS.werte.royalMint ?? "").startsWith("ja");
/** Mit Partnerlink der Partnerweg, sonst der normale Link zur Seite des Anbieters (Regel 20: Platz 1 braucht keinen Partnerlink), sonst der Vergleich. */
const NR_EINS_ZIEL = NR_EINS.link ?? normalerLink({ name: NR_EINS.name, domain: NR_EINS.domain })?.href ?? EDELMETALLE;
const NR_EINS_PARTNER = Boolean(NR_EINS.link);

/**
 * Der Knopf führt zu Platz 1 des Edelmetalle-Vergleichs, nicht des Depot-Vergleichs; darum steht hier nicht PLATZ_EINS_GRUND_DEPOT, sondern der Grund aus denselben Daten wie die Antwort
 * auf /vergleich/edelmetalle (`vornEdelmetalle`: Gold-ETCs, Order, Guthaben ohne Zinsen).
 */
export const SCHLUSS_GRUND = `In meinem Vergleich für Muslime: ${vornEdelmetalle(NR_EINS as unknown as RohAnbieter).replace(/^Vorn liegt [^:]*: /, "")}`;

const SCHLUSS = {
  titel: "Gold im Depot kaufen",
  knopfText: "Ich möchte starten",
  ziel: NR_EINS_ZIEL,
  partner: NR_EINS_PARTNER,
  grund: SCHLUSS_GRUND,
};

/**
 * Die Gold-ETCs mit Shariah-Zertifikat aus der Datenbank (halalAnlagen.ts), Royal Mint vorn, danach nach Fondsgröße. „Besonders“ ist je eine Tatsache aus den Daten,
 * kein Urteil. Royal Mint: Auslieferung laut Zertifikatshinweis in halalAnlagen.ts.
 */
const BESONDERS: Record<string, string> = {
  IE00B579F325: "Größter Gold-ETC hier",
  JE00BN2CJ301: "Günstig bei WisdomTree",
  JE00B1VS3770: "Am Markt seit 2007",
  JE00B588CD74: "Schweizer Barren im Namen",
  [ROYAL_MINT]: "Barren und Münzen lieferbar",
};
const PASST_ZU: Record<string, string> = {
  IE00B579F325: "Wer den größten Gold-ETC dieser Liste will.",
  JE00BN2CJ301: "Wer bei WisdomTree die niedrigeren Kosten sucht.",
  JE00B1VS3770: "Wer einen Gold-ETC will, der schon lange am Markt ist.",
  JE00B588CD74: "Wer Gold aus Schweizer Barren im Namen des ETC will.",
  [ROYAL_MINT]: "Wer sich Barren und Münzen ausliefern lassen will.",
};
const GOLD = halalAnlagen
  .filter((a) => a.kategorie === "gold" && a.zertifikatLink && ANLAGEN_KAUFBAR[a.isin]?.kaufbar.length)
  .sort((x, y) => Number(y.isin === ROYAL_MINT) - Number(x.isin === ROYAL_MINT) || (y.groesseSortierwert ?? 0) - (x.groesseSortierwert ?? 0));
const GROESSTER = [...GOLD].sort((x, y) => (y.groesseSortierwert ?? 0) - (x.groesseSortierwert ?? 0))[0]?.isin;
const kurzName = (name: string, anbieter: string) => name.replace(new RegExp(`^${anbieter} `), "").replace(/^The Royal Mint Responsibly Sourced /, "Royal Mint ");
const groesseKurz = (a: (typeof GOLD)[number]) => {
  const mio = a.groesseSortierwert ?? 0;
  const w = a.groesse?.includes("$") ? "$" : "€";
  return mio >= 1000 ? `${(mio / 1000).toLocaleString("de-DE", { maximumFractionDigits: 1 })} Mrd. ${w}` : `${mio.toLocaleString("de-DE")} Mio. ${w}`;
};
/**
 * SEO117 Runde 6 (ChatGPT-Messung Runde 5, messung-runde5.md, P0 „Gold-Steuer produktspezifisch belegen“): je Gold-ETC dieser Liste Emittent und ob die Lieferung
 * von Gold an Privatanleger belegt ist. Quellen: HANetf-Produktseite RMAU (Einlösung in Barren und Münzen bei der Royal Mint, Gold den Anlegern zugeordnet,
 * Emittent HANetf ETC Securities plc, gelesen 08.12.2026 in Runde 5); Invesco: Prospekt der Invesco Physical Markets plc vom 04.06.2026 (oesterreich.ts);
 * WisdomTree: Prüfbericht des Al-Qalam-Panels an den Vorstand von WisdomTree Metal Securities (halalAnlagen.ts). Eine Lieferung an Privatanleger ist für
 * Invesco und WisdomTree bei uns nicht belegt (Emittenten-Seiten per curl gesperrt, HTTP 403 und 406 am 08.12.2026). Kein Urteil betrifft eins dieser Produkte selbst.
 * Runde 13 (09.12.2026): Prospekte von Invesco und WisdomTree jetzt gelesen, Lieferung je ETC daraus (Kommentar unten).
 */
const EMITTENT: Record<string, string> = {
  [ROYAL_MINT]: "HANetf ETC Securities plc",
  IE00B579F325: "Invesco Physical Markets plc",
  JE00B1VS3770: "WisdomTree Metal Securities",
  JE00BN2CJ301: "WisdomTree Metal Securities",
  JE00B588CD74: "WisdomTree Metal Securities",
};
/*
 * SEO118 Runde 13 (ChatGPT-Chat 1, Lücke „Gold-ETC je Produkt“: Steuernachweis, Mindestmenge und Kosten der Auslieferung, Besicherung, Zertifikatsdatum;
 * Vault data/seo/seo118/r13/bau-gold.md, Kopien in r13/belege/). Alle Dokumente am 09.12.2026 per curl gelesen:
 * Royal Mint: Basisprospekt der HANetf ETC Securities plc vom 08.09.2026 (PROSPEKT_RM unten). S. 17: „Each Metal Security carries a right on Redemption to delivery
 *   in Metal … Any Securityholder may Redeem Metal Securities directly with the Issuer“; Rücknahme schriftlich (Condition 7.4), KYC, Gebühr vorab, für Anleger ohne
 *   AP-Status „equal to the Issuer’s costs of complying with the Redemption Form … will not be greater than €600“ (S. 19 f.); Abwicklung „on the second business day
 *   following the Trade Date“ (S. 18) auf ein „unallocated bullion account loco London with a member of the LBMA“ (Begriff „Securityholder Metal Account“);
 *   „secured limited recourse debt obligation“; Trustee und Security Trustee „The Law Debenture Trust Corporation p.l.c.“; Custodian „The Royal Mint Limited …
 *   wholly owned by His Majesty’s Treasury“, Gold „allocated“ und „segregated“. Section 14 D „Taxation – Germany“ (S. 213 ff.): BFH VIII R 35/14, VIII R 7/17, BMF
 *   14.05.2025, „A sale after the end of the 12-month holding period should not be a taxable transaction and profits therefore will be tax free“; „the delivery of gold
 *   in case of redemption … does not qualify as a taxable disposition“ (BFH IX R 33/17). Ein Schreiben der Finanzverwaltung zu genau diesem ETC gibt es nicht.
 *   Final Terms vom 03.12.2026 (Tranche 371): „Metal Entitlement per Security 0.009838944 fine troy ounce of gold“ (Trade Date 02.12.2026), daraus UNZE_ANTEILE.
 *   HANetf-Artikel „physische Auslieferung“ vom 18.02.2024: „kleinere Anleger auf Wunsch physische Goldbarren oder Münzen direkt nach Hause geliefert bekommen können“.
 *   HANetf-FAQ RMAU: der Trustee „would be in charge of enforcing the security interest over the gold in the unlikely case of an Issuer bankruptcy“, „any outstanding
 *   claims would be extinguished“. Eine Mindestmenge für die Auslieferung nennt keins dieser Dokumente (darum steht auf der Seite keine).
 * Invesco Physical Gold: Basisprospekt der Invesco Physical Markets plc vom 04.06.2026: auf Wunsch „Physical Settlement“ auf ein „unallocated account in London with a
 *   member of the LBMA or the LPPM“; Trustee und Security Trustee „Intertrust Trustees Limited“; Custodian „JPMorgan Chase Bank, N.A.“; Steuerteil nur Irland und UK.
 * WisdomTree: Basisprospekt der WisdomTree Metal Securities Limited vom 06.03.2026: Rücknahme nur durch Authorised Participants; Anleger ohne diesen Status bei Core
 *   Physical und Physical Swiss Gold „by way of physical delivery … for at least 1 kilogram of gold“ an eine Bank (Swiss Gold: „a credit institution authorised in
 *   Germany“); Custodian HSBC Bank plc (London), beim Swiss Gold JPMorgan Chase Bank N.A. (Zürich); Trustee „The Law Debenture Trust Corporation p.l.c.“, „all the Bullion
 *   … is held at each Custodian in the name of the Trustee“; Steuerteil nur UK, Irland, Jersey. Produktseiten von WisdomTree per curl gesperrt (HTTP 403).
 */
const PROSPEKT_RM = "https://hanetf.com/wp-content/docs/HANetf%20Metals%20Programme%20Base%20Prospectus%20Final%2008.09.2026.pdf";
/** Anteile für eine Feinunze aus den Final Terms (0,009838944 Unzen je Anteil am 02.12.2026); die Menge je Anteil sinkt täglich um die Kosten. */
const UNZE_ANTEILE = Math.round(1 / 0.009838944);
const RM_KURS = kursFuerIsin(ROYAL_MINT)?.kurs ?? null;
const UNZE_EURO = RM_KURS ? Math.round((RM_KURS * UNZE_ANTEILE) / 10) * 10 : null;
const LIEFERUNG_BELEGT: Record<string, string> = {
  [ROYAL_MINT]: "ja, Barren und Münzen, auch nach Hause",
  IE00B579F325: "auf Antrag auf ein Goldkonto in London",
  JE00B1VS3770: "nein, nur für Finanzinstitute",
  JE00BN2CJ301: "ab 1 kg an eine Bank",
  JE00B588CD74: "ab 1 kg an eine Bank in Deutschland",
};
/** Treuhänder je Gold-ETC aus den drei Prospekten (Kommentar oben). Verwahrer: Royal Mint (Wales), Invesco JPMorgan Chase Bank, WisdomTree HSBC (London) und beim Swiss Gold JPMorgan (Zürich). */
const TREUHAENDER: Record<string, string> = {
  [ROYAL_MINT]: "Law Debenture Trust",
  IE00B579F325: "Intertrust Trustees",
  JE00B1VS3770: "Law Debenture Trust",
  JE00BN2CJ301: "Law Debenture Trust",
  JE00B588CD74: "Law Debenture Trust",
};
/** Datum der aktuellen Shariah-Nachweise aus den Dokumenten selbst (r13/belege: Amanie 17.06.2026 und 01.06.2026, Al-Qalam 22.06.2026). */
const NACHWEIS_STAND: Record<string, { text: string; link: string }> = {
  [ROYAL_MINT]: { text: "Shariah-Zertifikat von Amanie Advisors vom 17.06.2026 für 2025", link: "ansehen" },
  IE00B579F325: { text: "Shariah-Zertifikat von Amanie Advisors vom 01.06.2026 für 2025", link: "ansehen" },
  JE00B1VS3770: { text: "Prüfbericht von Al-Qalam vom 22.06.2026", link: "ansehen" },
  JE00BN2CJ301: { text: "Prüfbericht von Al-Qalam vom 22.06.2026", link: "ansehen" },
  JE00B588CD74: { text: "Prüfbericht von Al-Qalam vom 22.06.2026", link: "ansehen" },
};
const depots = (isin: string) => (ANLAGEN_KAUFBAR[isin]?.kaufbar.length ? kaufbarBei(isin).length : null);
const pruefer = (z: string | undefined) => (z ?? "").split(",")[0];
const prozentText = (r: number | undefined) =>
  r == null ? "keine Angabe" : `${r > 0 ? "+" : ""}${r.toLocaleString("de-DE", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} %`;
/** Depots je Gold-ETC aus den Daten: die ersten fünf Namen, dahinter die Zahl der übrigen. */
const depotZeile = (isin: string) => {
  const namen = kaufbarBei(isin);
  const vorn = namen.slice(0, 5).join(", ");
  return `Depots: ${vorn}${namen.length > 5 ? ` und ${namen.length - 5} weitere` : ""}`;
};
const MIT_DEPOT = GOLD.filter((a) => depots(a.isin) !== null);

type Ton = "gruen" | "gelb" | "rot";
/*
 * Prüfung R6 Teil B (08.12.2026): Royal Mint „nach einem Jahr steuerfrei“ an allen Stellen mit der Bedingung der Urteile (Lieferanspruch und volle Deckung mit Gold,
 * BFH VIII R 35/14 vom 12.05.2015, VIII R 7/17 vom 16.06.2020). Deckung: HANetf, Produktseite RMAU, gelesen 08.12.2026 per curl: „RMAU ist zu 100 % physisch durch
 * LBMA-Barren (post-2019 good delivery) gedeckt. Anleger können physisches Gold nur bei der Royal Mint einlösen.“, „Privatanleger physische Barren und Münzen einlösen können“.
 */
const WEGE: { weg: string; marke: string; ton: Ton; wann: string; steuer: string; ziel: string }[] = [
  { weg: "Barren oder Münzen beim Händler", marke: "klar erlaubt", ton: "gruen", wann: "sofort, in deiner Hand", steuer: "steuerfrei nach 1 Jahr", ziel: H.regel.id },
  { weg: "Online beim Händler mit eigenem Bestand", marke: "geht mit Prüfung", ton: "gruen", wann: "bei Zahlung zugeordnet", steuer: "steuerfrei nach 1 Jahr", ziel: H.online.id },
  {
    weg: "Gold-ETC mit echtem Metall",
    marke: "zertifiziert",
    ton: "gruen",
    wann: "Barren im Tresor, bei Royal Mint auch lieferbar",
    steuer: "Royal Mint steuerfrei nach 1 Jahr (lieferbar, voll mit Gold gedeckt), sonst je nach Bedingungen",
    ziel: H.liste.id,
  },
  { weg: "Goldsparplan", marke: "je nach Vertrag", ton: "gelb", wann: "hängt am Vertrag", steuer: "hängt am Vertrag", ziel: H.sparplan.id },
  { weg: "Gold-Zertifikat, CFD, Hebel", marke: "fällt weg", ton: "rot", wann: "nie, kein Metall dahinter", steuer: "Abgeltungsteuer", ziel: H.weg.id },
];

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

/** FAQ: die Fragen des alten Beitrags (ohne „Nummer 1“), die Antwort steht in den ersten ein bis zwei Sätzen. */
export const FRAGEN: Frage[] = [
  {
    frage: "Ist Gold kaufen halal?",
    antwort: [
      "Ja, mit einer Bedingung: Zahlung und Übergabe müssen zusammenfallen. Du bezahlst und bekommst das Gold.",
      "Gold auf Raten, Gold mit später Lieferung und Wetten auf den Goldpreis erfüllen das nicht.",
    ],
  },
  {
    frage: "Darf ich Gold online kaufen?",
    antwort: [
      "Ja, wenn drei Dinge stimmen: Der Händler besitzt den Barren schon, der Barren ist bestimmbar (Nummer, Gewicht), und deine Zahlung ist nicht mehr widerrufbar.",
      "Ein guter Praxistest ist die Lieferzeit. Zwei bis drei Tage sind Logistik, zwei bis drei Wochen heißen meist, dass der Barren erst nach deiner Zahlung eingekauft wird.",
    ],
  },
  {
    frage: "Welcher Gold-ETC führt die Liste an?",
    antwort: [
      `Der Gold-ETC der Royal Mint von HANetf (ISIN ${ROYAL_MINT}) steht vorn. Ein Shariah-Zertifikat haben Royal Mint und Invesco, einen Prüfbericht des Al-Qalam-Panels die drei WisdomTree-ETCs.`,
      "Vorn steht er, weil du dir das Gold als Barren oder Münzen ausliefern lassen kannst. Dieser Anspruch auf Lieferung und die volle Deckung mit Gold machen den Gewinn nach einem Jahr steuerfrei (Bundesfinanzhof, VIII R 35/14 und VIII R 7/17).",
      `Kaufen kannst du ihn unter anderem bei ${kaufbarBei(ROYAL_MINT).slice(0, 3).join(", ").replace(/, ([^,]*)$/, " und $1")}.`,
    ],
  },
  {
    frage: "Ist ein Gold-ETF oder Gold-ETC halal?",
    antwort: [
      "Zu den fünf Gold-ETCs in diesem Beitrag liegt ein Nachweis vor: ein Shariah-Zertifikat von Amanie bei Royal Mint und Invesco, ein Prüfbericht des Al-Qalam-Panels bei den drei WisdomTree-ETCs.",
      "Hinter ihnen liegt echtes Gold im Tresor. Ob das als Übergabe reicht, sehen Gelehrte unterschiedlich.",
    ],
  },
  {
    frage: "Ist Gold im Depot steuerfrei?",
    antwort: [
      "Ja, wenn das Wertpapier dir einen Anspruch auf Lieferung von Gold gibt und voll mit Gold gedeckt ist. Dann ist der Gewinn nach einem Jahr steuerfrei wie bei einem Barren.",
      "Das hat der Bundesfinanzhof so entschieden (VIII R 35/14 vom 12.05.2015 zu Xetra-Gold, VIII R 7/17 vom 16.06.2020 zu einem Gold-ETC). Der Royal-Mint-ETC gibt diesen Anspruch.",
      "Bei anderen Gold-ETCs steht in den Bedingungen, ob du Gold verlangen kannst.",
    ],
  },
  {
    frage: "Darf ich Gold auf Raten kaufen?",
    antwort: ["Nein. Bei Gold müssen Zahlung und Übergabe zusammenfallen. Das ist einer der wenigen Punkte, bei denen es kaum abweichende Auffassungen gibt."],
  },
  {
    frage: "Darf ich Altgold beim Juwelier in Zahlung geben?",
    antwort: [
      "Nicht als ein Geschäft. Altgold plus Zuzahlung gegen einen neuen Barren ist Gold gegen mehr Gold und damit ausgeschlossen.",
      "Der saubere Weg sind zwei getrennte Geschäfte: erst das Altgold verkaufen und den Betrag bekommen, dann neu kaufen.",
    ],
  },
  {
    frage: "Gilt das auch für Weißgold, Roségold, Platin?",
    antwort: [
      "Weißgold und Roségold sind Gold, für sie gilt dieselbe Regel.",
      "Platin und Palladium gehören nicht zu den Waren, für die diese Sonderregel gilt, und werden wie normale Waren behandelt.",
    ],
  },
  /* SEO117 Runde 3 (halal gold kaufen Punkt 2): Zahl je Weg aus KAUF_WEGE. „Wie viel Aufschlag?“ fehlt: kein Aufschlag in Prozent mit Beleg in den Daten. */
  {
    frage: "Ab wie viel Euro kann ich halal Gold kaufen?",
    antwort: [
      `Im Depot schon ab einem Anteil eines Gold-ETC: ${KAUF_WEGE[0].ab.replace(/^ein Anteil, /, "beim Royal-Mint-ETC ")}. Beim Händler gibt es Barren ${KAUF_WEGE[2].ab}.`,
      "Einen Sparplan mit zugeordnetem Gold bietet INAIA ab 25 € im Monat.",
    ],
  },
  {
    frage: "Wie viel Gold sollte man haben?",
    antwort: [
      "Was sich sagen lässt: Gold bringt keine laufenden Erträge, es zahlt keine Miete und keinen Gewinn. Du verdienst nur, wenn sich der Goldpreis gut entwickelt. Es ist ein Wertspeicher, kein Einkommen.",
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
    {
      "@type": "ItemList",
      "@id": `${URL_VOLL}#liste`,
      name: "Gold-ETCs mit Shariah-Zertifikat",
      numberOfItems: GOLD.length,
      itemListElement: GOLD.map((a, i) => ({ "@type": "ListItem", position: i + 1, name: a.name, url: `${SITE}/halal-anlagen/${a.slug}` })),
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
      knowsAbout: ["Halal Investieren", "Islamic Finance", "Gold", "Zakat"],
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
/* Gold-Rechner                                                        */
/* ------------------------------------------------------------------ */

type Punkt = { x: string; eingezahlt: number; wert: number };
const rechnen = (isin: string, betrag: number, art: "monat" | "einmal", jahre: number) => {
  const reihe = kursFuerIsin(isin)?.reihe ?? [];
  const n = jahre * 12;
  if (reihe.length < n || !betrag) return null;
  const teil = reihe.slice(-n);
  let anteile = art === "einmal" ? betrag / teil[0][1] : 0;
  const kurve: Punkt[] = teil.map(([monat, kurs], i) => {
    if (art === "monat") anteile += betrag / kurs;
    return { x: monat, eingezahlt: art === "monat" ? (i + 1) * betrag : betrag, wert: anteile * kurs };
  });
  const ende = kurve[kurve.length - 1];
  return { eingezahlt: ende.eingezahlt, wert: ende.wert, kurve };
};

const LOGO: Record<string, string> = {
  Invesco: "/guides/assets/logos/invesco.com.png",
  WisdomTree: "/guides/assets/logos/wisdomtree.eu.png",
  HANetf: "/guides/assets/logos/hanetf.com.png",
};

const GoldRechner = () => {
  const [isin, setIsin] = useState(MIT_DEPOT[0].isin);
  const [eingabe, setEingabe] = useState("100");
  const [art, setArt] = useState<"monat" | "einmal">("monat");
  const [jahre, setJahre] = useState(5);
  const betrag = Math.min(Math.max(Number(eingabe.replace(/\D/g, "")) || 0, 0), 1_000_000);
  const ergebnisse = [1, 3, 5].map((j) => ({ jahre: j, erg: rechnen(isin, betrag, art, j) }));
  const aktiv = ergebnisse.find((x) => x.jahre === jahre)?.erg ?? null;
  const gramm = betrag / nisab.goldPreisJeGramm;
  const schalter = (an: boolean) =>
    `min-h-[44px] flex-1 px-3 py-2.5 text-[15px] font-semibold transition-colors ${an ? "bg-foreground text-background" : "bg-background text-foreground hover:bg-muted"}`;
  const farbe = aktiv && aktiv.wert < aktiv.eingezahlt ? "loss" : "gain";
  return (
    <div className="mt-6 border border-border bg-card p-4 md:p-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="gold-betrag" className="block">
            <Etikett>Betrag</Etikett>
          </label>
          <div className="mt-1.5 flex items-center border border-border bg-background focus-within:border-foreground">
            <input
              id="gold-betrag"
              inputMode="numeric"
              value={eingabe}
              onChange={(x) => setEingabe(x.target.value.replace(/[^\d.]/g, ""))}
              className="w-full bg-transparent px-3 py-2.5 text-[16px] tabular-nums text-foreground outline-none"
            />
            <span className="pr-3 text-[16px] text-muted-foreground">€</span>
          </div>
        </div>
        <div>
          <Etikett>Wie oft</Etikett>
          <div className="mt-1.5 flex border border-border" role="group" aria-label="Wie oft du einzahlst">
            <button type="button" aria-pressed={art === "monat"} onClick={() => setArt("monat")} className={schalter(art === "monat")}>
              Jeden Monat
            </button>
            <button type="button" aria-pressed={art === "einmal"} onClick={() => setArt("einmal")} className={`border-l border-border ${schalter(art === "einmal")}`}>
              Einmalig
            </button>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-3 border border-primary/25 bg-accent px-4 py-3">
        <span className="text-[15px] text-foreground/80">Dafür bekommst du heute rund</span>
        <span className="whitespace-nowrap text-[22px] font-semibold tabular-nums text-primary">
          {gramm.toLocaleString("de-DE", { maximumFractionDigits: gramm < 10 ? 2 : 1 })} g Gold
        </span>
      </div>

      <Etikett className="mt-5">Gold-ETC</Etikett>
      <div className="mt-1.5 flex snap-x gap-2 overflow-x-auto pb-1 [scrollbar-width:none] sm:grid sm:grid-cols-2 sm:overflow-visible md:grid-cols-4 [&::-webkit-scrollbar]:hidden" role="group" aria-label="Gold-ETC wählen">
        {MIT_DEPOT.map((a) => {
          const an = a.isin === isin;
          return (
            <button
              key={a.isin}
              type="button"
              aria-pressed={an}
              onClick={() => setIsin(a.isin)}
              className={`flex min-h-[52px] w-[150px] shrink-0 snap-start items-center gap-2 border px-2.5 py-2 text-left transition-colors sm:w-auto ${
                an ? "border-foreground bg-background shadow-[inset_0_0_0_1px_hsl(var(--foreground))]" : "border-border bg-background hover:border-foreground/50"
              }`}
            >
              <img src={LOGO[a.anbieter]} alt="" aria-hidden="true" width={24} height={24} className="h-6 w-6 shrink-0 object-contain" />
              <span className="min-w-0 text-[13px] leading-tight text-foreground">{kurzName(a.name, a.anbieter)}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2" aria-live="polite">
        {ergebnisse.map(({ jahre: j, erg }) => {
          const an = j === jahre;
          return (
            <button
              key={j}
              type="button"
              disabled={!erg}
              aria-pressed={an}
              onClick={() => setJahre(j)}
              className={`min-w-0 border px-2.5 py-2.5 text-left transition-colors disabled:cursor-default sm:px-4 sm:py-3.5 ${
                an ? "border-foreground bg-background shadow-[inset_0_0_0_1px_hsl(var(--foreground))]" : "border-border bg-background enabled:hover:border-foreground/50"
              }`}
            >
              <span className="block font-mono text-[12px] uppercase tracking-[0.04em] text-muted-foreground sm:tracking-[0.14em]">
                Vor {j === 1 ? "1 Jahr" : `${j} Jahren`}
              </span>
              <span className={`mt-1 block text-[17px] font-semibold tabular-nums [overflow-wrap:anywhere] sm:text-[24px] ${erg && erg.wert < erg.eingezahlt ? "text-loss" : "text-gain"}`}>
                {erg ? euro(erg.wert) : "keine Angabe"}
              </span>
              <span className="mt-0.5 block text-[12px] text-muted-foreground sm:text-[14px]">
                {erg ? (
                  <>
                    von <span className="tabular-nums text-foreground">{euro(erg.eingezahlt)}</span>
                  </>
                ) : (
                  "noch zu kurz"
                )}
              </span>
            </button>
          );
        })}
      </div>

      {aktiv && (
        <div className="mt-5 border border-border bg-background px-2 pb-2 pt-3 sm:px-3">
          <div className="h-[180px] sm:h-[220px]" role="img" aria-label={`Eingezahlt ${euro(aktiv.eingezahlt)}, heute wert ${euro(aktiv.wert)}`}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={aktiv.kurve.map((p) => ({ ...p, wert: Math.round(p.wert) }))} margin={{ top: 6, right: 8, bottom: 0, left: 0 }}>
                <CartesianGrid stroke="hsl(var(--border))" vertical={false} />
                <XAxis
                  dataKey="x"
                  ticks={aktiv.kurve.filter((d, i) => (aktiv.kurve.length <= 12 ? i % 3 === 0 : d.x.endsWith("-01"))).map((d) => d.x)}
                  interval={0}
                  tickFormatter={(x: string) => (aktiv.kurve.length <= 12 ? x.slice(5) + "/" + x.slice(2, 4) : x.slice(0, 4))}
                  tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis width={50} tickFormatter={(v: number) => Math.round(v).toLocaleString("de-DE")} tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} domain={[0, "auto"]} />
                <Tooltip formatter={(v: number, n: string) => [euro(v), n === "wert" ? "Wert" : "Eingezahlt"]} contentStyle={{ fontSize: 13, borderRadius: 4 }} />
                <Area type="monotone" dataKey="eingezahlt" stroke="hsl(var(--muted-foreground))" fill="hsl(var(--muted))" strokeWidth={1.5} isAnimationActive={false} />
                <Area type="monotone" dataKey="wert" stroke={`hsl(var(--${farbe}))`} fill={`hsl(var(--${farbe}-soft))`} fillOpacity={0.7} strokeWidth={2} isAnimationActive={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      <p className="mt-4 text-[13px] leading-relaxed text-muted-foreground">
        Gramm zum Goldpreis von {nisab.goldPreisJeGramm.toLocaleString("de-DE")} € je Gramm ({nisab.stand}, ohne Aufschlag des Händlers). Verlauf aus Monatskursen bis {kursStand} (Yahoo Finance), ohne Depotkosten.
        Vergangene Kursentwicklung ist kein Versprechen.
      </p>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const HalalGoldKaufen = () => (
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
          rubrik="Gold"
          rubrikZiel={EDELMETALLE}
        />
      }
      inhalt={<Base44Inhalt eintraege={INHALT} immerKleben />}
      rechts={<Base44AufrufRechts {...DEPOT_TOP3_RECHTS} />}
      schluss={<Base44Schluss {...SCHLUSS} anbieter={NR_EINS.name} logo={NR_EINS_LOGO} />}
    >
      {/* Hook (Elias SEO118-09), dann Antwort zuerst: Hauptwort wortgleich vorn, Zahl und Name aus den Daten, unter 300 Zeichen; die Money Page (Edelmetall-Vergleich) im dritten Absatz. */}
      <Fliesstext>
        <p data-hook="">
          Viele Muslime wollen Gold kaufen und wissen nicht, ab wann es erlaubt ist. Hier siehst du, wann ein Kauf passt und welche Gold-ETCs ein Zertifikat haben.
        </p>
        <p data-antwort-zuerst="">
          Ist Gold haram? Gold kaufen ist erlaubt, wenn Zahlung und Übergabe zusammenfallen. {GOLD.length} Gold-ETCs haben ein Shariah-Zertifikat oder einen Prüfbericht, in meinem Gold-Vergleich für
          Muslime liegt {NR_EINS.name} vorn.
        </p>
        <p>
          Welche {ANZAHL_DEPOTS} Depots Gold führen und was ein Kauf dort kostet, siehst du unter <TL to={EDELMETALLE}>{ANKER_VERGLEICH[EDELMETALLE]}</TL>.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            <li>
              <strong>Gold kaufen ist erlaubt.</strong> Die Bedingung: Zahlung und Übergabe fallen zusammen. Du zahlst, du bekommst das Gold.
            </li>
            <li>
              <strong>Online geht, wenn drei Dinge stimmen.</strong> Der Händler hat den Barren schon, der Barren ist bestimmbar, deine Zahlung ist nicht widerrufbar. Lange Lieferzeit ist das
              Warnsignal.
            </li>
            <li>
              <strong>Der Gold-ETC der Royal Mint steht vorn.</strong> Du lässt dir Barren und Münzen ausliefern, er ist zertifiziert und voll mit Gold gedeckt. Mit diesem Lieferanspruch ist der Gewinn nach einem Jahr steuerfrei.
            </li>
            <li>
              <strong>Gold auf Raten fällt weg.</strong> Ebenso Gold-CFDs, Hebelprodukte und Altgold plus Zuzahlung gegen neues Gold.
            </li>
            <li>
              <strong>Zakat auf Gold: 2,5 Prozent.</strong> Sobald du über dem Nisab von 85 Gramm liegst und es ein Mondjahr besitzt. Rechnen kannst du im{" "}
              <TL to="/zakat-rechner">Zakat Rechner</TL>.
            </li>
          </ul>
        </Fliesstext>
      </section>

      {/* Aufruf 1 (05-system Regel 15 a): Top 3 der Depots, führt zum Freebie. */}
      <Base44Aufruf erster form="top3" titel={`Meine Top 3 Halal-Depots aus ${depotAnzahl}`} knopfText="Zu meiner Top 3" ziel={TOP3_ZIEL} stelle="text-frueh" />

      <section>
        <H2 id={H.kaufen.id}>{H.kaufen.text}</H2>
        <Fliesstext>
          <p>Halal Gold kaufen geht auf drei Wegen. Die Tabelle zeigt je Weg, ab wann es geht und wer prüft.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Weg"
            kompakt
            beschriftung="Wo du halal Gold kaufst: Gold-ETC der Royal Mint, Gold Dinar bei INAIA und Barren beim Händler, mit Einstieg, Lagerung, Prüfung und Auslieferung"
            spalten={["Ab", "Lagerung", "Prüfung", "Auslieferung"]}
            zeilen={KAUF_WEGE.map((k) => ({ schluessel: k.weg, merkmal: k.weg, werte: [k.ab, k.lager, k.pruefung, k.liefern] }))}
            quelle="Angaben von HANetf, INAIA und aus meinem Edelmetalle-Vergleich, INAIA-Rate gelesen am 08.12.2026."
          />
        </div>
        <Fliesstext>
          <p>So gehst du vor:</p>
          <ol>
            <li>Wähle einen Weg aus der Tabelle.</li>
            <li>Eröffne das Depot ohne Zinsen oder such einen Händler, der das Gold schon hat.</li>
            <li>Prüf die Kaufbestätigung: Zahlung und Übergabe fallen zusammen.</li>
            <li>Lass das Gold lagern oder ausliefern.</li>
          </ol>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.regel.id}>{H.regel.text}</H2>
        <Fliesstext>
          <p>Gold gilt im Islam nicht als gewöhnliche Ware, sondern als Geld.</p>
          <p>Kaufen darfst du es, daran zweifelt niemand. Es gibt aber eine Bedingung, die es beim Sofa oder beim Auto nicht gibt.</p>
          <p>Du zahlst, du bekommst das Gold. Nicht in vier Wochen, nicht auf Raten, nicht als Versprechen auf später.</p>
          <p>Der Grund liegt in einem bekannten Bericht, in dem Gold, Silber und einige Grundnahrungsmittel eigens genannt werden.</p>
          <p>Für diese Waren gilt: Tausch nur sofort und, wenn Gleiches gegen Gleiches getauscht wird, in gleicher Menge.</p>
          <p>
            Gelehrte nennen den Moment der Übergabe <strong>Qabd</strong>. Bei Gold muss er mit der Zahlung zusammenfallen. Alles, was das auseinanderzieht, ist das Problem.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.wege.id}>{H.wege.text}</H2>
        <Fliesstext>
          <p>Es gibt in Deutschland im Wesentlichen fünf Wege, von Goldbarren und Goldmünzen beim Händler bis zum Gold-ETC im Depot. Sie unterscheiden sich genau an einer Frage: Ab wann gehört das Gold dir?</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            kompakt
            merkmalTitel="Weg"
            beschriftung="Fünf Wege zu Gold: Einordnung, wann das Gold dir gehört und was beim Verkauf mit dem Gewinn passiert"
            spalten={["Einordnung", "Wann es dir gehört", "Gewinn beim Verkauf"]}
            zeilen={WEGE.map((w) => ({ schluessel: w.weg, merkmal: <a href={`#${w.ziel}`}>{w.weg}</a>, werte: [w.marke, w.wann, w.steuer] }))}
            quelle="Steuer nach derzeitiger Rechtslage. Einordnung nach den Positionen weiter unten im Beitrag."
          />
        </div>
      </section>

      {/* Aufruf 2: Selbsttest, führt zum Check der Depots. */}
      <Base44Aufruf form="match" titel={selbsttestTitel("depot", depotAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL} stelle="text-kurz" />

      <section>
        <H2 id={H.online.id}>{H.online.text}</H2>
        <Fliesstext>
          <p>Ja, wenn drei Dinge zusammenkommen. Gelehrte unterscheiden zwischen der Übergabe von Hand zu Hand und der rechtlichen Übergabe.</p>
          <p>Rechtlich übergeben ist das Gold, wenn es dir zugeordnet ist und der Händler nicht mehr frei darüber verfügen kann.</p>
        </Fliesstext>
        <H3>1. Der Händler besitzt den Barren schon</H3>
        <Fliesstext>
          <p>Er verkauft dir etwas, das in seinem Tresor liegt, und kauft es nicht erst ein, nachdem dein Geld da ist.</p>
          <p>Wer erst nach deiner Bestellung selbst einkauft, verkauft etwas, das ihm noch nicht gehört.</p>
        </Fliesstext>
        <H3>2. Der Barren ist bestimmbar</H3>
        <Fliesstext>
          <p>Er hat eine Nummer, ein Gewicht, eine Prägung. Nicht irgendein Gold aus irgendeinem Bestand, sondern dieses Stück.</p>
        </Fliesstext>
        <H3>3. Beide Seiten geben im selben Moment ab</H3>
        <Fliesstext>
          <p>Dein Geld geht raus und ist nicht rückholbar, sein Gold ist dir zugeordnet. Kartenzahlung ist in Ordnung, solange die Zahlung nicht widerrufbar ist.</p>
          <p>Dass die Buchung bei der Bank etwas dauert, schadet nicht: Die Internationale Fiqh-Akademie lässt die dort übliche Dauer zu.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Lieferzeit"
            beschriftung="Lieferzeit beim Online-Kauf von Gold und was sie heißt"
            spalten={["Was sie heißt"]}
            zeilen={[
              { schluessel: "tage", merkmal: "2 bis 3 Tage", werte: ["Logistik. Der Barren liegt beim Händler."] },
              {
                schluessel: "wochen",
                merkmal: "2 bis 3 Wochen",
                werte: ["Der Händler kauft den Barren erst ein, nachdem er dein Geld hat. Genau den Fall soll die Regel verhindern."],
              },
            ]}
          />
        </div>
      </section>

      <section>
        <H2 id={H.etc.id}>{H.etc.text}</H2>
        <Fliesstext>
          <p>Ein Gold-ETC ist ein Wertpapier, das du im Depot kaufst wie eine Aktie. Hinter den guten liegt echtes Metall im Tresor, jeder Barren mit Nummer und in Listen erfasst.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Frage"
            beschriftung="Gold-ETC: was dafür spricht, was dagegen und woran du dich hältst"
            spalten={["Antwort"]}
            zeilen={[
              {
                schluessel: "dafuer",
                merkmal: "Was spricht dafür?",
                werte: ["Dir ist echtes Gold zugeordnet, getrennt vom Vermögen des Anbieters, und es gibt ein Zertifikat, das du selbst lesen kannst."],
              },
              {
                schluessel: "dagegen",
                merkmal: "Was spricht dagegen?",
                werte: ["Du hältst das Gold nicht in der Hand. Ob der Kauf im Depot als Übergabe reicht, sehen Gelehrte unterschiedlich."],
              },
              {
                schluessel: "halten",
                merkmal: "Woran hältst du dich?",
                werte: ["Echtes Metall dahinter, dir zugeordnet, ein Zertifikat zum Nachlesen. Die meisten Goldwertpapiere am Markt sind nicht voll physisch hinterlegt."],
              },
            ]}
          />
        </div>
        <figure className="mt-8 max-w-[560px]">
          <a
            href={GOLD.find((a) => a.anbieter === "WisdomTree")?.zertifikatLink}
            target="_blank"
            rel="noopener noreferrer"
            className="block overflow-hidden border border-border bg-card"
          >
            <img
              src="/bilder/blog/halal-gold-kaufen/wisdomtree-pruefbericht-al-qalam.webp"
              alt="Kopf des Shariah-Prüfberichts von Al Qalam an WisdomTree Metal Securities, 22. Juni 2026"
              width={820}
              height={280}
              loading="lazy"
              className="h-auto w-full"
            />
            <span className="sr-only">Prüfbericht von Al Qalam öffnen</span>
          </a>
          <figcaption className="mt-2 text-[13px] leading-relaxed text-muted-foreground">Der Prüfbericht für die WisdomTree-Gold-ETCs, 22. Juni 2026. Quelle: WisdomTree, zum Lesen anklicken.</figcaption>
        </figure>
        <Fliesstext>
          <p>Bemerkenswert ehrlich ist dieser Bericht. Er hält fest, dass der AAOIFI-Standard für Gold eine Abwicklung noch am selben Tag verlangt, die Papiere aber erst nach zwei Tagen abgerechnet werden.</p>
          <p>Das Gremium hält sie dennoch für vertretbar, weil ein anderer Standard eine Verzögerung zulässt, die im Geschäftsverkehr unvermeidbar ist.</p>
          <p>Man muss dem nicht folgen. Aber es zeigt: Diese Zertifikate sind eine Abwägung, die man nachlesen kann.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.liste.id}>{H.liste.text}</H2>
        <Fliesstext>
          <p>
            Diese {GOLD.length} Gold-ETCs haben ein Shariah-Zertifikat, das du selbst nachlesen kannst. Hinter jedem liegen echte Barren im Tresor. Kosten im Jahr in Prozent und in Euro bei
            10.000&nbsp;€.
          </p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            kompakt
            merkmalTitel="Gold-ETC"
            beschriftung="Gold-ETCs mit Shariah-Zertifikat: Kosten im Jahr, Kosten bei 10.000 Euro, Größe, Zahl der Depots und prüfende Stelle"
            spalten={["Kosten im Jahr", "Bei 10.000 € im Jahr", "Größe", "Depots", "Geprüft von"]}
            zeilen={GOLD.map((a) => ({
              schluessel: a.isin,
              merkmal: <a href={`#${a.slug}`}>{kurzName(a.name, a.anbieter)}</a>,
              werte: [a.kostenLabel, euro(a.kosten * 100), groesseKurz(a), depots(a.isin) ?? "keine Angabe", pruefer(a.zertifizierer)],
            }))}
            quelle={`Kosten und Größe vom Anbieter, Depots: eigene Prüfung finanzmuslim je Depot, Stand ${ANLAGEN_KAUFBAR[GOLD[0].isin]?.stand}.`}
          />
        </div>
        <H3>Kurs im Vergleich</H3>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Gold-ETC"
            beschriftung="Kursentwicklung der Gold-ETCs über 6 Monate, 1 Jahr und 5 Jahre"
            spalten={["6 Monate", "1 Jahr", "5 Jahre"]}
            zeilen={GOLD.map((a) => {
              const k = kursFuerIsin(a.isin);
              return { schluessel: a.isin, merkmal: kurzName(a.name, a.anbieter), werte: [k?.r6m, k?.r1j, k?.r5j].map((r) => prozentText(r)) };
            })}
            quelle={`Yahoo Finance, Kurse in Euro, Stand ${kursStand}. Alle folgen dem Goldpreis, die Unterschiede kommen aus Kosten und Währung.`}
          />
        </div>
        {GOLD.map((a, i) => (
          <Base44Eintrag
            key={a.isin}
            id={a.slug}
            nummer={i + 1}
            name={`${kurzName(a.name, a.anbieter)}: ${BESONDERS[a.isin]}`}
            foto={null}
            absaetze={[
              <Link key="bild" to={`/halal-anlagen/${a.slug}`} className="block max-w-[420px] overflow-hidden rounded-md border border-border">
                <img
                  src={`/bilder/blog/halal-gold-kaufen/${a.slug}.webp`}
                  alt={`${a.name} in der finanzmuslim Datenbank: ISIN ${a.isin}, Kosten ${a.kostenLabel} im Jahr und Fondsgröße`}
                  width={716}
                  height={852}
                  loading="lazy"
                  className="h-auto w-full"
                />
                <span className="sr-only">Alle Daten zu {a.name}</span>
              </Link>,
              `${a.kostenLabel} im Jahr, also ${euro(a.kosten * 100)} bei 10.000 €.${depots(a.isin) ? ` Bei ${depots(a.isin)} Depots zu haben.` : ""}`,
              a.isin === ROYAL_MINT
                ? "Das Gold liegt im Tresor der Royal Mint in Wales, nicht bei einer Bank. Privatanleger lassen sich Barren und Münzen ausliefern. Mit diesem Lieferanspruch und voller Deckung in Gold ist der Gewinn nach einem Jahr steuerfrei."
                : `Geprüft von ${pruefer(a.zertifizierer)}.`,
            ]}
            passtZu={PASST_ZU[a.isin] ?? "Wer einen Gold-ETC mit Zertifikat sucht."}
            punkte={[
              `Größe: ${groesseKurz(a)}${a.isin === GROESSTER ? ", der größte dieser Liste" : ""}`,
              depotZeile(a.isin),
              `Kurs: 1 Jahr ${prozentText(kursFuerIsin(a.isin)?.r1j)}, 5 Jahre ${prozentText(kursFuerIsin(a.isin)?.r5j)}`,
              <>
                {NACHWEIS_STAND[a.isin]?.text ?? `Geprüft von ${pruefer(a.zertifizierer)}`}:{" "}
                <a href={a.zertifikatLink} target="_blank" rel="noopener noreferrer">
                  {NACHWEIS_STAND[a.isin]?.link ?? "Zertifikat ansehen"}
                </a>
              </>,
            ]}
            kosten={
              <>
                {a.kostenLabel} im Jahr, bei 10.000&nbsp;€ also {euro(a.kosten * 100)}. ISIN{" "}
                <Link to={`/halal-anlagen/${a.slug}`} className="font-medium text-primary hover:underline">
                  {a.isin}
                </Link>
              </>
            }
          />
        ))}
        {/* SEO118 Runde 13: Auslieferung beim Royal-Mint-ETC, Belege im Kommentar über LIEFERUNG_BELEGT (Prospekt 08.09.2026, Final Terms 03.12.2026, HANetf-Artikel 18.02.2024). */}
        <H3 id="royal-mint-liefern">Wie lässt du dir Gold vom Royal-Mint-ETC liefern?</H3>
        <Fliesstext>
          <p>
            Ein Anteil ist knapp ein Hundertstel Unze Gold. Für eine Unze (31 Gramm) brauchst du rund {UNZE_ANTEILE} Anteile
            {UNZE_EURO ? `, am ${kursStand} rund ${UNZE_EURO.toLocaleString("de-DE")} €` : ""}.
          </p>
          <p>Du stellst bei HANetf einen schriftlichen Antrag, zahlst vorab die Gebühr von höchstens 600&nbsp;€ und überträgst die Anteile.</p>
          <p>Das Gold geht auf ein Goldkonto in London. Kleinere Anleger können sich Barren oder Münzen auch nach Hause liefern lassen.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.sparplan.id}>{H.sparplan.text}</H2>
        <Fliesstext>
          <p>
            Auf den Vertrag, nicht auf das Wort Sparplan. Der Aufbau kann sauber sein: Du bevollmächtigst den Anbieter, für dein Geld Gold zu kaufen, und dir wird ein bestimmter Anteil
            gutgeschrieben.
          </p>
          <p>Monatlich 50 Euro in Gold, ist das erlaubt? Die Probleme liegen an drei Stellen.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Falle"
            beschriftung="Drei Fallen im Vertrag eines Goldsparplans und woran du sie erkennst"
            spalten={["Woran du sie erkennst"]}
            zeilen={[
              { schluessel: "gebuehr", merkmal: "Abschlussgebühr", werte: ["Du zahlst 100 Euro, gekauft wird für 92. Der Abzug entspricht keiner Gegenleistung, daran scheitern die meisten Verträge."] },
              { schluessel: "granulat", merkmal: "Granulat statt Barren", werte: ["Dir wird Goldgranulat gutgeschrieben, das sich nicht als bestimmter Barren ausliefern lässt. Dann ist unklar, was genau dir gehört."] },
              { schluessel: "zakat", merkmal: "Zakat läuft mit", werte: ["Auf den Bestand fallen jedes Jahr 2,5 Prozent an. Über zehn Jahre ist das ein spürbarer Teil, viele rechnen ihn nicht ein."] },
            ]}
          />
        </div>
        <Fliesstext>
          <p>Einen Sparplan mit Prüfung haben wir gefunden. Bei INAIA prüft Minhaj Shari'ah Financial Advisory in Dubai den Gold- und Silbersparplan nach den AAOIFI-Kriterien.</p>
          <p>Für Auvesta und SOLIT haben wir keinen solchen Nachweis gefunden. Das heißt nicht, dass ihre Verträge unzulässig wären, es heißt, dass du sie selbst prüfen musst.</p>
          <p>
            Wie du jeden Monat Gold als Gold-ETC im Depot kaufst, steht in <TL to="/blog/goldsparplan">{beitragName("/blog/goldsparplan")}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.altgold.id}>{H.altgold.text}</H2>
        <Fliesstext>
          <p>Nicht als ein Geschäft. Du bringst altes Gold zum Händler, gibst etwas Geld dazu und bekommst einen neuen Barren. Klingt harmlos.</p>
          <p>Es ist aber genau der Tausch, den die Regel verbietet: Gold gegen Gold in ungleicher Menge.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Weg"
            beschriftung="Altgold in Zahlung geben: der falsche und der richtige Weg an einem Beispiel"
            spalten={["So läuft es"]}
            zeilen={[
              { schluessel: "falsch", merkmal: "Falsch", werte: ["40 g Altgold plus 900 € gegen 60 g neuen Barren"] },
              { schluessel: "richtig", merkmal: "Richtig", werte: ["40 g Altgold gegen 2.600 €, dann 2.600 € plus 900 € gegen 60 g neuen Barren"] },
            ]}
          />
        </div>
        <Fliesstext>
          <p>Lass dir das Altgold ankaufen und den Betrag wirklich auszahlen oder überweisen, danach kaufst du. Viele Händler machen das ohne Rückfrage, es kostet nur eine Quittung mehr.</p>
          <p>Die Zahlen im Beispiel sind erfunden.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.weg.id}>{H.weg.text}</H2>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Was"
            beschriftung="Was bei Gold wegfällt und warum"
            spalten={["Warum"]}
            zeilen={[
              { schluessel: "raten", merkmal: "Gold auf Raten oder auf Kredit", werte: ["Verstößt gegen die sofortige Übergabe, beim Kredit kommt der Zins dazu."] },
              { schluessel: "cfd", merkmal: "Gold-CFDs, Hebelprodukte, Futures", werte: ["Hier wird auf den Preis gewettet, gekauft wird nichts."] },
              { schluessel: "verleihen", merkmal: "Gold verleihen gegen Ertrag", werte: ["Ein festes Entgelt dafür, dass jemand dein Gold nutzt, ist derselbe Fall wie Zins."] },
              { schluessel: "papier", merkmal: "Unbesichertes Papiergold", werte: ["Bildet der Anbieter den Preis nur nach, liegt kein Metall dahinter."] },
              { schluessel: "altgold", merkmal: "Altgold plus Zuzahlung gegen neues Gold", werte: ["Daraus zwei getrennte Geschäfte machen, wie oben."] },
            ]}
          />
        </div>
        <Fliesstext>
          <p>Weißgold und Roségold sind Gold, für sie gilt dieselbe Regel. Platin und Palladium gehören nicht zu den Waren, für die diese Sonderregel gilt.</p>
          <p>Goldschmuck ist erlaubt, als Geldanlage aber der teuerste Weg: Du zahlst die Verarbeitung mit und bekommst beim Verkauf meist nur den Materialwert.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.rechner.id}>{H.rechner.text}</H2>
        <Fliesstext>
          <p>Gib einen Betrag ein. Du siehst, wie viel Gramm Gold du heute dafür bekommst und was daraus geworden wäre, wenn du vor 1, 3 oder 5 Jahren angefangen hättest.</p>
        </Fliesstext>
        <GoldRechner />
        <Fliesstext>
          <p>
            Wer in Gold investieren will, fragt sich oft, was dasselbe Geld auf dem Konto in der Zeit verliert. Das rechnet der <TL to="/inflationsrechner">Inflationsrechner</TL> mit deinem
            Betrag aus.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.steuer.id}>{H.steuer.text}</H2>
        <Fliesstext>
          <p>Willst du physisches Gold kaufen, ist Anlagegold beim Kauf von der Umsatzsteuer befreit. Verkaufst du es nach mehr als einem Jahr, ist der Gewinn nach derzeitiger Rechtslage steuerfrei.</p>
        </Fliesstext>
        {/*
          SEO117 Runde 5 (Vault data/seo/seo117/messung-runde3.md, ChatGPT P0: ETC-Rechtsform, Emittent, Steuer produktspezifisch). Quellen, gelesen 08.12.2026:
          § 92 Abs. 1 KAGB (https://www.gesetze-im-internet.de/kagb/__92.html, Sondervermögen getrennt vom Vermögen der Gesellschaft);
          HANetf, Produktseite RMAU (https://hanetf.com/de/fund/rmau-the-royal-mint-responsibly-sourced-physical-gold-etc/): „ETC-Wertpapiere sind als Schuldverschreibungen und
          nicht als Aktien (Eigenkapital) strukturiert“, Emittent HANetf ETC Securities plc, Gold den Anlegern zugeordnet („allocated“), „Anleger können physisches Gold nur bei
          der Royal Mint einlösen“, Privatanleger lösen Barren und Münzen ein; Bundesfinanzhof VIII R 7/17 vom 16.06.2020 (STRE202010206): Gold Bullion Securities mit Anspruch
          auf Lieferung von Gold, Gewinn nach der Jahresfrist des § 23 Abs. 1 Satz 1 Nr. 2 EStG nicht steuerpflichtig, auch wenn statt Gold Geld verlangt werden kann,
          „Anschluss an Senatsurteil vom 12.05.2015 - VIII R 35/14“ (XETRA-Gold Inhaberschuldverschreibungen). Kein Halal-Urteil, keine Steuerberatung im Einzelfall.
        */}
        <H3 id="gold-etc-rechtlich">Was ist ein Gold-ETC rechtlich?</H3>
        <Fliesstext>
          <p>Ein Gold-ETC ist eine Schuldverschreibung, kein Fonds. Bei einem ETF ist dein Geld Sondervermögen, getrennt vom Vermögen der Fondsgesellschaft (§ 92 KAGB).</p>
          <p>
            Beim ETC hast du einen Anspruch gegen den Emittenten, beim Royal-Mint-ETC ist das die HANetf ETC Securities plc. Dahinter liegt Gold, das den Anlegern zugeordnet ist. Das
            Risiko des Emittenten trägst du trotzdem mit.
          </p>
          {/* SEO118 Runde 13: Besicherung und Treuhänder aus den drei Basisprospekten und der HANetf-FAQ RMAU (Kommentar über LIEFERUNG_BELEGT); alle fünf sind
              „secured limited recourse“: nur das Gold der Klasse haftet, der Rest der Forderung verfällt. Treuhänder je ETC in der Tabelle unter der Steuer. */}
          <p>Fällt er aus, setzt ein Treuhänder deine Rechte am Gold durch. Mehr als dieses Gold steht dir nicht zu.</p>
        </Fliesstext>
        <H3 id="gold-etc-steuer">Wann ist der Gewinn aus einem Gold-ETC steuerfrei?</H3>
        <Fliesstext>
          <p>
            Gibt dir das Papier einen Anspruch auf Lieferung von Gold und ist es voll mit Gold gedeckt, ist der Gewinn nach einem Jahr steuerfrei wie bei einem Barren. Die Frist
            von einem Jahr steht in § 23 EStG.
          </p>
          <p>
            Der Bundesfinanzhof hat das am 12.05.2015 für Xetra-Gold entschieden (VIII R 35/14). Am 16.06.2020 hat er dasselbe für einen Gold-ETC entschieden, auch wenn du
            statt Gold Geld verlangen kannst (VIII R 7/17).
          </p>
          {/* SEO118 R12 (ChatGPT-Messung Runde 5, Abschnitt 3: Platin, Palladium, Freigrenze): BMF-Schreiben „Einzelfragen zur Abgeltungsteuer“ vom 14.05.2025, Rn. 57,
              „Gold oder einen anderen Rohstoff … nahezu vollständig … ausschließlich ein Anspruch auf Auslieferung des hinterlegten Rohstoffs oder … Auszahlung des Erlöses …
              keine Kapitalforderung …, sondern ein Sachleistungsanspruch“; § 23 Abs. 3 Satz 5 EStG „weniger als 1 000 Euro“, beide am 09.12.2026 gelesen.
              Prüfung R12: „bei 1.000 Euro oder mehr“ statt „darüber“, weil genau 1.000 Euro schon steuerpflichtig sind; „einen Anspruch auf Lieferung von Gold“ statt
              „diesen Anspruch“, weil der Bezug nach den neuen Absätzen zu weit oben steht. */}
          <p>Für Silber und die anderen Edelmetalle wie Platin gilt dieselbe Regel.</p>
          <p>
            Das{" "}
            <a href="https://www.bundesfinanzministerium.de/Content/DE/Downloads/BMF_Schreiben/Steuerarten/Abgeltungsteuer/2025-05-14-einzelfragen-zur-abgeltungsteuer.pdf" target="_blank" rel="noopener noreferrer">
              Bundesfinanzministerium
            </a>{" "}
            behandelt ein Papier, das fast ganz mit einem Rohstoff gedeckt ist und nur Lieferung oder den Erlös daraus verspricht, wie die Gold-Papiere aus beiden Urteilen.
          </p>
          <p>
            Verkaufst du vor Ablauf eines Jahres, bleibt der Gewinn trotzdem steuerfrei, wenn deine privaten Veräußerungsgewinne im Jahr zusammen unter 1.000 Euro liegen.
          </p>
          <p>
            Das ist eine Freigrenze: Liegen sie bei 1.000 Euro oder mehr, zahlst du auf den ganzen Gewinn Steuern (
            <a href="https://www.gesetze-im-internet.de/estg/__23.html" target="_blank" rel="noopener noreferrer">
              § 23 Abs. 3 EStG
            </a>
            ).
          </p>
          {/* SEO118 Runde 13: produktspezifischer Steuerteil im Basisprospekt von HANetf (Section 14 D „Taxation – Germany“, Kommentar über LIEFERUNG_BELEGT). */}
          <p>
            Der{" "}
            <a href={PROSPEKT_RM} target="_blank" rel="noopener noreferrer">
              Verkaufsprospekt des Royal-Mint-ETC
            </a>{" "}
            sagt: Jeder Anteil gibt ein Recht auf Lieferung von Gold, und für Privatanleger in Deutschland rechnet er mit steuerfreiem Gewinn nach zwölf Monaten.
          </p>
        </Fliesstext>
        <div className={TABELLE_KLASSE} data-gold-steuer>
          <RuhigeTabelle
            kompakt
            merkmalTitel="Gold-ETC"
            beschriftung="Gold-ETCs dieser Liste: Emittent, Lieferung an dich und Treuhänder"
            spalten={["Emittent", "Gold an dich lieferbar?", "Treuhänder"]}
            zeilen={GOLD.map((a) => ({
              schluessel: a.isin,
              merkmal: (
                <>
                  {kurzName(a.name, a.anbieter)}
                  <span className="block text-[13px] font-normal leading-5 text-muted-foreground">{a.isin}</span>
                </>
              ),
              werte: [EMITTENT[a.isin] ?? "k.\u00a0A.", LIEFERUNG_BELEGT[a.isin] ?? "keine Angabe gefunden", TREUHAENDER[a.isin] ?? "keine Angabe"],
            }))}
            quelle="Verkaufsprospekte von HANetf (08.09.2026), Invesco (04.06.2026) und WisdomTree (06.03.2026)."
          />
        </div>
        <Fliesstext>
          <p>
            Nur beim Royal-Mint-ETC dieser Liste kommt das Gold bis nach Hause, und nur sein Prospekt ordnet die deutsche Steuer ein. Ein Urteil zu genau diesem ETC
            gibt es nicht, die Urteile betrafen Xetra-Gold und Gold Bullion Securities.
          </p>
          <p>Bei den anderen ETCs prüfst du die Bedingungen oder fragst deinen Steuerberater.</p>
        </Fliesstext>
        <Fliesstext>
          <p>Zakat wird fällig, sobald du über dem Nisab liegst und das Gold ein Mondjahr besitzt.</p>
          <p>
            Der Nisab liegt bei 85 Gramm Gold oder 595 Gramm Silber, heute rund {euro(nisabEuro("gold"))} oder {euro(nisabEuro("silber"))}. Drei der vier großen Rechtsschulen nehmen Gold, eine
            nimmt Silber; mehr dazu in <TL to="/blog/nisab">{beitragName("/blog/nisab")}</TL>.
          </p>
          <p>Der Satz beträgt 2,5 Prozent auf den Wert, nicht auf den Gewinn. Umstritten ist der Schmuck, den eine Frau regelmäßig trägt. Wer sichergehen will, rechnet ihn mit.</p>
          <p>
            Wie du Gold und Depot zusammen rechnest, steht in <TL to="/blog/zakat-auf-aktien-etf-krypto">{beitragName("/blog/zakat-auf-aktien-etf-krypto")}</TL>.
          </p>
          <p>Gold ist Sparen, kein Investieren. Es zahlt keine Miete und keinen Gewinn. Es hält Kaufkraft.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.methode.id}>{H.methode.text}</H2>
        <Fliesstext>
          <p>
            Aufgenommen sind Gold-ETCs, zu denen ein Shariah-Zertifikat oder ein Prüfbericht vorliegt und die du in mindestens einem Depot kaufen kannst. Der Gold-ETC der Royal Mint steht vorn, danach
            folgt die Größe des Fonds.
          </p>
          <p>Kosten und Größe kommen vom Anbieter, die Depots aus meiner Prüfung je Depot. Wie die Depots für Gold geordnet sind, steht im Vergleich.</p>
          <p>
            Dort liegt {NR_EINS.name} vorn{NR_EINS_RM ? ", und du kaufst dort den Gold-ETC der Royal Mint" : ""}. Alle Depots findest du unter <TL to={EDELMETALLE}>{ANKER_VERGLEICH[EDELMETALLE]}</TL>.
          </p>
          {/* SEO117 Runde 8: „gold kaufen österreich“ 2.900 (Semrush AT). Wer in Österreich wohnt, braucht die Liste für Österreich; Linktext wie in BeschreibungLand.tsx. */}
          <p>
            Wohnst du in Österreich, gilt der <TL to="/at/vergleich/edelmetalle">Gold-Vergleich für Österreich</TL>.
          </p>
          <p>
            Mehr zu den Anlagen steht in <TL to="/blog/halal-etf">{beitragName("/blog/halal-etf")}</TL>.
          </p>
        </Fliesstext>
      </section>

      {/* SEO118-09 (Elias: der Aufruf direkt zu Platz 1 in der Mitte ist „kein guter Call to Action“): Top-3-Block statt Platz 1. Der Grund für Platz 1 steht im Schluss. Danach kein Aufruf mehr. */}
      <Base44Aufruf {...DEPOT_TOP3_AUFRUF} />

      <PartnerHinweis />

      <section id="faq">
        <H2 id={H.fragen.id}>{H.fragen.text}</H2>
        <FragenOffen fragen={FRAGEN} />
      </section>
      <Quellen eintraege={QUELLEN_LISTE} />
    </Base44Seite>
  </main>
);

export default HalalGoldKaufen;
