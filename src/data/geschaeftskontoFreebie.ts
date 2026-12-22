/**
 * Platz 1 bis 3 der Seite /vorlagen/geschaeftskonto-vergleich (Freebie „Meine Top 3 Geschäftskonten“, Elias 03.12.2026:
 * „Freebie Top 3 Geschäftskonten im Vergleich als Freebie“; ManyChat-Stichwort „Business“ liefert es). Gleiches Muster wie
 * `brokerSeitePlaetze.ts` und `girokontoBonus.ts`.
 *
 * Die Seite führt keine eigene Reihenfolge: Sie liest die Rangfolge des Geschäftskonto-Vergleichs (`geschaeftsReihe`,
 * /vergleich/geschaeftskonto) und nimmt die ersten drei Konten mit eigenem Partnerlink, bei denen alle drei Halal-Merkmale
 * des Vergleichs grün sind (ohne Guthabenzins nutzbar, kein Dispo ab Start, Karte ohne Kredit). Je Haus ein Konto, wie bei
 * „Konten im Test“ (`geschaeftsTop`): zwei N26-Tarife nebeneinander helfen dem Leser nicht. Kein Wert steht hier von Hand,
 * jede Zeile kommt aus den Daten des Vergleichs; Belege liegen dort im Feld quellen.
 */
import { geschaeftsReihe } from "@/data/geschaeftsRatgeber";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { normalerLink } from "@/lib/anbieterZiel";

/** Seite der ganzen Rangliste: direkter Link „zum ganzen Vergleich“, ohne Umweg. */
export const GESCHAEFT_VERGLEICH_PFAD = "/vergleich/geschaeftskonto";

/** Kennung je Partner (`src/lib/attribution.ts`, gk plus Partner), höchstens zwölf Zeichen, klein. */
export const GK_SRC = {
  "n26-business": "gknb",
  "vivid-business": "gkvb",
  /** DR33: Vivid Freelance ist dasselbe Programm, gleiche Kennung. */
  "vivid-freelance": "gkvb",
  accountable: "gkac",
  bunq: "gkbq",
  tide: "gktd",
  /** Jeder andere Partner, der in die Top 3 rückt. */
  weitere: "gkgk",
} as const;

export const partnerVon = (a: RohAnbieter): string => (a.link ?? "").replace(/^\/out\//, "").split("?")[0];

export const gkSrc = (a: RohAnbieter): string => (GK_SRC as Record<string, string>)[partnerVon(a)] ?? GK_SRC.weitere;

export const gkLink = (a: RohAnbieter): string => `${a.link}?src=${gkSrc(a)}`;

const gruen = (a: RohAnbieter) =>
  a.werte.zinsfreiAbStart === "gut" && a.werte.keinDispoAbStart === "gut" && a.werte.karteOhneKredit === "gut";

/**
 * Platz 1 bis 3 in der Reihenfolge des Geschäftskonto-Vergleichs: je Haus das erste Konto, alle drei Halal-Merkmale grün, mit Knopf
 * (Partnerlink oder normaler Link, wie im Geschäftskonto-Check). Seit VW6D (16.12.2026) zählt die echte Top 3, nicht nur Konten mit
 * Partnerlink (Regelbuch freebies-und-guides, Elias VG26-02: „meine Top 3 muss nicht die mit dem Partnerlinks sein“); ohne Partnerlink
 * führt die Karte in den Vergleich statt zum Anbieter.
 */
export const GESCHAEFT_PLAETZE: RohAnbieter[] = (() => {
  const gesehen = new Set<string>();
  const aus: RohAnbieter[] = [];
  for (const a of geschaeftsReihe) {
    const haus = a.haus ?? a.id;
    const knopf = Boolean(a.link) || normalerLink({ name: a.name, domain: a.domain }) !== null;
    if (!knopf || !gruen(a) || gesehen.has(haus)) continue;
    gesehen.add(haus);
    aus.push(a);
  }
  return aus.slice(0, 3);
})();
