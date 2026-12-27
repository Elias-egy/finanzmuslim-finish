import { depotAnzeige } from "@/data/anzeige/depot";
import { geschaeftskontoAnzeige } from "@/data/anzeige/geschaeftskonto";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { DEPOT_ZEILEN } from "@/data/brokerVergleich";
import { DEPOT_FINANZ_MAX, GESCHAEFT_FINANZ_MAX, GIRO_FINANZ_MAX } from "@/data/finanzMax";
import { GESCHAEFT_ZEILEN } from "@/data/geschaeftskontoVergleich";
import { GIRO_ZEILEN } from "@/data/girokontoVergleich";
import { landVergleich } from "@/data/land";
import { finanzMaxFuerLand, zeilenFuerLand } from "@/data/land/landTexte";
import { aktiverLandPartner } from "@/data/land/partnerAktiv";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import type { VergleichsZeile } from "@/components/vergleich/vergleichTypen";
import { festeOrdnung } from "@/lib/landRangfolge";
import { rangfolge, type RangKategorie } from "@/lib/rangfolge";
import { siegerDerSeite } from "@/lib/vergleichAssistent";

/**
 * LGA6 (Elias LGA-10, 23.12.2026): Platz und Note eines Anbieters genau so, wie die Vergleichsseite sie zeigt
 * (src/components/vergleich/VergleichsSeite.tsx: `rangfolge`, für Länder `festeOrdnung`, sonst `siegerDerSeite`
 * vorn). Die Verkaufsseiten der Anbieter lesen hier, damit Seite und Vergleich nie auseinanderlaufen.
 */

export type VergleichArt = "girokonto" | "depot" | "geschaeftskonto";
export type SeitenLand = "de" | "at" | "ch";

const PFAD: Record<VergleichArt, string> = {
  girokonto: "/vergleich/girokonto",
  depot: "/vergleich/depot",
  geschaeftskonto: "/vergleich/geschaeftskonto",
};

const GRUND: Record<VergleichArt, { liste: readonly RohAnbieter[]; finanzMax: Record<string, number>; zeilen: VergleichsZeile[] }> = {
  girokonto: { liste: girokontoAnzeige, finanzMax: GIRO_FINANZ_MAX, zeilen: GIRO_ZEILEN },
  depot: { liste: depotAnzeige, finanzMax: DEPOT_FINANZ_MAX, zeilen: DEPOT_ZEILEN },
  geschaeftskonto: { liste: geschaeftskontoAnzeige, finanzMax: GESCHAEFT_FINANZ_MAX, zeilen: GESCHAEFT_ZEILEN },
};

/** Adresse des Vergleichs im Land, so wie die Seite verlinkt wird. */
export const vergleichPfad = (art: VergleichArt, land: SeitenLand) => (land === "de" ? PFAD[art] : `/${land}${PFAD[art]}`);

export type VergleichStand = {
  /** Anbieter in der Reihenfolge der Seite, Nummer 1 zuerst. */
  reihe: RohAnbieter[];
  /** Note je Anbieter-ID, wie die Seite sie zeigt (null, wenn die Seite keine Note zeigt). */
  note: Map<string, number>;
  /** Zeilen des Vergleichs im Land. */
  zeilen: VergleichsZeile[];
  /** Anzeigeregeln der Länderliste (Zählwert gegen Wort). */
  anzeige?: Record<string, Record<string, string>>;
  anzahl: number;
};

const cache = new Map<string, VergleichStand>();

export const vergleichStand = (art: VergleichArt, land: SeitenLand): VergleichStand => {
  const schluessel = `${art}:${land}`;
  const alt = cache.get(schluessel);
  if (alt) return alt;
  const grund = GRUND[art];
  const eigeneListe = land === "de" ? null : landVergleich(land, PFAD[art]);
  if (land !== "de" && !eigeneListe) throw new Error(`Kein ${art}-Vergleich für ${land}`);
  const anbieter = eigeneListe ? eigeneListe.anbieter : grund.liste;
  const finanzMax = land === "de" ? grund.finanzMax : finanzMaxFuerLand(grund.finanzMax, land);
  const kategorie: RangKategorie = art;
  const rang = rangfolge(anbieter, kategorie, {
    finanzMax,
    anteilN: eigeneListe?.anteilN,
    ...(eigeneListe && land !== "de" ? { land, partnerAktiv: aktiverLandPartner(land) } : {}),
    reife: Boolean(eigeneListe),
  });
  const fest = eigeneListe ? festeOrdnung(anbieter, kategorie, rang) : null;
  const sieger = fest
    ? (anbieter.find((a) => a.id === fest.siegerId) ?? null)
    : siegerDerSeite(anbieter, kategorie, finanzMax);
  const platz = fest
    ? fest.platz
    : rang.nichtBewertet.length === 0
      ? new Map(rang.gerankt.map((b) => [b.anbieter.id, b.platz]))
      : null;
  const nachRang = platz
    ? [...anbieter.filter((a) => platz.has(a.id)).sort((p, q) => platz.get(p.id)! - platz.get(q.id)!), ...anbieter.filter((a) => !platz.has(a.id))]
    : [...anbieter];
  const reihe = sieger ? [...nachRang.filter((a) => a.id === sieger.id), ...nachRang.filter((a) => a.id !== sieger.id)] : nachRang;
  const note = !fest || fest.noteZeigen ? new Map(rang.gerankt.map((b) => [b.anbieter.id, b.note])) : new Map<string, number>();
  const stand: VergleichStand = {
    reihe,
    note,
    zeilen: land === "de" ? grund.zeilen : zeilenFuerLand(grund.zeilen, land),
    anzeige: eigeneListe?.anzeige,
    anzahl: anbieter.length,
  };
  cache.set(schluessel, stand);
  return stand;
};

/** Platz des Anbieters auf der Vergleichsseite (1 zuerst), 0 wenn er fehlt. */
export const platzImVergleich = (art: VergleichArt, land: SeitenLand, id: string): number =>
  vergleichStand(art, land).reihe.findIndex((a) => a.id === id) + 1;

/** Platz des Hauses: wie viele andere Häuser vor seinem besten Tarif stehen, plus 1 (Geschäftskonto: Vivid hat zwei Tarife vorn). */
export const hausPlatzImVergleich = (art: VergleichArt, land: SeitenLand, id: string): number => {
  const reihe = vergleichStand(art, land).reihe;
  const haeuser: string[] = [];
  for (const a of reihe) {
    const h = a.haus ?? a.id;
    if (!haeuser.includes(h)) haeuser.push(h);
    if (a.id === id) return haeuser.indexOf(h) + 1;
  }
  return 0;
};
