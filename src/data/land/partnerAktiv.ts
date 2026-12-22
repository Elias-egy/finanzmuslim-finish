import { findPartnerLink } from "@/data/partnerLinks";
import type { RohAnbieter } from "@/data/vergleichHelfer";

/**
 * Regel 25 in `src/lib/rangfolge.ts` (Elias, 22.12.2026, LG3e; Vault raw/2026-12-22-elias-lg3e-01-easybank-gleichstand-vorn-trade-republic-zu-weit-vorn.md): Bei gleicher
 * angezeigter Note steht in einer Länderliste der Anbieter mit aktivem Partnerlink vorn. Diese Funktion sagt, ob der Anbieter einen hat: `link` ist `/out/<kurzname>` mit dem
 * Ländersuffix, der Eintrag in `partnerLinks.ts` ist aktiv (zurückgestellte sind dort inaktiv) und gehört zum Land. Sie bleibt hier, damit `rangfolge.ts` frei von Linkdaten bleibt
 * (Regel 20). Sie fließt nur in die Reihenfolge bei Gleichstand ein, nie in eine Note.
 */
export const aktiverLandPartner =
  (land: "at" | "ch") =>
  (a: RohAnbieter): boolean => {
    const k = a.link?.match(/^\/out\/([^/?]+)/)?.[1];
    if (!k || !k.endsWith(`-${land}`)) return false;
    const e = findPartnerLink(k);
    return Boolean(e?.aktiv) && (e?.land ?? "de") === land;
  };
