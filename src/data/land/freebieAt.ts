/**
 * Österreich-Fassung der Freebies KONTO (/at/vorlagen/girokonto-bonus) und BROKER (/at/vorlagen/broker-vergleich).
 *
 * VG26 (Elias 06.12.2026, Vault raw/2026-12-06-elias-vg26-01-at-ch-zusammen-intern-partnerlinks-freebies-at-version.md):
 * „wenn du auf Österreich klickst, ein neues Freebie erscheint … das Österreich-Freebie, aber in 1:1 im gleichen Stil, nur natürlich
 * mit den anderen Konten. Und das kannst du umsetzen für auch bei Broker … Aber finde dein Match gibt es da erstmal nicht.“
 *
 * Nichts von Hand: Die Reihenfolge ist die des Österreich-Vergleichs, wie ihn /at/vergleich/girokonto und /at/vergleich/depot zeigen
 * (`rangfolge` plus `festeOrdnung`, dieselben Aufrufe wie `VergleichsSeite.tsx`). Jeder Wert kommt aus der Zeile dieses Vergleichs.
 *
 * - Konto: die ersten drei des Girokonto-Vergleichs (Elias: „mit meinen anderen 3 Konten“). Wer keinen eigenen Partnerweg hat, bekommt
 *   keinen Anbieter-Knopf, nur den Weg in den Vergleich (Regel wie im Vergleich: kein Knopf ohne Partnerlink).
 * - Broker: die ersten drei des Depot-Vergleichs, die echte Top 3 (Elias VG26-02, 06.12.2026: „meine Top 3 muss nicht die mit dem
 *   Partnerlinks sein, sondern die man wirklich in meiner Top 3 ist“; Regelbuch freebies-und-guides.md Gilt „Aufrufe und Werbung“).
 *   Ohne eigenen Partnerweg kein Anbieter-Knopf, sondern der Weg in den Vergleich, wie beim Konto.
 */
import { landVergleich } from "@/data/land";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { DEPOT_FINANZ_MAX, GIRO_FINANZ_MAX } from "@/data/finanzMax";
import { partnerLinks } from "@/data/partnerLinks";
import { rangfolge } from "@/lib/rangfolge";
import { festeOrdnung } from "@/lib/landRangfolge";
import { aktiverLandPartner } from "@/data/land/partnerAktiv";

export const AT_GIRO_VERGLEICH_PFAD = "/at/vergleich/girokonto";
export const AT_DEPOT_VERGLEICH_PFAD = "/at/vergleich/depot";

/** Kennungen der Stellen (src/lib/attribution.ts), höchstens zwölf Zeichen, klein. */
export const AT_SRC = {
  kontoNr1: "atgbnr1",
  kontoNr1b: "atgbnr1b",
  kontoAlt: "atgbalt",
  broker: "atbv",
  /** Knopf je Platz im Broker-Freebie Österreich (Platz 1 bis 3), Kennung des Wegs in den Vergleich ist `broker`. */
  brokerPlatz: ["atbv1", "atbv2", "atbv3"],
} as const;

type Ordnung = { geordnet: RohAnbieter[]; stand: string | null; anzahl: number };

const ordne = (pfad: string, kategorie: "girokonto" | "depot", finanzMax: typeof GIRO_FINANZ_MAX | typeof DEPOT_FINANZ_MAX): Ordnung => {
  const liste = landVergleich("at", pfad.replace(/^\/at/, ""));
  if (!liste || liste.entwurf || liste.anbieter.length === 0) return { geordnet: [], stand: null, anzahl: 0 };
  const anbieter = liste.anbieter;
  const rang = rangfolge(anbieter, kategorie, { finanzMax, anteilN: liste.anteilN, land: "at", partnerAktiv: aktiverLandPartner("at"), reife: true });
  const fest = festeOrdnung(anbieter, kategorie, rang);
  // LG3e: nur Bewertete, in der Reihenfolge der Seite (Grau ohne Platz bleibt draußen).
  const geordnet = anbieter.filter((a) => fest.platz.has(a.id)).sort((p, q) => fest.platz.get(p.id)! - fest.platz.get(q.id)!);
  return { geordnet, stand: liste.stand, anzahl: anbieter.length };
};

/** Kurzname aus `/out/<kurzname>`, nur wenn der Partnerlink aktiv ist. */
export const aktiverKurzname = (a: RohAnbieter): string | null => {
  const k = typeof a.link === "string" && a.link.startsWith("/out/") ? a.link.slice(5).split("?")[0] : null;
  return k && partnerLinks.some((p) => p.kurzname === k && p.aktiv) ? k : null;
};

const text = (a: RohAnbieter, k: string): string => {
  const v = (a.werte as Record<string, unknown>)[k];
  return v == null ? "" : String(v).replace(/(\d)€/g, "$1 €");
};

/* ------------------------------------------------------------------ Konto */

export type AtKonto = {
  id: string;
  name: string;
  domain: string;
  /** Kurzname des aktiven Partnerlinks, sonst null (dann kein Anbieter-Knopf). */
  out: string | null;
  zinsfrei: boolean;
  keinDispo: boolean;
  /** „Immer 0 €“ oder die Bedingung aus dem Vergleich. */
  kosten: string;
  karte: string;
  bargeld: string;
  auslandAbheben: string;
};

/** „0 € ab 700 € Geldeingang oder unter 28, sonst 4,50 €“ wird „ab 700 € Geldeingang oder unter 28, sonst 4,50 €“. */
const kostenKurz = (k: string) => (/^0 ?€$/.test(k.trim()) ? "Immer 0 €" : k.replace(/^0 ?€ /, ""));

const giro = ordne(AT_GIRO_VERGLEICH_PFAD, "girokonto", GIRO_FINANZ_MAX);

export const AT_KONTEN: AtKonto[] = giro.geordnet.slice(0, 3).map((a) => ({
  id: a.id,
  name: a.name,
  domain: a.domain ?? "",
  out: aktiverKurzname(a),
  zinsfrei: text(a, "zinsfreiAbStart") === "gut",
  keinDispo: text(a, "keinDispoAbStart") === "gut",
  kosten: kostenKurz(text(a, "kontofuehrung")),
  karte: text(a, "debitkarte"),
  bargeld: text(a, "bargeldEinzahlen"),
  auslandAbheben: text(a, "auslandFremdAbheben"),
}));

export const AT_KONTEN_VERGLICHEN = giro.anzahl;
export const AT_GIRO_STAND = giro.stand;

/* ------------------------------------------------------------------ Broker */

export type AtBroker = {
  id: string;
  name: string;
  domain: string;
  /** Kurzname des aktiven Partnerlinks, sonst null (dann kein Anbieter-Knopf, nur der Weg in den Vergleich). */
  out: string | null;
  etfs: string;
  sukuk: string;
  gold: string;
  depotgebuehr: string;
  order: string;
  sparplanAb: string;
  sparplanKosten: string;
  zinsfrei: boolean;
};

const depot = ordne(AT_DEPOT_VERGLEICH_PFAD, "depot", DEPOT_FINANZ_MAX);

/** Erster Eurobetrag einer Angabe: „0,95 € je Order unter 500 € …“ wird „0,95 €“. */
const ersterBetrag = (s: string) => s.match(/^([\d.,]+)\s?€/)?.[1].concat(" €") ?? s;

export const AT_BROKER: AtBroker[] = depot.geordnet
  .slice(0, 3)
  .map((a) => ({
    id: a.id,
    name: a.name,
    domain: a.domain ?? "",
    out: aktiverKurzname(a),
    etfs: text(a, "halalEtfsFonds") || "–",
    sukuk: text(a, "halalSukuk") || "–",
    gold: text(a, "halalEdelmetalle") || "–",
    depotgebuehr: text(a, "depotgebuehr").split(",")[0],
    order: ersterBetrag(text(a, "orderkosten")),
    sparplanAb: ersterBetrag(text(a, "sparrate")),
    sparplanKosten: text(a, "etfSparplanKosten"),
    zinsfrei: text(a, "zinsfreiAbStart") === "gut",
  }));

export const AT_DEPOTS_VERGLICHEN = depot.anzahl;
export const AT_DEPOT_STAND = depot.stand;
