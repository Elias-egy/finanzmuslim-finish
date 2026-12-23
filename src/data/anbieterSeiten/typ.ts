import type { SeitenLand, VergleichArt } from "@/lib/platzImVergleich";

/**
 * LGA6 (Elias LGA-10, 23.12.2026): Verkaufsseite je Anbieter für die DMs, nach dem Vorbild von /norisbank
 * (src/pages/NorisbankNummerEins.tsx). Eine Seite ist genau eine Datei `seiten/<land>-<anbieter>.ts` mit
 * `export default <AnbieterSeite>`. Gerüst, Route, Sitemap-Ausschluss und Quellenkennungen entstehen daraus von selbst
 * (index.ts, App.tsx, routen.ts, attribution.ts). Die Datei bleibt reine Daten: nur `import type` und Werte aus Datendateien,
 * damit das Skript für Sitemap und Prerender (esbuild, scripts/routen-laden.mjs) sie ohne Browser lädt.
 *
 * Kriterien, Platz, Note und Belege kommen aus dem Vergleich (`vergleichStand`), nicht aus dieser Datei. Der Beleg zu
 * jeder Kriterienzeile ist `quellen[key]` des Anbieters im Vergleich.
 */

export type KurzPunkt = {
  /** Satz mit grünem Haken. Jede Zahl darin steht in einem der Werte unter `schluessel` (Test). */
  text: string;
  /** Schlüssel der Vergleichszeilen (`kontofuehrung`, `orderkosten` …) oder `fakten.<name>` für Zahlen außerhalb des Vergleichs. */
  schluessel: string[];
};

export type Weg = {
  /** Überschrift des Knopfblocks, zum Beispiel „Vivid für Freelancer“. */
  titel: string;
  /** Zeile „für wen“. Ohne Angabe: aus dem Wert `fuerWen` des Tarifs im Vergleich. */
  fuerWen?: string;
  /** ID des Tarifs im Vergleich. */
  id: string;
  /** Kurzname aus src/data/partnerLinks.ts. */
  out: string;
  src: { oben: string; ende: string };
};

export type AnbieterSeite = {
  /** Adresse der Seite, zum Beispiel "/bbbank", "/at/dkb", "/ch/yuh". */
  pfad: string;
  art: VergleichArt;
  land: SeitenLand;
  /** ID des Angebots im Vergleich (`girokontoAnzeige`, `depotAnzeige`, `geschaeftskontoAnzeige`, Länderliste). */
  id: string;
  /** Name mit Artikel für den Titel: "die BBBank", "Vivid", "Yuh". */
  name: string;
  /** Text in der Logo-Pille, zum Beispiel „Top-Girokonto bei norisbank“. */
  pille: string;
  /** Name für das Logo (`AnbieterLogo name`). */
  logoName: string;
  /** Domain für das Logo und den Knopf bei `ohnePartner`. */
  domain: string;
  /** Drei bis vier Kurzpunkte im ersten Bildschirm. */
  kurz: KurzPunkt[];
  /** Kleine Zeile unter den Kurzpunkten (zum Beispiel Bedingung der Startprämie). */
  unterKurz?: string;
  /** Zahlen, die nicht im Vergleich stehen, mit ihrer Quelle im Code (`fakten.praemie`). */
  fakten?: Record<string, string>;
  /** Genau drei Schritte „So eröffnest du“, wortgleich aus src/data/investmentStart.ts. */
  schritte: { titel: string; text: string }[];
  /** „Das passt zu dir, wenn“. */
  passt?: { wenn: string; dann: string }[];
  /** Eigene Zeile unter „Alle Kriterien im Check“, ohne Superlativ bei Platz 2 und 3. */
  kriterienText?: string;
  /** Eigene kurze Zusätze unter einer Kriterienzeile, Schlüssel ist der Schlüssel der Vergleichszeile. */
  zusaetze?: Record<string, string>;
  /** Mehrere Knöpfe (zum Beispiel GmbH und Freelancer). Dann steht kein Einzelknopf, jeder Weg hat seinen Block oben und am Ende. */
  wege?: Weg[];
  /** Kurzname aus src/data/partnerLinks.ts (Knopf geht über /out/<kurzname>). Genau eins von `out` oder `ohnePartner`, bei `wege` je Weg. */
  out?: string;
  /** Kein Partnerlink: Knopf direkt auf https://<domain>, ohne Werbehinweis und ohne Sternchen. */
  ohnePartner?: boolean;
  /** SubIDs der drei Knöpfe, klein, höchstens 12 Zeichen, nur a-z und 0-9, über alle Seiten eindeutig. Pflicht ohne `wege`; mit `wege` tragen die Wege ihre eigenen. */
  src?: { oben: string; mitte: string; ende: string };
  /** Nicht setzen: Regelbuch „Kein Text zu Zinskonten unten auf der Seite“. Feld bleibt nur, damit der Baustein eine Checkliste zeigen könnte. */
  checkliste?: { titel: string[]; punkte: { titel: string; text: string }[] };
  /** Seite ohne Platz (Accountable: im Vergleich sichtbar, die Seite nennt auf Elias' Wort keinen Platz, LGA-05): Titel „… zu dir passt“. */
  ohnePlatz?: boolean;
  /** Zinssatz am Knopf (src/data/zinsHinweise.ts), wenn der Vergleich den Anbieter grün führt. */
  zinsHinweis?: boolean;
  seoBeschreibung: string;
  /** Text auf dem Knopf, zum Beispiel „Bei der BBBank eröffnen“. */
  knopf: string;
};
