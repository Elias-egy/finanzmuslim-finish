import type { AnbieterSeite } from "./typ";

/**
 * Lädt jede Datei in `seiten/` (LGA6). Eigene Datei, weil nur sie `import.meta.glob` kennt: Vite und Vitest lösen es auf,
 * das Skript für Sitemap und Prerender (scripts/routen-laden.mjs, esbuild) ersetzt genau diese Datei durch feste Importe.
 */
export const geladeneSeiten = import.meta.glob<{ default: AnbieterSeite }>("./seiten/*.ts", { eager: true });
