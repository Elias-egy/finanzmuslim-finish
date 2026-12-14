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
 * Die Vault-Tabelle nutzt die Spaltennamen handelsplaetze_* und sitz_in_de_neu (siehe ALIAS) und Zellen in Anführungszeichen wie CSV. Ist der Anteil der Handelsplätze leer,
 * aber die Zählung je Region steht da, rechnet das Skript die Stufe nach der Regel aus der Zählung (`stufeAusZaehlung`); ohne Zählung bleibt der Wert offen.
 * Österreich (SEO117): Spalte handelsplaetze_anteil_inland1 (nur Zeilen österreichischer Banken, Inland zählt ab 1 Platz, es gibt nur die Wiener Börse) ersetzt den Anteil der
 * Handelsplätze; Spalte sitz_in_at (ja) trägt für die Österreich-Listen `wertAt` und `anteilAt` ein (dort zählt eine depotführende Bank in Deutschland oder Österreich).
 * Eine Zeile mit nur Sitz-Spalten ergänzt einen vorhandenen Beleg derselben Datei-ID, sie ersetzt ihn nicht (Reihenfolge der Dateien: erst Deutschland, dann Österreich).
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

/** Tabulator-getrennt mit Anführungszeichen wie CSV: Eine Zelle in "…" darf Tabulatoren und Zeilenumbrüche enthalten, "" steht für ein Anführungszeichen. */
const tsvZellen = (text) => {
  const zeilen = [];
  let zeile = [];
  let zelle = "";
  let inAnf = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inAnf) {
      if (c === '"' && text[i + 1] === '"') { zelle += '"'; i++; }
      else if (c === '"') inAnf = false;
      else zelle += c;
    } else if (c === '"' && zelle === "") inAnf = true;
    else if (c === "\t") { zeile.push(zelle); zelle = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      zeile.push(zelle); zelle = "";
      if (zeile.some((z) => z.trim())) zeilen.push(zeile);
      zeile = [];
    } else zelle += c;
  }
  zeile.push(zelle);
  if (zeile.some((z) => z.trim())) zeilen.push(zeile);
  return zeilen;
};

/** Spaltennamen der Beleg-Tabelle im Vault (handelsplaetze_*, sitz_in_de_neu) auf die Namen dieses Skripts. */
const ALIAS = {
  handelsplaetze_wert: "hp_wert", handelsplaetze_url: "hp_url", handelsplaetze_stand: "hp_stand",
  handelsplaetze_zitat: "hp_zitat", handelsplaetze_anteil_neu: "hp_anteil_neu", sitz_in_de_neu: "sitz_de",
};

const zeilenAus = (datei) => {
  const text = readFileSync(datei, "utf8").replace(/^\uFEFF/, "");
  if (datei.endsWith(".jsonl")) return text.split("\n").filter((l) => l.trim()).map((l) => JSON.parse(l));
  const [kopf, ...rest] = tsvZellen(text);
  const spalten = kopf.map((s) => ALIAS[s.trim()] ?? s.trim());
  return rest.map((z) => Object.fromEntries(z.map((v, i) => [spalten[i], v.trim()])));
};

/**
 * Die Stufe der Handelsplätze aus der Zählung „Deutschland a, Europa b, USA c, Sonstige d“ (Regel aus allen Zahlenwerten von heute, Vault anbieter-belege-hp-service-sitz.md):
 * 1, wenn Deutschland mindestens 2 und das Ausland (Europa, USA, Sonstige) mindestens 2; 0,5, wenn insgesamt mindestens 2; sonst 0. Ohne Zählung null.
 */
const stufeAusZaehlung = (wert) => {
  const m = String(wert).match(/^Deutschland (\d+)\b.*?Europa (\d+)\b.*?USA (\d+)\b.*?Sonstige (\d+)\b/);
  if (!m) return null;
  const [d, e, u, s] = m.slice(1).map(Number);
  const ausland = e + u + s;
  return d >= 2 && ausland >= 2 ? 1 : d + ausland >= 2 ? 0.5 : 0;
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

    const anteilHp = text(r.handelsplaetze_anteil_inland1) !== "" ? r.handelsplaetze_anteil_inland1 : r.hp_anteil_neu;
    const hp = { wert: text(r.hp_wert), anteil: zahl(anteilHp) ?? (text(anteilHp) === "" ? stufeAusZaehlung(r.hp_wert) : null), url: url(r.hp_url), stand: stand(r.hp_stand) };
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
      const imInland = text(r.sitz_in_at).toLowerCase() === "ja";
      const neu = {
        wert: de === "ja" ? `ja, depotführende Bank ${text(r.sitz_bank)}${ort}` : `nein, depotführende Bank ${text(r.sitz_bank)}${ort}`,
        anteil: de === "ja" ? 1 : 0,
        url: url(r.sitz_url),
        stand: sitzStand,
        ...(text(r.sitz_zitat) ? { zitat: text(r.sitz_zitat) } : {}),
        ...(imInland && de === "nein" ? { wertAt: `ja, depotführende Bank ${text(r.sitz_bank)}${ort}`, anteilAt: 1 } : {}),
      };
      // Ein Beleg aus einer früheren Datei bleibt, die Österreich-Angabe kommt dazu.
      e.sitz = e.sitz ? { ...e.sitz, ...(neu.anteilAt !== undefined ? { wertAt: neu.wertAt, anteilAt: neu.anteilAt } : {}) } : neu;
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
