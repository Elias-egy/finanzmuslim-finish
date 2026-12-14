import { zeigbar } from "@/lib/vollstaendig";
import { brokerVergleich, DEPOT_ZEILEN } from "../brokerVergleich";

/**
 * Nicht im Depot-Vergleich Deutschland und nicht im ETF-Sparplan-Vergleich (Elias, 08.12.2026, SEO115-16, wörtlich: „Trading 212 fliegt raus. An sich
 * aus dem Vergleich. Die haben mir voll oft nicht geantwortet zu Infos und so … dann bewerte ich die einfach gar nicht.“, Vault
 * raw/2026-12-08-elias-seo115-16-methodik-entscheidung-sbroker-flatex-vl.md). Österreich, Edelmetalle und die Daten selbst bleiben unverändert.
 */
export const AUS_DEM_DEPOT_VERGLEICH: readonly string[] = ["trading-212-depot"];

/** Was der Depot-Vergleich zeigt. Regeln für alle sechs: `src/data/vergleichAnzeige.ts`. */
export const depotAnzeige = zeigbar(
  brokerVergleich.filter((a) => !AUS_DEM_DEPOT_VERGLEICH.includes(a.id)),
  "depot",
  DEPOT_ZEILEN,
);
