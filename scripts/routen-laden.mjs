/**
 * Lädt die Routenliste aus src/data/routen.ts in Node.
 *
 * Die Liste liegt in TypeScript, weil sie zu den Anlagedaten gehört und mit
 * ihnen zusammen gepflegt wird. Node kann das nicht direkt lesen, deshalb wird
 * die Datei hier mit esbuild in den Speicher gebündelt. esbuild liegt ohnehin
 * im Projekt, es kommt mit Vite.
 *
 * Der Umweg ist der Preis dafür, dass es nur EINE Liste gibt. Eine zweite
 * Liste in reinem JavaScript wäre bequemer und würde irgendwann von der ersten
 * abweichen, und genau das war der Fehler an der handgepflegten Sitemap.
 */
import { build } from "esbuild";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { writeFile, unlink, mkdtemp, readdir } from "node:fs/promises";
import { tmpdir } from "node:os";

const WURZEL = join(dirname(fileURLToPath(import.meta.url)), "..");

/**
 * LGA6: `src/data/anbieterSeiten/geladen.ts` lädt die Seiten mit `import.meta.glob`, das nur Vite und Vitest kennen.
 * Hier steht an seiner Stelle dieselbe Form mit festen Importen, je Datei in `seiten/`. So braucht eine neue Seite
 * nur ihre Datei, auch für Sitemap und Prerender.
 */
const anbieterSeitenGlob = {
  name: "anbieter-seiten-glob",
  setup(b) {
    b.onLoad({ filter: /anbieterSeiten[\\/]geladen\.ts$/ }, async () => {
      const ordner = join(WURZEL, "src/data/anbieterSeiten/seiten");
      const dateien = (await readdir(ordner)).filter((f) => f.endsWith(".ts") && !f.endsWith(".test.ts")).sort();
      const importe = dateien.map((f, i) => `import s${i} from ${JSON.stringify(join(ordner, f))};`).join("\n");
      const eintraege = dateien.map((f, i) => `  ${JSON.stringify(`./seiten/${f}`)}: { default: s${i} },`).join("\n");
      return { contents: `${importe}\nexport const geladeneSeiten = {\n${eintraege}\n};\n`, loader: "ts", resolveDir: ordner };
    });
  },
};

export const routenLaden = async () => {
  const ordner = await mkdtemp(join(tmpdir(), "finanzmuslim-routen-"));
  const ziel = join(ordner, "routen.mjs");

  await build({
    entryPoints: [join(WURZEL, "src/data/routen.ts")],
    bundle: true,
    format: "esm",
    platform: "node",
    outfile: ziel,
    logLevel: "silent",
    // "@/..." löst Vite über tsconfig auf, esbuild muss es hier erfahren.
    alias: { "@": join(WURZEL, "src") },
    loader: { ".json": "json" },
    plugins: [anbieterSeitenGlob],
    // Dieselbe Bauzeit wie vite.config.ts, sonst stünde eine Ausgabe vor ihrer Versandzeit in Sitemap und Prerender.
    define: { __BAUZEIT__: JSON.stringify(process.env.BAUZEIT || new Date().toISOString()) },
  });

  const modul = await import(pathToFileURL(ziel).href);
  await unlink(ziel).catch(() => {});
  return modul;
};
