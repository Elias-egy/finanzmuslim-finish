/**
 * Halal-Finanz-Check für Besucher aus Österreich (VG21, 01.12.2026, Plan Schritt 9, Elias VG19-05/-06 und VG20-03).
 *
 * Der Match nennt in Österreich nur Anbieter, die man mit Wohnsitz in Österreich eröffnen kann: Einträge der Österreich-Listen
 * (`src/data/land/oesterreich.ts`, Ids und Kurznamen mit `-at`). Nichts steht hier fest: Platz 1 und „Passt auch gut“ kommen
 * aus der Rangfolge der Liste (`festeOrdnung`, seit 07.12.2026 die Formel wie auf der Vergleichsseite). Variante A (Elias, 07.12.2026,
 * Regel 20: „Provision kauft keinen Platz“): Ein aktiver Partnerlink ist kein Filter. Mit ihm führt der Knopf über /out/, ohne ihn (Trade Republic
 * in Österreich) als normaler Link zur Website des Anbieters (`normalerLink`, ohne Stern, ohne „Werbung“). Keine Prozent-Passung (die rechnet nur für die deutschen Anbieter),
 * keine erfundene Zahl: die Haken kommen aus den Werten der Liste (Zins `gut`, „x von y“ Halal-ETFs).
 *
 * Geladen wird dieses Modul erst, wenn der Besucher ein anderes Land als Deutschland sieht (dynamischer Import in
 * `src/pages/HalalFinanzCheck.tsx`), denn die Österreich-Daten sind groß. Der Geschäftskonto-Check bleibt deutsch.
 */
import { DEPOT_FINANZ_MAX } from "@/data/brokerVergleich";
import { GIRO_FINANZ_MAX } from "@/data/girokontoVergleich";
import { landFreigegeben, landVergleich } from "@/data/land";
import { finanzMaxFuerLand } from "@/data/land/landTexte";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { findPartnerLink } from "@/data/partnerLinks";
import { aktiverLandPartner } from "@/data/land/partnerAktiv";
import { normalerLink } from "@/lib/anbieterZiel";
import { festeOrdnung } from "@/lib/landRangfolge";
import { rangfolge, type RangKategorie } from "@/lib/rangfolge";
import { LAENDER, landPfad, type Land } from "@/lib/land";
import type { Fassung } from "@/lib/abTest";
import { artVon, type Antworten, type CheckQuelle, type LadenTexte } from "@/data/halalFinanzCheck";
import { outLinkLand } from "@/data/halalFinanzCheck";

export type LandAnbieter = {
  /** Id in der Länderliste, endet auf `-at`. */
  id: string;
  name: string;
  produkt: string;
  domain?: string;
  /** Kurzname unter `/out/`, endet auf `-at`; leer bei einem Anbieter ohne aktiven Partnerlink (Regel 20). */
  out: string;
};

/** `partner` falsch: `link` ist die Website des Anbieters (normaler Link, kein /out/, kein Stern). */
export type LandAuchGut = { anbieter: LandAnbieter; vorteile: string[]; link: string; knopf: string; partner: boolean };

export type LandErgebnis = {
  land: Exclude<Land, "de">;
  art: "konto" | "depot";
  anbieter: LandAnbieter;
  ueberschrift: string;
  satz: string;
  kartenTitel: string;
  vorteile: string[];
  knopf: string;
  link: string;
  /** Falsch bei einem Anbieter ohne aktiven Partnerlink: `link` ist dann die Website des Anbieters (Regel 20). */
  partner: boolean;
  auchGut?: LandAuchGut;
  /** Seite des Vergleichs im Land, für „Alle … ansehen“. */
  vergleichPfad: string;
  vergleichText: string;
  /** Der Geschäftskonto-Check und `schonDa` gibt es hier nicht; das Feld hält die Form gleich zum deutschen Ergebnis. */
  schonDa: false;
};

type Wahl = { pfad: string; kategorie: RangKategorie; wort: string; vergleichText: string; knopf: string };

/** „in Österreich“, „in der Schweiz“. */
const wohnsitz = (land: Land): string => (land === "ch" ? "in der Schweiz" : `in ${LAENDER[land].name}`);

/** Welche Länderliste zu den Antworten gehört: Konto zum Girokonto, Depot zum Depot-Vergleich, bei Gold zu den Edelmetallen. */
const wahlAus = (a: Antworten, land: Exclude<Land, "de">): Wahl =>
  artVon(a) === "konto"
    ? { pfad: "/vergleich/girokonto", kategorie: "girokonto", wort: "Girokonto", vergleichText: `Alle Girokonten für ${LAENDER[land].mitArtikel} ansehen`, knopf: "Konto eröffnen" }
    : a.anlage === "gold"
      ? { pfad: "/vergleich/edelmetalle", kategorie: "edelmetall", wort: "Depot", vergleichText: `Alle Depots für Gold ${wohnsitz(land)} ansehen`, knopf: "Depot eröffnen" }
      : { pfad: "/vergleich/depot", kategorie: "depot", wort: "Depot", vergleichText: `Alle Depots für ${LAENDER[land].mitArtikel} ansehen`, knopf: "Depot eröffnen" };

const kurznameAus = (link: string | undefined): string | null => link?.match(/^\/out\/([^/?]+)/)?.[1] ?? null;

/** Ein aktiver Partnerlink im Land: Kurzname mit Ländersuffix, Eintrag in `partnerLinks.ts` aktiv (zurückgestellte sind dort inaktiv). */
const aktiverKurzname = (a: RohAnbieter, land: Land): string | null => {
  const k = kurznameAus(a.link);
  if (!k || !k.endsWith(`-${land}`)) return null;
  const e = findPartnerLink(k);
  return e?.aktiv && (e.land ?? "de") === land ? k : null;
};

/** Haken nur aus Werten der Liste: Zins belegt aus oder abschaltbar, Halal-Papiere „x von y“, nie ein Wert ohne Beleg. */
export const landVorteile = (a: RohAnbieter, land: Land): string[] => {
  const z = [`Eröffnung mit Wohnsitz ${wohnsitz(land)}`];
  if (a.werte.zinsfreiAbStart === "gut") z.push("Ohne Zinsen nutzbar");
  const etf = typeof a.werte.halalEtfsFonds === "string" ? a.werte.halalEtfsFonds.match(/^(\d+) von (\d+)$/) : null;
  if (etf && Number(etf[1]) > 0) z.push(`${etf[1]} von ${etf[2]} Halal-ETFs und Fonds`);
  return z;
};

const zuAnbieter = (a: RohAnbieter, out: string): LandAnbieter => ({ id: a.id, name: a.name, produkt: a.produkt, domain: a.domain, out });

/** Der Knopf: mit Partnerlink der Weg über /out mit Kennung, sonst die Website des Anbieters (normaler Link). */
const knopfLink = (k: { a: RohAnbieter; out: string }, quelle: CheckQuelle, fassung: Fassung, zusatz?: "z" | "x"): string =>
  k.out ? outLinkLand(k.out, quelle, fassung, zusatz) : normalerLink({ name: k.a.name, domain: k.a.domain })!.href;

/**
 * Die geordnete Länderliste: erster Eintrag ist der Match. Reihenfolge der Seite (`festeOrdnung`), nie fest eingetragen. Ein Eintrag ohne
 * Zins-Beleg („gut“) oder mit Warnung (`abgeraten`) rückt nicht vor. Der Partnerlink ist kein Filter (Regel 20): Hat der Eintrag keinen aktiven,
 * ist `out` leer und der Knopf ein normaler Link zur Website; ganz ohne Website steht er nicht im Match.
 */
export const landKandidaten = (land: Exclude<Land, "de">, wahl: Wahl): Array<{ a: RohAnbieter; out: string }> => {
  const liste = landVergleich(land, wahl.pfad);
  if (!liste || liste.entwurf || liste.anbieter.length === 0) return [];
  const finanzMax = wahl.kategorie === "depot" ? finanzMaxFuerLand(DEPOT_FINANZ_MAX, land) : wahl.kategorie === "girokonto" ? finanzMaxFuerLand(GIRO_FINANZ_MAX, land) : undefined;
  const rang = rangfolge(liste.anbieter, wahl.kategorie, { finanzMax, anteilN: liste.anteilN, land, partnerAktiv: aktiverLandPartner(land), reife: true });
  const fest = festeOrdnung(liste.anbieter, wahl.kategorie, rang);
  const platz = (a: RohAnbieter) => fest.platz.get(a.id) ?? Number.MAX_SAFE_INTEGER;
  const geordnet = [...liste.anbieter].sort((x, y) => platz(x) - platz(y));
  const kandidaten = geordnet.flatMap((a) => {
    // LG3e: Wer noch keine endgültige Bewertung hat (grau, ohne Platz), kommt nicht ins Match.
    if (!fest.platz.has(a.id) || a.abgeraten || a.werte.zinsfreiAbStart !== "gut") return [];
    const out = aktiverKurzname(a, land);
    return out || normalerLink({ name: a.name, domain: a.domain }) ? [{ a, out: out ?? "" }] : [];
  });
  // Platz 1 der Seite (Unsere Nummer 1) geht vor, wenn er geeignet ist; sonst der erste geeignete in der Reihenfolge der Seite.
  const sieger = kandidaten.findIndex((k) => k.a.id === fest.siegerId);
  if (sieger > 0) kandidaten.unshift(...kandidaten.splice(sieger, 1));
  return kandidaten;
};

/**
 * Das Ergebnis für Besucher aus Österreich oder null, wenn die Fragen noch laufen oder die Liste keinen Eintrag mit Knopf
 * (Partnerlink oder Website) hat. Fragen: wie in Deutschland, nur ohne „Bei welcher Bank bist du heute?“ (siehe `naechsteFrage` mit Land).
 */
export const landErgebnis = (
  a: Antworten,
  quelle: CheckQuelle,
  fassung: Fassung,
  land: Exclude<Land, "de">,
): LandErgebnis | null => {
  const wahl = wahlAus(a, land);
  const [erster, zweiter] = landKandidaten(land, wahl);
  if (!erster) return null;
  const sieger = zuAnbieter(erster.a, erster.out);
  return {
    land,
    art: artVon(a) === "konto" ? "konto" : "depot",
    anbieter: sieger,
    ueberschrift: `Dein Ergebnis: ein ${wahl.wort} bei ${sieger.name}`,
    satz: `Eröffne es mit Wohnsitz ${wohnsitz(land)}.`,
    kartenTitel: wahl.wort,
    vorteile: landVorteile(erster.a, land),
    knopf: wahl.knopf,
    link: knopfLink(erster, quelle, fassung),
    partner: Boolean(erster.out),
    auchGut: zweiter
      ? {
          anbieter: zuAnbieter(zweiter.a, zweiter.out),
          vorteile: landVorteile(zweiter.a, land),
          link: knopfLink(zweiter, quelle, fassung, "z"),
          knopf: wahl.knopf,
          partner: Boolean(zweiter.out),
        }
      : undefined,
    vergleichPfad: landPfad(wahl.pfad, land),
    vergleichText: wahl.vergleichText,
    schonDa: false,
  };
};

/**
 * Kein Anbieter für diese Antworten (Schweiz: Depot und Gold, Stand 31.12.2026): Überschrift, ein Satz und der Weg zum fertigen Vergleich
 * im Land, sonst zur Übersicht der Vergleiche. Nie ein Ersatz-Match, nie eine Entwurfsliste.
 */
export const landOhneMatch = (a: Antworten, land: Exclude<Land, "de">): { ueberschrift: string; satz: string; pfad: string; knopf: string } => {
  const wahl = wahlAus(a, land);
  const fertig = landFreigegeben(land, wahl.pfad);
  const ort = wohnsitz(land);
  return {
    ueberschrift: fertig ? `Depots für ${LAENDER[land].mitArtikel} im Vergleich` : `Unsere Vergleiche für ${LAENDER[land].mitArtikel}`,
    satz: `Für deine Auswahl empfehlen wir ${ort} noch keinen Anbieter. ${fertig ? "Im Vergleich siehst du, was wir bei jedem schon geprüft haben." : "Diese Vergleiche sind schon fertig."}`,
    pfad: landPfad(fertig ? wahl.pfad : "/vergleiche", land),
    knopf: fertig ? "Zum Depot-Vergleich" : "Vergleiche ansehen",
  };
};

/** Texte des Ladescreens im Land: gleiche Form wie `ladenTexte`, der Zähler läuft bis zur Zahl der Anbieter der Länderliste. */
export const landLadenTexte = (a: Antworten, land: Exclude<Land, "de">): LadenTexte => {
  const wahl = wahlAus(a, land);
  const konto = artVon(a) === "konto";
  const n = landVergleich(land, wahl.pfad)?.anbieter.length ?? 0;
  return {
    oben: "Danke für deine Antworten!",
    titel: konto ? `Dein passendes Girokonto für ${LAENDER[land].mitArtikel} wird gesucht` : `Dein passendes Halal-Depot für ${LAENDER[land].mitArtikel} wird gesucht`,
    schritte: [
      konto ? "Konten ohne Zinsen auf dein Guthaben filtern" : "Depots ohne Zinsen auf dein Guthaben filtern",
      `Anbieter mit Wohnsitz ${wohnsitz(land)} prüfen`,
      konto ? "{n} von {max} Girokonten verglichen" : "{n} von {max} Depots verglichen",
      "Dein Ergebnis berechnen",
    ],
    zaehlerMax: Math.max(n, 1),
  };
};
