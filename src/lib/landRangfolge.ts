import type { RohAnbieter } from "@/data/vergleichHelfer";
import { anzeigeNote } from "@/lib/anzeigeNote";
import { BASIS, LINK_VORRANG, type RangKategorie, type Rangliste } from "@/lib/rangfolge";

/**
 * Feste Rangfolge der Länderlisten (DACH1, 23.11.2026). Vorbild ist die feste Reihenfolge, die der deutsche Code vom
 * 08.11. bis 15.11.2026 setzte (`LESER_REIHENFOLGE` und `leserZuerst` in `src/lib/rangfolge.ts`, Commit 55cb5c8): die
 * genannten Einträge in dieser Reihenfolge vorn, danach der Rest. Die Note rechnet `rangfolge()` wie in Deutschland.
 *
 * Es bleiben drei deutsche Regeln:
 * - Regel 6 (Elias A11: „nicht etwas auf die 1 packen, wo wir keinen Link haben“): Platz 1 bekommt nur ein Eintrag mit
 *   eigenem Link und ohne Einschränkung. Erfüllt der erste der Liste das nicht, rückt der erste, der es erfüllt, nach vorn,
 *   alle anderen behalten ihre Reihenfolge.
 * - Regel 16 (Elias, 01.12.2026): Auch Platz 2 bekommt einen Eintrag mit eigenem Link, wenn es einen gibt (Zins belegt aus oder abschaltbar,
 *   keine rote Grundlage); alle anderen behalten ihre Reihenfolge.
 * - Ausnahme Österreich (Elias, 01.12.2026, VG19-02, wörtlich: „Trade Republic auf 2“, Vault raw/2026-12-01-elias-vg19-02-tr-platz-2-at-fq-neu-beantragen.md):
 *   Im Depot-, Edelmetall- und ETF-Sparplan-Vergleich Österreich steht Trade Republic auf Platz 2, obwohl er dort noch keinen eigenen Partnerlink hat
 *   (Impact in Prüfung, FinanceQuality neu beantragt). Platz 1 bleibt der Eintrag mit gültigem Link (Traders Place), alle anderen folgen nach Note.
 *   Die Ausnahme ersetzt für diese drei Listen die Regel 16; sie gilt nur für die IDs in `PLATZ_ZWEI_OHNE_LINK_AT`. Girokonto, Krypto, Deutschland
 *   und die Schweiz behalten Regel 16.
 * - Regel 7 (Elias A11: „die Sterne dürfen ja nicht in der falschen Reihenfolge sein“): Die Note steht nur, wenn jeder
 *   Eintrag eine hat und sie in der festen Reihenfolge nie steigt. Sonst zeigt die Seite Plätze ohne Note.
 */
export type FesteOrdnung = {
  /** Platz je Anbieter-ID, 1 zuerst, ohne geteilte Plätze. */
  platz: Map<string, number>;
  /** Wer im Kasten „Unsere Nummer 1“ steht: Platz 1, wenn er Link und keine Einschränkung hat. */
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
 * Ausnahme zu Regel 16 (Elias, 01.12.2026, VG19-02: „Trade Republic auf 2“): Diese Einträge stehen auf Platz 2, auch ohne eigenen Link. Nur Österreich,
 * nur Depot, Edelmetalle und ETF-Sparplan. Hat Trade Republic später einen Link, ändert sich an der Reihenfolge nichts.
 */
export const PLATZ_ZWEI_OHNE_LINK_AT: ReadonlySet<string> = new Set(["trade-republic-depot-at", "trade-republic-depot-gold-at", "trade-republic-sparplan-at"]);

export const festeOrdnung = (
  anbieter: readonly RohAnbieter[],
  reihenfolge: readonly string[],
  kategorie: RangKategorie,
  rang: Rangliste | null,
): FesteOrdnung => {
  const nachId = new Map(anbieter.map((a) => [a.id, a]));
  const vorn = reihenfolge.map((id) => nachId.get(id)).filter((a): a is RohAnbieter => a !== undefined);
  const rest = anbieter.filter((a) => !reihenfolge.includes(a.id));
  const liste = [...vorn, ...rest];

  const mussLink = LINK_VORRANG.has(kategorie);
  const geeignet = (a: RohAnbieter) => ohneEinschraenkung(a, kategorie, rang) && (!mussLink || Boolean(a.link));
  const erster = liste.findIndex(geeignet);
  if (erster > 0) liste.unshift(...liste.splice(erster, 1));

  // Regel 16 (Elias, 01.12.2026, VG18: „Wir wollen die ersten 1-2 Plätze auf jeden Fall als Link haben.“): Hat Platz 2 keinen Link, rückt der beste
  // Eintrag dahinter nach vorn, der einen Link hat, Zins belegt aus oder abschaltbar („gut“) und keine rote Grundlage. Alle anderen behalten
  // ihre Reihenfolge nach Note. Gibt es keinen, bleibt Platz 2 nach Note (Lücke, bis eine Zusage kommt).
  const basisKategorie = kategorie === "depot" || kategorie === "girokonto" || kategorie === "krypto" ? BASIS[kategorie] : [];
  const platzZweiOk = (a: RohAnbieter) => Boolean(a.link) && a.werte.zinsfreiAbStart === "gut" && !basisKategorie.some((k) => a.werte[k] === "schlecht");
  // Ausnahme Österreich (VG19-02): Trade Republic steht auf Platz 2, auch ohne Link; dann zieht Regel 16 niemand anderen nach vorn.
  const ausnahme = liste.findIndex((a, i) => i > 0 && PLATZ_ZWEI_OHNE_LINK_AT.has(a.id));
  if (liste.length > 2 && liste[0].link && ausnahme > 0) {
    if (ausnahme > 1) liste.splice(1, 0, ...liste.splice(ausnahme, 1));
  } else if (liste.length > 2 && liste[0].link && !liste[1].link) {
    const zweiter = liste.findIndex((a, i) => i > 1 && platzZweiOk(a));
    if (zweiter > 1) liste.splice(1, 0, ...liste.splice(zweiter, 1));
  }

  const platz = new Map(liste.map((a, i) => [a.id, i + 1]));
  const siegerId = liste.length > 0 && geeignet(liste[0]) && Boolean(liste[0].link) ? liste[0].id : null;

  const note = new Map(rang?.gerankt.map((b) => [b.anbieter.id, anzeigeNote(b.note)]) ?? []);
  const noten = liste.map((a) => note.get(a.id));
  const noteZeigen = noten.every((n) => n !== undefined) && noten.every((n, i) => i === 0 || n! <= noten[i - 1]!);
  return { platz, siegerId, noteZeigen };
};
