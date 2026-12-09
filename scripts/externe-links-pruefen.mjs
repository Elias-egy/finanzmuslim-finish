#!/usr/bin/env node
/**
 * Externe Links prüfen (SEO118 Runde 11, Paket C1).
 *
 * Warum: Das Site Audit (Semrush, 09.12.2026) meldet 30 kaputte externe Links und 6 mit Status 403. Quelle je Zahl ist das Fundament
 * der Zitierfähigkeit; ein toter Beleg schadet ihr. Das Skript liest jede `https://`-Adresse aus `src/` (Quellen in beitragQuellen.ts, Links in
 * Seiten, Daten-URLs der Vergleiche), fragt sie mit `curl -sIL --max-time 15` und schreibt eine Liste (Adresse, Status, Datei, Zeile).
 *
 * Aufruf (am Mac erlaubt, kein Build, nur Lesen und curl):
 *   node scripts/externe-links-pruefen.mjs [--aus <tsv>] [--nur-kaputt] [--ausgabe <tsv>] [--parallel <n>]
 *
 *   --ausgabe   Zieldatei, Standard: <Vault>/data/seo/seo118/r11c/externe-links.tsv (Vault = $AGENTICOS oder ~/Desktop/0_ABLAGE/AgenticOS/AgenticOS)
 *   --nur-kaputt  schreibt nur 404, 410, 5xx und Verbindungsfehler und „403“ (als Hinweis) in die Liste
 *   --parallel  gleichzeitig geprüfte Hosts (Standard 10); je Host nacheinander mit Pause, damit kein Anbieter uns sperrt
 *
 * Einstufung (Spalte `urteil`):
 *   ok         2xx nach Weiterleitung
 *   umgeleitet 2xx, aber die Endadresse ist eine andere Seite (Spalte `endadresse`), Link besser auf die Endadresse setzen
 *   bot        401, 403, 406, 429, 451, 555, 999: Sperre gegen Skripte, kein Fehler, nur notiert (Semrush meldet es als 403)
 *   kaputt     404, 410, 5xx oder keine Verbindung: Quelle suchen und mit Datum `stand` ersetzen oder als Text ohne Link führen
 *
 * Nicht geprüft: schema.org und w3.org (Namensräume, keine Links), Adressen mit Platzhalter `${`, eigene Domain finanzmuslim.com
 * (die prüft das Site Audit), localhost, *.example (Platzhalter in Beispieldaten), der Messdienst eu.i.posthog.com (Schnittstelle, keine Seite).
 */
import { spawn } from "node:child_process";
import { mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join, relative } from "node:path";
import { tmpdir } from "node:os";

const WURZEL = process.cwd();
const SRC = join(WURZEL, "src");
const VAULT = process.env.AGENTICOS ?? join(homedir(), "Desktop/0_ABLAGE/AgenticOS/AgenticOS");

const args = process.argv.slice(2);
const wert = (name, standard) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : standard;
};
const NUR_KAPUTT = args.includes("--nur-kaputt");
const PARALLEL = Number(wert("--parallel", "10"));
const AUSGABE = wert("--ausgabe", join(VAULT, "data/seo/seo118/r11c/externe-links.tsv"));

const UEBERSPRINGEN = [/\.example(\/|$)/, /^https?:\/\/eu\.i\.posthog\.com\/?$/, /^https?:\/\/(www\.)?schema\.org/, /^https?:\/\/(www\.)?w3\.org/, /^https?:\/\/(www\.)?finanzmuslim\.com/, /^https?:\/\/localhost/, /^https?:\/\/127\./];

/** Alle Quelldateien (ts, tsx, json) unter src, ohne Tests. */
const dateien = (ordner, aus = []) => {
  for (const name of readdirSync(ordner)) {
    const pfad = join(ordner, name);
    if (statSync(pfad).isDirectory()) dateien(pfad, aus);
    else if (/\.(ts|tsx|json)$/.test(name) && !/\.test\.tsx?$/.test(name)) aus.push(pfad);
  }
  return aus;
};

/** Adresse -> { dateien: [{datei, zeile}], anzahl } */
const sammeln = () => {
  const karte = new Map();
  for (const datei of dateien(SRC)) {
    const zeilen = readFileSync(datei, "utf8").split("\n");
    zeilen.forEach((text, i) => {
      for (const m of text.matchAll(/https?:\/\/[^"'`\s)<>\\„“”’‚‘]+/g)) {
        let url = m[0].replace(/[.,;:!?]+$/, "");
        // Markdown-Link „[Text](https://x)“ endet schon an der Klammer; Platzhalter und halbe Adressen überspringen
        if (url.includes("${") || url.includes("{") || url.endsWith("/*") || url.length < 12) continue;
        if (UEBERSPRINGEN.some((r) => r.test(url))) continue;
        const eintrag = karte.get(url) ?? { stellen: [], anzahl: 0 };
        eintrag.anzahl += 1;
        if (eintrag.stellen.length < 3) eintrag.stellen.push({ datei: relative(WURZEL, datei), zeile: i + 1 });
        karte.set(url, eintrag);
      }
    });
  }
  return karte;
};

/** curl mit Argumenten, Ausgabe als Text; nie ein Fehler nach außen. */
const curl = (argumente) =>
  new Promise((ok) => {
    const p = spawn("curl", argumente, { stdio: ["ignore", "pipe", "ignore"] });
    let aus = "";
    p.stdout.on("data", (d) => (aus += d));
    p.on("close", () => ok(aus));
    p.on("error", () => ok(""));
  });

const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";

/** Ein curl-Lauf, Ergebnis „Code Endadresse“. Cookies pro Aufruf in einer Wegwerf-Datei: Manche Banken leiten erst nach dem Cookie weiter (bkb.ch, shkb.ch). */
const lauf = async (url, extra) => {
  const jar = join(tmpdir(), `extlinks-${process.pid}-${Math.random().toString(36).slice(2)}.txt`);
  const aus = await curl([
    ...extra,
    "-sL", "--max-time", "25", "--max-redirs", "8", "-A", UA, "-c", jar, "-b", jar,
    "-H", "Accept: text/html,application/xhtml+xml,application/pdf,*/*;q=0.8", "-H", "Accept-Language: de-DE,de;q=0.9,en;q=0.8",
    "-o", "/dev/null", "-w", "%{http_code} %{url_effective}", url,
  ]);
  rmSync(jar, { force: true });
  const [code, ...rest] = aus.trim().split(" ");
  return { code: code || "000", ende: rest.join(" ") || url };
};

const OK = (c) => /^2\d\d$/.test(c);

/**
 * Status der Endseite nach Weiterleitungen: erst HEAD (`curl -sIL`, billig). Ist das nicht 2xx, noch ein echtes GET mit Browser-Kopfzeilen
 * (viele Server beantworten HEAD falsch), bei Verbindungsfehler (HTTP/2-Abbruch) noch einmal mit HTTP/1.1. Das letzte Wort hat das GET.
 */
const status = async (url) => {
  const kopf = await curl(["-sIL", "--max-time", "15", "--max-redirs", "8", "-A", UA, "-o", "/dev/null", "-w", "%{http_code} %{url_effective}", url]);
  const [c0, ...r0] = kopf.trim().split(" ");
  if (OK(c0 || "")) return { code: c0, ende: r0.join(" ") || url };
  let r = await lauf(url, []);
  if (r.code === "000") r = await lauf(url, ["--http1.1"]);
  return r;
};

const SOZIAL = /^https?:\/\/([a-z]+\.)?(facebook|linkedin|instagram|tiktok|x|twitter)\.com/;
const urteil = (code, url, ende) => {
  const n = Number(code);
  if (n >= 200 && n < 300) {
    const norm = (u) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "").replace(/#.*$/, "");
    return norm(ende) === norm(url) ? "ok" : "umgeleitet";
  }
  // 401, 403, 406, 429, 451, 555 (Commerzbank) und 999 (LinkedIn) sind Sperren gegen Skripte, kein toter Link; soziale Netze antworten Skripten oft mit 400
  if ([401, 403, 406, 429, 451, 555, 999].includes(n) || (n === 400 && SOZIAL.test(url))) return "bot";
  return "kaputt";
};

const nachHost = (karte) => {
  const hosts = new Map();
  for (const url of karte.keys()) {
    const h = new URL(url).host;
    if (!hosts.has(h)) hosts.set(h, []);
    hosts.get(h).push(url);
  }
  return hosts;
};

const karte = sammeln();
const hosts = nachHost(karte);
console.error(`${karte.size} Adressen auf ${hosts.size} Hosts, ${PARALLEL} Hosts gleichzeitig`);

const ergebnis = new Map();
const warte = (ms) => new Promise((r) => setTimeout(r, ms));
const warteschlange = [...hosts.entries()].sort((a, b) => b[1].length - a[1].length);
let fertig = 0;
const arbeiter = async () => {
  while (warteschlange.length) {
    const [, urls] = warteschlange.shift();
    for (const url of urls) {
      const { code, ende } = await status(url);
      ergebnis.set(url, { code, ende, urteil: urteil(code, url, ende) });
      fertig += 1;
      if (fertig % 100 === 0) console.error(`${fertig}/${karte.size}`);
      await warte(120);
    }
  }
};
await Promise.all(Array.from({ length: PARALLEL }, arbeiter));

const zeilen = [["adresse", "status", "urteil", "datei", "zeile", "vorkommen", "endadresse"].join("\t")];
const rang = { kaputt: 0, bot: 1, umgeleitet: 2, ok: 3 };
const sortiert = [...karte.entries()].sort((a, b) => rang[ergebnis.get(a[0]).urteil] - rang[ergebnis.get(b[0]).urteil] || a[0].localeCompare(b[0]));
const zaehler = { ok: 0, umgeleitet: 0, bot: 0, kaputt: 0 };
for (const [url, info] of sortiert) {
  const r = ergebnis.get(url);
  zaehler[r.urteil] += 1;
  if (NUR_KAPUTT && (r.urteil === "ok" || r.urteil === "umgeleitet")) continue;
  const st = info.stellen[0];
  zeilen.push([url, r.code, r.urteil, st.datei, st.zeile, info.anzahl, r.urteil === "umgeleitet" ? r.ende : ""].join("\t"));
}
mkdirSync(dirname(AUSGABE), { recursive: true });
writeFileSync(AUSGABE, zeilen.join("\n") + "\n");
console.error(`ok ${zaehler.ok}, umgeleitet ${zaehler.umgeleitet}, bot (403/429) ${zaehler.bot}, kaputt ${zaehler.kaputt}`);
console.error(`Liste: ${AUSGABE}`);
process.exit(0);
