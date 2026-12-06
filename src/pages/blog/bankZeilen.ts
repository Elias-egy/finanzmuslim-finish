import { HALAL_EXTRA, HALAL_EXTRA_PUNKTE } from "@/data/halalExtra";
import { KT_FILIAL_STAEDTE, daten, geld, giroAnzahl, giroReihe, istNull, platzVon, tabellenZeile, w, zinsKurz, hatGirocard } from "./bankDaten";

/**
 * Zeilen und Zahlen, die die Bank-Seite (/blog/islamische-bank-deutschland) und die KT-Bank-Seite (/blog/kt-bank-erfahrungen) teilen (SEO107 Nacht, 06.12.2026,
 * Bauzettel 06 Abschnitt 6). Alles kommt aus den Daten des Girokonto-Vergleichs, nichts ist abgetippt.
 */

/**
 * Filialen der KT Bank nach ihrer eigenen Seite (https://www.kt-bank.de/kundenservice/filialen/, gelesen 06.12.2026): Berlin, Frankfurt, Köln, München.
 * Die Städte stehen in `KT_FILIAL_STAEDTE` (bankDaten.ts), eine Quelle für beide Seiten; die FAQ der Bank nennt zusätzlich Mannheim, die Filial-Seite gilt.
 */
export const KT_FILIALEN = KT_FILIAL_STAEDTE;

/**
 * Halal-Extra der KT Bank im Girokonto-Vergleich (VL1, src/data/halalExtra.ts, Regel 19 in rangfolge.ts), erklärt wie Elias es sagt (VW1-01, Vault
 * raw/2026-12-06-elias-vw1-01-wartet-fragen-unnoetig-antworten.md: „ich hab's hoch gewertet, weil es halal ist, aber eben, weil die anderen Sachen eher so echt
 * unterdurchschnittlich sind, kommt man trotzdem nur auf Platz 19“). „nach eigener Angabe“ wie überall auf der Bank-Seite, kein eigenes Halal-Urteil.
 * Fällt das Extra weg, gibt es keinen Satz (null), damit nie ein falscher Grund im Text steht.
 */
export const KT_HALAL_EXTRA = HALAL_EXTRA["kt-bank-girokonto"] ? String(HALAL_EXTRA_PUNKTE).replace(".", ",") : null;
export const ktExtraSaetze = (platz: number, anzahl: number): [string, string] | null =>
  KT_HALAL_EXTRA
    ? [
        `In meinem Vergleich bekommt sie ${KT_HALAL_EXTRA} Punkte extra: Ich habe sie hoch gewertet, weil sie nach eigener Angabe halal arbeitet.`,
        `Weil die anderen Kriterien eher unterdurchschnittlich sind, kommt sie trotzdem nur auf Platz ${platz} von ${anzahl}.`,
      ]
    : null;
export const KT_FILIALEN_QUELLE = "https://www.kt-bank.de/kundenservice/filialen/";

/** Zahl der Konten, bei denen der Anbieter laut den Daten keine Guthabenzinsen zahlt und ab Start keinen Dispo einräumt (Felder `zinsfreiAbStart` und `keinDispoAbStart` „gut“), gezählt über die ganze Liste. */
export const OHNE_ZINS_UND_DISPO = giroReihe.filter((a) => a.werte.zinsfreiAbStart === "gut" && a.werte.keinDispoAbStart === "gut").length;

/** „Mastercard 2,50 € im Monat“ aus dem Feld `debitkarte` („Mastercard, 2,50€“); ein Preis 0 € steht ohne „im Monat“. Der Wert der Daten gilt (Auftrag Hauptsitzung 06.12.). */
export const karteMitPreis = (id: string) => {
  const a = daten(id);
  const m = /^(\w+),\s*(.+)$/.exec(w(a, "debitkarte"));
  if (!m) return "keine";
  const preis = geld(m[2]);
  return `${m[1]} ${preis}${istNull(preis) ? "" : " im Monat"}`;
};

/** „keiner ab Start“, wenn die Daten `keinDispoAbStart` auf „gut“ führen; sonst wirft die Funktion, damit nie ein falscher Wert im Text steht. */
export const dispoKurz = (id: string) => {
  if (daten(id).werte.keinDispoAbStart !== "gut") throw new Error(`${id}: kein Dispo ab Start ist in den Daten nicht „gut“`);
  return "keiner ab Start";
};

/** Abheben in der Zelle: „unbegrenzt“ oder „3 im Monat“ aus dem Feld `abhebungen`. */
export const abhebenKurz = (id: string) => {
  const n = w(daten(id), "abhebungen");
  if (/^unbegrenzt$/i.test(n)) return "unbegrenzt";
  return /^\d+$/.test(n) ? `${n} im Monat` : tabellenZeile(id).abheben;
};

export type VergleichsZeile = { merkmal: string; werte: [string, string] };

/** Die Zeilen der Tabelle KT Bank gegen die Nr. 1 (Bauzettel 1, Abschnitt 6). Reihenfolge: Kosten, Zinsen, Dispo, Karten, Apple Pay, Abheben, Einzahlen, App, Filialen, Platz. */
export const zeilenGegen = (idA: string, idB: string): VergleichsZeile[] => {
  const paar = <T,>(f: (id: string) => T): [T, T] => [f(idA), f(idB)];
  const ja = (id: string, feld: string) => ((daten(id).werte as Record<string, unknown>)[feld] === true ? "ja" : "nein");
  return [
    { merkmal: "Kontoführung", werte: paar((id) => geld(w(daten(id), "kontofuehrung")) + " im Monat") },
    { merkmal: "Zinsen aufs Guthaben laut Anbieter", werte: paar(zinsKurz) },
    { merkmal: "Dispo", werte: paar(dispoKurz) },
    { merkmal: "Girocard", werte: paar((id) => (hatGirocard(id) ? geld(w(daten(id), "girocard")) : "keine")) },
    { merkmal: "Mastercard", werte: paar(karteMitPreis) },
    { merkmal: "Apple Pay und Google Pay", werte: paar((id) => ja(id, "applePay")) },
    { merkmal: "Bargeld abheben", werte: paar(abhebenKurz) },
    { merkmal: "Bargeld einzahlen", werte: paar((id) => tabellenZeile(id).einzahlen) },
    { merkmal: "App-Bewertung (App Store)", werte: paar((id) => `${w(daten(id), "appIos")}`) },
    { merkmal: "Filialen", werte: paar((id) => ja(id, "filialen")) },
    { merkmal: "Platz im Vergleich", werte: paar((id) => `${platzVon(id)} von ${giroAnzahl}`) },
  ];
};

/**
 * „Passt zu“ je Konto (03-regeln B7: zuletzt in der Tabelle), für die Bank-Seite (KT Bank gegen Top 3) und Girokonto ohne Zinsen (Kosten der Top 3), SEO108.
 * Nur aus den Daten und Elias' Wort; die Tests beider Seiten halten die Felder dahinter fest.
 * KT Bank: Elias SEO107-01 Z. 8 („willst du aber nur ein Konto haben, um Geld zu lagern? … dann ist es meine Empfehlung“).
 * Norisbank: `passtZu` ihres Eintrags auf der Bank-Seite (Hauptkonto, Bargeld einzahlen an Automaten der Deutschen Bank). BBBank: Filialen ja, Einzahlen in Filialen.
 * Consorsbank: keine Filialen, kostenlos ab Geldeingang (kontofuehrung „0 € ab 700 € Geldeingang oder unter 31“).
 */
export const PASST_ZU_KONTO: Record<string, string> = {
  "kt-bank-girokonto": "Geld lagern bei einer islamischen Bank",
  "norisbank-top-girokonto": "Hauptkonto, auch mit Bargeld",
  "bbbank-bettersmart": "Konto mit Filiale vor Ort",
  "consorsbank-girokonto": "Online-Konto mit festem Geldeingang",
};
