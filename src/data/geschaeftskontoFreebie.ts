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
import { geschaeftsReihe, geschaeftsTop } from "@/data/geschaeftsRatgeber";
import type { RohAnbieter } from "@/data/vergleichHelfer";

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

/** BF1: Stellen, die nicht an einem Partner hängen: zweiter Knopf der Nummer 1 (nach „Du musst nichts wechseln“) und die Zeile für GmbH und UG. */
export const GK_STELLE = { einsZwei: "gkeins2", gmbh: "gkgmbh" } as const;

export const partnerVon = (a: RohAnbieter): string => (a.link ?? "").replace(/^\/out\//, "").split("?")[0];

export const gkSrc = (a: RohAnbieter): string => (GK_SRC as Record<string, string>)[partnerVon(a)] ?? GK_SRC.weitere;

export const gkLink = (a: RohAnbieter): string => `${a.link}?src=${gkSrc(a)}`;

const gruen = (a: RohAnbieter) =>
  a.werte.zinsfreiAbStart === "gut" && a.werte.keinDispoAbStart === "gut" && a.werte.karteOhneKredit === "gut";

/**
 * Platz 1 bis 3 in der Reihenfolge des Geschäftskonto-Vergleichs: je Haus das erste Konto, alle drei Halal-Merkmale grün. Es zählt die echte
 * Top 3, nicht nur Konten mit Partnerlink (Regelbuch freebies-und-guides, Elias VG26-02: „meine Top 3 muss nicht die mit dem Partnerlinks sein“).
 * Ohne Partnerlink führt die Karte in den Vergleich statt zum Anbieter (LG3d, Elias 22.12.2026: „alles wo wir keinen Partnerlink haben, auch
 * nicht dahinführen“). Gleiche Auswahl wie „Konten im Test“ auf /vergleich/geschaeftskonto (`geschaeftsTop`). BF1 (23.12.2026): Bis dahin fiel ein Konto ohne Partnerlink still heraus, seit `NORMALER_LINK_AKTIV` aus ist; so stand
 * bunq auf Platz 3, obwohl der Vergleich Finom Solo davor führt.
 */
export const GESCHAEFT_PLAETZE: RohAnbieter[] = geschaeftsTop.slice(0, 3);

/**
 * BF1: Ist Platz 1 nur für Freiberufler und Gewerbe, steht in seiner Karte das beste Konto desselben Hauses für Gesellschaften (GbR, UG, GmbH) (bei Vivid
 * Business Free Start), mit Partnerlink und drei grünen Halal-Merkmalen, aus der Reihenfolge des Vergleichs. Sonst nichts.
 */
export const GESCHAEFT_GMBH: RohAnbieter | null = (() => {
  const eins = GESCHAEFT_PLAETZE[0];
  if (!eins || eins.werte.kapitalgesellschaft === true) return null;
  return (
    geschaeftsReihe.find((a) => (a.haus ?? a.id) === (eins.haus ?? eins.id) && a.werte.kapitalgesellschaft === true && gruen(a) && Boolean(a.link)) ??
    null
  );
})();
