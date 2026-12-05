/**
 * B4b: Fragen, wie Leute sie einer KI stellen, wörtlich als Zwischentitel mit einem Antwortsatz (Plan v3 Abschnitt 9 K1, K2, K4, K10, K11;
 * Fragen aus Vault data/seo/quellen/semrush-2026-12/stufe2/ki-fragen-kaufnah.tsv, Nummer je Frage unten). Jede Antwort entsteht aus denselben Daten
 * wie die Liste der Seite, nennt Zinsen nur, wo die Daten „gut“ führen (Beleg vom Anbieter), und fällt kein eigenes Halal-Urteil. Der erste Satz
 * unter jeder Frage hat höchstens 300 Zeichen (Test antwortZuerst.test.tsx).
 */
import type { RohAnbieter } from "./vergleichHelfer";
import { depotAnzeige } from "./anzeige/depot";
import { girokontoAnzeige } from "./anzeige/girokonto";
import { edelmetallAnzeige } from "./anzeige/edelmetall";
import { geschaeftskontoAnzeige } from "./anzeige/geschaeftskonto";
import { DEPOT_FINANZ_MAX, EDELMETALL_FINANZ_MAX, GESCHAEFT_FINANZ_MAX, GIRO_FINANZ_MAX } from "./finanzMax";
import { DEPOT_HALAL_SATZ, depotAnzahl, depotOhneZinsen, depotReihe } from "./depotRatgeber";
import { giroAnzahl, giroOhneZinsen } from "./giroRatgeber";
import { BBBANK_PRAEMIE } from "./girokontoBonus";
import { zinsHinweis } from "./zinsHinweise";
import { etfSparplanDepots } from "./abgeleiteteVergleiche";
import {
  antwortEdelmetalle,
  antwortEtfSparplan,
  antwortGeschaeftskonto,
  antwortGirokonto,
  kurzDepot,
  kurzEdelmetalle,
  kurzEtfSparplan,
  kurzGeschaeftskonto,
  kurzGirokonto,
} from "./antwortZuerst";
import { rangfolge } from "@/lib/rangfolge";
import { siegerDerSeite } from "@/lib/vergleichAssistent";

export type KiFrage = {
  /** Anker der Überschrift. */
  id: string;
  /** Nummer in ki-fragen-kaufnah.tsv. */
  nr: number;
  /** Die Frage wörtlich wie in der Liste. */
  frage: string;
  /** Kurzform fürs Inhaltsverzeichnis (höchstens 46 Zeichen), sonst die Frage. */
  kurz?: string;
  antwort: string;
};

/** Der erste Platz der Liste, wie `VergleichsSeite` ihn zeigt: die Nummer 1 des Kastens, sonst Platz 1 der Rangfolge. */
const ersterPlatz = (liste: readonly RohAnbieter[], kategorie: "depot" | "girokonto" | "geschaeftskonto" | "edelmetall", max: Record<string, number>, rangListe?: "etf-sparplan") => {
  const sieger = siegerDerSeite(liste, kategorie, max, rangListe);
  if (sieger) return sieger;
  return rangfolge(liste, kategorie, { finanzMax: max, liste: rangListe }).gerankt.find((b) => b.platz === 1)?.anbieter ?? null;
};

const platzVon = (liste: readonly RohAnbieter[], kategorie: "girokonto", max: Record<string, number>, id: string) =>
  rangfolge(liste, kategorie, { finanzMax: max }).gerankt.find((b) => b.anbieter.id === id)?.platz ?? null;

/** „A“, „A und B“, „A, B und 3 weitere“: höchstens zwei Namen, keine Dreierreihe. */
const namen = (n: string[]) =>
  n.length <= 2 ? n.join(" und ") : `${n.slice(0, 2).join(", ")} und ${n.length - 2} weiteren`;

const zahl = (a: RohAnbieter, key: string) => {
  const m = /^(\d+) von (\d+)$/.exec(String(a.werte[key] ?? ""));
  return m ? { x: Number(m[1]), y: Number(m[2]) } : null;
};

/** App-Bewertung „4,5 / 5“ als Zahl. */
const app = (a: RohAnbieter, key: "appIos" | "appAndroid") => {
  const m = /^(\d,\d) \/ 5$/.exec(String(a.werte[key] ?? ""));
  return m ? Number(m[1].replace(",", ".")) : null;
};

/* ---------- Depot (Gruppe „Depot und Broker“, KF 3, 15, 48) ---------- */

export const depotKiFragen = (): KiFrage[] => {
  const erster = ersterPlatz(depotAnzeige, "depot", DEPOT_FINANZ_MAX);
  const f: KiFrage[] = [];
  f.push({
    id: "welches-depot-ist-halal",
    nr: 3,
    frage: "Welches Depot ist halal in Deutschland?",
    antwort: `${DEPOT_HALAL_SATZ} ${depotOhneZinsen} der ${depotAnzahl} Depots kannst du laut Anbieter ohne Zinsen nutzen${erster ? `, vorn liegt ${erster.name}` : ""}.`,
  });
  /* Die meisten Halal-ETFs und Fonds unter den Depots ohne Zinsen, in der Reihenfolge der Liste. */
  const ohne = depotReihe.filter((a) => a.werte.zinsfreiAbStart === "gut" && zahl(a, "halalEtfsFonds"));
  const max = Math.max(0, ...ohne.map((a) => zahl(a, "halalEtfsFonds")!.x));
  const vorn = ohne.filter((a) => zahl(a, "halalEtfsFonds")!.x === max);
  const von = vorn[0] ? zahl(vorn[0], "halalEtfsFonds")!.y : 0;
  if (vorn.length > 0) {
    const nm = vorn.map((a) => a.name);
    f.push({
      id: "meiste-halal-etfs",
      nr: 15,
      frage: "Bei welchem Depot bekomme ich die meisten Halal-ETFs?",
      kurz: "Bei welchem Depot die meisten Halal-ETFs?",
      antwort: `${max === von ? `Alle ${von}` : `${max} der ${von}`} Halal-ETFs und Fonds aus unserem Vergleich kaufst du bei ${namen(nm)}${nm.length > 2 ? " Depots" : ""}, laut Anbieter ohne Zinsen aufs Guthaben.`,
    });
  }
  const hinweis = erster ? zinsHinweis("depot", erster) : undefined;
  f.push({
    id: "depoteroeffnung-ablehnen",
    nr: 48,
    frage: "Was muss ich bei der Depoteröffnung als Muslim ablehnen?",
    kurz: "Was bei der Depoteröffnung ablehnen?",
    antwort: `Lehne bei der Eröffnung ab, was dir Zinsen aufs Guthaben bringt oder einen Kredit des Brokers einräumt, etwa ein Zinskonto oder einen Wertpapierkredit.${erster && hinweis ? ` Bei ${erster.name}: ${hinweis}` : ""}`,
  });
  return f;
};

/** Die Antwort unter der ersten Frage nutzt denselben Satz wie die Antwort unter der H1 (für Tests und Prüftext). */
export const depotAntwort = () => {
  const erster = ersterPlatz(depotAnzeige, "depot", DEPOT_FINANZ_MAX);
  return erster ? kurzDepot(erster) : null;
};

/* ---------- Girokonto (Gruppe „Girokonto und Bank“, KF 4, 43, 44) ---------- */

export const giroKiFragen = (): KiFrage[] => {
  const erster = ersterPlatz(girokontoAnzeige, "girokonto", GIRO_FINANZ_MAX);
  const f: KiFrage[] = [];
  if (erster) {
    f.push({
      id: "welches-girokonto-am-besten",
      nr: 4,
      frage: "Welches Girokonto ist für Muslime am besten, ohne Zinsen und ohne Dispo?",
      kurz: "Welches Girokonto ohne Zinsen und Dispo?",
      antwort: `${antwortGirokonto(erster).replace(/^Auf Platz 1 liegt ([^:.]+)/, "In unserem Vergleich liegt $1 vorn")} Ohne Zinsen nutzbar sind ${giroOhneZinsen} der ${giroAnzahl} Konten.`,
    });
  }
  const bb = girokontoAnzeige.find((a) => a.id === "bbbank-bettersmart");
  if (bb && bb.werte.zinsfreiAbStart === "gut") {
    const p = platzVon(girokontoAnzeige, "girokonto", GIRO_FINANZ_MAX, bb.id);
    f.push({
      id: "girokonto-neukundenbonus",
      nr: 43,
      frage: "Welches Girokonto ohne Zinsen hat gerade einen Neukundenbonus?",
      kurz: "Girokonto ohne Zinsen mit Neukundenbonus",
      antwort: `Die BBBank zahlt Neukunden laut ihrer Seite ${BBBANK_PRAEMIE.betrag} € Startprämie zum ${bb.produkt} Konto, das laut Anbieter ohne Zinsen aufs Guthaben läuft${p ? `. Im Vergleich steht es auf Platz ${p}` : ""}.`,
    });
  }
  const noris = girokontoAnzeige.find((a) => a.id === "norisbank-top-girokonto");
  if (noris && noris.werte.zinsfreiAbStart === "gut") {
    const p = platzVon(girokontoAnzeige, "girokonto", GIRO_FINANZ_MAX, noris.id);
    const dispo = noris.werte.keinDispoAbStart === "gut" ? " und räumt ab Start keinen Dispo ein" : "";
    const hinweis = zinsHinweis("girokonto", noris);
    f.push({
      id: "norisbank-fuer-muslime",
      nr: 44,
      frage: "Ist die norisbank für Muslime geeignet?",
      antwort: `Die Norisbank zahlt laut Anbieter keinen Zins auf das Guthaben des ${noris.produkt}s${dispo}${/^0\s?€$/.test(String(noris.werte.kontofuehrung ?? "").trim()) ? ", die Kontoführung kostet 0 € ohne Bedingung" : ""}.${hinweis ? ` ${hinweis}` : ""}${p ? ` Im Vergleich steht sie auf Platz ${p}.` : ""}`,
    });
  }
  return f;
};

/* ---------- Geschäftskonto (KF 20, ersetzt die H2 „Bestes Geschäftskonto für Muslime im Überblick“, Plan K11) ---------- */

export const GESCHAEFT_KI_FRAGE = "Welches Geschäftskonto ist für Muslime geeignet?";

export const geschaeftKiAntwort = (): string | null => {
  const erster = ersterPlatz(geschaeftskontoAnzeige, "geschaeftskonto", GESCHAEFT_FINANZ_MAX);
  return erster ? antwortGeschaeftskonto(erster).replace(/^Auf Platz 1 liegt ([^:.]+)/, "In unserem Vergleich liegt $1 vorn") : null;
};

/* ---------- Gold und Silber (Gruppe „Gold“, KF 13) ---------- */

export const goldKiFragen = (): KiFrage[] => {
  const erster = ersterPlatz(edelmetallAnzeige, "edelmetall", EDELMETALL_FINANZ_MAX);
  return [
    {
      id: "wo-gold-kaufen",
      nr: 13,
      frage: "Wo kann ich als Muslim Gold kaufen, das halal ist?",
      kurz: "Wo als Muslim Gold kaufen?",
      antwort: `Die Gold-ETCs in diesem Vergleich haben ein Shariah-Zertifikat, hinter ihnen liegt echtes Gold im Tresor${erster ? `, und ${antwortEdelmetalle(erster).replace(/^Auf Platz 1 liegt ([^:]+): Dort kaufst du /, "bei $1 kaufst du ").replace(/\. Dein Guthaben.*$/, ".")}` : "."} Ob das als Übergabe reicht, sehen Gelehrte unterschiedlich.`,
    },
  ];
};

/* ---------- ETF-Sparplan (Gruppe „ETF und Sparplan“, KF 26, 22) ---------- */

export const sparplanKiFragen = (): KiFrage[] => {
  const erster = ersterPlatz(etfSparplanDepots, "depot", DEPOT_FINANZ_MAX, "etf-sparplan");
  const f: KiFrage[] = [];
  if (erster) {
    f.push({
      id: "broker-etf-sparplan",
      nr: 26,
      frage: "Welcher Broker ist für Muslime am besten für einen ETF-Sparplan?",
      kurz: "Welcher Broker für den ETF-Sparplan?",
      antwort: antwortEtfSparplan(erster).replace(/^Auf Platz 1 liegt ([^:.]+)/, "In unserem ETF-Sparplan-Vergleich liegt $1 vorn"),
    });
  }
  /* Die beste App-Bewertung im App Store unter den Sparplan-Depots ohne Zinsen, bei Gleichstand die vordere in der Liste. */
  const reihe = rangfolge(etfSparplanDepots, "depot", { finanzMax: DEPOT_FINANZ_MAX, liste: "etf-sparplan" }).gerankt.map((b) => b.anbieter);
  const mitApp = reihe.filter((a) => a.werte.zinsfreiAbStart === "gut" && app(a, "appIos") !== null);
  const beste = mitApp.reduce<RohAnbieter | null>((b, a) => (!b || app(a, "appIos")! > app(b, "appIos")! ? a : b), null);
  if (beste) {
    const ios = String(beste.werte.appIos);
    const android = app(beste, "appAndroid") !== null ? String(beste.werte.appAndroid) : null;
    f.push({
      id: "app-fuer-etfs",
      nr: 22,
      frage: "Welche App ist für Muslime am besten, um in ETFs zu investieren?",
      kurz: "Welche App für ETFs?",
      antwort: `Unter den ${etfSparplanDepots.length} Sparplan-Depots hat ${beste.name} die beste Bewertung im App Store, ${ios.replace(" / ", " von ")}${android ? `, bei Google Play ${android.replace(" / ", " von ")}` : ""}, und dein Guthaben bleibt dort laut Anbieter ohne Zinsen.`,
    });
  }
  return f;
};

/** Für den Test: die Antwort unter der H1 je Vergleich, aus demselben ersten Platz. */
export const ANTWORT_JE_VERGLEICH = {
  "/vergleich/depot": () => depotAntwort(),
  "/vergleich/girokonto": () => {
    const a = ersterPlatz(girokontoAnzeige, "girokonto", GIRO_FINANZ_MAX);
    return a ? kurzGirokonto(a) : null;
  },
  "/vergleich/geschaeftskonto": () => {
    const a = ersterPlatz(geschaeftskontoAnzeige, "geschaeftskonto", GESCHAEFT_FINANZ_MAX);
    return a ? kurzGeschaeftskonto(a) : null;
  },
  "/vergleich/edelmetalle": () => {
    const a = ersterPlatz(edelmetallAnzeige, "edelmetall", EDELMETALL_FINANZ_MAX);
    return a ? kurzEdelmetalle(a) : null;
  },
  "/vergleich/etf-sparplan": () => {
    const a = ersterPlatz(etfSparplanDepots, "depot", DEPOT_FINANZ_MAX, "etf-sparplan");
    return a ? kurzEtfSparplan(a) : null;
  },
} as const;

/** Der Name des ersten Platzes je Vergleich, für den Test. */
export const ERSTER_JE_VERGLEICH: Record<keyof typeof ANTWORT_JE_VERGLEICH, () => RohAnbieter | null> = {
  "/vergleich/depot": () => ersterPlatz(depotAnzeige, "depot", DEPOT_FINANZ_MAX),
  "/vergleich/girokonto": () => ersterPlatz(girokontoAnzeige, "girokonto", GIRO_FINANZ_MAX),
  "/vergleich/geschaeftskonto": () => ersterPlatz(geschaeftskontoAnzeige, "geschaeftskonto", GESCHAEFT_FINANZ_MAX),
  "/vergleich/edelmetalle": () => ersterPlatz(edelmetallAnzeige, "edelmetall", EDELMETALL_FINANZ_MAX),
  "/vergleich/etf-sparplan": () => ersterPlatz(etfSparplanDepots, "depot", DEPOT_FINANZ_MAX, "etf-sparplan"),
};

/* ---------- Girokonto ohne Zinsen: Zinsen abschalten je Bank (Plan v3 K7, NBL Zeile 5, ki-fragen-kaufnah.tsv Nr. 16) ---------- */

/** Die Banken, nach denen Leute fragen (soll-ist.tsv: Marke plus „zinsen deaktivieren“), in dieser Reihenfolge; je Bank das erste Konto mit „gut“. */
const BANKEN_ZINSEN = ["ING", "DKB", "N26", "Hamburger Sparkasse", "Commerzbank", "Revolut", "Trade Republic", "Norisbank"];

export type ZinsZeile = { bank: string; satz: string; url: string; stand: string; domain: string };

/** Je Bank der Satz aus `zinsHinweis` (was du tust, damit keine Zinsen laufen) und die Quelle des Werts „ohne Zinsen“ vom Anbieter mit Datum. */
export const zinsenAbschaltenJeBank = (): ZinsZeile[] =>
  BANKEN_ZINSEN.flatMap((bank) => {
    const a = girokontoAnzeige.find((x) => x.name === bank && x.werte.zinsfreiAbStart === "gut" && zinsHinweis("girokonto", x));
    const q = a?.quellen?.zinsfreiAbStart;
    if (!a || !q?.url) return [];
    return [{ bank, satz: zinsHinweis("girokonto", a)!, url: q.url, stand: q.stand ?? "", domain: new URL(q.url).hostname.replace(/^www\./, "") }];
  });

export const ZINSEN_ABSCHALTEN_FRAGE = "Wie kann ich bei meinem Girokonto die Zinsen abschalten?";

export const zinsenAbschaltenAntwort = (): string =>
  `${giroOhneZinsen} der ${giroAnzahl} Konten in unserem Vergleich kannst du laut Anbieter ohne Zinsen nutzen. Oft laufen Zinsen nur auf einem eigenen Tagesgeld- oder Extra-Konto: Das eröffnest du nicht oder lässt es leer.`;
