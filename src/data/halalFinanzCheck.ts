/**
 * Halal-Finanz-Check (/check?quelle=…), RN5 15.11.2026.
 *
 * Auftrag Elias RN3-07 (Vault raw/2026-11-15-elias-rn3-07-uebergabe-phase1-quiz-flatex-nr1-zwei-localhosts.md): „dieses
 * Girokonto als ersten Step zu verkaufen“, „Girokonto kann man immer Norris Bank eigentlich empfehlen … BB Bank als
 * zweites, falls die Leute eine eigene Filiale brauchen“, „beim Broker dann vielleicht ein bisschen mehr
 * Personalisierung“, „3 Fragen“, „1, 2 gute Sachen nennen und dann nehmen … direkt auf den Partnerlink. Ohne eine
 * Zwischenbrücke“; flatex einzige Nummer 1, Smartbroker+ Nummer 2. Wortlaut der Fragen und Ergebnisse aus Elias'
 * Perspective-Fassung V7 (Vault hermes/renovierungskampagne/perspective/ki-chat-verlauf/neueste-fassung-vorher.html),
 * Plan im Vault-Laufzettel data/laufzettel/rn4-phase1-quiz-zwei-localhosts.md „Plan Schritt 3“.
 *
 * RN8 (15.11.2026, Elias raw/2026-11-15-elias-rn8-02-bank-suchen-nebeneinander-nur-ein-ergebnis.md und rn8-03-depot-nicht-fragen-wo-prozent-passung.md):
 * Zwei Arten auf einem Gerüst, ?art=konto (Bankkonto-Check) oder ?art=depot (Depot-Check), ohne art die erste Frage „Was willst du
 * als Erstes halal machen?“ (Konto und Beides führen in den Bankkonto-Weg, Investieren in den Depot-Weg). Bankkonto-Check: zwei Fragen
 * („Wie bezahlst du meistens?“, „Bei welcher Bank bist du heute?“ als Suchleiste), Ergebnis stellt die heutige Bank neben die norisbank.
 * Depot-Check: keine Frage nach dem heutigen Depot, das Ergebnis nennt, zu wie viel Prozent das Depot passt (berechnet, passungProzent).
 * In beiden Ergebnissen ein Knopf, kein zweiter Weg („Die Leute sollen nur auf den Abschluss konzentriert sein“).
 *
 * Bewusst nicht: Sterne, Prozent-Übereinstimmung, Zitate oder Nutzerzahlen (alles nur mit echten Stimmen von Elias),
 * „Beliebtester Start“ (ohne Zahl erfunden), Timer, Mail-Pflicht, ?email= in der Adresse,
 * „Der einfachste Boykott“ beim Boykott-Einstieg (zur Bank selbst gibt es keinen Boykott-Beleg).
 *
 * RN7 (15.11.2026): Look 1:1 wie Elias' Perspective-Funnel (Vault hermes/renovierungskampagne/perspective/eins-zu-eins/index.html).
 * Fragen nach Elias' Rückmeldung (Vault raw/2026-11-15-elias-rn7-03-allgemeiner-check-fragen-noch-nicht-gut.md): ein allgemeiner
 * Check, alle Quellen sehen dieselben Fragen, die Quelle steckt nur in der Kennung. Konto-Weg: Filiale. Depot-Weg: Erfahrung, dann
 * „Was ist dir wichtiger?“ (flatex gegen Smartbroker+), „Ich habe schon ein Depot“ führt zum Zweitdepot bei Smartbroker+.
 * 50:50-Test (Elias RN7-02/03): Fassung a drei Fragen, Fassung b auf dem Depot-Weg eine mehr („Wie viel möchtest du im Monat anlegen?“,
 * ändert das Ergebnis nicht). Die Fassung steht am Ende der Kennung am Partnerlink (a oder b), damit Abschlüsse je Fassung zählbar sind.
 */
import { BBBANK_PRAEMIE, BONUS_KONTEN, euro, type BonusKonto } from "@/data/girokontoBonus";
import { BROKER_KARTEN, BROKER_SRC, baueBrokerKarte, type BrokerKarte } from "@/data/brokerFreebie";
import type { Fassung } from "@/lib/abTest";
import { bankPreis, bankRoh, bankWerte, produktRoh, produktWerte, type BankAmpel, type BankWahl, type BankWerte } from "@/data/bankSuche";
import type { Kontopreis } from "@/data/kontopreise";
import { brokerVergleich, DEPOT_FINANZ_MAX } from "@/data/brokerVergleich";
import { depotAnzeige } from "@/data/anzeige/depot";
import { werteAus } from "@/lib/vergleichAssistent";
import { normalerLink } from "@/lib/anbieterZiel";
import { depotWerte, type DepotWahl, type DepotWerte } from "@/data/depotSuche";
import { ROYAL_MINT_HAEUSER } from "@/data/royalMint";
import { FLATEX_RISIKO, FLATEX_VERWAHR } from "@/data/flatexHinweise";

import {
  ANLAGE_SATZ,
  ANLAGE_TEXT,
  type Anlage,
  type Antworten,
  type Art,
  type Betrag,
  type CheckQuelle,
  type Frage,
  NORIS,
  BB,
  FLATEX,
  SB,
  TP,
  KONTEN_GETESTET,
  type Praef,
  type Zahlung,
  type Ziel,
  artVon,
  naechsteFrage,
} from "./halalFinanzCheckKern";
export * from "./halalFinanzCheckKern";


/**
 * Kurzcode des Anbieters in der Kennung am Knopf. `sd` S Broker, `sc` Scalable, `pt` jeder andere Partner, `nl` ein Depot ohne Partnerlink
 * (Variante A, Regel 20: auch ein Depot ohne Partnerlink kann Match sein; sein `out` ist leer, der Knopf ist ein normaler Link zur Website).
 */
export type Anbieter = { kurz: "fl" | "sb" | "tp" | "no" | "bb" | "sd" | "sc" | "pt" | "nl"; out: string; name: string; domain: string; produkt: string };

export type Zeile = { label: string; wert: string; zusatz?: string[] };
export type Spalte = { name: string; domain?: string; produkt?: string; zeilen: Zeile[] };

/**
 * Ergebnis wie die Ergebnisseite des Originals (RN10, Elias RN9-01 und -03, Bilder Vault hermes/renovierungskampagne/perspective/
 * rn9-ergebnis/01 und 02): groß „Dein Match: …“, ein grauer Satz aus den eigenen Antworten, die Karte des Anbieters mit Logo,
 * genauen Vorteilen (nur belegte Werte) und einem Knopf, darunter die heutige Bank oder das heutige Depot gegen das Match als Liste
 * („nicht passt auch gut, sondern sozusagen eine Liste Sparkasse und Norris Bank im Vergleich“).
 */
export type KontoErgebnis = {
  art: "konto";
  anbieter: Anbieter;
  /** „Dein Match: ein kostenloses Girokonto bei norisbank“ (Elias RN9-01 wortgleich). */
  ueberschrift: string;
  /** Ein Satz aus den Antworten, grau unter der Überschrift wie im Original. */
  satz: string;
  /** Kartentitel und Preiszeile wie im Original („Girokonto ohne Kontoführungsgebühr“, „0 € im Monat“). */
  kartenTitel: string;
  preis: string;
  /** Genaue Vorteile, nur aus girokontoBonus.ts (belegt). */
  vorteile: string[];
  /** Die Bank von heute ist schon die empfohlene: freundlicher Satz, kein Knopf. */
  schonDa: boolean;
  /** Links die heutige Bank, fehlt bei „Noch kein Konto“. */
  links?: Spalte;
  rechts: Spalte;
  /** „Sparkasse und norisbank im Vergleich“, fehlt ohne heutige Bank. */
  vergleichTitel?: string;
  /** Ein Satz, wie bei jedem Konto aus Elias' Vergleich (KONTO_PFLICHT). */
  pflicht: string;
  knopf: string;
  link?: string;
  /** Nur BBBank: kleiner Zusatz zur Startprämie. */
  praemie?: string;
  /** Werte der heutigen Bank aus dem Girokonto-Vergleich (bankWerte), nur mit heutiger Bank. */
  heuteHalal?: BankWerte;
  /** „Passt zu X % zu dir“ (Elias RN12-01), gerechnet in kontoPassung, höchstens 98. */
  passung: number;
  /** RN14: belegter Preis (kontopreise.ts) für die Mini-Punkte; die heutige Bank für die Alltag-Zeilen (bankRoh, erst beim Zeichnen). */
  heutePreis?: Kontopreis;
  heuteBank?: BankWahl;
  /** Antwort „Wie bezahlst du meistens?“, für Filialen und Einzahlen im Vergleich. */
  zahlung?: Zahlung;
};

export type DepotErgebnis = {
  art: "depot";
  anbieter: Anbieter;
  ueberschrift: string;
  /** Ein Satz, warum es passt, aus den Antworten. */
  satz: string;
  kartenTitel: string;
  preis: string;
  /** Genaue Vorteile, nur aus den Vergleichsdaten und brokerStart.ts. */
  vorteile: string[];
  /** Was der Leser selbst tun muss, damit es halal bleibt, ein Satz beim Produkt. */
  pflicht?: string;
  knopf: string;
  link: string;
  /** Falsch bei einem Depot ohne Partnerlink: dann ist `link` die Website des Anbieters (normaler Link, kein /out/, kein Stern, kein „Werbung“). */
  partner: boolean;
  /** „Übereinstimmung mit deinen Antworten“, berechnet in passungProzent, höchstens 98. */
  passung: number;
  /** Nur nach „Ich habe schon ein Depot“: das heutige Depot ist schon das Match. */
  schonDa: boolean;
  /** Nur nach „Ich habe schon ein Depot“: heutiges Depot links, Match rechts. */
  links?: Spalte;
  rechts?: Spalte;
  vergleichTitel?: string;
  /** RN17 (Elias RN16-43): Zeilen „<heute> und <Match> im Vergleich“ mit Haken und Kreuz wie beim Konto, gerechnet in depotVergleich. */
  depotVergleich?: VergleichZeile[];
  /** „Passt auch gut“ wie im Original (Elias RN11-03): das andere der beiden Depots mit eigener Passung und eigenem Knopf. */
  auchGut?: AuchGut;
  /** RN18-05: das heutige Depot (Scalable) passt schon, das Match steht nur zum Vergleich daneben. */
  bleiben?: boolean;
};

/** Das zweite Depot unter dem Match: eigene Passung aus passungProzent, Knopf über /out mit Kennung Zusatz z. */
export type AuchGut = {
  anbieter: Anbieter;
  passung: number;
  titel: string;
  vorteile: string[];
  preis: string;
  pflicht?: string;
  link: string;
  /** Wie bei `DepotErgebnis.partner`. */
  partner: boolean;
};

export type Ergebnis = KontoErgebnis | DepotErgebnis;

const A_NORIS: Anbieter = { kurz: "no", out: NORIS.out, name: NORIS.name, domain: NORIS.domain, produkt: NORIS.produkt };
const A_BB: Anbieter = { kurz: "bb", out: BB.out, name: BB.name, domain: BB.domain, produkt: BB.produkt };
const A_FLATEX: Anbieter = { kurz: "fl", out: FLATEX.out, name: FLATEX.name, domain: FLATEX.domain, produkt: "Depot" };
const A_SB: Anbieter = { kurz: "sb", out: SB.out, name: SB.name, domain: SB.domain, produkt: "Depot" };
const A_TP: Anbieter = { kurz: "tp", out: TP.out, name: TP.name, domain: TP.domain, produkt: "Depot" };

export const KONTO_PFLICHT = "Keine Zinsen auf dein Guthaben. Kommt ein Tagesgeldkonto dazu, lässt du es einfach leer.";

/** Text beim Konto wie im Vergleich (girokontoBonus.ts): bei BBBank 0 € unter 30 oder ab 1.000 € Geldeingang, sonst 4,95 €; norisbank ohne Bedingung (seit 01.12.2026). */
const kontoBedingung = (k: BonusKonto) =>
  k.ohneBedingung ? "ohne Bedingung, für jedes Alter" : `unter ${k.gratisUnter} oder ab ${euro(k.gratisAb)} Geldeingang im Monat, sonst ${euro(k.sonst)}`;

export const KEIN_PREIS = "steht in deinem Kontoauszug";
/** Für ein Depot ohne Werte im Vergleich (Sparkasse, Volksbank, freie Eingabe): nie eine geratene Zahl. */
export const KEIN_WERT = "–";

/** Spalte einer Empfehlung (rechts): nur Werte aus girokontoBonus.ts und kontopreise.ts. */
const empfehlungSpalte = (k: BonusKonto, mitEroeffnung: boolean): Spalte => ({
  name: k.name,
  domain: k.domain,
  produkt: k.produkt,
  zeilen: [
    { label: "Kontoführung im Monat", wert: "0 €", zusatz: [kontoBedingung(k)] },
    ...(mitEroeffnung ? [{ label: "Eröffnung", wert: k.ident }] : []),
  ],
});

/** Spalte der heutigen Bank (links): nur belegte Werte, sonst „steht in deinem Kontoauszug“, nie eine geratene Zahl. */
const bankSpalte = (w: BankWahl): { spalte: Spalte; mitEroeffnung: boolean } => {
  const p = bankPreis(w);
  const spalte: Spalte = {
    name: w.name,
    domain: w.domain,
    produkt: p?.produkt,
    zeilen: [{ label: "Kontoführung im Monat", wert: p?.wert ?? KEIN_PREIS, zusatz: p ? p.zusatz.slice(1) : undefined }],
  };
  if (p?.eroeffnung) spalte.zeilen.push({ label: "Eröffnung", wert: p.eroeffnung });
  return { spalte, mitEroeffnung: Boolean(p?.eroeffnung) };
};

/** Genaue Vorteile eines Kontos, nur Felder aus girokontoBonus.ts (jedes mit Beleg dort). */
const kontoVorteile = (k: BonusKonto): string[] => [
  `0 € Kontoführung ${kontoBedingung(k)}`,
  k.karte,
  `Bargeld: ${k.bargeld.charAt(0).toLowerCase()}${k.bargeld.slice(1)}`,
  `Eröffnung per ${k.ident}`,
];

const ZAHLUNG_SATZ: Record<Zahlung, string> = {
  karte: "Du zahlst fast nur mit Karte.",
  "karte-bar": "Du zahlst mit Karte und ab und zu bar.",
  bar: "Du zahlst viel bar und willst eine Filiale.",
};

// ---------------------------------------------------------------------------
// Konto-Passung in Prozent (Elias RN12-01: „Der Anfang ist irgendwie passt so zu so und so viel Prozent zu dir“), nie fest, wie beim
// Depot (Regelbuch RN9-04: „das Endergebnis mit den Prozenten auch irgendwie glaubwürdiger“).

/**
 * Jedes Merkmal bekommt einen Anteil von 0 bis 1 aus dem Girokonto-Vergleich (girokontoVergleich.ts, Werte des Match-Kontos) und aus
 * girokontoBonus.ts, jedes Merkmal ein Gewicht:
 *  - Ohne Zinsen 25, Kein Dispo ab Start 20, Karte ohne Kredit 10 (gut 1, teils 0,5, schlecht 0).
 *  - Kosten 20: 0 € Kontoführung ist voll, eine Bedingung kostet je 2.500 € Geldeingang die Hälfte (norisbank seit 01.12.2026 ohne
 *    Bedingung gleich 1, vorher 500 € gleich 0,8; BBBank 1.000 € gleich 0,6).
 *  - Karte 15: Apple Pay oder Google Pay und Debitkarte 0 €.
 *  - Bargeld (RN14, Elias RN13-01 „Norris Bank würde ich dann 89% oder so machen, weil es ja keine Bank hat“): Gewicht je Antwort
 *    „Wie bezahlst du meistens?“, nur Karte 0, Karte und ab und zu bar 20, viel bar 30; Anteil aus Filialen, Abhebungen und Einzahlen.
 *    Abhebungen „Unbegrenzt“ voll, sonst Zahl durch 5. Einzahlen kostenlos ist voll, nur an bestimmten Automaten oder Schaltern 0,8,
 *    „nicht möglich“ null, sonst die Hälfte. Filiale ja 1, nein 0. So kommt die norisbank bei Karte und bar auf 89 bis 90.
 *  - Kontowechsel-Service 10, nur wenn es eine Bank von heute gibt.
 * Passung = Summe der Gewicht mal Anteil, geteilt durch die Summe der Gewichte, gerundet, höchstens 98.
 */
const ampelAnteil = (v: unknown) => (v === "gut" ? 1 : v === "teils" ? 0.5 : 0);
const abhebenAnteil = (v: unknown) => {
  if (typeof v !== "string") return 0;
  if (/unbegrenzt/i.test(v)) return 1;
  const n = Number(v.match(/\d+/)?.[0] ?? 0);
  return clamp01(n / 5);
};
const einzahlenAnteil = (v: unknown) => {
  if (typeof v !== "string") return 0;
  if (/nicht möglich/i.test(v)) return 0;
  if (/kostenlos/i.test(v)) return /nur |automaten|schalter/i.test(v) ? 0.8 : 1;
  return 0.5;
};
const nullEuro = (v: unknown) => (typeof v === "string" && /^\D*0\s?€/.test(v) ? 1 : 0);
const BARGELD_GEWICHT: Record<Zahlung, number> = { karte: 0, "karte-bar": 20, bar: 30 };

export const kontoPassung = (k: BonusKonto, a: Antworten): number => {
  const w = produktRoh(k.id);
  const kosten = 1 - Math.min(0.5, k.gratisAb / 2500);
  const z = a.zahlung ?? "karte-bar";
  const karte = ((w.applePay === true ? 1 : 0) + nullEuro(w.debitkarte)) / 2;
  const bargeld = ((w.filialen === true ? 1 : 0) + abhebenAnteil(w.abhebungen) + einzahlenAnteil(w.bargeldEinzahlen)) / 3;
  const teile: [number, number][] = [
    [25, ampelAnteil(w.zinsfreiAbStart)],
    [20, ampelAnteil(w.keinDispoAbStart)],
    [10, ampelAnteil(w.karteOhneKredit)],
    [20, kosten],
    [15, karte],
  ];
  if (BARGELD_GEWICHT[z] > 0) teile.push([BARGELD_GEWICHT[z], bargeld]);
  if (a.bank && a.bank.kind !== "keine") teile.push([10, w.kontowechsel === true ? 1 : 0]);
  const summe = teile.reduce((x, [g]) => x + g, 0);
  const punkte = teile.reduce((x, [g, t]) => x + g * t, 0);
  return Math.min(PASSUNG_MAX, Math.round((100 * punkte) / summe));
};

const kontoErgebnis = (a: Antworten, quelle: CheckQuelle, fassung: Fassung): KontoErgebnis => {
  const k = a.zahlung === "bar" ? BB : NORIS;
  const anbieter = k === BB ? A_BB : A_NORIS;
  const bank = a.bank;
  const haus = k === BB ? "bbbank" : "norisbank";
  const schonDa = bank?.kind === "bank" && bank.id === haus;
  const praemie = k === BB ? `${euro(BBBANK_PRAEMIE.betrag)} Startprämie für Neukunden` : undefined;
  const bei = k === BB ? "der BBBank" : "norisbank";
  const basis = {
    art: "konto" as const,
    anbieter,
    ueberschrift: `Dein Ergebnis: ein kostenloses Girokonto bei ${bei}`,
    satz: `${a.zahlung ? ZAHLUNG_SATZ[a.zahlung] + " " : ""}Dafür passt ${k === BB ? "die BBBank mit Filialen" : "die norisbank"}: Konto ohne Zinsen auf dein Guthaben, Karte inklusive.`,
    kartenTitel: "Girokonto ohne Zinsen auf dein Guthaben",
    preis: "0 € im Monat",
    vorteile: kontoVorteile(k),
    passung: kontoPassung(k, a),
  };

  if (schonDa) {
    return {
      ...basis,
      ueberschrift: "Du hast schon ein Konto ohne Zinsen auf dein Guthaben",
      satz: `Bei ${bei} bist du richtig.`,
      schonDa: true,
      rechts: empfehlungSpalte(k, true),
      pflicht: `Bei ${bei} bist du richtig. Kommt ein Tagesgeldkonto dazu, lässt du es einfach leer.`,
      knopf: "",
    };
  }

  let links: Spalte | undefined;
  let mitEroeffnung = true;
  let vergleichTitel: string | undefined;
  if (bank && bank.kind !== "keine") {
    const b = bankSpalte(bank);
    links = b.spalte;
    mitEroeffnung = b.mitEroeffnung;
    vergleichTitel = `${bank.kind === "frei" ? "Deine Bank" : bank.name} und ${anbieter.name} im Vergleich`;
  }
  return {
    ...basis,
    schonDa: false,
    links,
    rechts: empfehlungSpalte(k, mitEroeffnung),
    vergleichTitel,
    heuteHalal: links && bank ? bankWerte(bank) : undefined,
    heutePreis: links && bank ? bankPreis(bank)?.preis : undefined,
    heuteBank: links && bank ? bank : undefined,
    zahlung: a.zahlung,
    pflicht: KONTO_PFLICHT,
    knopf: "Konto eröffnen",
    link: outLink(quelle, anbieter, fassung),
    praemie,
  };
};

/* flatex (financeAds, 30.11.2026): zu jeder 0-€-Depotgebühr die Fußnote, an jedem Knopf der Risikohinweis. Beides steht in der Zeile unter dem Knopf. */
// VG27: Der Satz zum Kreditrahmen fällt weg, flatex richtet seit 03.12.2026 (Mail) keinen Kredit mehr automatisch ein (Elias VG26-02).
const FLATEX_PFLICHT = `Depotgebühr ${FLATEX.depotgebuehr}, ${FLATEX_VERWAHR}. ${FLATEX_RISIKO}`;

/** „Übertrag ohne Gebühren“: flatex FAQ Depotübertrag „Unsererseits werden für die Übertragung keine Gebühren erhoben“, Smartbroker+ „Der Übertrag innerhalb Deutschlands ist komplett kostenfrei“ (brokerStart.ts, wechselUrl). */
const WECHSEL_VORTEIL: Record<"fl" | "sb", string> = {
  fl: "Übertrag deines Depots: flatex nimmt keine Gebühren",
  sb: "Übertrag deines Depots innerhalb Deutschlands kostenfrei",
};

/**
 * Royal Mint Gold-ETC (HANetf, ISIN royalMint.ts) ist bei diesem Haus kaufbar: nur mit dem Einzelbeleg des Anbieters aus
 * anlagenKaufbar.ts (haus „flatex“ bzw. „smartbroker“, Stand mit Beleg-Link dort). „Zertifiziert“ und „auslieferbar“ stehen mit Belegen
 * in edelmetallVergleich.ts (jährliches Amanie-Zertifikat, Einlösung in Barren und Münzen laut hanetf.com).
 */
const ROYAL_HAUS: Record<DepotKurz, string> = { fl: "flatex", sb: "smartbroker", tp: "traders-place" };
export const royalMintKaufbar = (kurz: DepotKurz): boolean =>
  // Kurzliste statt ANLAGEN_KAUFBAR (SEO93): sonst lädt jedes Freebie mit dem Match-Kasten die ganze Kaufbar-Liste samt Belegen,
  // auch die gesperrte Vorlage /vorlagen/halal-anlagen (scripts/schranke-pruefen.mjs). rangfolge.test.ts hält beide Listen gleich.
  ROYAL_MINT_HAEUSER.includes(ROYAL_HAUS[kurz]);

type VorteilsKey = "etfs" | "gold-sukuk" | "gold" | "royal" | "sparplan" | "gebuehr" | "order";

/** Genaue Vorteile, nur Werte aus brokerFreebie.ts (Depot-Vergleich) und anlagenKaufbar.ts. Das gewählte Thema (Worin willst du investieren?) steht zuerst. */
const depotVorteile = (d: BrokerKarte, kurz: Anbieter["kurz"], anlage: Anlage | undefined): string[] => {
  const zeilen: Partial<Record<VorteilsKey, string>> = {
    etfs: `${d.etfs} Halal-ETFs und Fonds aus meinem Vergleich`,
    "gold-sukuk": `Gold und Silber ${d.gold}, Sukuk ${d.sukuk}`,
    gold: `Gold und Silber ${d.gold}`,
    sparplan: `Sparplan ab ${d.sparplanAb}`,
    gebuehr: `${d.depotgebuehr} Depotgebühr`,
    order: `Order ${d.order}`,
  };
  if (kurz === "fl" || kurz === "sb" || kurz === "tp" ? royalMintKaufbar(kurz) : false) zeilen.royal = "Royal Mint Gold-ETC hier kaufbar, zertifiziert und auslieferbar";
  const basis: VorteilsKey[] =
    kurz === "fl"
      ? ["etfs", "gold-sukuk", "sparplan", "gebuehr"]
      : kurz === "tp"
        ? ["etfs", "gebuehr", "order", "sparplan", "gold-sukuk"]
        : ["gebuehr", "order", "sparplan", "etfs", "gold-sukuk"];
  const vorn: VorteilsKey[] = anlage === "gold" ? ["royal", "gold"] : anlage === "etf" ? ["etfs"] : anlage === "aktien" ? ["order"] : [];
  const reihe = [...vorn, ...basis.filter((k) => !(anlage === "gold" && k === "gold-sukuk"))];
  const gesehen = new Set<string>();
  return reihe
    .filter((k) => zeilen[k] && !gesehen.has(k) && gesehen.add(k))
    .map((k) => zeilen[k] as string)
    .slice(0, 4);
};

/** Die drei Depots mit eigenem Text im Check. */
export type DepotKurz = "fl" | "sb" | "tp";
type DepotEintrag = {
  anbieter: Anbieter;
  karte: BrokerKarte;
  pflicht?: string;
  titel: string;
  ueberschrift: string;
  kurz: Anbieter["kurz"];
  /** Mit Partnerlink (/out/…) oder ohne: dann führt der Knopf als normaler Link auf die Website. */
  partner: boolean;
};
const DEPOT_KARTE: Record<DepotKurz, Omit<DepotEintrag, "kurz" | "partner">> = {
  fl: { anbieter: A_FLATEX, karte: FLATEX, pflicht: FLATEX_PFLICHT, titel: "Depot mit der größten Halal-Auswahl", ueberschrift: "Dein Ergebnis: ein Halal-Depot bei flatex" },
  sb: { anbieter: A_SB, karte: SB, titel: "Depot ohne Depotgebühr", ueberschrift: "Dein Ergebnis: ein günstiges Halal-Depot bei Smartbroker+" },
  tp: { anbieter: A_TP, karte: TP, titel: "Viele Halal-Anlagen ohne Depotgebühr", ueberschrift: "Dein Ergebnis: ein Halal-Depot bei Traders Place" },
};

/**
 * Variante A (Elias, 07.12.2026, Regel 20: „Provision kauft keinen Platz“): Die Depots des Checks sind die ersten der Formel-Reihenfolge des
 * Depot-Vergleichs (`werteAus` ohne Wünsche, dieselbe Reihenfolge wie /vergleich/depot), mit oder ohne Partnerlink. Der Partnerlink ist kein Filter.
 * Ein Depot ohne Partnerlink bekommt einen normalen Link zur Website (`normalerLink`), kein /out/, keinen Stern.
 */
const DEPOT_POOL = 7;
const KURZ_JE_OUT: Record<string, Anbieter["kurz"]> = { flatex: "fl", smartbroker: "sb", "traders-place": "tp", "s-broker": "sd", scalable: "sc" };

const formelDepots = (): string[] =>
  werteAus(depotAnzeige, "depot", DEPOT_FINANZ_MAX, { wuensche: [], gewichte: [] })
    .passt.filter((t) => !t.kredit)
    .map((t) => t.anbieter.id);

/** Der Eintrag zu einem Depot der Formel-Reihenfolge; die drei bekannten behalten ihre Texte, jedes andere bekommt neutrale Texte ohne eigenes Halal-Urteil. */
const depotEintrag = (id: string): DepotEintrag | null => {
  const roh = depotAnzeige.find((x) => x.id === id);
  if (!roh) return null;
  const out = roh.link?.match(/^\/out\/([^/?]+)/)?.[1] ?? "";
  const bekannt = (Object.keys(DEPOT_KARTE) as DepotKurz[]).find((k) => DEPOT_KARTE[k].karte.id === id);
  if (bekannt) return { ...DEPOT_KARTE[bekannt], kurz: bekannt, partner: Boolean(out) };
  const karte = BROKER_KARTEN.find((k) => k.id === id) ?? baueBrokerKarte(id, out, "weitere", BROKER_SRC.vergleich);
  const kurz = out ? (KURZ_JE_OUT[out] ?? "pt") : "nl";
  return {
    kurz,
    partner: Boolean(out),
    karte,
    anbieter: { kurz, out, name: karte.name, domain: karte.domain, produkt: "Depot" },
    titel: "Depot aus meinem Vergleich",
    ueberschrift: `Dein Ergebnis: ein Depot bei ${karte.name}`,
  };
};

/** Zum Wunsch „Worin willst du investieren?“: Gold verlangt Edelmetalle, ETFs verlangen Halal-ETFs im Vergleich; sonst kein Filter. */
const passtZurAnlage = (k: BrokerKarte, a: Antworten): boolean =>
  a.anlage === "gold" ? anteilVon(k.gold) > 0 : a.anlage === "etf" ? anteilVon(k.etfs) > 0 : true;

/**
 * Das Paar des Checks: aus den ersten sieben Depots der Formel-Reihenfolge diejenigen, die zu den Angaben passen („Worin willst du investieren?“,
 * Depot mit allen Werten), nach der Passung zu den eigenen Antworten (Anlage, halal, Kosten oder Mix); bei gleicher Passung gilt die Reihenfolge der Formel.
 * Der Partnerlink geht nirgends ein.
 */
export const depotPaar = (a: Antworten): [DepotEintrag, DepotEintrag] => {
  const alle = formelDepots()
    .slice(0, DEPOT_POOL)
    .map((id, i) => ({ e: depotEintrag(id), i }))
    .filter((x): x is { e: DepotEintrag; i: number } => x.e !== null && passungRechenbar(werteVonKarte(x.e.karte)));
  const passend = alle.filter((x) => passtZurAnlage(x.e.karte, a));
  // Betrag (nur Fassung b) und „schon ein Depot“ ändern die Zahl, aber nie das Depot (Elias RN7, RN9-03): die Wahl rechnet ohne beide.
  const fuerWahl: Antworten = { ...a, betrag: undefined, hatDepot: undefined };
  const pool = (passend.length >= 2 ? passend : alle).map((x) => ({ ...x, p: passungProzent(x.e.karte, fuerWahl) }));
  pool.sort((x, y) => y.p - x.p || x.i - y.i);
  return [pool[0].e, pool[1].e];
};

const depotTeil = (d: DepotEintrag, a: Antworten) => {
  const und = a.anlage && ANLAGE_SATZ[a.anlage] ? ` und ${ANLAGE_SATZ[a.anlage]}` : "";
  const k = d;
  // Elias 22.11. (L6-Gold): bei Gold eigene Wichtig-Antworten (Nur Gold, mehrere Edelmetalle, niedrige Kosten), also eigene Sätze.
  if (a.anlage === "gold") {
    const goldSatz =
      a.praef === "mix"
        ? `Du willst nur Gold, zertifiziert und günstig. ${k.anbieter.name} verbindet beides.`
        : a.praef === "kosten"
          ? `Du willst Gold zu möglichst niedrigen Kosten. Dafür passt ${k.anbieter.name}.`
          : `Du willst mehrere Edelmetalle wie Gold und Silber. ${k.anbieter.name} hat in meinem Vergleich ${k.karte.gold} Edelmetalle.`;
    return { ...k, satz: goldSatz };
  }
  const satz =
    a.praef === "mix"
      ? `Du willst viele Halal-Anlagen bei niedrigen Kosten${und}. ${k.anbieter.name} verbindet beides.`
      : a.praef === "kosten"
        ? `Du willst möglichst niedrige Kosten${und}. Dafür passt ${k.anbieter.name}.`
        : `Du willst möglichst viele Halal-Anlagen${und}. ${k.anbieter.name} hat in meinem Vergleich ${k.karte.etfs} Halal-ETFs und Fonds.`;
  return { ...k, satz };
};

// ---------------------------------------------------------------------------
// Passung in Prozent (Elias RN8-03: „zu so und so viel Prozent passt es zu dir“, Learning 33: nie eine feste Zahl)

/**
 * Wie die Passung gerechnet wird. Jedes Depot bekommt je Merkmal einen Anteil von 0 bis 1 aus den Vergleichsdaten
 * (brokerFreebie.ts, Depot-Vergleich), jedes Merkmal hat ein Gewicht, das aus den Antworten folgt:
 *  - Halal-Anlagen: Anteil Halal-ETFs und Fonds, Edelmetalle und Sukuk (je x von y). Aufteilung 60/20/20; bei „ETFs“ 80/10/10
 *    (der ETF-Anteil zählt), bei „Gold und Silber“ 20/70/10 (der Edelmetall-Anteil zählt).
 *  - Kosten (RN17, Elias RN16-43: „89 und 95 macht wenig Sinn … Smart Broker ist ja da deutlich besser“): Depotgebühr (0 € ist voll),
 *    Ordergebühr im Verhältnis zur Monatsrate (10 % und mehr ist null) und, neu, Kosten je ETF-Sparplan-Rate aus dem Vergleich
 *    (etfSparplanKosten: 0 € voll, Prozent je Rate 1 % und mehr null, ein Eurobetrag im Verhältnis zur Rate, 2 % und mehr null).
 *    Aufteilung Gebühr/Order/Sparplan 10/60/30; bei „ETFs“ 10/50/40, bei „Einzelne Aktien“ 10/80/10.
 *    Fehlen die Sparplan-Kosten im Vergleich, teilen sich Gebühr und Order den Anteil wie vorher (40/60, Aktien 20/80).
 *    Die Monatsrate ist die Mitte der Antwort (unter 50 € gleich 25 €, 50 bis 200 € gleich 125 €, über 200 € gleich 300 €),
 *    ohne Antwort (Fassung a) 100 €.
 *  - Sparplan: ab 1 € ist voll, jeder Euro mehr kostet 1/24; kein Sparplan ist null.
 *  - Ohne Zinsen: voll, wenn der Vergleich beim Depot kein Guthabenzins zeigt (gut), halb bei abschaltbar (teils).
 * Gewichte: „Was ist dir wichtiger?“ Halal 45 und Kosten 20 (umgekehrt bei Kosten). Sparplan 15 bei „Nein, noch nicht“, bei
 * „Ja“ (schon ein Depot) 5. Ohne Zinsen 10. „Worin willst du investieren?“ legt 10 dazu: bei ETFs und Gold auf Halal, bei
 * Einzelnen Aktien auf Kosten.
 * Passung = Summe der Gewicht mal Anteil, geteilt durch die Summe der Gewichte, gerundet, höchstens 98.
 */
export const PASSUNG_MAX = 98;

const anteilVon = (s: string | null): number => {
  const m = s?.match(/(\d+)\s+von\s+(\d+)/);
  return m ? Number(m[1]) / Number(m[2]) : 0;
};
const ersterEuro = (s: string | null): number => {
  const m = s?.match(/(\d+(?:[.,]\d+)?)\s?€/);
  return m ? Number(m[1].replace(",", ".")) : 0;
};
const MONATSRATE: Record<Betrag, number> = { unter50: 25, "50bis200": 125, ueber200: 300 };

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

/** Anteil 0 bis 1 aus den Kosten je ETF-Sparplan-Rate: „0 €“ voll, „1,5%“ je Rate (1 % und mehr null), „1,50 €“ im Verhältnis zur Rate (2 % und mehr null); ohne Wert null. */
const sparplanKostenAnteil = (v: string | null | undefined, rate: number): number | null => {
  if (!v) return null;
  const pz = v.match(/(\d+(?:[.,]\d+)?)\s?%/);
  if (pz) return 1 - clamp01(Number(pz[1].replace(",", ".")) / 1);
  if (!/€/.test(v)) return null;
  return 1 - clamp01(ersterEuro(v) / rate / 0.02);
};

/** Werte einer Brokerkarte in der Form der Depotsuche, damit beide Depots gleich gerechnet werden. */
const werteVonKarte = (k: BrokerKarte): DepotWerte => ({
  etfs: k.etfs,
  gold: k.gold,
  sukuk: k.sukuk,
  depotgebuehr: k.depotgebuehr,
  order: k.order,
  sparplanAb: k.sparplanAb,
  sparplanKosten: k.sparplanKosten,
  zinsfrei: k.zinsfrei ? "gut" : "schlecht",
});

/** Hat ein Depot alle Werte, die die Passung braucht? Sonst wird für es keine Zahl gezeigt. */
export const passungRechenbar = (w: DepotWerte | null): w is DepotWerte =>
  Boolean(w && w.etfs && w.gold && w.sukuk && w.depotgebuehr && w.order && w.sparplanAb && w.zinsfrei);

export const passungAusWerten = (w: DepotWerte, a: Antworten): number => {
  const an = a.anlage;
  const [pEtf, pGold, pSukuk] = an === "etf" ? [0.8, 0.1, 0.1] : an === "gold" ? [0.2, 0.7, 0.1] : [0.6, 0.2, 0.2];
  const halal = pEtf * anteilVon(w.etfs) + pGold * anteilVon(w.gold) + pSukuk * anteilVon(w.sukuk);
  const rate = a.betrag ? MONATSRATE[a.betrag] : 100;
  // Prozentuale Depotgebühr („0,2%“) zählt wie eine hohe Gebühr.
  const gebuehrProzent = /%/.test(w.depotgebuehr ?? "") && !/^0\s?€/.test(w.depotgebuehr ?? "");
  const order = 1 - clamp01(ersterEuro(w.order) / rate / 0.1);
  const gebuehr = gebuehrProzent ? 0 : 1 - clamp01(ersterEuro(w.depotgebuehr) / 5);
  const spar = sparplanKostenAnteil(w.sparplanKosten, rate);
  let kosten: number;
  if (spar === null) {
    const [pGeb, pOrder] = an === "aktien" ? [0.2, 0.8] : [0.4, 0.6];
    kosten = pGeb * gebuehr + pOrder * order;
  } else {
    const [pGeb, pOrder, pSpar] = an === "etf" ? [0.1, 0.5, 0.4] : an === "aktien" ? [0.1, 0.8, 0.1] : [0.1, 0.6, 0.3];
    kosten = pGeb * gebuehr + pOrder * order + pSpar * spar;
  }
  const sparplan = w.sparplanAb === "kein Sparplan" ? 0 : clamp01(1 - (ersterEuro(w.sparplanAb) - 1) / 24);
  const zinsfrei = w.zinsfrei === "gut" ? 1 : w.zinsfrei === "teils" ? 0.5 : 0;

  // Mix aus beiden (RN16-06): Halal und Kosten gleich schwer.
  let wHalal = a.praef === "halal" ? 45 : a.praef === "kosten" ? 20 : a.praef === "mix" ? 30 : 40;
  let wKosten = a.praef === "kosten" ? 45 : a.praef === "mix" ? 30 : 20;
  let wSparplan = a.hatDepot === "ja" ? 5 : 15;
  let wZinsfrei = 10;
  if (an === "etf" || an === "gold") wHalal += 10;
  if (an === "aktien") wKosten += 10;
  const summe = wHalal + wKosten + wSparplan + wZinsfrei;
  const punkte = wHalal * halal + wKosten * kosten + wSparplan * sparplan + wZinsfrei * zinsfrei;
  return Math.min(PASSUNG_MAX, Math.round((100 * punkte) / summe));
};

export const passungProzent = (karte: BrokerKarte, a: Antworten): number => passungAusWerten(werteVonKarte(karte), a);

/** Zeilen der Depot-Liste „<heute> und <Match> im Vergleich“, alle aus dem Depot-Vergleich. */
const ZINS_TEXT: Record<"gut" | "teils" | "schlecht", string> = {
  gut: "ohne Zinsen",
  teils: "Zinsen abschaltbar",
  schlecht: "Zinsen nicht abschaltbar",
};
const depotZeilen = (w: DepotWerte | null, passung: number | null): Zeile[] => {
  const v = (x: string | null | undefined) => x ?? KEIN_WERT;
  return [
    { label: "Passt zu deinen Antworten", wert: passung === null ? KEIN_WERT : `${passung} %` },
    { label: "Halal-ETFs und Fonds", wert: v(w?.etfs) },
    { label: "Gold und Silber", wert: v(w?.gold) },
    { label: "Sukuk", wert: v(w?.sukuk) },
    { label: "Depotgebühr", wert: v(w?.depotgebuehr) },
    { label: "Order", wert: v(w?.order) },
    { label: "Sparplan ab", wert: v(w?.sparplanAb) },
    { label: "Guthaben", wert: w?.zinsfrei ? ZINS_TEXT[w.zinsfrei] : KEIN_WERT },
  ];
};

/**
 * Depot-Vergleich auf dem Niveau des Konto-Vergleichs (RN17, Elias RN16-43: „Depot-Vergleich wenn man schon ein Depot hat, ist noch nicht
 * auf dem Level wie der Girokonto-Vergleich … Mit den Haken und sowas“). Oben „Passt zu deinen Antworten“ mit Haken bei der höheren Zahl,
 * darunter immer drei Punkte wie beim Konto (RN12-01 „Also immer 3 Punkte.“): erst, worin der Match belegt vorn liegt, in der Reihenfolge,
 * die zu den Antworten passt (Zinsen auf das Guthaben immer zuerst, dann was zur Anlage und zum Wichtigsten gehört), dann offene Werte
 * („–“), dann Gleiches mit zwei Haken, Vorteile des heutigen Depots ganz zuletzt. Jeder Wert aus dem Depot-Vergleich, nie geraten.
 */
type DepotPunkt = { label: string; text: (w: DepotWerte) => string | null; anteil: (w: DepotWerte) => number | null };
const DEPOT_PUNKTE: Record<"zins" | "etfs" | "gold" | "sukuk" | "sparKosten" | "order" | "gebuehr" | "sparAb", DepotPunkt> = {
  zins: {
    label: "Zinsen auf Guthaben",
    text: (w) => (w.zinsfrei === "gut" ? "keine Zinsen" : w.zinsfrei === "teils" ? "Zinsen, abschaltbar" : w.zinsfrei === "schlecht" ? "Zinsen" : null),
    anteil: (w) => (w.zinsfrei ? ampelAnteil(w.zinsfrei) : null),
  },
  etfs: { label: "Halal-ETFs und Fonds", text: (w) => w.etfs, anteil: (w) => (w.etfs ? anteilVon(w.etfs) : null) },
  gold: { label: "Gold und Silber", text: (w) => w.gold, anteil: (w) => (w.gold ? anteilVon(w.gold) : null) },
  sukuk: { label: "Sukuk", text: (w) => w.sukuk, anteil: (w) => (w.sukuk ? anteilVon(w.sukuk) : null) },
  sparKosten: {
    label: "Kosten je Sparplan-Rate",
    text: (w) => (w.sparplanKosten ? w.sparplanKosten.replace(/(\d)\s?%/, "$1 %") : null),
    anteil: (w) => sparplanKostenAnteil(w.sparplanKosten, 100),
  },
  // Ein kurzer Wert je Seite, damit am Handy nichts umbricht (wie Kontoführung, RN14): „1 €, ab 500 €: 0 €“ wird „1 €“, „ab 4,90 €“ bleibt.
  order: { label: "Order", text: (w) => (w.order ? w.order.match(/^(ab\s)?\d+(?:,\d+)?\s?€/)?.[0] ?? w.order : null), anteil: (w) => (w.order ? -ersterEuro(w.order) : null) },
  gebuehr: {
    label: "Depotgebühr",
    text: (w) => w.depotgebuehr,
    anteil: (w) => (w.depotgebuehr ? (/%/.test(w.depotgebuehr) && !/^0\s?€/.test(w.depotgebuehr) ? -1000 : -ersterEuro(w.depotgebuehr)) : null),
  },
  sparAb: {
    label: "Sparplan ab",
    text: (w) => w.sparplanAb,
    anteil: (w) => (w.sparplanAb === "kein Sparplan" ? -1000 : w.sparplanAb ? -ersterEuro(w.sparplanAb) : null),
  },
};
type DepotPunktId = keyof typeof DEPOT_PUNKTE;

/** Reihenfolge der Punkte aus den Antworten: Zinsen immer zuerst, dann die Anlage, dann das Wichtigste. */
const depotPunktReihe = (a: Antworten): DepotPunktId[] => {
  const anlage: DepotPunktId[] = a.anlage === "etf" ? ["sparKosten", "etfs"] : a.anlage === "aktien" ? ["order"] : a.anlage === "gold" ? ["gold"] : [];
  const praef: DepotPunktId[] = a.praef === "kosten" ? ["order", "sparKosten", "gebuehr"] : a.praef === "halal" ? ["etfs", "gold", "sukuk"] : ["etfs", "sparKosten", "order"];
  const alle: DepotPunktId[] = ["zins", ...anlage, ...praef, "sparKosten", "order", "etfs", "gebuehr", "gold", "sukuk", "sparAb"];
  return alle.filter((id, n) => alle.indexOf(id) === n);
};

const depotVergleich = (
  heute: DepotWerte | null,
  heutePassung: number | null,
  match: DepotWerte,
  passung: number,
  a: Antworten,
  vorn: DepotPunktId[] = [],
): VergleichZeile[] => {
  const kopf: VergleichZeile = {
    label: "Passt zu deinen Antworten",
    links: { text: heutePassung === null ? KEIN_WERT : `${heutePassung} %`, ...(heutePassung !== null && heutePassung >= passung ? { ja: true } : {}) },
    rechts: { text: `${passung} %`, ...(heutePassung === null || passung >= heutePassung ? { ja: true } : {}) },
  };
  const rang: { z: VergleichZeile; r: number; n: number; id: DepotPunktId }[] = [];
  depotPunktReihe(a).forEach((id, n) => {
    const p = DEPOT_PUNKTE[id];
    const rt = p.text(match);
    const ra = p.anteil(match);
    if (rt === null || ra === null) return;
    const lt = heute ? p.text(heute) : null;
    const la = heute ? p.anteil(heute) : null;
    if (lt === null || la === null) {
      rang.push({ z: { label: p.label, links: { text: KEIN_WERT }, rechts: { text: rt, ja: true } }, r: 1, n, id });
      return;
    }
    // Zinsen, die beide nicht haben, stehen nicht als Zeile (wie beim Konto, RN13-01: Gemeinsames halal nie als Zeile).
    if (la === ra && id === "zins") return;
    const r = ra > la ? 0 : ra === la ? 2 : 3;
    rang.push({
      z: {
        label: p.label,
        links: { text: lt, ...(r === 0 ? { nein: true } : { ja: true }) },
        rechts: { text: rt, ...(r === 3 ? { nein: true } : { ja: true }) },
      },
      r,
      n,
      id,
    });
  });
  // RN18-05: beim Bleiben stehen Halal-ETFs und Order immer vorn, damit beides zugleich zu sehen ist.
  const v = (id: DepotPunktId) => (vorn.includes(id) ? vorn.indexOf(id) - vorn.length : 0);
  const drei = rang.sort((x, y) => v(x.id) - v(y.id) || x.r - y.r || x.n - y.n).slice(0, 3).map((x) => x.z);
  return [kopf, ...drei];
};

/** Das zweite Depot aus depotPaar, gerechnet mit denselben Antworten. Fehlt, wenn es schon das heutige ist. */
const auchGutVon = (eintrag: DepotEintrag, a: Antworten, quelle: CheckQuelle, fassung: Fassung, zahl: Antworten = a): AuchGut | undefined => {
  const o = depotTeil(eintrag, a);
  const heute = a.depotHeute;
  if (heute?.kind === "depot" && heute.id === o.karte.id) return undefined;
  return {
    anbieter: o.anbieter,
    passung: passungProzent(o.karte, zahl),
    titel: o.titel,
    // Die Depotgebühr steht schon als Preis unten in der Karte, nicht noch einmal als Haken.
    vorteile: depotVorteile(o.karte, o.kurz, a.anlage)
      .filter((v) => v !== `${o.karte.depotgebuehr} Depotgebühr`)
      .slice(0, 3),
    preis: `${o.karte.depotgebuehr} Depotgebühr`,
    pflicht: o.pflicht,
    link: depotLink(o, quelle, fassung, "z"),
    partner: o.partner,
  };
};

const depotErgebnis = (a: Antworten, quelle: CheckQuelle, fassung: Fassung): DepotErgebnis => {
  const [oben, unten] = depotPaar(a);
  const d = depotTeil(oben, a);
  // Betrag und „schon ein Depot“ ändern die Zahl, nie das Depot (depotPaar). Läge das zweite Depot dadurch über der Empfehlung,
  // rechnen alle Zahlen des Ergebnisses ohne beide, wie die Wahl selbst (31.12.2026: S Broker 92 %, darunter flatex 93 %).
  const zahl: Antworten = passungProzent(unten.karte, a) > passungProzent(d.karte, a) ? { ...a, betrag: undefined, hatDepot: undefined } : a;
  const passung = passungProzent(d.karte, zahl);
  const heute = a.depotHeute;
  const schonDa = heute?.kind === "depot" && heute.id === d.karte.id;
  const basis = {
    art: "depot" as const,
    anbieter: d.anbieter,
    ueberschrift: d.ueberschrift,
    satz: d.satz,
    kartenTitel: d.titel,
    preis: `${d.karte.depotgebuehr} Depotgebühr`,
    vorteile: depotVorteile(d.karte, d.kurz, a.anlage),
    pflicht: d.pflicht,
    knopf: "Depot eröffnen",
    link: depotLink(d, quelle, fassung),
    partner: d.partner,
    passung,
    schonDa,
    auchGut: schonDa ? undefined : auchGutVon(unten, a, quelle, fassung, zahl),
  };
  if (!heute) return basis;
  if (schonDa) {
    return { ...basis, ueberschrift: `Dein Depot bei ${d.anbieter.name} passt schon`, satz: `Bei ${d.anbieter.name} bist du richtig.` };
  }
  if (heute.kind === "depot" && DEPOT_BLEIBEN.includes(heute.id)) return depotBleiben(heute, a, quelle, fassung, oben);
  const w = depotWerte(heute);
  const heutePassung = passungRechenbar(w) ? passungAusWerten(w, zahl) : null;
  return {
    ...basis,
    links: { name: heute.kind === "frei" ? heute.name || "Dein Depot" : heute.name, domain: heute.domain, zeilen: depotZeilen(w, heutePassung) },
    rechts: { name: d.anbieter.name, domain: d.anbieter.domain, zeilen: depotZeilen(werteVonKarte(d.karte), passung) },
    vergleichTitel: `${heute.kind === "frei" ? "Dein Depot" : heute.name} und ${d.anbieter.name} im Vergleich`,
    depotVergleich: depotVergleich(w, heutePassung, werteVonKarte(d.karte), passung, a),
  };
};
/**
 * RN18-05 (Elias: „Ja, wer dort schon ein Depot hat, kann bleiben. Außer bei flatex, weil das der einzige ist. Also ich würde flatex oft
 * anzeigen und sagen, hey, 12 von 12 Halal-Anlagen, vielleicht das im Vergleich setzen. Aber gleichzeitig auch die Ordergebühren beim
 * anderen hervorheben. Dann kann die Person selber entscheiden.“). Scalable rechnet im Check gleich gut oder besser als das
 * Match (RN17). Trading 212 steht seit Release 2 (08.12.2026) nicht mehr im Depot-Vergleich Deutschland (Elias SEO115-16: „dann bewerte ich die einfach gar nicht“)
 * und bekommt hier kein „passt schon“ mehr; wer dort ein Depot hat, wird wie bei jedem anderen Depot behandelt (Prüfung SEO116 S5). Dann steht oben „passt schon“ mit der Passung des eigenen Depots, darunter das Match (seit Variante A, Regel 20, aus Formel und Antworten statt fest flatex) mit der Order als Preis, im Vergleich
 * immer Halal-ETFs und Order vorn. Kein „Passt auch gut“.
 */
const DEPOT_BLEIBEN = ["scalable-capital-free-broker"];
const depotBleiben = (heute: DepotWahl, a: Antworten, quelle: CheckQuelle, fassung: Fassung, match: DepotEintrag): DepotErgebnis => {
  // Regel 20: Daneben steht das Match aus Formel und Antworten, nicht mehr fest flatex.
  const d = depotTeil(match, a);
  const passung = passungProzent(d.karte, a);
  const w = depotWerte(heute);
  const heutePassung = passungRechenbar(w) ? passungAusWerten(w, a) : null;
  return {
    art: "depot",
    anbieter: d.anbieter,
    ueberschrift: `Dein Depot bei ${heute.name} passt schon`,
    satz: `Du kannst bleiben. ${d.anbieter.name} hat ${d.karte.etfs} Halal-ETFs und Fonds aus meinem Vergleich, kostet aber ${d.karte.order} je Order. Entscheide selbst, was dir wichtiger ist.`,
    kartenTitel: d.titel,
    preis: `Order ${d.karte.order}`,
    vorteile: depotVorteile(d.karte, d.kurz, a.anlage),
    pflicht: d.pflicht,
    knopf: "Depot eröffnen",
    link: depotLink(d, quelle, fassung),
    partner: d.partner,
    passung: heutePassung ?? passung,
    schonDa: false,
    bleiben: true,
    links: { name: heute.name, domain: heute.domain, zeilen: depotZeilen(w, heutePassung) },
    rechts: { name: d.anbieter.name, domain: d.anbieter.domain, zeilen: depotZeilen(werteVonKarte(d.karte), passung) },
    vergleichTitel: `${heute.name} und ${d.anbieter.name} im Vergleich`,
    depotVergleich: depotVergleich(w, heutePassung, werteVonKarte(d.karte), passung, a, ["etfs", "order"]),
  };
};

/** Kennung am Knopf, nur Kleinbuchstaben und Ziffern (attribution.ts): fc, Quelle, Anbieter, am Ende die Fassung a oder b. Die Quelle (?quelle=) steckt nur hier, die Bank von heute nie. */
const QUELLE_KURZ: Record<CheckQuelle, string> = {
  aktienliste: "ak",
  // RN20: Freebie „Halal und boykottfrei“ (Video 26 boykottfreie Halal-Aktien).
  "boykottfreie-aktien": "bf",
  "halal-anlagen": "ha",
  boykottliste: "bo",
  homepage: "hp",
  kopf: "ko",
  menue: "me",
  quiz: "qz",
  "vertrags-ampel": "va",
  "auto-abo": "aa",
  "baraka-blocker": "bb",
  rizq: "rq",
  "gold-plan": "gp",
  "sukuk-plan": "sp",
  // RN17-20: ETF-Plan läuft über das Stichwort ETF in ManyChat und bekommt den großen Kasten.
  "etf-plan": "ep",
  "portfolio-plan": "pp",
  "broker-vergleich": "bv",
  // AG4: Link aus dem Halal Starter Guide (gd) und dem Halal Klartext Guide (kt).
  guide: "gd",
  klartext: "kt",
  // Der große Vergleich /check/vergleich.
  vergleich: "gv",
};
// VG21: „at“ steht für die Empfehlungen im Österreich-Match (src/data/landCheck.ts), ein Anbieter-Kürzel für alle; welcher Anbieter, sagt /out/<kurzname>.
export const CHECK_SRC = /^fc(ak|bf|ha|bo|hp|ko|me|qz|va|aa|bb|rq|gp|sp|ep|pp|bv|gd|kt|gv)(fl|sb|tp|sd|sc|pt|no|bb|at)[zx]?[ab]?$/;
export const checkSrc = (quelle: CheckQuelle, anbieter: Anbieter, fassung: Fassung = "a", zusatz?: "z" | "x"): string =>
  `fc${QUELLE_KURZ[quelle]}${anbieter.kurz}${zusatz ?? ""}${fassung}`;
/** Kennung und Link im Österreich-Match: gleiche Form wie `checkSrc`, Anbieter-Kürzel „at“; der Kurzname ist ein Link aus der Österreich-Liste. */
export const checkSrcLand = (quelle: CheckQuelle, fassung: Fassung = "a", zusatz?: "z" | "x"): string =>
  `fc${QUELLE_KURZ[quelle]}at${zusatz ?? ""}${fassung}`;
export const outLinkLand = (kurzname: string, quelle: CheckQuelle, fassung: Fassung = "a", zusatz?: "z" | "x"): string =>
  `/out/${kurzname}?src=${checkSrcLand(quelle, fassung, zusatz)}`;
export const outLink = (quelle: CheckQuelle, anbieter: Anbieter, fassung: Fassung = "a", zusatz?: "z" | "x"): string =>
  `/out/${anbieter.out}?src=${checkSrc(quelle, anbieter, fassung, zusatz)}`;
/** Der Knopf eines Depots: mit Partnerlink der Weg über /out, ohne der normale Link zur Website des Anbieters (Regel 20), sonst der Depot-Vergleich. */
const depotLink = (d: { partner: boolean; anbieter: Anbieter }, quelle: CheckQuelle, fassung: Fassung, zusatz?: "z" | "x"): string =>
  d.partner ? outLink(quelle, d.anbieter, fassung, zusatz) : (normalerLink({ name: d.anbieter.name, domain: d.anbieter.domain })?.href ?? "/vergleich/depot");

export const ergebnisAus = (a: Antworten, quelle: CheckQuelle, fassung: Fassung = "a"): Ergebnis | null => {
  if (a.ziel === "geschaeft" || naechsteFrage(a, fassung) !== null) return null;
  return artVon(a) === "konto" ? kontoErgebnis(a, quelle, fassung) : depotErgebnis(a, quelle, fassung);
};
/** „Deine Antworten“ im Depot-Ergebnis: je gegebene Antwort ein kurzes Häkchen. */
export const antwortZeilen = (a: Antworten): string[] => {
  const z: string[] = [];
  if (a.ziel) z.push({ konto: "Neues Girokonto", invest: "Depot zum Investieren", geschaeft: "Geschäftskonto", unsicher: "Noch unsicher", beides: "Konto und Depot" }[a.ziel]);
  if (a.zahlung) z.push({ karte: "Fast nur mit Karte", "karte-bar": "Karte und Bargeld", bar: "Viel Bargeld" }[a.zahlung]);
  if (a.hatDepot) z.push(a.hatDepot === "ja" ? "Schon ein Depot" : "Noch kein Depot");
  if (a.depotHeute) z.push(`Depot bei ${a.depotHeute.name}`);
  if (a.anlage) z.push(ANLAGE_TEXT[a.anlage]);
  if (a.praef)
    z.push(
      a.anlage === "gold"
        ? { halal: "Mehrere Edelmetalle", kosten: "Niedrige Kosten", mix: "Nur Gold" }[a.praef]
        : { halal: "Viele Halal-Anlagen", kosten: "Niedrige Kosten", mix: "Halal-Anlagen und Kosten" }[a.praef],
    );
  if (a.betrag) z.push({ unter50: "Unter 50 € im Monat", "50bis200": "50 bis 200 € im Monat", ueber200: "Über 200 € im Monat" }[a.betrag]);
  return z;
};

export const WERBEHINWEIS =
  "*Werbelink: Wenn du über diesen Link eröffnest, bekomme ich eine Provision. Für dich ändert sich nichts. Keine Anlageberatung.";

/** Link zum Check aus einer Stelle ohne eigene Art (Startseite, Menü): /check?quelle=… */
export const checkLink = (quelle: CheckQuelle) => `/check?quelle=${quelle}`;

/**
 * Freebie-Kasten (RN10-07): überall dieselbe erste Frage „Was suchst du gerade?“, die Antwort steckt in der Adresse, der Chat geht bei
 * Frage 2 weiter: /check?quelle=…&start=2&a1=konto|invest|unsicher. Der erste Parameter `art` bleibt für alte Aufrufer und wird nicht
 * mehr in die Adresse geschrieben.
 */
export const checkEinstiegLink = (quelle: CheckQuelle, wert: string): string => `/check?quelle=${quelle}&start=2&a1=${wert}`;

const ZIEL_WERTE = ["konto", "invest", "geschaeft", "unsicher", "beides"] as const;
const ZAHLUNG_WERTE = ["karte", "karte-bar", "bar"] as const;

/**
 * Gültige erste Antwort aus der Adresse (?a1=), sonst nichts. Neu: ein Wert von „Was suchst du gerade?“ (konto, invest, unsicher).
 * Alte Adressen laufen weiter: bei ?art=konto eine Zahlungsart (karte, karte-bar, bar) wie früher, bei ?art=depot oder ohne art die
 * alte Erfahrung (keine, erste gleich „Nein, noch nicht“, depot gleich „Ja“) als Depot zum Investieren mit der Antwort auf „Hast du schon ein Depot?“.
 */
export const ersteAntwortAus = (art: Art | undefined, wert: string | null): Antworten => {
  if (!wert) return {};
  if ((ZIEL_WERTE as readonly string[]).includes(wert)) return { ziel: wert as Ziel };
  if (art !== "depot" && (ZAHLUNG_WERTE as readonly string[]).includes(wert)) return { art: "konto", zahlung: wert as Zahlung };
  if (art !== "konto" && (wert === "keine" || wert === "erste" || wert === "depot")) return { ziel: "invest", hatDepot: wert === "depot" ? "ja" : "nein" };
  return {};
};

/** Messgruppe der Bank von heute fürs Ereignis: nie der freie Text. */
export const bankGruppeFuerMessung = (a: Antworten): string => a.bank?.gruppe ?? "";

// ---------------------------------------------------------------------------
// RN11: Ladescreen-Texte je Weg und das Problem des alten Kontos oder Depots (Wischkarte 2 der Fassung B)

/** Texte des Ladescreens (CheckLaden.tsx). Genau vier Zeilen, die dritte zählt {n} von {max}. */
/** Zahl der Depots im Depot-Vergleich Deutschland, aus den Daten (nie von Hand). */
export const DEPOTS_VERGLICHEN = depotAnzeige.length;

export type LadenTexte = { oben: string; titel: string; schritte: [string, string, string, string]; zaehlerMax: number };

const LADEN_ANLAGE: Record<Anlage, string> = {
  etf: "Halal-ETFs und Fonds je Depot zählen",
  aktien: "Ordergebühren für einzelne Aktien prüfen",
  gold: "Gold und Silber je Depot prüfen",
  offen: "ETFs, Gold und Sukuk je Depot zählen",
};

/**
 * Elias RN9-01: „passender Ersatz für Sparkasse wird gesucht“; RN9-02: personalisiert, Trommelwirbel, kostet sichtbar Zeit.
 * Die Zeilen nennen nur, worauf die Empfehlung wirklich beruht (Zahlungsart, Halal oder Kosten, gewählte Anlage), der Zähler läuft
 * bis zur Zahl der getesteten Konten (54) oder Depots (35).
 * `schonDa` (Entwurf e2): Wer schon beim Ergebnis ist, für den wird kein Ersatz gesucht, sondern verglichen, wie bei RN18-05.
 */
export const ladenTexte = (a: Antworten, schonDa = false): LadenTexte => {
  if (artVon(a) === "konto") {
    const b = a.bank;
    const titel = b && b.kind !== "keine" && b.name ? schonDa ? `${b.name} wird mit ${KONTEN_GETESTET} Girokonten verglichen` : `Passender Ersatz für ${b.name} wird gesucht` : "Dein passendes Girokonto wird gesucht";
    return {
      oben: "Danke für deine Antworten!",
      titel,
      schritte: [
        "Konten ohne Zinsen auf dein Guthaben filtern",
        a.zahlung === "bar" ? "Banken mit Filiale prüfen" : "Kartenzahlung und Kosten prüfen",
        "{n} von {max} Girokonten verglichen",
        "Dein Ergebnis berechnen",
      ],
      zaehlerMax: KONTEN_GETESTET,
    };
  }
  const h = a.depotHeute;
  return {
    oben: "Danke für deine Antworten!",
    // RN18-05: Scalable darf bleiben, dort wird nichts ersetzt, sondern verglichen. Die Zahl der Depots kommt aus dem Depot-Vergleich (Prüfung SEO116 S5).
    titel:
      h && h.name
        ? schonDa || (h.kind === "depot" && DEPOT_BLEIBEN.includes(h.id))
          ? `${h.name} wird mit ${DEPOTS_VERGLICHEN} Depots verglichen`
          : `Passender Ersatz für ${h.name} wird gesucht`
        : "Dein passendes Halal-Depot wird gesucht",
    schritte: [
      a.anlage === "gold" && a.praef !== "kosten"
        ? a.praef === "mix"
          ? "Halal-Depots nach zertifiziertem Gold und Kosten sortieren"
          : "Halal-Depots nach Edelmetallen sortieren"
        : a.praef === "kosten"
        ? "Halal-Depots nach Kosten sortieren"
        : a.praef === "mix"
          ? "Halal-Depots nach Halal-Anlagen und Kosten sortieren"
          : "Halal-Depots nach Halal-Anlagen sortieren",
      a.anlage ? LADEN_ANLAGE[a.anlage] : "Sparpläne und Gebühren prüfen",
      "{n} von {max} Depots verglichen",
      "Dein Ergebnis berechnen",
    ],
    zaehlerMax: DEPOTS_VERGLICHEN,
  };
};

/** Wischkarte „Dein altes Konto hatte dieses Problem“: nur belegte Werte; ohne Wert eine ehrliche Zeile, ohne Problem keine Karte. */
export type Problem = { titel: string; zeilen: string[]; satz?: string };

const istNullEuro = (w: string) => /^(ab\s)?0(,00)?\s?€$/.test(w.replace(/ /g, " ").trim());

export const problemVon = (e: Ergebnis, a: Antworten): Problem | null => {
  if (e.schonDa || !e.links) return null;
  if (e.art === "konto") {
    const b = a.bank;
    const bei = b?.kind === "bank" && b.dativ ? b.dativ : b?.kind === "frei" && b.name ? b.name : "deiner Bank";
    const preis = e.links.zeilen[0];
    if (!preis) return null;
    if (preis.wert === KEIN_PREIS) {
      return {
        titel: `Was kostet dich dein Konto bei ${bei}?`,
        zeilen: [],
        satz: `Die Kontoführung bei ${bei} steht in deinem Kontoauszug. Bei ${e.anbieter.name} sind es 0 € im Monat.`,
      };
    }
    if (istNullEuro(preis.wert)) return null;
    return {
      titel: `Dein Konto bei ${bei} hatte dieses Problem`,
      zeilen: [`Kontoführung ${preis.wert} im Monat`, ...(preis.zusatz ?? [])],
    };
  }
  // Depot: Zeilen in der Reihenfolge von depotZeilen; nur was beim alten Depot belegt schlechter ist als beim Match.
  const alt = e.links.zeilen;
  const neu = e.rechts?.zeilen ?? [];
  const wert = (z: Zeile[], label: string) => z.find((x) => x.label === label)?.wert ?? KEIN_WERT;
  const zeilen: string[] = [];
  for (const label of ["Halal-ETFs und Fonds", "Gold und Silber", "Sukuk"]) {
    const x = wert(alt, label);
    const y = wert(neu, label);
    if (x !== KEIN_WERT && y !== KEIN_WERT && anteilVon(x) < anteilVon(y)) zeilen.push(`${label}: nur ${x} (bei ${e.anbieter.name} ${y})`);
  }
  const zins = wert(alt, "Guthaben");
  if (zins === ZINS_TEXT.schlecht) zeilen.push("Zinsen auf dein Guthaben nicht abschaltbar");
  if (zins === ZINS_TEXT.teils) zeilen.push("Zinsen auf dein Guthaben musst du selbst abschalten");
  const geb = wert(alt, "Depotgebühr");
  if (geb !== KEIN_WERT && ersterEuro(geb) > ersterEuro(wert(neu, "Depotgebühr"))) zeilen.push(`Depotgebühr ${geb}`);
  const ord = wert(alt, "Order");
  if (ord !== KEIN_WERT && ersterEuro(ord) > ersterEuro(wert(neu, "Order"))) zeilen.push(`Order ${ord}`);
  if (zeilen.length === 0) return null;
  return { titel: `Dein Depot bei ${e.links.name} hatte dieses Problem`, zeilen: zeilen.slice(0, 4) };
};

// ---------------------------------------------------------------------------
// Fassung B (Elias RN11-02): kürzere Vorteile für die Match-Karte und die Zeilen der Karte „Vergleich“

/** „unter 30 oder ab 1.000 € Geldeingang“: die Bedingung ohne „im Monat, sonst …“, Werte aus girokontoBonus.ts; norisbank ohne Bedingung. */
const kontoBedingungKurz = (k: BonusKonto) =>
  k.ohneBedingung ? "ohne Bedingung, für jedes Alter" : `unter ${k.gratisUnter} oder ab ${euro(k.gratisAb)} Geldeingang`;

const kontoZuAnbieter = (e: KontoErgebnis): BonusKonto => (e.anbieter.kurz === "bb" ? BB : NORIS);

/** Höchstens drei kurze Vorteile für die Match-Karte (Konto: gekürzte belegte Felder, Depot: die ersten drei vorhandenen). */
export const kurzVorteile = (e: Ergebnis): string[] => {
  if (e.art === "depot") return e.vorteile.slice(0, 3);
  const k = kontoZuAnbieter(e);
  return [`0 € Kontoführung ${kontoBedingungKurz(k)}`, k.karte, `Bargeld ${k.bargeld.charAt(0).toLowerCase()}${k.bargeld.slice(1)}`];
};

// ---------------------------------------------------------------------------
// Ein, zwei Sätze unter „Dein Match: …“ (RN15, Elias RN15-01: „Du suchst ein Konto, welches flexibel und günstig ist. Du schreibst das, womit
// sie wirklich sich identifizieren können … ein, zwei Sachen, die aber auch wirklich zu deren beantworteten Fragen passen“). Nur das, was der
// Leser selbst angegeben hat (Bezahlweise, Bank von heute, beim Depot Anlage und Wichtigstes); „günstig“ deckt sich mit 0 € im Monat.

const KONTO_ZAHLUNG: Record<Zahlung, { sie: string; wunsch: string }> = {
  karte: { sie: "zahlst fast nur mit Karte", wunsch: "Du suchst ein Konto, das günstig und flexibel ist." },
  "karte-bar": { sie: "zahlst mit Karte und ab und zu bar", wunsch: "Du suchst ein Konto, bei dem beides günstig bleibt." },
  bar: { sie: "zahlst viel bar", wunsch: "Du suchst ein günstiges Konto mit Filiale." },
};
const PRAEF_WICHTIG: Record<Praef, string> = { halal: "viele Halal-Anlagen", kosten: "niedrige Kosten", mix: "viele Halal-Anlagen bei niedrigen Kosten" };
/** Bei Gold (Elias 22.11.): die Wichtig-Antworten Nur Gold, mehrere Edelmetalle, niedrige Kosten als ganzer Satz. */
const GOLD_WUNSCH: Record<Praef, string> = {
  mix: "Du willst nur Gold kaufen, zertifiziert und günstig.",
  halal: "Du willst mehrere Edelmetalle kaufen, Gold und Silber.",
  kosten: "Du willst Gold kaufen und legst Wert auf niedrige Kosten.",
};

/** Höchstens zwei kurze Sätze, in denen sich der Leser wiedererkennt; leer, wenn das Match schon sein Konto oder Depot ist. */
export const matchSatz = (e: Ergebnis, a: Antworten): string => {
  if (e.schonDa) return "";
  if (e.art === "depot" && e.bleiben) return e.satz;
  if (e.art === "konto") {
    const z = a.zahlung ? KONTO_ZAHLUNG[a.zahlung] : undefined;
    const bank = a.bank;
    const heute = bank?.kind === "keine" ? "Du hast noch kein Konto" : bank ? `Du hast dein Konto bei ${bank.dativ || bank.name}` : "";
    const erster = heute ? (z ? `${heute} und ${z.sie}.` : `${heute}.`) : z ? `Du ${z.sie}.` : "";
    return [erster, z?.wunsch ?? "Du suchst ein Konto, das günstig und flexibel ist."].filter(Boolean).join(" ");
  }
  const depot = a.depotHeute ? `Du hast dein Depot bei ${a.depotHeute.dativ || a.depotHeute.name || "einer anderen Bank"}.` : a.hatDepot === "nein" ? "Du hast noch kein Depot." : "";
  if (a.anlage === "gold" && a.praef) return [depot, GOLD_WUNSCH[a.praef]].filter(Boolean).join(" ");
  const wichtig = a.praef ? `legst Wert auf ${PRAEF_WICHTIG[a.praef]}` : "";
  const anlage = a.anlage && ANLAGE_SATZ[a.anlage] ? `willst ${ANLAGE_SATZ[a.anlage]}` : "";
  const wunsch = [anlage, wichtig].filter(Boolean).join(" und ");
  return [depot, wunsch ? `Du ${wunsch}.` : ""].filter(Boolean).join(" ");
};

/** Eine Seite einer Vergleichszeile: `ja` setzt ein Häkchen, `nein` ein rotes Kreuz, KEIN_WERT und KEIN_PREIS stehen leise. */
export type VergleichZelle = { text: string; ja?: boolean; nein?: boolean; klein?: string };
export type VergleichZeile = { label: string; links: VergleichZelle; rechts: VergleichZelle };

// ---------------------------------------------------------------------------
// Kontoführung als ein Wert je Seite mit Haken (RN14, Elias RN14-01: „Dass man es aber irgendwie nicht alles grün macht, sondern halt nur
// die Haken.“ „dieses ab 1000 Euro und so, das kann ein bisschen cleaner gemacht werden, einfach nur, dass es die Haken sind.“ Ersetzt die
// farbigen Mini-Punkte aus RN13-02). Wer besser ist, wird aus kontopreise.ts gerechnet (Einzelheiten bei kontofuehrungZeile).

type KostenTeile = { ab?: number; unter?: number; sonst: number; immer?: boolean };
const AB_RE = /ab ([\d.]+)\s?€ (?:Geld|Gehalts)eingang/;
const UNTER_RE = /unter (\d+)/;

const kostenTeile = (p: Kontopreis): KostenTeile | null => {
  if (p.aktiv > 0) return null;
  if (p.grundpreis === 0) return { sonst: 0, immer: true };
  if (!p.bedingung) return null;
  const ab = p.bedingung.match(AB_RE);
  const unter = p.bedingung.match(UNTER_RE);
  const rest = p.bedingung.replace(AB_RE, "").replace(UNTER_RE, "").replace(/\boder\b/g, "").replace(/[\s,]/g, "");
  if (rest !== "" || (!ab && !unter)) return null;
  return { ab: ab ? Number(ab[1].replace(/\./g, "")) : undefined, unter: unter ? Number(unter[1]) : undefined, sonst: p.grundpreis };
};

/** Kleiner ist besser; Rückgabe -1 links besser, 1 rechts besser, 0 gleich. */
const vergleiche = (l: number, r: number) => (l < r ? -1 : l > r ? 1 : 0);

/**
 * Eine Zeile, ein kurzer Wert je Seite, damit am Handy nichts umbricht (gemessen RN14 bei 390 px: „0 € ab 1.000 €“ brach in zwei Zeilen).
 *  - Heute kostenlos ab Geldeingang (oder immer kostenlos): Zeile „Kostenlos ab Geldeingang“, „1.000 €“ gegen „500 €“, Haken beim kleineren
 *    Betrag, bei gleichem Betrag beide; „immer“ schlägt jeden Betrag. Hat die heutige Bank einen zweiten Weg (comdirect „oder 3 Zahlungen mit
 *    Apple Pay“), kein Haken und kein Kreuz.
 *  - Heute kostet es auch bei 1.000 € Geldeingang (Regel „aktiv“ in kontopreise.ts): Zeile „Kontoführung“, „4,90 €“ mit Kreuz gegen „0 €“.
 *  - Kein belegter Preis heute: „steht in deinem Kontoauszug“ gegen „0 €“, ohne Haken und Kreuz.
 */
const kontofuehrungZeile = (e: KontoErgebnis, k: BonusKonto, fuehrung: Zeile | undefined): VergleichZeile => {
  const linksText = fuehrung?.wert ?? KEIN_PREIS;
  const p = e.heutePreis;
  const zeile = (label: string, links: string, rechts: string, sieger: number | null): VergleichZeile => ({
    label,
    links: { text: links, ...(sieger === null ? {} : sieger <= 0 ? { ja: true } : { nein: true }) },
    rechts: { text: rechts, ...(sieger === null ? {} : sieger >= 0 ? { ja: true } : { nein: true }) },
  });
  const AB_LABEL = "Kostenlos ab Geldeingang";
  if (!p || linksText === KEIN_PREIS) return zeile("Kontoführung", linksText, euro(0), null);
  if (p.aktiv > 0) return zeile("Kontoführung", linksText, euro(0), 1);
  const l = kostenTeile(p);
  // Rechte Seite ohne Bedingung (norisbank seit 01.12.2026): „immer“ wie links, ein Betrag von 0 € wäre missverständlich.
  const rechts = k.ohneBedingung ? "immer" : euro(k.gratisAb);
  if (l?.immer) return zeile(AB_LABEL, "immer", rechts, k.ohneBedingung ? 0 : -1);
  if (l?.ab !== undefined) return zeile(AB_LABEL, euro(l.ab), rechts, vergleiche(l.ab, k.gratisAb));
  const ab = p.bedingung?.match(AB_RE);
  if (ab) return zeile(AB_LABEL, euro(Number(ab[1].replace(/\./g, ""))), rechts, null);
  return zeile("Kontoführung", linksText.replace(/^ab /, ""), euro(0), null);
};

// ---------------------------------------------------------------------------
// Alltag-Unterschiede (RN14, Elias RN13-01 „machst du eher den Vergleich davon“): nur Werte aus dem Girokonto-Vergleich, in beide
// Richtungen ehrlich, auch rot bei der norisbank. Gleiche oder nicht lesbare Werte fallen weg.

const euroAus = (v: unknown): number | null => {
  if (typeof v !== "string") return null;
  const m = v.match(/(\d+(?:,\d+)?)\s?€/);
  return m ? Number(m[1].replace(",", ".")) : null;
};
const euroText = (n: number) => euro(n).replace(/\u00a0/g, " ");
const abhebenText = (v: unknown) => (typeof v === "string" && /unbegrenzt/i.test(v) ? "unbegrenzt" : `${String(v)} im Monat`);
/** „möglich“ ohne Preis (Hamburger Sparkasse im Girokonto-Vergleich): Eine Gebühr ist dort nicht belegt, also steht das Wort der Quelle ohne Wertung (T-006 B6). */
const ohnePreis = (v: unknown) => v === "möglich";
const einzahlenText = (v: unknown) => {
  if (ohnePreis(v)) return "möglich";
  const t = einzahlenAnteil(v);
  return t === 0 ? "nicht möglich" : t >= 0.8 ? "kostenlos" : "mit Gebühr";
};

/** „keine Girocard“ und „keine Debitkarte“ stehen so im Girokonto-Vergleich (Trade Republic, N26 …): Wer die Karte gar nicht hat, liegt hinter jedem Preis (Elias RN15-01: „es hat eine Karte, die Trade Republic nicht hat, die Girokarte“). */
const keineKarte = (v: unknown) => typeof v === "string" && /^keine/i.test(v);
const kartePreisAnteil = (v: unknown): number | null => {
  if (keineKarte(v)) return -1000;
  const n = euroAus(v);
  return n === null ? null : -n;
};
const karteText = (v: unknown) => (keineKarte(v) ? "keine" : euroText(euroAus(v) ?? 0));

type AlltagPunkt = { label: string; key: string; nurMitBar?: boolean; anteil: (v: unknown) => number | null; text: (v: unknown) => string };
const ALLTAG_PUNKTE: AlltagPunkt[] = [
  { label: "Girocard im Monat", key: "girocard", anteil: kartePreisAnteil, text: karteText },
  { label: "Debitkarte im Monat", key: "debitkarte", anteil: kartePreisAnteil, text: karteText },
  { label: "Kostenlos abheben", key: "abhebungen", anteil: (v) => (typeof v === "string" ? abhebenAnteil(v) : null), text: abhebenText },
  { label: "Bargeld einzahlen", key: "bargeldEinzahlen", nurMitBar: true, anteil: (v) => (typeof v === "string" ? einzahlenAnteil(v) : null), text: einzahlenText },
  { label: "Filialen", key: "filialen", nurMitBar: true, anteil: (v) => (v === true ? 1 : v === false ? 0 : null), text: (v) => (v ? "ja" : "keine") },
];

/**
 * Alltag-Zeilen in beide Richtungen. Bargeld einzahlen und Filialen zählen für alle, die bar zahlen. Wer fast nur mit Karte zahlt, bekommt sie
 * nur, wenn die Empfehlung dort vorn liegt, und nachrangig (RN15, Elias RN15-01: die norisbank soll immer besser dastehen, ohne Zeile „ja, ja“).
 */
const alltagZeilen = (e: KontoErgebnis, k: BonusKonto): { zeile: VergleichZeile; nachrangig: boolean }[] => {
  const heute = e.heuteBank ? bankRoh(e.heuteBank) : {};
  const match = produktRoh(k.id);
  const mitBar = e.zahlung !== "karte";
  const zeilen: { zeile: VergleichZeile; nachrangig: boolean }[] = [];
  for (const p of ALLTAG_PUNKTE) {
    const lv = heute[p.key];
    const rv = match[p.key];
    const la = p.anteil(lv);
    const ra = p.anteil(rv);
    if (la === null || ra === null || la === ra) continue;
    const lBesser = la > ra;
    const nachrangig = Boolean(p.nurMitBar) && !mitBar;
    if (nachrangig && lBesser) continue;
    // T-006 B6: Ohne belegten Preis steht kein Haken und kein Kreuz. Bei „Sparkasse“ setzt jedes Haus den Preis selbst.
    const offen = p.key === "bargeldEinzahlen" && ohnePreis(lv);
    const jeSparkasse = offen && e.heuteBank?.kind === "bank" && e.heuteBank.id === "grp-sparkasse";
    zeilen.push({
      zeile: {
        label: p.label,
        links: offen ? { text: jeSparkasse ? "je nach Sparkasse" : p.text(lv) } : { text: p.text(lv), ja: lBesser, nein: !lBesser },
        rechts: { text: p.text(rv), ja: !lBesser, nein: lBesser },
      },
      nachrangig,
    });
  }
  return zeilen;
};

/** Gibt es für eine Seite keinen belegten Wert, steht dort „–“, nie eine geratene Zahl oder ein Kreuz. */
export const vergleichZeilen = (e: Ergebnis): VergleichZeile[] => {
  const { links, rechts } = e;
  if (!links || !rechts) return [];
  const finde = (s: Spalte, label: string) => s.zeilen.find((z) => z.label === label);
  const text = (z: Zeile | undefined): VergleichZelle => ({ text: z?.wert ?? KEIN_WERT });

  // RN17 (Elias RN16-43): Haken und Kreuz wie beim Konto, gerechnet in depotVergleich (ersetzt „nur Unterschiede als Text“ aus RN11-04).
  if (e.art === "depot") return e.depotVergleich ?? [];

  // Konto: immer drei Punkte (Elias RN12-01 „Also immer 3 Punkte.“). Kontoführung steht immer, ein Wert je Seite mit Haken (RN14-01).
  // Dann, worin die heutige Bank bei Dispo und Zinsen belegt schlechter ist (RN11-04), dann Alltag-Unterschiede in beide Richtungen
  // (RN13-01, RN14-01 „es ist nicht schlimm, wenn auch mal ING einen besseren Punkt hat“), dann was beide sonst gemeinsam haben, dann
  // Offenes („–“). Was beide halal gemeinsam haben (kein Dispo, keine Zinsen), steht nicht als Zeile (RN13-01) und seit RN14-01 auch nicht
  // mehr als Satz darunter.
  const k = kontoZuAnbieter(e);
  const zeilen: VergleichZeile[] = [kontofuehrungZeile(e, k, finde(links, "Kontoführung im Monat"))];
  const h = e.heuteHalal;
  const m = produktWerte(k.id);
  const unterschied: VergleichZeile[] = [];
  const gemeinsam: VergleichZeile[] = [];
  const offen: VergleichZeile[] = [];
  for (const p of KONTO_PUNKTE) {
    const mw = m[p.key];
    if (!istGut(mw)) continue;
    const hw = h ? h[p.key] : null;
    if (hw === null || hw === undefined) offen.push({ label: p.label, links: { text: KEIN_WERT }, rechts: { text: p.gut, ja: true } });
    else if (istGut(hw)) {
      if (!p.halal) gemeinsam.push({ label: p.label, links: { text: p.gut, ja: true }, rechts: { text: p.gut, ja: true } });
    } else unterschied.push({ label: p.label, links: { text: p.schlecht(hw), nein: true }, rechts: { text: p.gut, ja: true } });
  }
  // RN15 (Elias RN15-01: „Norris Bank muss immer besser dastehen natürlich“, „ja, ja … das ist ja voll schlecht“): erst die Zeilen, in denen
  // die Empfehlung klar vorn liegt, dann offene (heute „–“), dann gleiche als Füller, Zeilen mit Vorteil für die heutige Bank ganz zuletzt
  // (nur wenn sonst keine drei Zeilen zusammenkommen). Gleicher Rang behält die Reihenfolge von oben (Kontoführung zuerst).
  // RN16 (Elias RN15-03: „immer wenn es einen Zinspunkt gibt, wird er direkt rot angestrichen … Erstmal C24, sagen wir mal Zinsen. Das ist
  // das allererste … Wenn dann Dispo ist sozusagen zweite Priorität“): Zinsen der heutigen Bank zuerst, dann Dispo, beide nur aus dem
  // Girokonto-Vergleich (jeder Wert dort mit Quelle beim Anbieter, Test „Zinsen und Dispo im Check nur mit Anbieter-Beleg“). Danach die
  // übrigen Zeilen wie in RN15 sortiert, zusammen immer drei.
  const zins = unterschied.filter((z) => z.label === LABEL_ZINSEN);
  const dispo = unterschied.filter((z) => z.label === LABEL_DISPO);
  const rest = unterschied.filter((z) => z.label !== LABEL_ZINSEN && z.label !== LABEL_DISPO);
  const alltag = alltagZeilen(e, k);
  const nachrangig = new Set(alltag.filter((a) => a.nachrangig).map((a) => a.zeile));
  const sortiert = [...zeilen, ...rest, ...alltag.map((a) => a.zeile), ...gemeinsam, ...offen]
    .map((z, n) => ({ z, n, r: vergleichRang(z) + (nachrangig.has(z) ? 0.5 : 0) }))
    .sort((x, y) => x.r - y.r || x.n - y.n)
    .map((x) => x.z);
  return [...zins, ...dispo, ...sortiert].slice(0, 3);
};

/**
 * RN16 (Elias RN15-03: „Und wenn beide halt gut sind da, dann muss man es irgendwie sagen, ey, N26 und Ding, beide halal nutzbar. Ne? Und
 * dann die drei Punkte“): steht über den drei Zeilen, nur wenn die heutige Bank und die Empfehlung im Girokonto-Vergleich beide belegt
 * ohne Zinsen und ohne Dispo sind. Ersetzt RN14-01 („kein Satz Beide“). Freie Eingaben und offene Werte: kein Satz.
 */
export const vergleichBeideHalal = (e: Ergebnis): string | null => {
  if (e.art !== "konto" || !e.links || !e.heuteHalal || !e.heuteBank || e.heuteBank.kind !== "bank") return null;
  const m = produktWerte(kontoZuAnbieter(e).id);
  const h = e.heuteHalal;
  if (h.zinsfrei !== "gut" || h.keinDispo !== "gut" || m.zinsfrei !== "gut" || m.keinDispo !== "gut") return null;
  return `${e.heuteBank.name} und ${e.anbieter.name}: beide halal nutzbar`;
};

/** 0 Empfehlung klar vorn (Häkchen gegen Kreuz; +0,5 für Bargeld-Zeilen bei Kartenzahlern), 1 offen (links ohne Wert oder ohne Wertung), 2 gleich (beide Häkchen), 3 heutige Bank vorn. */
const vergleichRang = (z: VergleichZeile): number => {
  if (z.rechts.nein || (z.links.ja && !z.rechts.ja)) return 3;
  if (z.links.ja && z.rechts.ja) return 2;
  if (z.rechts.ja && z.links.nein) return 0;
  return 1;
};

/** Die Punkte nach der Kontoführung, in dieser Reihenfolge (Spalten des Girokonto-Vergleichs). `halal`: gemeinsam nie als Zeile. */
type KontoPunkt = {
  key: "keinDispo" | "zinsfrei" | "karteOhneKredit" | "applePay" | "kontowechsel";
  label: string;
  gut: string;
  schlecht: (v: BankAmpel | boolean) => string;
  halal?: boolean;
};
const istGut = (v: BankAmpel | boolean | null | undefined) => v === "gut" || v === true;
// RN13-02: „Dispo an, mehr musst du gar nicht wissen. Kein Dispo.“ Kein grauer Zusatz mehr.
const LABEL_DISPO = "Dispo";
const LABEL_ZINSEN = "Zinsen auf Guthaben";
const KONTO_PUNKTE: KontoPunkt[] = [
  { key: "keinDispo", label: LABEL_DISPO, gut: "kein Dispo", schlecht: () => "Dispo an", halal: true },
  { key: "zinsfrei", label: LABEL_ZINSEN, gut: "keine Zinsen", schlecht: (v) => (v === "teils" ? "Zinsen, abschaltbar" : "Zinsen"), halal: true },
  { key: "karteOhneKredit", label: "Karte ohne Kredit", gut: "ja", schlecht: (v) => (v === "teils" ? "nicht immer" : "nein") },
  { key: "applePay", label: "Apple Pay oder Google Pay", gut: "ja", schlecht: () => "nein" },
  { key: "kontowechsel", label: "Kontowechsel-Service", gut: "ja", schlecht: () => "nein" },
];

/** Unter dem Konto-Vergleich (Elias RN11-04: „Also ich schreibe einfach in 10 Minuten.“). */
export const WECHSEL_ZEIT = "Wechsel in 10 Minuten";

/**
 * Karte „Alles wird für dich rübergezogen“ (Elias RN11-04), nur norisbank mit heutiger Bank. Beleg: norisbank Kontowechselhilfe,
 * https://www.norisbank.de/dam/norisbank/de/shared/pdf/nb_Kontowechselhilfe.pdf (gelesen 16.11.2026): „Bitte füllen Sie einfach die
 * beigefügte Ermächtigung aus“, die Bank veranlasst „die Übertragung von Daueraufträgen, Lastschrifteinzügen und regelmäßig
 * wiederkehrenden Überweisungseingängen auf Ihr neues Konto“, „kostenlose norisbank Kontowechselhilfe“. Bild: Seite 1 der Ermächtigung,
 * public/bilder/check/norisbank-kontowechsel.webp.
 */
export const UEBERZUG = {
  titel: "Alles wird für dich rübergezogen",
  satz: "Du füllst ein Formular aus. Die norisbank holt Daueraufträge, Lastschriften und dein Gehalt von deiner alten Bank, kostenlos.",
  bild: "/bilder/check/norisbank-kontowechsel.webp",
  alt: "Formular Kontowechselhilfe der norisbank",
};


/**
 * Karte „Einrichtung super easy“ (Elias RN12-03: „man könnte noch einen dritten Einrichtung super easy oder so und dann also immer
 * 3 Slides Minimum“), nur ohne heutiges Konto oder Depot (sonst stehen dort der Vergleich und beim Konto das Rüberziehen). Nur belegte Werte: App und Ident-App aus
 * brokerStart.ts (Store-Seiten geprüft 08.11.2026; hier abgeschrieben, damit der Check die schwere Datei nicht lädt, ein Test prüft
 * die Gleichheit), Steuer aus dem Depot-Vergleich (brokerVergleich.ts, Feld kapest).
 */
export const EINRICHTUNG_APP: Record<DepotKurz, { app: string; ident: string }> = {
  fl: { app: "flatex next", ident: "POSTIDENT" },
  sb: { app: "Smartbroker+", ident: "POSTIDENT" },
  // Traders Place: Ausweisen per eID in der eigenen App (brokerStart.ts, app.zweck „auch zum Ausweisen“, Elias' Aufnahme bei 3:12).
  tp: { app: "Traders Place", ident: "Traders Place" },
};
const VERGLEICH_ID: Record<DepotKurz, string> = { fl: "flatex-depot", sb: "smartbroker-plus-depot", tp: "traders-place-depot" };

export type Einrichtung = { titel: string; zeilen: string[] };
export const EINRICHTUNG_TITEL = "Einrichtung super easy";

export const einrichtungVon = (e: Ergebnis): Einrichtung | null => {
  if (e.schonDa || e.links) return null;
  if (e.art === "konto") {
    // Konto ohne Bank von heute: Eröffnung aus girokontoBonus.ts, Apple Pay und Dispo aus dem Girokonto-Vergleich.
    const k = kontoZuAnbieter(e);
    const w = produktWerte(k.id);
    return {
      titel: EINRICHTUNG_TITEL,
      zeilen: [
        `Eröffnung per ${k.ident}`,
        ...(w.applePay ? ["Bezahlen mit Apple Pay oder Google Pay"] : []),
        ...(w.keinDispo === "gut" ? ["Kein Dispo ab Eröffnung"] : []),
      ],
    };
  }
  // Nur für die drei Depots mit belegter Einrichtung (brokerStart.ts); jedes andere Depot der Formel (S Broker, Trading 212 …) zeigt die Karte nicht, nie eine fremde App.
  if (e.anbieter.kurz !== "fl" && e.anbieter.kurz !== "sb" && e.anbieter.kurz !== "tp") return null;
  const kurz: DepotKurz = e.anbieter.kurz;
  const { app, ident } = EINRICHTUNG_APP[kurz];
  const kapest = (brokerVergleich.find((b) => b.id === VERGLEICH_ID[kurz])?.werte as Record<string, unknown> | undefined)?.kapest === true;
  return {
    titel: EINRICHTUNG_TITEL,
    zeilen: [
      `Ausweisen mit der ${ident}-App am Handy`,
      `Alles in der App ${app}, für iPhone und Android`,
      ...(kapest ? ["Steuern führt die Bank für dich ab"] : []),
    ],
  };
};
