/**
 * IndexNow (B18 Paket 1, Top-Level-Plan v2; Vault stufe2/ki-sichtbarkeit-plan.md 7 Rang 3, P1 H10): Liste der Adressen, die sich
 * seit der letzten Auslieferung geändert haben. Vergleicht dist/sitemap.xml (lastmod aus dem letzten echten Änderungsdatum der
 * Quelldateien, siehe src/data/routen.ts) mit der live Sitemap. Neu ist eine Adresse, die live fehlt oder deren lastmod sich
 * geändert hat. Der tägliche Kurslauf (kurse.yml) ändert lastmod nicht (Kursdateien stehen bewusst nicht in `quelle`), meldet also nichts.
 *
 * Schreibt dist-unabhängig indexnow/urls.txt (eine Adresse je Zeile) und indexnow/anfrage.json für api.indexnow.org.
 * Ist die live Sitemap nicht erreichbar, bleibt die Liste leer: lieber nichts melden als alles.
 *
 * Aufruf: node scripts/indexnow-liste.mjs [pfad-zur-neuen-sitemap] [live-sitemap-url]
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";

const HOST = "finanzmuslim.com";
export const INDEXNOW_KEY = "a79d0f66f8f09d93db4b1014444ec846";
const NEU = process.argv[2] ?? "dist/sitemap.xml";
const LIVE = process.argv[3] ?? `https://${HOST}/sitemap.xml`;

/** -> Map Adresse => lastmod aus einer Sitemap. */
export const eintraege = (xml) => {
  const aus = new Map();
  for (const m of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const loc = /<loc>\s*([^<\s]+)\s*<\/loc>/.exec(m[1])?.[1];
    const lastmod = /<lastmod>\s*([^<\s]+)\s*<\/lastmod>/.exec(m[1])?.[1] ?? "";
    if (loc) aus.set(loc, lastmod);
  }
  return aus;
};

/** Adressen der neuen Sitemap, die live fehlen oder ein anderes lastmod haben. */
export const geaendert = (neuXml, liveXml) => {
  const neu = eintraege(neuXml);
  const live = eintraege(liveXml);
  return [...neu].filter(([loc, lastmod]) => live.get(loc) !== lastmod).map(([loc]) => loc);
};

const main = async () => {
  const neuXml = await readFile(NEU, "utf8");
  let liveXml = null;
  try {
    const antwort = await fetch(LIVE, { signal: AbortSignal.timeout(15000) });
    if (antwort.ok) liveXml = await antwort.text();
    else console.warn(`IndexNow: live Sitemap antwortet ${antwort.status}, keine Meldung.`);
  } catch (e) {
    console.warn(`IndexNow: live Sitemap nicht erreichbar (${e.message}), keine Meldung.`);
  }
  const urls = liveXml ? geaendert(neuXml, liveXml) : [];
  await mkdir("indexnow", { recursive: true });
  await writeFile("indexnow/urls.txt", urls.join("\n") + (urls.length ? "\n" : ""));
  await writeFile(
    "indexnow/anfrage.json",
    JSON.stringify({ host: HOST, key: INDEXNOW_KEY, keyLocation: `https://${HOST}/${INDEXNOW_KEY}.txt`, urlList: urls }),
  );
  console.log(`IndexNow: ${urls.length} geänderte Adressen.`);
};

if (process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href) await main();
