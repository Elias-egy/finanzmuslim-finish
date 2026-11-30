import { spanneVeraenderung, zeitraumReihe, type ChartZeitraum, type Kurs } from "@/lib/kurse";

/**
 * Wertentwicklung über 1, 3 und 5 Jahre als Tabelle (SEO92, Plan 2026-11-30-seo89-anlagen-seiten-strategie.md Abschnitt 3.3 Punkt 5:
 * „KI mag Zahlen“, Guide D58; Leser-Skill Regel 6: Rendite über fünf, drei und ein Jahr interessiert die Leser).
 *
 * Dieselbe Rechnung wie die Liste und der Kursverlauf: `zeitraumReihe` plus `spanneVeraenderung` aus kurse.ts. Reicht die Kursreihe nicht bis an
 * den Anfang des Zeitraums, kommt `null` und die Tabelle zeigt „keine Daten“ statt einer Zahl, die nur einen Teil des Zeitraums misst.
 * „Aus 1.000 € wurden“ ist nur die Kursveränderung auf einen greifbaren Betrag gerechnet (Leser-Skill: Zahlen als Euro), ohne Kosten beim Anbieter.
 */
export const WERT_ZEITRAEUME: { key: ChartZeitraum; label: string }[] = [
  { key: "1j", label: "1 Jahr" },
  { key: "3j", label: "3 Jahre" },
  { key: "5j", label: "5 Jahre" },
];

export const EINSATZ = 1000;

export type WertZeile = { key: ChartZeitraum; label: string; prozent: number | null; aus: number | null };

export const wertentwicklungFuer = (kurs: Kurs | undefined): WertZeile[] =>
  WERT_ZEITRAEUME.map(({ key, label }) => {
    const prozent = spanneVeraenderung(zeitraumReihe(kurs, key).reihe);
    return { key, label, prozent, aus: prozent === null ? null : Math.round(EINSATZ * (1 + prozent / 100)) };
  });
