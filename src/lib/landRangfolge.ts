import type { RohAnbieter } from "@/data/vergleichHelfer";
import { anzeigeNote } from "@/lib/anzeigeNote";
import { BASIS, type RangKategorie, type Rangliste } from "@/lib/rangfolge";

/**
 * Rangfolge der Länderlisten (Österreich, Schweiz). Seit 07.12.2026 (Elias SEO115-07, „mach die Rangfolge oder mach die Methodik so und gib an,
 * dass sie komplett unabhängig ist“, Regel 20 in `src/lib/rangfolge.ts`) gibt es hier nichts mehr von Hand: Die Reihenfolge ist die Reihenfolge der
 * Formel (`rangfolge()`, dieselbe Rechnung wie in Deutschland), ein Partnerlink zählt weder für Platz 1 noch für Platz 2 noch bei gleicher Note.
 * Aufgehoben sind die feste `reihenfolge` der Länderdaten (DACH1, 23.11.2026; die Felder liegen als Daten weiter in `src/data/land/*.ts`, werden aber
 * nicht mehr gelesen), Regel 6 mit Link-Pflicht, Regel 16 (Platz 2 mit Link) und die Ausnahme Österreich (`LISTEN_NACH_NOTE_AT`, VG19-02/-03).
 *
 * Es bleibt Regel 7 (Elias A11: „die Sterne dürfen ja nicht in der falschen Reihenfolge sein“): Die Note steht nur, wenn jeder Eintrag eine hat und
 * sie in dieser Reihenfolge nie steigt. Sonst zeigt die Seite Plätze ohne Note.
 */
export type FesteOrdnung = {
  /** Platz je Anbieter-ID, 1 zuerst, ohne geteilte Plätze. */
  platz: Map<string, number>;
  /** Wer im Kasten „Unsere Nummer 1“ steht: Platz 1, wenn er ohne Einschränkung ist (Zins-Tor grün, keine rote Grundlage). Der Partnerlink zählt nicht. */
  siegerId: string | null;
  /** Die Note zeigen: alle haben eine, und sie steigt in der Reihenfolge nie. */
  noteZeigen: boolean;
};

/** Ohne Einschränkung im Sinne von Regel 5 und 6: Zins-Tor grün, keine rote Grundlage, im Girokonto kein Dispo ab Start. */
const ohneEinschraenkung = (a: RohAnbieter, kategorie: RangKategorie, rang: Rangliste | null): boolean => {
  const bewertet = rang?.gerankt.find((b) => b.anbieter.id === a.id);
  if (bewertet) return bewertet.uneingeschraenkt;
  if (a.abgeraten || a.werte.zinsfreiAbStart !== "gut") return false;
  const basis = kategorie === "depot" || kategorie === "girokonto" || kategorie === "krypto" ? BASIS[kategorie] : [];
  if (basis.some((k) => a.werte[k] === "schlecht")) return false;
  return !(kategorie === "girokonto" && a.werte.keinDispoAbStart === "teils");
};

/**
 * Die Ordnung einer Länderliste aus der Formel: Platz nur für die Gerankten in der Reihenfolge von `rangfolge()`. Wer noch keine Note hat (nicht bewertet,
 * abgeraten), bekommt keinen Platz und steht dahinter (LG3e, Elias 22.12.2026: grau am Rand „Noch keine endgültige Bewertung“). Die Note steht, wenn
 * jeder Gerankte eine hat und sie in der Reihenfolge nie steigt; Unbewertete kippen sie nicht.
 */
export const festeOrdnung = (anbieter: readonly RohAnbieter[], kategorie: RangKategorie, rang: Rangliste | null): FesteOrdnung => {
  const nachId = new Map(anbieter.map((a) => [a.id, a]));
  const vorn = (rang?.gerankt ?? []).map((b) => nachId.get(b.anbieter.id)).filter((a): a is RohAnbieter => a !== undefined);
  const liste = rang ? vorn : [...anbieter];

  const platz = new Map(liste.map((a, i) => [a.id, i + 1]));
  const siegerId = liste.length > 0 && ohneEinschraenkung(liste[0], kategorie, rang) ? liste[0].id : null;

  const note = new Map(rang?.gerankt.map((b) => [b.anbieter.id, anzeigeNote(b.note)]) ?? []);
  const noten = liste.map((a) => note.get(a.id));
  const noteZeigen = noten.length > 0 && noten.every((n) => n !== undefined) && noten.every((n, i) => i === 0 || n! <= noten[i - 1]!);
  return { platz, siegerId, noteZeigen };
};
