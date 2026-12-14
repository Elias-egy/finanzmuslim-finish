import { existsSync, readdirSync, statSync } from "fs";
import path from "path";
import type { Plugin } from "vite";

/**
 * Liste der Fotos unter public/blog als virtuelles Modul `virtual:blog-fotos` (SEO101, Runde 3, D11): Ein Beitrag bindet ein Foto nur ein,
 * wenn die Datei wirklich da ist. So greift ein Eintrag erst, wenn das Foto abgelegt ist, und die Seite zeigt nie ein kaputtes Bild.
 * Die Liste enthält Adressen wie „/blog/halal-etf/ishares-msci-world-islamic.jpg“. Im Entwicklungsserver lädt die Seite neu, sobald eine
 * Datei dazukommt oder wegfällt.
 */
const ID = "virtual:blog-fotos";
const AUFGELOEST = `\0${ID}`;

const dateien = (wurzel: string, ordner: string): string[] => {
  const voll = path.join(wurzel, "public", ordner);
  if (!existsSync(voll)) return [];
  return readdirSync(voll).flatMap((name) => {
    const rel = `${ordner}/${name}`;
    return statSync(path.join(wurzel, "public", rel)).isDirectory() ? dateien(wurzel, rel) : [`/${rel}`];
  });
};

export const blogFotos = (): Plugin => {
  let wurzel = process.cwd();
  return {
    name: "blog-fotos",
    configResolved(c) {
      wurzel = c.root;
    },
    resolveId(id) {
      return id === ID ? AUFGELOEST : undefined;
    },
    load(id) {
      if (id !== AUFGELOEST) return undefined;
      return `export default ${JSON.stringify(dateien(wurzel, "blog").sort())};`;
    },
    configureServer(server) {
      const pruefen = (datei: string) => {
        if (!datei.includes(`${path.sep}public${path.sep}blog${path.sep}`)) return;
        const modul = server.moduleGraph.getModuleById(AUFGELOEST);
        if (modul) server.moduleGraph.invalidateModule(modul);
        server.ws.send({ type: "full-reload" });
      };
      server.watcher.on("add", pruefen);
      server.watcher.on("unlink", pruefen);
    },
  };
};
