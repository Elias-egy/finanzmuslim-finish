import { FREEBIE_LAND, LAND_VERGLEICH_PFADE, landFreigegebenSchlank, landHatFreigegebenesSchlank } from "@/data/land/freigabe";
import { NUR_DEUTSCHLAND, OHNE_WEICHE_PFADE } from "@/data/land/nurDeutschland";
import { landAusPfad, landPfad, type Land } from "@/lib/land";

const ohneSchraegstrich = (pfad: string): string => (pfad.length > 1 ? pfad.replace(/\/+$/, "") : pfad);

/**
 * Wohin ein Besucher mit diesem Land von einer deutschen Adresse aus kommt (VG21, 01.12.2026, Plan Schritt 2), oder null,
 * wenn die Seite so bleibt. Eine Stelle für die Seitenumstellung (`LandWeiche`), den Knopf-Sprung zu `/out` und die Seite
 * `/out`, damit nicht rund 60 Dateien einzeln umgebaut werden.
 *
 * - `/vergleich/<x>` mit Länderliste wird zu `/at/vergleich/<x>`, `/vergleiche` zu `/at/vergleiche`.
 * - Die Freebies KONTO und BROKER mit Länderfassung (`FREEBIE_LAND`) gehen still auf `/at/vorlagen/…` (VG27, Elias VG26-01, VG19-05).
 * - `/out/<deutscher Kurzname>` der fünf Vergleiche wird zum Vergleich des Landes (Karte `nurDeutschland.ts`).
 * - Alles andere, Deutschland, jede Länderadresse und ein Land ohne fertige Liste (Schweiz, Entwurf): null.
 *
 * `von` ist die Seite, auf der geklickt wurde (nur für `/out`): Auf dem Geschäftskonto gilt die Karte nie.
 */
export const landZiel = (pfad: string, land: Land, von?: string): string | null => {
  if (land === "de" || landAusPfad(pfad) !== "de") return null;
  const p = ohneSchraegstrich(pfad);
  if (p === "/vergleiche") return landHatFreigegebenesSchlank(land) ? landPfad(p, land) : null;
  if (LAND_VERGLEICH_PFADE.includes(p)) return landFreigegebenSchlank(land, p) ? landPfad(p, land) : null;
  if (FREEBIE_LAND[land].includes(p)) return landPfad(p, land);
  const out = p.match(/^\/out\/([^/]+)$/);
  if (!out) return null;
  if (von && OHNE_WEICHE_PFADE.some((x) => ohneSchraegstrich(von) === x || ohneSchraegstrich(von).startsWith(`${x}/`))) return null;
  let kurzname: string;
  try {
    kurzname = decodeURIComponent(out[1]);
  } catch {
    return null;
  }
  const kategorie = Object.prototype.hasOwnProperty.call(NUR_DEUTSCHLAND, kurzname) ? NUR_DEUTSCHLAND[kurzname] : undefined;
  if (!kategorie) return null;
  const vergleich = `/vergleich/${kategorie}`;
  return landFreigegebenSchlank(land, vergleich) ? landPfad(vergleich, land) : null;
};
