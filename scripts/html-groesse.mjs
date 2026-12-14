/**
 * Wächter gegen Googles 2-MB-Grenze je HTML-Seite (SEO106, Tempo-Bau B1).
 *
 * Googlebot liest von jeder HTML-Datei nur die ersten 2 MB, gerechnet auf die UNGEPACKTEN Daten;
 * was dahinter steht, wird nicht zur Indexierung weitergegeben (developers.google.com/search/docs/crawling-indexing/googlebot).
 * Bei den Vergleichen stehen Fragen und Links am Ende. Wächst eine Seite über die Grenze, fehlen sie zuerst.
 *
 * Gemessen werden die Bytes der fertig gebauten HTML-Dateien in dist (Dezimal-MB, also etwas strenger als 2 MiB).
 *   ab 1,5 MB: Warnung, der Bau läuft weiter
 *   ab 1,8 MB: Fehler, der Bau bricht ab
 *
 * Genutzt von scripts/prerender-pruefen.mjs (npm run seo:pruefen, läuft in der Auslieferung nach dem Bau).
 * Von Hand: node scripts/html-groesse.mjs [dist-Ordner]
 */
import { readdirSync, statSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";

export const GRENZE_WARNUNG = 1_500_000;
export const GRENZE_FEHLER = 1_800_000;

/** Alle .html-Dateien unter `ordner` mit ihrer Größe in Bytes, größte zuerst. */
export const htmlGroessen = (ordner) => {
  const liste = [];
  const durchsuchen = (pfad) => {
    for (const eintrag of readdirSync(pfad, { withFileTypes: true })) {
      const voll = join(pfad, eintrag.name);
      if (eintrag.isDirectory()) durchsuchen(voll);
      else if (eintrag.name.endsWith(".html")) {
        liste.push({ datei: "/" + relative(ordner, voll).split("\\").join("/"), bytes: statSync(voll).size });
      }
    }
  };
  durchsuchen(ordner);
  return liste.sort((a, b) => b.bytes - a.bytes);
};

/** Teilt die Liste in Fehler (über der harten Grenze) und Warnungen (ab der weichen Grenze, bis zur harten). */
export const groessenBewerten = (liste, { warnung = GRENZE_WARNUNG, fehler = GRENZE_FEHLER } = {}) => ({
  fehler: liste.filter((e) => e.bytes > fehler),
  warnungen: liste.filter((e) => e.bytes >= warnung && e.bytes <= fehler),
});

const mb = (bytes) => `${(bytes / 1_000_000).toFixed(2).replace(".", ",")} MB`;

/** Schreibt die Meldung und gibt zurück, ob die Prüfung bestanden ist (keine Seite über der harten Grenze). */
export const groessenMelden = (liste, grenzen, ausgabe = console.log) => {
  const { fehler, warnungen } = groessenBewerten(liste, grenzen);
  const hart = grenzen?.fehler ?? GRENZE_FEHLER;
  const weich = grenzen?.warnung ?? GRENZE_WARNUNG;
  const groesste = liste[0];
  ausgabe(
    `\nHTML-Größe (Googlebot liest nur die ersten 2 MB ungepackt): ${liste.length} Dateien, größte ${
      groesste ? `${groesste.datei} mit ${mb(groesste.bytes)}` : "keine"
    }`,
  );
  if (warnungen.length) {
    ausgabe(`WARNUNG, ab ${mb(weich)} (${warnungen.length}):`);
    warnungen.forEach((e) => ausgabe(`  ${e.datei}  ${mb(e.bytes)}`));
  }
  if (fehler.length) {
    ausgabe(`ZU GROSS, über ${mb(hart)} (${fehler.length}), Google schneidet bei 2 MB ab:`);
    fehler.forEach((e) => ausgabe(`  ${e.datei}  ${mb(e.bytes)}`));
  }
  return fehler.length === 0;
};

// Direktaufruf: node scripts/html-groesse.mjs [dist-Ordner]
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const ordner = process.argv[2] ?? join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
  const ok = groessenMelden(htmlGroessen(ordner));
  process.exit(ok ? 0 : 1);
}
