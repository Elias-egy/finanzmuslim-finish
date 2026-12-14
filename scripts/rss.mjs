/**
 * RSS-Feed für /blog (B19 Paket 1, Top-Level-Plan v2; Vault stufe2/autoritaet-plan.md 10, links-mit-preis.tsv Z. 2: finblogs.de
 * nimmt Blogs über den Feed auf). Quelle ist das eine Register der Beiträge (src/data/wissenBeitraege.ts): Titel, Adresse, Datum
 * und Kurzbeschreibung je Beitrag. Ein Beitrag mit „bald“ steht nicht im Feed (kein Link).
 *
 * Aufruf beim Build: node scripts/rss.mjs  (schreibt public/rss.xml; prüft die Datei und bricht bei Fehlern ab)
 */
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { mkdtemp, unlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";

const WURZEL = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://finanzmuslim.com";
const MONATE = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
const TAGE_EN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONATE_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const xml = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** „5. Dezember 2026“ -> Date (09:00 Uhr deutscher Winterzeit wie die Beitragsseiten), sonst null. */
export const datumAus = (text) => {
  const m = /^(\d{1,2})\.\s*([A-Za-zäöüÄÖÜ]+)\s+(\d{4})$/.exec(String(text ?? "").trim());
  if (!m) return null;
  const monat = MONATE.indexOf(m[2]);
  if (monat < 0) return null;
  return new Date(Date.UTC(Number(m[3]), monat, Number(m[1]), 8, 0, 0));
};

/** RFC 822, wie RSS 2.0 es verlangt. */
export const rfc822 = (d) =>
  `${TAGE_EN[d.getUTCDay()]}, ${String(d.getUTCDate()).padStart(2, "0")} ${MONATE_EN[d.getUTCMonth()]} ${d.getUTCFullYear()} 08:00:00 GMT`;

/** Feed aus dem Register, neueste Beiträge zuerst. */
export const rssXml = (beitraege) => {
  const eintraege = beitraege
    .filter((b) => !b.bald)
    .map((b) => ({ ...b, adresse: `${SITE}${b.pfad ?? `/blog/${b.slug}`}`, datum: datumAus(b.datum) }))
    .sort((a, b) => (b.datum?.getTime() ?? 0) - (a.datum?.getTime() ?? 0));
  const neuestes = eintraege.find((e) => e.datum)?.datum;
  const items = eintraege
    .map(
      (e) =>
        `    <item>\n      <title>${xml(e.name)}</title>\n      <link>${e.adresse}</link>\n      <guid isPermaLink="true">${e.adresse}</guid>\n` +
        (e.datum ? `      <pubDate>${rfc822(e.datum)}</pubDate>\n` : "") +
        `      <description>${xml(e.desc)}</description>\n    </item>`,
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>finanzmuslim Blog</title>
    <link>${SITE}/blog</link>
    <description>Beiträge von finanzmuslim: Geld anlegen als Muslim, Konten und Depots ohne Zinsen.</description>
    <language>de-de</language>
    <atom:link href="${SITE}/rss.xml" rel="self" type="application/rss+xml" />
${neuestes ? `    <lastBuildDate>${rfc822(neuestes)}</lastBuildDate>\n` : ""}${items}
  </channel>
</rss>
`;
};

/** Prüft den Feed ohne Bibliothek: Pflichtfelder von RSS 2.0, je Eintrag Titel, Link und Datum, keine doppelten Links, sauberes Escaping. */
export const pruefeRss = (text) => {
  const fehler = [];
  if (!text.startsWith('<?xml version="1.0" encoding="UTF-8"?>')) fehler.push("XML-Kopf fehlt");
  if (!/<rss version="2\.0"[^>]*>[\s\S]*<\/rss>\s*$/.test(text)) fehler.push("rss-Element fehlt oder ist nicht geschlossen");
  for (const feld of ["title", "link", "description"]) if (!new RegExp(`<channel>[\\s\\S]*?<${feld}>[^<]+</${feld}>`).test(text)) fehler.push(`channel/${feld} fehlt`);
  const items = [...text.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((m) => m[1]);
  if (items.length === 0) fehler.push("keine Einträge");
  const links = new Set();
  for (const it of items) {
    const titel = /<title>([^<]+)<\/title>/.exec(it)?.[1];
    const link = /<link>(https:\/\/finanzmuslim\.com\/[^<\s]*)<\/link>/.exec(it)?.[1];
    if (!titel) fehler.push("Eintrag ohne Titel");
    if (!link) fehler.push(`Eintrag ohne gültigen Link: ${titel}`);
    if (!/<pubDate>[A-Z][a-z]{2}, \d{2} [A-Z][a-z]{2} \d{4} \d{2}:\d{2}:\d{2} GMT<\/pubDate>/.test(it)) fehler.push(`Eintrag ohne Datum: ${titel}`);
    if (link && links.has(link)) fehler.push(`doppelter Link: ${link}`);
    if (link) links.add(link);
  }
  if (/&(?!amp;|lt;|gt;|quot;|#\d+;)/.test(text)) fehler.push("unmaskiertes &");
  const offen = (text.match(/<item>/g) ?? []).length;
  const zu = (text.match(/<\/item>/g) ?? []).length;
  if (offen !== zu) fehler.push("item nicht geschlossen");
  return fehler;
};

const registerLaden = async () => {
  // esbuild erst hier laden: im Test (jsdom) bricht esbuild beim Import ab, der Test braucht nur rssXml und pruefeRss.
  const { build } = await import("esbuild");
  const ordner = await mkdtemp(join(tmpdir(), "finanzmuslim-rss-"));
  const ziel = join(ordner, "register.mjs");
  await build({
    entryPoints: [join(WURZEL, "src/data/wissenBeitraege.ts")],
    bundle: true,
    format: "esm",
    platform: "node",
    outfile: ziel,
    logLevel: "silent",
    alias: { "@": join(WURZEL, "src") },
  });
  const modul = await import(pathToFileURL(ziel).href);
  await unlink(ziel).catch(() => {});
  return modul.wissenBeitraege;
};

const main = async () => {
  const text = rssXml(await registerLaden());
  const fehler = pruefeRss(text);
  if (fehler.length) {
    console.error("rss.xml ungültig:\n  " + fehler.join("\n  "));
    process.exit(1);
  }
  await writeFile(join(WURZEL, "public/rss.xml"), text);
  console.log(`rss.xml: ${(text.match(/<item>/g) ?? []).length} Beiträge`);
};

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
