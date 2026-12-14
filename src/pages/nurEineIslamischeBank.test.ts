import { readFileSync, readdirSync, statSync } from "fs";
import path from "path";
import { describe, expect, it } from "vitest";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { wissenBeitraege } from "@/data/wissenBeitraege";

/**
 * SEO106 B5 (Prüfung 9 M1), für alle Seiten des Zweigs. Elias, 03.12.2026 (Regelbuch seo-und-blog.md, Nie):
 * SEO100-06 „Man darf nicht die anderen als islamische Bank bezeichnen. Es gibt nur eine islamische Bank.“
 * SEO102-02 „Dieses KT-Bank und 6 weiteren Überblick macht keinen Sinn.“
 *
 * Regel 1: Kein Titel, keine H1, kein Name, keine Meta und keine Überschrift, die „islamische Bank“ sagt, nennt dazu eine normale Bank oder eine Zahl von Konten.
 * Regel 2: Die Bauart „KT Bank und 6 weitere“ (auch „die KT Bank und ${n} Konten“) steht nirgends im Code und in public/.
 */

const WURZEL = path.resolve(__dirname, "../..");
const nb = (s: string) => s.replace(/\u00a0/g, " ");

/** Namen aller anderen Banken im Girokonto-Vergleich, dazu Banken, die in Texten ohne Vergleichsplatz vorkommen. */
const ANDERE = [...new Set(girokontoAnzeige.map((a) => a.name).filter((n) => n !== "KT Bank")), "Sparkasse", "Haspa", "Volksbank", "Commerzbank", "Deutsche Bank"];
const fluchten = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const ANDERE_BANK = new RegExp(`(^|[^\\wäöüÄÖÜ])(${ANDERE.map(fluchten).join("|")})(?![\\wäöüÄÖÜ])`);
const ZAHL_KONTEN = /\b(\d+|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn)\s+(weitere|andere|normale)?\s*(Konten|Banken|Bankkonten|Girokonten)\b/i;
const ISLAMISCHE_BANK = /islamisch\w*\s+Bank/i;
const BAUART = [
  /KT[- ]?Bank und (\d+|\$\{[^}]*\}|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn)\s+(weitere|andere|normale)?\s*(Konten|Banken|Bankkonten|Girokonten)/i,
  /KT[- ]?Bank und (\d+\s+|\$\{[^}]*\}\s+|sechs\s+)?weitere/i,
];

/** Jede Zeichenkette, die eine Seite als Title, H1, Name, Meta oder Überschrift ausgibt und die ein Test erreichen kann. */
const titel = (): { wo: string; text: string }[] => {
  const out: { wo: string; text: string }[] = [];
  for (const b of wissenBeitraege) out.push({ wo: `wissenBeitraege ${b.slug} name`, text: b.name }, { wo: `wissenBeitraege ${b.slug} desc`, text: b.desc ?? "" });
  const llms = readFileSync(path.join(WURZEL, "public/llms.txt"), "utf8");
  for (const m of llms.matchAll(/\[([^\]]+)\]\(/g)) out.push({ wo: "llms.txt Linktext", text: m[1] });
  for (const m of llms.matchAll(/^#+ (.+)$/gm)) out.push({ wo: "llms.txt Überschrift", text: m[1] });
  const rss = readFileSync(path.join(WURZEL, "public/rss.xml"), "utf8");
  for (const m of rss.matchAll(/<title>([^<]+)<\/title>/g)) out.push({ wo: "rss.xml", text: m[1] });
  // alle Seiten: exportierte TITEL, TITLE_TAG, META und Überschriften H (wie die Seiten sie ausgeben)
  const seiten = import.meta.glob(["./**/*.tsx", "!./**/*.test.tsx"], { eager: true }) as Record<string, Record<string, unknown>>;
  for (const [datei, mod] of Object.entries(seiten)) {
    for (const k of ["TITEL", "TITLE_TAG", "META", "TITLE", "H1"]) if (typeof mod[k] === "string") out.push({ wo: `${datei} ${k}`, text: mod[k] as string });
    const h = mod.H;
    if (h && typeof h === "object") {
      for (const [k, v] of Object.entries(h as Record<string, unknown>)) {
        const t = typeof v === "string" ? v : v && typeof v === "object" && typeof (v as { text?: unknown }).text === "string" ? (v as { text: string }).text : null;
        if (t) out.push({ wo: `${datei} H.${k}`, text: t });
      }
    }
  }
  return out.map((x) => ({ ...x, text: nb(x.text) }));
};

/** Dateien unter src/ und public/, die sichtbaren Text tragen können (ohne Tests, ohne Daten-Riesen). */
const dateien = (dir: string): string[] =>
  readdirSync(dir).flatMap((n) => {
    const p = path.join(dir, n);
    if (statSync(p).isDirectory()) return n === "node_modules" || n === "bilder" || n === "blog" && dir.endsWith("public") ? [] : dateien(p);
    return /\.(tsx?|txt|xml|html|md)$/.test(n) && !/\.test\.tsx?$/.test(n) ? [p] : [];
  });

describe("Es gibt nur eine islamische Bank (Elias SEO100-06, SEO102-02), alle Seiten", () => {
  it("die Liste der Titel ist nicht leer und enthält die Bank-Seite", () => {
    const t = titel();
    expect(t.length).toBeGreaterThan(100);
    expect(t.some((x) => x.text.startsWith("Islamische Bank Deutschland"))).toBe(true);
    // die Seiten selbst sind geladen, nicht nur das Register
    expect(t.some((x) => x.wo === "./blog/IslamischeBankDeutschland.tsx TITEL")).toBe(true);
    expect(t.some((x) => x.wo === "./blog/KtBankHalal.tsx H.kuveyt")).toBe(true);
    expect(new Set(t.map((x) => x.wo.split(" ")[0])).size).toBeGreaterThan(10);
  });

  it("Regel 1: Titel, H1, Name, Meta und Überschriften mit „islamische Bank“ nennen keine normale Bank und keine Zahl von Konten", () => {
    const fehler = titel()
      .filter((x) => ISLAMISCHE_BANK.test(x.text))
      .filter((x) => ANDERE_BANK.test(x.text) || ZAHL_KONTEN.test(x.text))
      .map((x) => `${x.wo}: ${x.text}`);
    expect(fehler).toEqual([]);
  });

  it("Regel 1 im Quelltext: jede Zeile, die eine Überschrift, einen Titel, einen Namen oder eine Frage mit „islamische Bank“ setzt, nennt keine normale Bank und keine Zahl von Konten", () => {
    const fehler: string[] = [];
    let gesehen = 0;
    for (const p of dateien(path.join(WURZEL, "src"))) {
      readFileSync(p, "utf8")
        .split("\n")
        .forEach((zeile, i) => {
          const z = nb(zeile.trim());
          if (/^(\/\/|\*|\/\*|\{\/\*)/.test(z) || !ISLAMISCHE_BANK.test(z)) return;
          if (!/TITEL|TITLE|title[=:]|titel[=:]|name:|<H[1-4]|<h[1-4]|\btext:|frage:/.test(z)) return;
          gesehen++;
          // nur die Zeichenkette mit „islamische Bank“, nicht der Rest der Zeile (etwa eine Kurzbeschreibung daneben)
          for (const m of z.matchAll(/"([^"]*)"|`([^`]*)`|>([^<]+)</g)) {
            const t = m[1] ?? m[2] ?? m[3] ?? "";
            if (ISLAMISCHE_BANK.test(t) && (ANDERE_BANK.test(t) || ZAHL_KONTEN.test(t) || BAUART.some((r) => r.test(t)))) fehler.push(`${path.relative(WURZEL, p)}:${i + 1}: ${t}`);
          }
        });
    }
    expect(gesehen).toBeGreaterThan(5);
    expect(fehler).toEqual([]);
  });

  it("Regel 2: die Bauart „KT Bank und 6 weitere“ steht in keinem Titel und in keiner Datei unter src/ und public/ (Kommentare ausgenommen)", () => {
    const fehler: string[] = [];
    for (const x of titel()) if (BAUART.some((r) => r.test(x.text))) fehler.push(`${x.wo}: ${x.text}`);
    for (const p of [...dateien(path.join(WURZEL, "src")), ...dateien(path.join(WURZEL, "public"))]) {
      readFileSync(p, "utf8")
        .split("\n")
        .forEach((zeile, i) => {
          const z = zeile.trim();
          if (/^(\/\/|\*|\/\*|\{\/\*)/.test(z)) return;
          if (BAUART.some((r) => r.test(z))) fehler.push(`${path.relative(WURZEL, p)}:${i + 1}: ${z.slice(0, 120)}`);
        });
    }
    expect(fehler).toEqual([]);
  });

  it("die Muster greifen: die verworfenen Titel vom 03.12. und 05.12. fallen durch, der neue nicht", () => {
    const alt = [
      "Islamische Bank in Deutschland 2026: KT Bank und 6 Konten ohne Zinsen",
      "Islamische Bank Deutschland: die KT Bank und 6 Konten ohne Guthabenzinsen",
      "KT-Bank und 6 weiteren Überblick",
      "Islamische Bank Deutschland: KT Bank, Norisbank und BBBank",
    ];
    for (const t of alt) expect(BAUART.some((r) => r.test(t)) || (ISLAMISCHE_BANK.test(t) && (ANDERE_BANK.test(t) || ZAHL_KONTEN.test(t))), t).toBe(true);
    const neu = "Islamische Bank Deutschland: Es gibt nur eine, die KT Bank";
    expect(BAUART.some((r) => r.test(neu)) || ANDERE_BANK.test(neu) || ZAHL_KONTEN.test(neu)).toBe(false);
  });
});
