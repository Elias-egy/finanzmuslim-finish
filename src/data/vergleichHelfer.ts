import { kostenKurz } from "./kostenKurz";
import {
  hinweiseAmAngebot,
  type AngebotsHinweis,
  type CheckStatus,
  type Quelle,
  type VergleichsSpalte,
  type VergleichsZeile,
  type Zellwert,
} from "@/components/vergleich/vergleichTypen";
import { unterschiedFuer } from "./produktUnterschiede";
import { TARIF_MARKEN } from "./vergleichKorrekturenDaten";
import { kreditAchtung, landeseiteAchtung, landeseiteKurz, verwahrAchtung, zinsHinweis } from "./zinsHinweise";

/**
 * Bindeglied zwischen den Datendateien und den Bausteinen.
 *
 * In den Datendateien steht je Anbieter ein flaches Verzeichnis: Schlüssel der
 * Zeile, dahinter der Wert. Welcher Typ das ist, ergibt sich aus der Zeile
 * selbst, nicht aus der Schreibweise beim Eintragen. Damit ist das Ausfüllen so
 * einfach wie möglich:
 *
 *   depotgebuehr: "0 €"        Text
 *   zinsfreiAbStart: "gut"     Ampel
 *   xetra: true                Haken
 *   irgendwas: null            noch nicht geprüft
 */
export type RohWert = string | boolean | CheckStatus | null;

export type RohAnbieter = {
  id: string;
  /** Name des Anbieters. Steht im Logofeld. */
  name: string;
  /** Name des Produkts, z. B. "Free Broker". */
  produkt: string;
  domain?: string;
  /** Nur setzen, wenn eine Partnerschaft besteht. Sonst Knopf ausgegraut. */
  link?: string;
  /**
   * Note von 0 bis 5. Bleibt `null`, solange nicht alle Halal-Merkmale
   * geprüft sind. Eine Note auf halber Datenlage bewertet Nichtwissen.
   */
  note?: number | null;
  noteStand?: string;
  /** Platz in der Rangfolge, gesetzt von der Vergleichsseite. */
  platz?: number;
  etikett?: { text: string; ton: "empfehlung" | "bonus" | "hinweis" | "platz" } | null;
  /**
   * Gesetzt von `bauen.py`, wenn ein Zins-Merkmal rot ist: Der Anbieter steht
   * am Ende und bekommt keinen Partnerlink. Wir wollen ihn nicht bewerben.
   */
  abgeraten?: boolean;
  werte: Record<string, RohWert>;
  /** Beleg je Wert: Finanzfluss-Vergleich oder Seite des Anbieters, mit Prüfdatum. */
  quellen?: Record<string, Quelle>;
  /** Anbieterhaus, dessen Halal-Fakten für alle seine Produkte gelten. */
  haus?: string;
  /** Herkunft im Finanzfluss-Vergleich, für Abgleich und Partnerliste. */
  finanzfluss?: { produkt: string; partnerlink: string | null; rang?: number };
  /** Regel 26: Bei gleicher angezeigter Note steht dieser Anbieter direkt vor dem genannten (ID). Nur Reihenfolge, nie die Note. */
  gleichstandVor?: string;
  /** Finanzpunkte je Kriterium nach der Punktetabelle von Finanzfluss. */
  finanzPunkte?: Record<string, number>;
  /** Geschäftskonto (DR32): Kontoführung im Monat in Euro, für die Note nach Finanzfluss (minus Monatspreis ÷ 1000). */
  monatspreis?: number;
  /**
   * Gewichtete Halal-Anlagen je Zeile, nur bei "x von N": Fonds ohne
   * Ausgabeaufschlag 1, mit Rabatt 0,75, voll 0,5, börsengehandelte Papiere 1.
   * Ein unklarer Aufschlag zählt seit 26.09.2026 wie ein voller (0,5).
   * Fehlt der Schlüssel oder steht null, bekommt das Depot keine Note.
   */
  halalAnlagenPunkte?: Record<string, number | null>;
  /**
   * Nur Steuersoftware: Preis in Euro für eine Erklärung, einmalig, reguläre
   * Grundfassung. Quelle wie beim Feld `preis`. null heißt noch nicht geprüft.
   */
  preisEinzel?: number | null;
};

const ampelText: Record<CheckStatus, string> = {
  unbekannt: "",
  gut: "erfüllt",
  teils: "abschaltbar",
  schlecht: "nicht erfüllt",
};

/** Text einer Ampelzelle, die ausdrücklich auf "unbekannt" steht: der Anbieter schreibt dazu bisher nichts Ausdrückliches. */
export const OFFEN = "Offen";

const istStatus = (w: RohWert): w is CheckStatus =>
  w === "gut" || w === "teils" || w === "schlecht" || w === "unbekannt";

/** Macht aus einem Roheintrag die Zelle, passend zur Art der Zeile. */
const zuZelle = (roh: RohWert, art: string, quelle?: Quelle): Zellwert => {
  if (art === "ampel") {
    const status = istStatus(roh) ? roh : "unbekannt";
    // Ausdrücklich "unbekannt" (Geschäftskonto, VG2-04): Die Zelle sagt „Offen“, kein Urteil. Fehlt der Wert ganz (null), bleibt es der Strich.
    const text = status === "unbekannt" && roh === "unbekannt" ? OFFEN : ampelText[status];
    return { status, text, quelle: status === "unbekannt" ? undefined : quelle };
  }
  if (art === "janein") {
    const jaNein = typeof roh === "boolean" ? roh : null;
    return { text: null, jaNein, quelle: jaNein === null ? undefined : quelle };
  }
  const text = typeof roh === "string" && roh.trim() !== "" ? roh : null;
  return { text, quelle: text === null ? undefined : quelle };
};

/** Vergleiche, in denen jeder Anbieter steht und ein fehlender Halal-Wert „Offen“ zeigt (Regel 10, VG2-04). */
const ZEIGT_OFFEN: ReadonlySet<string> = new Set(["depot", "girokonto"]);

/**
 * Baut aus Rohdaten und Zeilenliste die Spalten für Tabelle und Karten. Mit `kategorie` trägt die
 * Ampel „Ohne Zinsen nutzbar“ den Satz aus `zinsHinweise.ts`; gezeigt wird er beim aufgeklappten Angebot.
 */
export const baueSpalten = (
  anbieter: RohAnbieter[],
  zeilen: VergleichsZeile[],
  kategorie?: string,
): VergleichsSpalte[] =>
  anbieter.map((a) => {
    const werte: Record<string, Zellwert> = {};
    for (const z of zeilen) {
      if (z.key.startsWith("__")) continue;
      const roh = a.werte[z.key] ?? null;
      const offen = kategorie !== undefined && ZEIGT_OFFEN.has(kategorie) && roh === null && z.gruppe === "halal";
      // Depot und Girokonto (VG2-04): Was bei den Halal-Merkmalen nicht belegt ist, steht als „Offen“ (grau), kein Urteil, kein Strich.
      werte[z.key] = zuZelle(offen && z.art === "ampel" ? "unbekannt" : roh, z.art, a.quellen?.[z.key]);
      if (offen && z.art === "text") werte[z.key] = { text: OFFEN };
      const kurz = kostenKurz(a.id, z.key);
      if (kurz && werte[z.key].text) werte[z.key].kurz = kurz;
    }
    const zusatz = zinsHinweis(kategorie, a);
    if (zusatz && werte.zinsfreiAbStart) werte.zinsfreiAbStart.zusatz = zusatz;
    const achtung = kreditAchtung(kategorie, a);
    if (achtung && werte.zinsfreiAbStart) werte.zinsfreiAbStart.achtung = achtung;
    // PH3-02: Landeseite des Partners wirbt oben mit Zins, die Meldung steht zuerst in den Produktdetails.
    const landeseite = landeseiteAchtung(kategorie, a);
    if (landeseite && werte.zinsfreiAbStart) werte.zinsfreiAbStart.achtung = landeseite;
    // VG2: Verwahrentgelt auf hohe Guthaben im Geschäftskonto, steht nur bei den Häusern, deren Preisliste es nennt.
    const verwahr = verwahrAchtung(kategorie, a);
    if (verwahr && werte.zinsfreiAbStart && !werte.zinsfreiAbStart.achtung) werte.zinsfreiAbStart.achtung = verwahr;
    return {
      id: a.id,
      anbieter: a.name,
      domain: a.domain,
      produkt: a.produkt,
      link: a.link,
      note: a.note ?? null,
      noteStand: a.noteStand,
      platz: a.platz,
      etikett: a.etikett ?? null,
      abgeraten: a.abgeraten ?? false,
      tarif: TARIF_MARKEN[a.id] ?? null,
      // A10 (Elias 08.11.2026): kein Kredit-Hinweis mehr an Karte und Spalte, er steht beim aufgeklappten Angebot.
      unterschied: unterschiedFuer(kategorie, a.id),
      // Klein an Karte und Tabelle (PH3-02). Der Kredit-Hinweis steht seit A10 nicht mehr dort.
      kreditKurz: landeseiteKurz(kategorie, a),
      werte,
    };
  });

/**
 * Die Ausnahmen eines einzelnen Angebots, für Stellen ohne Tabelle: Startseite mit dem Video und geführter
 * Test. Dieselbe Quelle wie beim aufgeklappten Angebot im Vergleich.
 */
export const angebotsHinweise = (a: RohAnbieter, zeilen: VergleichsZeile[], kategorie?: string): AngebotsHinweis[] =>
  hinweiseAmAngebot(baueSpalten([a], zeilen, kategorie)[0], zeilen);

/** Zählt, bei wie vielen Anbietern alle Halal-Merkmale geprüft sind. */
export const anzahlHalalGeprueft = (anbieter: RohAnbieter[], zeilen: VergleichsZeile[]) => {
  const halal = zeilen.filter((z) => z.gruppe === "halal");
  return anbieter.filter((a) =>
    halal.every((z) => {
      const w = a.werte[z.key];
      return w !== null && w !== undefined && w !== "unbekannt";
    }),
  ).length;
};

/**
 * Wie viele Angebote „ohne Zinsen nutzbar“ sind. Eine Zählung für die Kennzahl im Kopf, den Ratgeber, die FAQ und die Meta-Beschreibung
 * (SEO90: Kopf „50“ gegen Text „51 der 57“). Zählt wie das Kriterium auf der Seite: das Guthaben liegt ohne Zins (Ampel grün) oder der Zins
 * lässt sich abschalten (gelb). Offen und „Zinsen nicht abschaltbar“ zählen nicht.
 */
export const anzahlOhneZinsen = (anbieter: RohAnbieter[]): number =>
  anbieter.filter((a) => a.werte.zinsfreiAbStart === "gut" || a.werte.zinsfreiAbStart === "teils").length;

/** Die Halal-Zeilen einer Liste, für Filter und Zählungen. */
export const halalZeilen = (zeilen: VergleichsZeile[]) =>
  zeilen.filter((z) => z.gruppe === "halal" && z.art === "ampel");

/**
 * „Meiste Halal-Anlagen“ (Elias CV18F): Summe der „x von y“ in den Halal-Zeilen, nur unter den Gerankten. Die Auszeichnung
 * gibt es nur, wenn einer allein vorn liegt und nicht schon die Nummer 1 ist.
 */
export const halalSumme = (a: RohAnbieter, zeilen: VergleichsZeile[]) =>
  zeilen
    .filter((z) => z.gruppe === "halal")
    .reduce((n, z) => {
      const m = /^(\d+) von \d+/.exec(String(a.werte[z.key] ?? ""));
      return n + (m ? Number(m[1]) : 0);
    }, 0);

export const meisteHalalVon = (
  anbieter: readonly RohAnbieter[],
  zeilen: VergleichsZeile[],
  gerankt: ReadonlySet<string>,
  siegerId?: string | null,
): string | null => {
  const kandidaten = anbieter.filter((a) => gerankt.has(a.id)).map((a) => ({ id: a.id, n: halalSumme(a, zeilen) }));
  const top = Math.max(0, ...kandidaten.map((k) => k.n));
  const vorn = kandidaten.filter((k) => k.n === top);
  return top > 0 && vorn.length === 1 && vorn[0].id !== siegerId ? vorn[0].id : null;
};
