import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * Elias SEO113-01 (07.12.2026): „Wir wissen doch, dass es ohne Zinsen ist … hör auf mit diesen eigenen Regeln,
 * dass du immer laut Anbieter oder so schreibst.“ Der Beleg steht in den Daten (`quellen`), nie als „laut Anbieter“ im Satz.
 * Dazu der alte Aufruf „Ein Girokonto, laut Anbieter ohne Guthabenzinsen und ohne eingeräumten Dispo“: nie wieder als Aufruf-Titel.
 * Geprüft wird jeder Quelltext unter src außer Tests; Kommentare und reine Quellen-Notizen (`hinweis`) zählen nicht.
 */
const VERBOTEN = [/laut Anbieter/i, /nach Angaben des Anbieters/i, /ohne eingeräumten Dispo/i];

function dateien(ordner: string): string[] {
  return readdirSync(ordner).flatMap((name) => {
    const pfad = join(ordner, name);
    if (statSync(pfad).isDirectory()) return dateien(pfad);
    return /\.(ts|tsx)$/.test(name) && !/\.test\.(ts|tsx)$/.test(name) ? [pfad] : [];
  });
}

function istKommentarOderNotiz(zeile: string): boolean {
  const t = zeile.trim();
  return t.startsWith("//") || t.startsWith("*") || t.startsWith("/*") || t.startsWith("{/*") || /\bhinweis"?\s*:/.test(t);
}

describe("kein „laut Anbieter“ im Seitentext (Elias SEO113-01)", () => {
  it("keine Quelltext-Zeile außerhalb von Kommentaren und Quellen-Notizen", () => {
    const treffer: string[] = [];
    for (const datei of dateien("src")) {
      readFileSync(datei, "utf8")
        .split("\n")
        .forEach((zeile, i) => {
          if (istKommentarOderNotiz(zeile)) return;
          if (VERBOTEN.some((r) => r.test(zeile))) treffer.push(`${datei}:${i + 1}`);
        });
    }
    expect(treffer).toEqual([]);
  });
});
