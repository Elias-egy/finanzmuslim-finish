/**
 * Werte für „Bei welcher Bank bist du gerade?“ auf der Konto-Seite (Entwurf a2, 31.12.2026). Gerechnet wird wie im Selbsttest
 * (`vergleichZeilen`), hier steht keine eigene Zahl. Nur nachladen (`import()`): `halalFinanzCheck` zieht alle Vergleichsdaten mit.
 */
import { bankNachId, wahlVon } from "@/data/bankSuche";
import { ergebnisAus, vergleichBeideHalal, vergleichZeilen, type VergleichZeile } from "@/data/halalFinanzCheck";

export type EigeneBankVergleich = { name: string; empfehlung: string; zeilen: VergleichZeile[]; beide: string | null };

/** Der Selbsttest rechnet die Sparkasse mit der Haspa. Was das Einzahlen kostet, legt jede Sparkasse selbst fest, darum hier kein Kreuz. */
const JE_SPARKASSE: VergleichZeile["links"] = { text: "je nach Sparkasse" };
/** „kein Dispo“ heißt bei der norisbank: nur, wer ihn beantragt (Beleg `BONUS_KONTEN[0].belege.dispo`: „Auf Antrag und nach Prüfung der Bonität“). */
const NUR_AUF_ANTRAG = "nur auf Antrag";

export const eigeneBankVergleich = (id: string): EigeneBankVergleich | null => {
  const bank = bankNachId(id);
  if (!bank) return null;
  const e = ergebnisAus({ art: "konto", zahlung: "karte-bar", bank: wahlVon(bank) }, "homepage");
  // Der Block steht unter der Nummer 1 und endet mit ihrem Knopf: Empfiehlt der Selbsttest etwas anderes, gibt es keinen Vergleich.
  if (!e || e.art !== "konto" || e.anbieter.out !== "norisbank") return null;
  const zeilen = vergleichZeilen(e).map((z) => ({
    ...z,
    links: bank.gruppe === "sparkasse" && z.label === "Bargeld einzahlen" ? JE_SPARKASSE : z.links,
    rechts: z.label === "Dispo" && z.rechts.ja ? { ...z.rechts, text: NUR_AUF_ANTRAG } : z.rechts,
  }));
  if (!zeilen.length) return null;
  return { name: bank.name, empfehlung: e.anbieter.name, zeilen, beide: vergleichBeideHalal(e) };
};
