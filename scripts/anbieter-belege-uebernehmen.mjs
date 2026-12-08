/**
 * Übernimmt Handelsplätze, Kundenservice und Sitz je Depot mit Beleg von der Seite des Anbieters in src/data/anbieterBelege.ts (Elias, 08.12.2026, SEO116-05:
 * „Anbieter-Seiten“). Danach zeigt die Punkte-Tabelle auf /vergleiche/methodik bei diesen drei Merkmalen Adresse und Stand des Anbieters statt des alten Werts.
 *
 * Aufruf: node scripts/anbieter-belege-uebernehmen.mjs <datei.tsv|datei.jsonl> [mehr Dateien]   (Vault: data/seo/seo116/anbieter-belege-hp-service-sitz.tsv)
 * Optionen: --trocken  nur zählen und zeigen, nichts schreiben.
 *
 * Spalten (Kopfzeile bei TSV, Schlüssel bei JSONL), je Depot eine Zeile:
 *   depot_id
 *   hp_wert, hp_url, hp_stand, hp_anteil_neu, hp_zitat             Handelsplätze
 *   service_wert, service_url, service_stand, service_anteil_neu, service_zitat   Kundenservice
 *   sitz_bank, sitz_ort, sitz_url, sitz_de (ja oder nein), sitz_stand (optional, sonst service_stand), sitz_zitat   Sitz der depotführenden Bank
 * Stand als 2026-12-08 oder 08.12.2026. Mehrere Adressen in einer Zelle trennt „ ; “, in die Tabelle kommt die erste.
 *
 * Übernommen wird nur, was belegt ist: Adresse und Stand vorhanden, Anteil eine Zahl von 0 bis 1, Wert beginnt nicht mit „offen“. Alles andere bleibt offen und
 * rechnet mit dem bisherigen Wert aus `depotMethodikDaten.ts` weiter (die Quelle-Spalte bleibt dann leer). Die Liste der offenen Werte steht in der Ausgabe.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const args = process.argv.slice(2);
const trocken = args.includes("--trocken");
const dateien = args.filter((a) => !a.startsWith("--"));
if (dateien.length === 0) {
  console.error("Aufruf: node scripts/anbieter-belege-uebernehmen.mjs <datei.tsv|datei.jsonl> [--trocken]");
  process.exit(1);
}

const zeilenAus = (datei) => {
  const text = readFileSync(datei, "utf8").replace(/^﻿/, "");
  if (datei.endsWith(".jsonl")) return text.split("\n").filter((l) => l.trim()).map((l) => JSON.parse(l));
  const [kopf, ...rest] = text.split("\n").filter((l) => l.trim());
  const spalten = kopf.split("\t").map((s) => s.trim());
  return rest.map((l) => Object.fromEntries(l.split("\t").map((z, i) => [spalten[i], z.trim()])));
};

const zahl = (x) => {
  if (x === null || x === undefined || x === "") return null;
  const n = Number(String(x).replace(",", "."));
  return Number.isFinite(n) && n >= 0 && n <= 1 ? n : null;
};
const stand = (x) => {
  const s = String(x ?? "").trim();
  const iso = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (iso) return `${iso[3]}.${iso[2]}.${iso[1]}`;
  return /^\d{2}\.\d{2}\.\d{4}$/.test(s) ? s : "";
};
const url = (x) => String(x ?? "").trim();
const text = (x) => String(x ?? "").trim();

const belege = {};
const offen = [];
let nHp = 0;
let nService = 0;
let nSitz = 0;
for (const datei of dateien) {
  for (const r of zeilenAus(datei)) {
    const id = text(r.depot_id);
    if (!id) continue;
    const e = (belege[id] ??= {});

    const hp = { wert: text(r.hp_wert), anteil: zahl(r.hp_anteil_neu), url: url(r.hp_url), stand: stand(r.hp_stand) };
    if (hp.wert && hp.url && hp.stand && hp.anteil !== null && !/^offen/i.test(hp.wert)) {
      e.handelsplaetze = { ...hp, ...(text(r.hp_zitat) ? { zitat: text(r.hp_zitat) } : {}) };
      nHp++;
    } else offen.push(`${id} Handelsplätze: ${hp.wert || "leer"}`);

    const sv = { wert: text(r.service_wert), anteil: zahl(r.service_anteil_neu), url: url(r.service_url), stand: stand(r.service_stand) };
    if (sv.wert && sv.url && sv.stand && sv.anteil !== null && !/^offen/i.test(sv.wert)) {
      e.kundenservice = { ...sv, ...(text(r.service_zitat) ? { zitat: text(r.service_zitat) } : {}) };
      nService++;
    } else offen.push(`${id} Kundenservice: ${sv.wert || "leer"}`);

    const de = text(r.sitz_de).toLowerCase();
    const sitzStand = stand(r.sitz_stand) || stand(r.service_stand) || stand(r.hp_stand);
    if ((de === "ja" || de === "nein") && text(r.sitz_bank) && url(r.sitz_url) && sitzStand) {
      const ort = text(r.sitz_ort) ? `, ${text(r.sitz_ort)}` : "";
      e.sitz = {
        wert: de === "ja" ? `ja, depotführende Bank ${text(r.sitz_bank)}${ort}` : `nein, depotführende Bank ${text(r.sitz_bank)}${ort}`,
        anteil: de === "ja" ? 1 : 0,
        url: url(r.sitz_url),
        stand: sitzStand,
        ...(text(r.sitz_zitat) ? { zitat: text(r.sitz_zitat) } : {}),
      };
      nSitz++;
    } else offen.push(`${id} Sitz: ${text(r.sitz_bank) || "leer"}`);

    if (Object.keys(e).length === 0) delete belege[id];
  }
}

const sortiert = Object.fromEntries(Object.entries(belege).sort(([a], [b]) => a.localeCompare(b)));
const quelltext = `import type { AnbieterBelegeJeDepot } from "./depotMethodikDaten";

/**
 * Handelsplätze, Kundenservice und Sitz je Depot mit Beleg von der Seite des Anbieters (Elias, 08.12.2026, SEO116-05: „Anbieter-Seiten“). ERZEUGT mit
 * \`node scripts/anbieter-belege-uebernehmen.mjs <Beleg-Tabelle>\`, nicht von Hand ändern. Jeder Eintrag: Wert, Anteil der möglichen Punkte, Adresse, Stand, Zitat.
 * Was hier fehlt, rechnet mit dem Wert aus \`depotMethodikDaten.ts\` weiter und hat in der Quelle-Spalte keinen Eintrag (offen).
 */
export const ANBIETER_BELEGE: Readonly<Record<string, AnbieterBelegeJeDepot>> = ${JSON.stringify(sortiert, null, 2)};
`;
console.log(`Handelsplätze ${nHp}, Kundenservice ${nService}, Sitz ${nSitz} mit Beleg; offen ${offen.length}`);
for (const o of offen) console.log("offen:", o);
if (trocken) process.exit(0);
writeFileSync(fileURLToPath(new URL("../src/data/anbieterBelege.ts", import.meta.url)), quelltext);
console.log("src/data/anbieterBelege.ts geschrieben");
