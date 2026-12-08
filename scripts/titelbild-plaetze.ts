/**
 * Schreibt src/data/titelbildPlaetze.json: die Plätze, die im Titelbild von „Scalable Capital gegen Trade Republic“ stehen („Nr. 1“, „Nr. 5“, „Nr. 9“), aus dem
 * Depot-Vergleich Deutschland (`depotReihe`, dieselbe Reihenfolge wie auf /vergleich/depot). Aufruf: npx vite-node scripts/titelbild-plaetze.ts
 * Danach baut titelbilder_v5.py (Aufruf `python3 titelbilder_v5.py dreier`) das Bild mit genau diesen Zahlen; der Alt-Text in src/data/titelbilder.ts liest dieselbe Datei.
 */
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { depotAnzahl, depotReihe } from "../src/data/depotRatgeber";

const platz = (id: string) => {
  const i = depotReihe.findIndex((a) => a.id === id);
  if (i < 0) throw new Error(`${id} steht nicht im Depot-Vergleich`);
  return i + 1;
};

const ziel = fileURLToPath(new URL("../src/data/titelbildPlaetze.json", import.meta.url));
const daten = {
  depots: depotAnzahl,
  sb: platz("s-broker-direkt-depot"),
  sc: platz("scalable-capital-free-broker"),
  tr: platz("trade-republic-depot"),
};
writeFileSync(ziel, JSON.stringify(daten, null, 2) + "\n");
console.log("titelbildPlaetze.json geschrieben", daten);
