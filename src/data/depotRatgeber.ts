import { DEPOT_FINANZ_MAX, DEPOT_ZEILEN } from "@/data/brokerVergleich";
import { depotAnzeige } from "@/data/anzeige/depot";
import { kostenKurz } from "@/data/kostenKurz";
import { FLATEX_SPARPLAN_KOSTEN, FLATEX_VERWAHR, istFlatexDepot } from "@/data/flatexHinweise";
import { anzahlOhneZinsen, meisteHalalVon, type RohAnbieter } from "@/data/vergleichHelfer";
import { kreditKurz, kreditSache, zinsHinweis } from "@/data/zinsHinweise";
import { anlageVon, etfListe, sparplanAuf } from "@/data/halalEtfListe";
import { rangfolge } from "@/lib/rangfolge";
import { siegerDerSeite } from "@/lib/vergleichAssistent";

/**
 * Der Blogteil unter dem Depot-Vergleich (Elias SEO75: „komplett neu designt als Blogbeitrag“ wie Finanzfluss, Vault
 * raw/2026-11-08-elias-seo75-alles-gleichzeitig-live-depot-als-blogbeitrag.md). Jeder Satz entsteht aus denselben Daten
 * wie die Tabelle und nennt nie einen Platz: Ändert Elias die Rangfolge, ziehen Reihenfolge, Überschriften und Texte mit.
 */

const rang = rangfolge(depotAnzeige, "depot", { finanzMax: DEPOT_FINANZ_MAX });
const sieger = siegerDerSeite(depotAnzeige, "depot", DEPOT_FINANZ_MAX);

/** Reihenfolge wie in der Tabelle: die Nummer 1 zuerst, dann nach Platz. */
export const depotReihe: RohAnbieter[] = [
  ...(sieger ? [sieger] : []),
  ...rang.gerankt.map((b) => b.anbieter).filter((a) => a.id !== sieger?.id),
];
export const depotVorn = depotReihe.slice(0, 5);
export const depotSiegerId = sieger?.id ?? null;
export const depotMeisteHalalId = meisteHalalVon(
  depotAnzeige,
  DEPOT_ZEILEN,
  new Set(rang.gerankt.map((b) => b.anbieter.id)),
  sieger?.id,
);
export const depotNote = new Map(rang.gerankt.map((b) => [b.anbieter.id, b.note]));
// Seit VG2-04 (Regel 10) stehen auch Angebote mit belegtem, nicht abschaltbarem Zins auf der Liste, ganz hinten. Offen heißt: kein Beleg, kein Urteil.
const zins = (a: RohAnbieter) => a.werte.zinsfreiAbStart;
export const depotAbgeraten = rang.gerankt
  .filter((b) => zins(b.anbieter) === "schlecht")
  .map((b) => ({ anbieter: b.anbieter, grund: "Zinsen nicht abschaltbar" }));
export const depotOffen = rang.gerankt.filter((b) => zins(b.anbieter) !== "gut" && zins(b.anbieter) !== "teils" && zins(b.anbieter) !== "schlecht").length;
export const depotAnzahl = depotAnzeige.length;
export const depotOhneZinsen = anzahlOhneZinsen(depotAnzeige);
export const tradeRepublic = depotAnzeige.find((a) => a.id === "trade-republic-depot");

/** „38 der 69 Depots kannst du ohne Zinsen nutzen. Bei 11 zahlt der Anbieter Zinsen, …“: ein Satz für den Ratgeber. */
export const depotOhneZinsenSatz = (): string =>
  `${depotOhneZinsen} der ${depotAnzahl} Depots kannst du ohne Zinsen nutzen.` +
  (depotAbgeraten.length > 0
    ? ` Bei ${depotAbgeraten.length} zahlt der Anbieter Zinsen, die sich nicht abschalten lassen: Sie stehen ganz hinten.`
    : "");

const ZAEHL: Record<string, [string, string]> = {
  halalEtfsFonds: ["Halal-ETFs und Fonds", "Halal-ETFs und Fonds"],
  halalSukuk: ["Sukuk", "Sukuk"],
  halalEdelmetalle: ["Gold- und Silber-ETCs", "Gold- und Silber-ETCs"],
};

/** „9 von 12“ wird „9 der 12 Halal-ETFs und Fonds“, „7 von 7“ wird „alle 7 …“. Ohne Zählung nichts. */
export const anzahl = (a: RohAnbieter, key: keyof typeof ZAEHL): { x: number; y: number; text: string } | null => {
  const m = /^(\d+) von (\d+)$/.exec(String(a.werte[key] ?? ""));
  if (!m) return null;
  const x = Number(m[1]);
  const y = Number(m[2]);
  const was = ZAEHL[key][0];
  return { x, y, text: x === y ? `alle ${y} ${was}` : `${x} der ${y} ${was}` };
};

const gross = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const klein = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

/** „1€ bis 7.500€“ wird „1€“. */
const sparrateAb = (a: RohAnbieter) => /^([\d.,]+\s?€)/.exec(String(a.werte.sparrate ?? ""))?.[1] ?? null;

const orderKurz = (a: RohAnbieter) => kostenKurz(a.id, "orderkosten") ?? String(a.werte.orderkosten ?? "");

/** Was eine Order mindestens kostet, als Zahl: „ab 9,95€“ wird 9.95. Sonst null. */
const orderAb = (a: RohAnbieter) => {
  const m = /^ab ([\d,]+)€/.exec(orderKurz(a));
  return m ? Number(m[1].replace(",", ".")) : null;
};

export type Punkt = { text: string };

/**
 * Höchstens ein Nachteil, in fester Folge (Plan SEO75): Kredit ab Start, dann Order ab 5 €, dann nur deutsche
 * Handelsplätze, dann weniger als 9 der 12 Halal-ETFs und Fonds. Ohne Treffer kein Kreuz.
 */
export const nachteil = (a: RohAnbieter): { art: "kredit" | "order" | "handelsplatz" | "etfs"; text: string } | null => {
  const kredit = kreditKurz("depot", a);
  if (kredit) return { art: "kredit", text: kredit };
  const ab = orderAb(a);
  if (ab !== null && ab >= 5) return { art: "order", text: `Order ab ${orderKurz(a).replace(/^ab /, "")}` };
  if (a.werte.handelsplaetze === "DE") return { art: "handelsplatz", text: "Nur deutsche Handelsplätze" };
  const etf = anzahl(a, "halalEtfsFonds");
  if (etf && etf.x < 9) return { art: "etfs", text: `${etf.y - etf.x} der ${etf.y} Halal-ETFs und Fonds fehlen` };
  return null;
};

export const vorteile = (a: RohAnbieter): Punkt[] => {
  const kreuz = nachteil(a);
  const p: Punkt[] = [];
  if (a.werte.zinsfreiAbStart === "gut") p.push({ text: "Ohne Zinsen nutzbar" });
  for (const key of ["halalEtfsFonds", "halalSukuk", "halalEdelmetalle"] as const) {
    if (key === "halalEtfsFonds" && kreuz?.art === "etfs") continue;
    const n = anzahl(a, key);
    if (n) p.push({ text: gross(n.text) });
  }
  /* flatex (financeAds, 30.11.2026): zu „ohne Depotgebühr“ die Fußnote, zu „kostenlos“ beim ETF-Sparplan der Kostenhinweis. */
  const flatex = istFlatexDepot(a.id);
  if (a.werte.depotgebuehr === "0€") p.push({ text: flatex ? `Kostenlose Depotführung, ${FLATEX_VERWAHR}` : "Kostenlose Depotführung" });
  if (kreuz?.art !== "order" && orderKurz(a)) p.push({ text: `Order: ${orderKurz(a)}` });
  const ab = sparrateAb(a);
  if (ab) {
    const sparplan0 = a.werte.etfSparplanKosten === "0€";
    p.push({ text: `ETF-Sparplan ab ${ab}${sparplan0 ? (flatex ? ` für 0€ ${FLATEX_SPARPLAN_KOSTEN}` : ", kostenlos") : ""}` });
  }
  return p;
};

/** „aus unserem Vergleich der Halal-Anlagen“ nur beim ersten Broker, sonst liest sich jeder Absatz wie aus einer Schablone (Prüfer SEO77). */
const halalSatz = (a: RohAnbieter, wer: string, herkunft = false) => {
  const teile = (["halalEtfsFonds", "halalSukuk", "halalEdelmetalle"] as const)
    .map((k) => anzahl(a, k)?.text)
    .filter((t): t is string => !!t);
  if (teile.length === 0) return "";
  const liste = teile.length > 1 ? `${teile.slice(0, -1).join(", ")} und ${teile[teile.length - 1]}` : teile[0];
  return `${wer} kaufst du ${liste}${herkunft ? " aus unserem Vergleich der Halal-Anlagen" : ""}.`;
};

/**
 * Der Text je Broker: nur, was die Karte darunter nicht schon sagt (SEO86 reviewer, am Handy höchstens vier Zeilen je Absatz). Die
 * Halal-Zählung und die Kosten stehen in der Häkchenliste und fallen aus dem Absatz. Es bleiben `zinsHinweis` (was du für null Zinsen
 * tust) und `kreditSache`, jeder Satz ein eigener Absatz.
 */
export const brokerText = (a: RohAnbieter): string[] =>
  [zinsHinweis("depot", a), kreditSache(a)].filter((s): s is string => !!s);

/** Trade Republic Alternative: was es dort gibt, und wer von den ersten fünf mehr Halal-ETFs und Fonds führt. */
export const tradeRepublicText = () => {
  if (!tradeRepublic) return null;
  const tr = anzahl(tradeRepublic, "halalEtfsFonds");
  const mehr = tr
    ? depotVorn
        .map((a) => ({ a, n: anzahl(a, "halalEtfsFonds") }))
        .filter((x): x is { a: RohAnbieter; n: NonNullable<typeof x.n> } => !!x.n && x.n.x > tr.x)
        .sort((p, q) => q.n.x - p.n.x)
        .slice(0, 3)
    : [];
  return {
    saetze: [halalSatz(tradeRepublic, "Dort"), zinsHinweis("depot", tradeRepublic)].filter((s): s is string => !!s),
    mehr: mehr.map(({ a, n }) => ({ anbieter: a, zahl: `${n.x} von ${n.y}` })),
  };
};

/** Der Sieger-Satz für den Anfang des Ratgebers: Name und Grund aus den Daten, nie von Hand. Ohne Sieger kein Satz. */
export const depotSiegerGruende = (): { name: string; gruende: string[] } | null => {
  const a = depotVorn.find((x) => x.id === depotSiegerId);
  if (!a) return null;
  const etf = anzahl(a, "halalEtfsFonds");
  // Grund gegen die Depots mit mehr Halal-ETFs (SEO86 MUSS 2): die Order, aber nur als einfacher Betrag aus den Daten. „Ohne Kredit ab Start“
  // steht nicht da: Die Daten kennen nur den Kredit-Hinweis für flatex (`kreditAbStart` „teils“), ein fehlender Hinweis ist keine Aussage.
  const order = /^(ab )?[\d,]+€$/.test(orderKurz(a)) ? `Order ${orderKurz(a)}` : "";
  const gruende = [
    a.werte.zinsfreiAbStart === "gut" ? "ohne Zinsen nutzbar" : "",
    order,
    etf ? `dort kaufst du ${etf.text}` : "",
  ].filter(Boolean);
  return { name: a.name, gruende };
};

export const depotSiegerSatz = (): string | null => {
  const g = depotSiegerGruende();
  if (!g) return null;
  return `In unserem Vergleich liegt ${g.name} vorn${g.gruende.length ? `: ${g.gruende.join(", ")}` : ""}.`;
};

/** Niedrigster Betrag in Euro aus „1€ bis 5.000€“ oder „ab 0,95€“, sonst null. */
const erstesEuro = (text: string) => {
  const m = /(\d+(?:,\d+)?)\s?€/.exec(text);
  return m ? Number(m[1].replace(",", ".")) : null;
};
const namenReihe = (namen: string[]) =>
  namen.length < 2 ? (namen[0] ?? "") : `${namen.slice(0, -1).join(", ")} und ${namen[namen.length - 1]}`;

/** Halal-Sparplan: auf wie viele der Halal ETFs aus /blog/halal-etf die ersten fünf einen Sparplan haben. */
export const sparplanZeilen = () =>
  depotVorn
    .map((a) => ({ anbieter: a, auf: sparplanAuf(a.name), ab: sparrateAb(a) }))
    .filter((z) => z.auf !== null);
export const sparplanVon = etfListe.length;

/**
 * Woran ein Depot hängt, als ein Satz für alle Seiten (SEO82, Halal-Prüfer Fund 2): nicht abschließend („unter anderem“), mit dem
 * Kredit des Brokers. Beleg: ~/hourani/positionen/aktien.md Ep. 18 00:19:20 (Halal-Geschäftszweck) und 01:18:56 bis 01:19:04 („Margin ist
 * haram, dass der Broker dir so eine Art Zinsdarlehen gibt“), bankkonten.md Ep. 13 00:12:36 („Das ist Riba und Haram.“).
 */
export const DEPOT_HALAL_SATZ =
  "Ob dein Depot halal ist, hängt unter anderem davon ab, was du kaufst, ob dein Guthaben Zinsen bringt und ob du einen Kredit des Brokers nutzt.";

/** Zusätzliche Fragen aus der Secondary-Box der Karte vergleich-depot.seo.json, Antworten nur aus diesen Daten. */
export const depotFragen = (): Array<{ frage: string; antwort: string }> => {
  const f: Array<{ frage: string; antwort: string }> = [];
  /* flatex (financeAds, 30.11.2026): „Wir können nicht sagen, dass wir die besten für etwas sind. Wir können lediglich die
     Merkmale aufzeigen, welche Muslime an flatex mögen könnten.“ Darum keine Frage nach dem „besten“ Broker und kein „vorn“:
     nur die belegten Merkmale aus der Tabelle (Halal-ETFs und Fonds, Zins auf dem Cash-Konto). */
  const flatexDepot = depotAnzeige.find((a) => istFlatexDepot(a.id));
  if (flatexDepot) {
    const etf = anzahl(flatexDepot, "halalEtfsFonds");
    const zins = zinsHinweis("depot", flatexDepot)?.split(". ")[0];
    if (etf || zins) {
      f.push({
        frage: "Was mögen Muslime an flatex?",
        antwort: `Merkmale, die Muslime an flatex mögen könnten: ${[
          etf ? `Du kaufst dort ${etf.text}` : "",
          zins ? (etf ? klein(zins) : zins) : "",
        ]
          .filter(Boolean)
          .join(", und ")}. Welcher Broker zu dir passt, hängt davon ab, was du kaufen willst. Die Tabelle oben zeigt alle ${depotAnzahl} Depots.`,
      });
    }
  }
  f.push({
    frage: "Was ist ein Halal-Broker?",
    /* SEO117 Runde 2, P3 (Antwort im ersten Satz; ChatGPT zitiert uns bei „halal broker“ als erste Quelle): erst, was mit dem Wort gemeint ist, dann der alte Wortlaut. */
    antwort: `Mit Halal-Broker ist ein Broker gemeint, bei dem dein Depot ohne Zinsen läuft und du Halal-Anlagen kaufen kannst. Ein Broker ist nicht von sich aus halal, es zählt auch, ob du einen Kredit des Brokers nutzt. Von den ${depotAnzahl} Depots in unserem Vergleich kannst du ${depotOhneZinsen} ohne Zinsen nutzen.`,
  });
  // „Ist Trade Republic halal?“ steht seit SEO82 auf der Trade-Republic-Seite (seit B1 Paket 1 /blog/trade-republic-halal), „Ist Scalable Capital halal?“ seit VG22 (SEO99) auf dem Versus-Beitrag
  // /blog/scalable-capital-vs-trade-republic (Kein Doppel, Karte vergleich-depot.seo.json). Hier steht dafür „Ist S Broker halal?“ (Platz 1 im Release, Abschnitt
  // „broker-s-broker-direkt-depot“ im Broker-Teil). Antwort nur aus den Daten: Zins laut Preisübersicht (Quelle der Zeile „Ohne Zinsen nutzbar“), Halal-ETFs x von y.
  for (const [id, name] of [["s-broker-direkt-depot", "S Broker"]] as const) {
    const a = depotAnzeige.find((x) => x.id === id);
    if (!a) continue;
    const q = a.quellen?.zinsfreiAbStart;
    const preis =
      a.werte.zinsfreiAbStart === "gut" && q && /preisuebersicht/.test(q.url) && /0,00 ?%/.test(q.hinweis)
        ? `${name} kannst du ohne Zinsen nutzen: Der Zins auf dem Euro-Guthaben liegt bei 0,00 %.`
        : "";
    // Der erste Satz des Zinshinweises sagt dasselbe wie die Preisübersicht, es bleibt der Rest (das KontoPlus).
    const zinsRest = zinsHinweis("depot", a);
    /* SEO118 Runde 10: Antwort im ersten Satz (wie die drei Fragen unten) und ohne „Laut Preisübersicht von …“ (Elias SEO113-01: kein „laut
       Anbieter“, auch nicht versteckt; der Beleg steht in quellen.zinsfreiAbStart). */
    f.push({
      frage: `Ist ${name} halal?`,
      antwort: [
        preis,
        preis && zinsRest ? zinsRest.split(". ").slice(1).join(". ") : zinsRest,
        DEPOT_HALAL_SATZ,
        halalSatz(a, `Bei ${name}`),
      ]
        .filter(Boolean)
        .join(" "),
    });
  }
  /* SEO118 Runde 10, A1: Marke plus halal für die Depots auf Platz 3 bis 5 (Elias SEO117-14: „dominieren für muslime/halal überall egal welche
     schreibweise“, Vault raw/2026-12-08-elias-seo117-14-*; memory seo-kaufnaehe-vor-suchzahl: Marke plus halal ist kaufbereit; Karte
     vergleich-depot.seo.json Nebenwort „scalable capital halal“, FAQ). „smartbroker halal“ und „traders place halal“ stehen auf keiner Karte,
     „Ist Scalable Capital halal?“ stand nur auf dem zurückgestellten Versus-Beitrag (nie live, App.tsx SEO106 B7): kein Doppel.
     Antwort im ersten Satz nur aus den Feldern des Datensatzes: „ohne Zinsen nutzbar“ (zinsfreiAbStart „gut“ mit Quelle der Zeile), was du nicht
     eröffnest (zinsHinweis), Halal-Anlagen n von y, Platz k von N. Kein eigenes Halal-Urteil: der zweite Satz ist DEPOT_HALAL_SATZ (Hourani, oben).
     flatex nie (financeAds-Auflagen, flatexHinweise.test: keine Frage „Ist flatex halal?“); ohne „gut“ keine Frage. Kein PRIME+-Satz zu Scalable
     (Prüfung Runde 6a: Elias SEO42 „Nur Scalable Prime und sowas. Das macht alles gar keinen Sinn“). */
  for (const id of ["smartbroker-plus-depot", "scalable-capital-free-broker", "traders-place-depot"]) {
    const platz = depotReihe.findIndex((x) => x.id === id);
    const a = depotReihe[platz];
    if (!a || istFlatexDepot(a.id) || a.werte.zinsfreiAbStart !== "gut" || !a.quellen?.zinsfreiAbStart) continue;
    f.push({
      frage: `Ist ${a.name} halal?`,
      antwort: [
        `${a.name} kannst du ohne Zinsen nutzen. ${zinsHinweis("depot", a) ?? ""}`.trim(),
        DEPOT_HALAL_SATZ,
        halalSatz(a, `Bei ${a.name}`),
        kreditSache(a) ?? "",
        `In unserem Depot-Vergleich steht ${a.name} auf Platz ${platz + 1} von ${depotReihe.length}.`,
      ]
        .filter(Boolean)
        .join(" "),
    });
  }
  const eins = depotVorn[0];
  if (eins) {
    const sparab = depotVorn.map((a) => ({ a, v: erstesEuro(String(a.werte.sparrate ?? "")) })).filter((x) => x.v !== null);
    const minV = sparab.length ? Math.min(...sparab.map((x) => x.v as number)) : null;
    const guenstigStart = minV === null ? [] : sparab.filter((x) => x.v === minV).map((x) => x.a.name);
    const gratisDepot = depotVorn.filter((a) => a.werte.depotgebuehr === "0€").map((a) => a.name);
    const orders = depotVorn.map((a) => ({ a, v: erstesEuro(orderKurz(a)) })).filter((x) => x.v !== null);
    const minO = orders.length ? Math.min(...orders.map((x) => x.v as number)) : null;
    const guenstigOrder = minO === null ? [] : orders.filter((x) => x.v === minO).map((x) => x.a.name);
    if (gratisDepot.length >= 2 || guenstigOrder.length > 0) {
      f.push({
        frage: "Welches Depot hat die geringsten Kosten?",
        antwort: `${gratisDepot.length >= 2 ? `${gratisDepot.length === depotVorn.length ? `Bei allen ${depotVorn.length}` : `Bei ${gratisDepot.length} der ${depotVorn.length}`} Depots vorn kostet die Depotführung nichts: ${namenReihe(gratisDepot)}. ` : ""}${guenstigOrder.length > 0 && guenstigOrder.length < depotVorn.length ? `Bei der Order ist ${namenReihe(guenstigOrder)} am günstigsten. ` : ""}Alle Kosten stehen in der Tabelle oben. Halal und Kosten zählen in unserer Note je zur Hälfte.`,
      });
    }
    if (guenstigStart.length > 0 && minV !== null) {
      f.push({
        frage: "Wie viel Geld brauche ich zum Start?",
        antwort: `Du brauchst keine große Summe. Bei ${namenReihe(guenstigStart)} startet der ETF-Sparplan schon ab ${String(minV).replace(".", ",")} € im Monat. Du kannst klein anfangen.`,
      });
    }
  }
  f.push({
    frage: "Gibt es beim Broker ein islamisches Konto?",
    antwort:
      "Ein „islamisches Konto“ oder „swapfreies Konto“ bieten manche Broker für CFDs und Forex an. Darin fällt die Swap-Gebühr weg. Für ein Depot mit Halal ETFs brauchst du es nicht: Dort zählt, ob dein Guthaben ohne Zinsen liegt.",
  });
  // SEO86 (A14, höchstens 10 Fragen): „Welche Trading-App ist halal?“, „Mit welcher App kann ich halal investieren?“, „Welches Depot ist das
  // beste für Anfänger?“ und „Wie eröffne ich ein Depot?“ fielen weg, weil „Welcher ist der beste Broker“, „Was ist ein Halal-Broker?“ und der
  // Abschnitt „So eröffnest du dein Depot“ dasselbe sagen.
  return f;
};

/* ------------------------------------------------------------------------------------------------------------------------------------
 * H9 (01.12.2026), Elias VG19-01: „guck auch nochmal den Blogbeitrag darunter von Finanzfluss an. Was ist ein Depot? Sowas. Da gibt es auch da
 * ist so viel“ (Vault raw/2026-12-01-elias-vg19-01-autor-bild-reihenfolge-weg-at-depot-leer.md). Zahlen für die neuen Abschnitte des
 * Beschreibungsblocks, alle aus denselben Daten wie die Tabelle.
 * ------------------------------------------------------------------------------------------------------------------------------------ */

/** Depots mit 0 € Depotgebühr in der ganzen Liste. */
export const depotGebuehrFrei = depotAnzeige.filter((a) => a.werte.depotgebuehr === "0€").length;
/** Depots, bei denen die Ausführung des ETF-Sparplans 0 € kostet (nur glatt „0€“, nicht „0€ bei …“). */
export const depotSparplanFrei = depotAnzeige.filter((a) => a.werte.etfSparplanKosten === "0€").length;
/** Depots, bei denen der Broker die Steuer abführt (Zeile „Steuer wird abgeführt“). */
export const depotSteuerAbgefuehrt = depotAnzeige.filter((a) => a.werte.kapest === true).length;
/** Depots, an denen du nur an deutschen Handelsplätzen kaufst. */
export const depotNurDeutschland = depotAnzeige.filter((a) => a.werte.handelsplaetze === "DE").length;

/** Alle Anlagen einer Art („12 von 12“) und mindestens eine („mind. 1 von 3“ zählt mit), in der Reihenfolge der Tabelle. */
export const depotHalalAbdeckung = (key: keyof typeof ZAEHL) => {
  let von = 0;
  const alle: RohAnbieter[] = [];
  let eins = 0;
  for (const a of depotReihe) {
    const m = /^(?:mind\. )?(\d+) von (\d+)$/.exec(String(a.werte[key] ?? ""));
    if (!m) continue;
    const x = Number(m[1]);
    von = Number(m[2]);
    if (x >= 1) eins += 1;
    if (x === von && !String(a.werte[key]).startsWith("mind.")) alle.push(a);
  }
  return { von, alle, eins };
};

/** Wo der Sparplan am günstigsten startet: niedrigste Sparrate der Depots vorn und wer sie hat. Ohne Angabe null. */
export const sparplanStart = (): { ab: number; namen: string[] } | null => {
  const sparab = depotVorn.map((a) => ({ a, v: erstesEuro(String(a.werte.sparrate ?? "")) })).filter((x) => x.v !== null);
  if (!sparab.length) return null;
  const ab = Math.min(...sparab.map((x) => x.v as number));
  return { ab, namen: sparab.filter((x) => x.v === ab).map((x) => x.a.name) };
};

/** Laufende Kosten des ersten ETFs aus /blog/halal-etf als Beispiel in Euro: „0,30 %“ und 10.000 € werden „30 €“. */
export const etfKostenBeispiel = (): { name: string; prozent: string; euro: string } | null => {
  const e = etfListe[0];
  if (!e) return null;
  const label = anlageVon(e.isin).kostenLabel;
  const p = Number(/([\d,]+)\s?%/.exec(label)?.[1]?.replace(",", ".") ?? NaN);
  if (!Number.isFinite(p)) return null;
  return { name: e.kurz ?? e.name, prozent: label, euro: `${(p * 100).toLocaleString("de-DE", { maximumFractionDigits: 2 })} €` };
};

/** Niedrigste Sparrate eines ETF-Sparplans in der ganzen Liste, in Euro, aus den Daten („1€ bis 5.000€“ wird 1; „0€ bis unbegrenzt“ ist keine Rate und zählt nicht). Ohne Angabe null. */
export const depotSparplanAb = (): number | null => {
  const werte = depotAnzeige.map((a) => erstesEuro(String(a.werte.sparrate ?? ""))).filter((v): v is number => v !== null && v > 0);
  return werte.length ? Math.min(...werte) : null;
};
