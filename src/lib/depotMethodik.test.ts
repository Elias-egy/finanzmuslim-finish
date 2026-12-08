import { describe, expect, it } from "vitest";
import tabelle from "@/lib/fixtures/rechnerTabelle20261208.json";
import { brokerVergleich } from "@/data/brokerVergleich";
import { depotAnzeige } from "@/data/anzeige/depot";
import { etfSparplanDepots } from "@/data/abgeleiteteVergleiche";
import { DEPOT_FINANZ_MAX, EDELMETALL_FINANZ_MAX } from "@/data/finanzMax";
import { edelmetallAnzeige } from "@/data/anzeige/edelmetall";
import { belegIdFuerOesterreich, depotRechenweg, KOSTEN_GEWICHT, ORDER_STUFEN, ZUSATZ_GEWICHT } from "@/lib/depotMethodik";
import { landVergleich } from "@/data/land";
import { edelmetallKosten, rangfolge } from "@/lib/rangfolge";
import { DEPOT_ZUSATZ } from "@/data/depotMethodikDaten";
import { ANBIETER_BELEGE } from "@/data/anbieterBelege";

/**
 * Methodik Dezember 2026 (Elias, 08.12.2026, SEO115-16): Die Note jedes Depots ist dieselbe wie im Methodik-Rechner mit Elias' Einstellungen.
 * Die Tabelle `rechnerTabelle20261208.json` ist die Ausgabe der Rechenformel des Rechners (Vault data/seo/seo116/rechner-lauf.js) über die
 * eingebetteten Daten der 70 Depots, Einstellungen aus data/seo/seo115/rechner/elias-einstellungen-2026-12-08.json.
 */
type Zeile = { id: string; name: string; produkt: string; stufe: number; note: number; halal: number; kosten: number; exakt: number };
const TABELLE = tabelle as Zeile[];
const ABWEICHUNG = 0.005;
const r2 = (x: number) => Math.round(x * 100) / 100;
const MERKMALE = ["handelsplaetze", "kundenservice", "sitz"] as const;
const GEWICHT = { handelsplaetze: 3, kundenservice: 5, sitz: 1 } as const;

/**
 * Anbieter-Belege (Elias, 08.12.2026, SEO116-05: „Anbieter-Seiten“, `src/data/anbieterBelege.ts`, erzeugt aus Vault data/seo/seo116/anbieter-belege-hp-service-sitz.tsv):
 * Handelsplätze, Kundenservice und Sitz zählen mit dem Anteil von der Seite des Anbieters. Der Rechner-Vergleich unten gilt für die Depots, deren Anteile sich dadurch
 * nicht ändern (und für alle 70 mit den heutigen Werten, `depotRechenweg(a, {})`); die übrigen haben ihre neue genaue Note in `NEUE_NOTE`.
 */
const heute = (id: string, k: (typeof MERKMALE)[number]) => DEPOT_ZUSATZ[id]?.[k]?.anteil ?? 0;
/**
 * Der Anteil, der jetzt zählt (Prüfung SEO116 M2): mit Anbieter-Beleg dessen Anteil. Ohne Beleg zählen Handelsplätze und Kundenservice 0 Punkte, auch wenn die Daten
 * noch den alten Wert von Finanzfluss führen; nur ein eigener Quelltext in `DEPOT_ZUSATZ` (Anbieter-Dokument) und der Sitz zählen weiter.
 */
const neuerAnteil = (id: string, k: (typeof MERKMALE)[number]) => {
  const b = ANBIETER_BELEGE[id]?.[k];
  if (b) return b.anteil ?? 0;
  return k === "sitz" || DEPOT_ZUSATZ[id]?.[k]?.quelle ? heute(id, k) : 0;
};
const hatNeuenWert = (id: string) => MERKMALE.some((k) => Math.abs(neuerAnteil(id, k) - heute(id, k)) > 1e-9);

/** Neue genaue Note (ungerundet, mit VL) der Depots, bei denen ein Beleg vom Anbieter oder das Fehlen eines Belegs (0 Punkte) einen Anteil ändert. Gewichte unverändert (3, 5, 1). */
const NEUE_NOTE: Readonly<Record<string, number>> = {
  "bbbank-depot": 4.241968,
  "bbbank-depot-neo": 2.443385,
  "bison-broker": 2.072429,
  "bunq-stocks": 0.917431,
  "bux-basic": 1.336432,
  "comdirect-depot": 3.528609,
  "comdirect-pure-depot": 3.102004,
  "commerzbank-direktdepot": 1.089450,
  "commerzbank-klassikdepot": 1.089450,
  "commerzbank-premiumdepot": 1.720183,
  "consorsbank-depot": 4.394858, // SEO117: Service mit Telefon und E-Mail belegt (0,8), vorher ohne Beleg 4,211371
  "degiro-depot": 2.520521,
  "dkb-depot": 3.387197,
  "fidelity-fondsdepot": 2.152100,
  "finanzen-net-zero-depot": 3.539232,
  "finvesto-depot": 1.315548,
  "finvesto-depot-basis": 1.315548,
  "finvesto-wertpapierdepot": 2.929623,
  "flatex-depot": 4.588484,
  "fnz-flex-basic": 1.422018,
  "fnz-flex-premium": 1.422018,
  "fnz-flex-select": 1.422018,
  "fnz-flex-standard": 1.422018,
  "fnz-wertpapierdepot": 1.364679,
  "joe-broker-depot": 2.083349,
  "lynx-margin-konto": 1.467890,
  "maxblue-wertpapier-sparplan": 2.085949,
  "santander-wertpapierdepot": 2.110389,
  "pax-bank-klassisches-depot": 1.918035,
  "pax-bank-online-brokerage": 1.918035,
  "revolut-metal-depot": 1.456422,
  "revolut-plus-depot": 1.456422,
  "revolut-premium-depot": 1.456422,
  "revolut-standard": 1.456422,
  "revolut-ultra-depot": 1.513761,
  "s-broker-direkt-depot": 4.607315,
  "smartbroker-plus-depot": 4.475736,
  "s-neo": 0.733945,
  "targobank-direkt-depot": 2.000684,
  "targobank-klassik-depot": 1.563456,
  "targobank-plus-depot": 1.227064,
  "trade-republic-depot": 3.871197,
  "tradegate-direct-depot": 4.303718,
  "traders-place-depot": 4.429865,
  "trading-212-depot": 4.317238,
  "vivid-plus-depot": 1.295872,
  "vivid-prime-depot": 1.295872,
  "vivid-standard": 1.551134,
  "bux-plus": 0.963303,
  "bux-prime": 1.020642,
  "hypovereinsbank-hvb-depot": 1.089450,
  "hypovereinsbank-smartdepot": 1.823394,
  "ing-direkt-depot": 2.098624,
  "lynx-depot": 1.227064,
  "willbe-depot": 1.009174,
  "xtb-depot": 2.041284,
};
/** Die genaue Note, wie sie jetzt gilt: die des Rechners, bei geänderten Anteilen die neue. */
const exaktJetzt = (z: Zeile) => NEUE_NOTE[z.id] ?? z.exakt;
const IM_DEPOT = TABELLE.filter((z) => brokerVergleich.some((a) => a.id === z.id) && depotAnzeige.some((a) => a.id === z.id));

describe("Methodik Dezember 2026: jede Note gleich der Rechner-Note", () => {
  it("die Tabelle hat 70 Depots, alle in den Daten", () => {
    expect(TABELLE).toHaveLength(70);
    for (const z of TABELLE) expect(brokerVergleich.some((a) => a.id === z.id), z.id).toBe(true);
  });

  it("ohne Anbieter-Belege rechnet jedes Depot den Rechner-Wert, nur Handelsplätze und Service ohne Beleg zählen 0 statt des alten Werts (Halal-Teil unverändert)", () => {
    const abweichungen: string[] = [];
    for (const z of TABELLE) {
      const a = brokerVergleich.find((x) => x.id === z.id)!;
      const w = depotRechenweg(a, {});
      const delta = MERKMALE.reduce((s, k) => s + ((k === "sitz" || DEPOT_ZUSATZ[z.id]?.[k]?.quelle ? heute(z.id, k) : 0) - heute(z.id, k)) * GEWICHT[k], 0);
      const erwartet = z.exakt + (0.5 * 5 * delta) / w.kosten.max;
      if (Math.abs(w.noteExakt - erwartet) > 1e-6) abweichungen.push(`${z.id} genaue Note ${w.noteExakt} statt ${erwartet}`);
      if (Math.abs(r2(w.halal.teil) - z.halal) > ABWEICHUNG) abweichungen.push(`${z.id} Halal ${r2(w.halal.teil)} statt ${z.halal}`);
    }
    expect(abweichungen).toEqual([]);
  });

  it("Depots ohne neuen Wert aus den Anbieter-Belegen: Note, Halal-Teil und Kosten-Teil weichen höchstens 0,005 vom Rechner ab", () => {
    const abweichungen: string[] = [];
    const geprueft = TABELLE.filter((z) => !hatNeuenWert(z.id));
    expect(geprueft.length).toBeGreaterThan(10);
    for (const z of geprueft) {
      const a = brokerVergleich.find((x) => x.id === z.id)!;
      const w = depotRechenweg(a);
      if (Math.abs(r2(Math.min(5, w.noteExakt)) - z.note) > ABWEICHUNG) abweichungen.push(`${z.id} Note ${r2(w.noteExakt)} statt ${z.note}`);
      if (Math.abs(r2(w.halal.teil) - z.halal) > ABWEICHUNG) abweichungen.push(`${z.id} Halal ${r2(w.halal.teil)} statt ${z.halal}`);
      if (Math.abs(r2(w.kosten.teil) - z.kosten) > ABWEICHUNG) abweichungen.push(`${z.id} Kosten ${r2(w.kosten.teil)} statt ${z.kosten}`);
      if (Math.abs(w.noteExakt - z.exakt) > 1e-6) abweichungen.push(`${z.id} genaue Note ${w.noteExakt} statt ${z.exakt}`);
    }
    expect(abweichungen).toEqual([]);
  });

  it("Depots mit neuem Wert: der Halal-Teil bleibt der des Rechners, die neue Note ist die alte plus der Unterschied der Anteile mal Gewicht, und sie steht in NEUE_NOTE", () => {
    const mit = TABELLE.filter((z) => hatNeuenWert(z.id));
    expect(mit.map((z) => z.id).sort()).toEqual([...Object.keys(NEUE_NOTE)].sort());
    for (const z of mit) {
      const a = brokerVergleich.find((x) => x.id === z.id)!;
      const w = depotRechenweg(a);
      const alt = depotRechenweg(a, {});
      expect(r2(w.halal.teil), `${z.id} Halal`).toBeCloseTo(z.halal, 2);
      // Kosten-Teil = 5 × Punkte ÷ mögliche Punkte; nur die Zusatzpunkte ändern sich, die Gewichte (3, 5, 1) bleiben.
      const delta = MERKMALE.reduce((s, k) => s + (neuerAnteil(z.id, k) - heute(z.id, k)) * GEWICHT[k], 0);
      expect(w.kosten.max, z.id).toBeCloseTo(alt.kosten.max, 9);
      expect(w.noteExakt, `${z.id} Note aus dem Unterschied`).toBeCloseTo(z.exakt + (0.5 * 5 * delta) / alt.kosten.max, 6);
      expect(w.noteExakt, `${z.id} NEUE_NOTE`).toBeCloseTo(NEUE_NOTE[z.id], 5);
    }
  });

  it("rangfolge() gibt im Depot-Vergleich jedem Depot die Rechner-Note, bei neuem Wert die neue Note", () => {
    const r = rangfolge(depotAnzeige, "depot", { finanzMax: DEPOT_FINANZ_MAX });
    expect(r.gerankt.length + r.nichtBewertet.length + r.abgeraten.length).toBe(depotAnzeige.length);
    for (const b of r.gerankt) {
      const z = TABELLE.find((x) => x.id === b.anbieter.id)!;
      const erwartet = NEUE_NOTE[z.id] !== undefined ? r2(Math.min(5, NEUE_NOTE[z.id])) : z.note;
      expect(Math.abs(b.note - erwartet), b.anbieter.id).toBeLessThanOrEqual(ABWEICHUNG);
    }
  });

  it("die Reihenfolge ist Stufe, dann genaue Note, dann Name; sonst nichts entscheidet", () => {
    const r = rangfolge(depotAnzeige, "depot", { finanzMax: DEPOT_FINANZ_MAX });
    // Die Tabelle des Rechners ist nach Stufe und alter genauer Note sortiert; hier mit der jetzt geltenden genauen Note neu geordnet, Gleichstand nach Name wie in der Liste.
    const name = (id: string) => depotAnzeige.find((a) => a.id === id)!;
    const erwartet = [...IM_DEPOT]
      .sort((x, y) => x.stufe - y.stufe || exaktJetzt(y) - exaktJetzt(x) || (name(x.id).name ?? "").localeCompare(name(y.id).name ?? "", "de") || x.id.localeCompare(y.id))
      .map((z) => z.id);
    expect(r.gerankt.map((b) => b.anbieter.id)).toEqual(erwartet);
  });

  it("neue Rangfolge ohne Punkte für unbelegte Werte: S Broker 4,61 vor flatex 4,59, Smartbroker+ 4,48 auf 3, Scalable Capital auf 4, Traders Place (4,43) auf 5, Consorsbank (4,39, Service seit 08.12.2026 belegt) auf 6, tradegate.direct auf 7", () => {
    const r = rangfolge(depotAnzeige, "depot", { finanzMax: DEPOT_FINANZ_MAX }).gerankt;
    const b = (id: string) => r.find((x) => x.anbieter.id === id)!;
    expect(r.slice(0, 7).map((x) => x.anbieter.id)).toEqual([
      "s-broker-direkt-depot",
      "flatex-depot",
      "smartbroker-plus-depot",
      "scalable-capital-free-broker",
      "traders-place-depot",
      "consorsbank-depot",
      "tradegate-direct-depot",
    ]);
    expect(r.slice(0, 7).map((x) => x.note)).toEqual([4.61, 4.59, 4.48, 4.45, 4.43, 4.39, 4.3]);
    expect(b("smartbroker-plus-depot").platz).toBe(3);
    expect(b("traders-place-depot").platz).toBe(5);
    expect([b("bbbank-depot").platz, b("bbbank-depot").note]).toEqual([8, 4.24]);
    expect([b("consorsbank-depot").platz, b("consorsbank-depot").note]).toEqual([6, 4.39]);
    expect([b("trade-republic-depot").platz, b("trade-republic-depot").note]).toEqual([9, 3.87]);
    expect([b("comdirect-depot").platz, b("comdirect-depot").note]).toEqual([13, 3.53]);
  });

  it("gleiche genaue Note: Reihenfolge nach Name, die Plätze laufen fortlaufend, nie geteilt (Pax-Bank Klassisches Depot und Online-Brokerage)", () => {
    const r = rangfolge(depotAnzeige, "depot", { finanzMax: DEPOT_FINANZ_MAX }).gerankt;
    const a = r.find((b) => b.anbieter.id === "pax-bank-klassisches-depot")!;
    const o = r.find((b) => b.anbieter.id === "pax-bank-online-brokerage")!;
    expect(Math.abs(a.noteExakt - o.noteExakt)).toBeLessThan(1e-9);
    expect(o.platz).toBe(a.platz + 1);
    r.forEach((b, i) => expect(b.platz, b.anbieter.id).toBe(i + 1));
  });

  it("Handelsplätze, Service und Sitz: mit Anbieter-Beleg steht Adresse und Stand des Anbieters in der Quelle-Spalte, ohne bleibt sie leer; nie Finanzfluss", () => {
    for (const a of depotAnzeige) {
      for (const [k, kriterium] of [["handelsplaetze", "Handelsplätze"], ["kundenservice", "Kundenservice-Wege"], ["sitz", "Sitz der depotführenden Bank in Deutschland"]] as const) {
        const z = depotRechenweg(a).zeilen.find((x) => x.kriterium === kriterium)!;
        expect(JSON.stringify(z.quelle), `${a.id} ${kriterium}`).not.toMatch(/Finanzfluss|finanzfluss/);
        const b = ANBIETER_BELEGE[a.id]?.[k];
        if (b) {
          expect(z.quelle?.url, `${a.id} ${kriterium}`).toBe(b.url.split(/\s*;\s*/)[0]);
          expect(z.quelle?.stand, `${a.id} ${kriterium}`).toBe(b.stand);
        } else expect(z.quelle?.url, `${a.id} ${kriterium}`).toBeUndefined();
      }
    }
  });

  it("Übernahme der Anbieter-Belege: nur Werte mit Beleg, offene Werte bleiben ohne Eintrag (zählen 0 Punkte), Consorsbank-Sitz bleibt nein", () => {
    const eintraege = Object.entries(ANBIETER_BELEGE);
    const zahl = (k: (typeof MERKMALE)[number]) => eintraege.filter(([, e]) => e[k]).length;
    // 38, 58, 63 aus der Tabelle Deutschland, dazu 4 Banken aus Österreich (DADAT, easybank, Bank Direkt, Börse Live: Handelsplätze, Service, Sitz) und die Erste Bank (Service, Sitz).
    expect([zahl("handelsplaetze"), zahl("kundenservice"), zahl("sitz")]).toEqual([42, 63, 68]);
    for (const [id, e] of eintraege) {
      // Die Belege der österreichischen Banken tragen die ID ihres Österreich-Depots.
      if (!id.endsWith("-at")) expect(brokerVergleich.some((a) => a.id === id), id).toBe(true);
      for (const k of MERKMALE) {
        const b = e[k];
        if (!b) continue;
        expect(b.url, `${id} ${k}`).toMatch(/^https:\/\//);
        expect(b.stand, `${id} ${k}`).toMatch(/^\d{2}\.\d{2}\.\d{4}$/);
        expect(b.anteil, `${id} ${k}`).toBeGreaterThanOrEqual(0);
        expect(b.anteil, `${id} ${k}`).toBeLessThanOrEqual(1);
        expect(b.wert, `${id} ${k}`).not.toMatch(/^offen/i);
      }
    }
    // Offen (kein Beleg): Revolut (alle drei), S-Neo (alle drei), comdirect Depot (Handelsplätze und Service), Trade Republic (Handelsplätze).
    for (const id of ["revolut-standard", "revolut-ultra-depot", "revolut-metal-depot", "revolut-plus-depot", "revolut-premium-depot", "s-neo"]) expect(ANBIETER_BELEGE[id], id).toBeUndefined();
    expect(ANBIETER_BELEGE["comdirect-depot"]?.handelsplaetze).toBeUndefined();
    expect(ANBIETER_BELEGE["comdirect-depot"]?.kundenservice).toBeUndefined();
    expect(ANBIETER_BELEGE["trade-republic-depot"]?.handelsplaetze).toBeUndefined();
    expect(ANBIETER_BELEGE["consorsbank-depot"]?.sitz).toMatchObject({ anteil: 0 });
    expect(ANBIETER_BELEGE["consorsbank-depot"]?.sitz?.wert).toMatch(/^nein/);
  });

  it("Weg für die Anbieter-Belege: Wert, Anteil, Adresse und Stand des Anbieters ersetzen den alten Wert, Note und Quelle folgen", () => {
    const a = depotAnzeige.find((x) => x.id === "bison-broker")!;
    const vorher = depotRechenweg(a, {});
    const mit = depotRechenweg(a, {
      "bison-broker": {
        handelsplaetze: { wert: "Deutschland 5, Europa 0, USA 0, Sonstige 0", anteil: 0.5, url: "https://example.org/handelsplaetze ; https://example.org/zwei", stand: "08.12.2026" },
        kundenservice: { wert: "Telefon, E-Mail", anteil: 0.8, url: "https://example.org/kontakt", stand: "08.12.2026" },
      },
    });
    const zeile = (w: typeof vorher, k: string) => w.zeilen.find((z) => z.kriterium === k)!;
    expect(zeile(mit, "Handelsplätze")).toMatchObject({ wert: "Deutschland 5, Europa 0, USA 0, Sonstige 0", punkte: 1.5, quelle: { url: "https://example.org/handelsplaetze", stand: "08.12.2026" } });
    expect(zeile(mit, "Kundenservice-Wege")).toMatchObject({ wert: "Telefon, E-Mail", punkte: 4, quelle: { url: "https://example.org/kontakt", stand: "08.12.2026" } });
    expect(zeile(mit, "Sitz der depotführenden Bank in Deutschland")).toEqual(zeile(vorher, "Sitz der depotführenden Bank in Deutschland"));
    const delta = (1.5 - zeile(vorher, "Handelsplätze").punkte + (4 - zeile(vorher, "Kundenservice-Wege").punkte)) / mit.kosten.max;
    expect(mit.kosten.teil - vorher.kosten.teil).toBeCloseTo(5 * delta, 9);
  });

  it("Handelsplätze und Kundenservice ohne Anbieter-Beleg zählen 0 Punkte, im Depot-Vergleich und im ETF-Sparplan (Methodik-Seite: „Was nicht beim Anbieter geprüft ist, zählt 0 Punkte“)", () => {
    let ohne = 0;
    for (const liste of [depotAnzeige, etfSparplanDepots]) {
      for (const a of liste) {
        for (const [k, kriterium] of [["handelsplaetze", "Handelsplätze"], ["kundenservice", "Kundenservice-Wege"]] as const) {
          const z = depotRechenweg(a).zeilen.find((x) => x.kriterium === kriterium)!;
          if (ANBIETER_BELEGE[a.id]?.[k] || DEPOT_ZUSATZ[a.id]?.[k]?.quelle) continue;
          ohne++;
          expect(z.punkte, `${a.id} ${kriterium}`).toBe(0);
          expect(z.wert, `${a.id} ${kriterium}`).toBe("nicht belegt");
          expect(z.quelle, `${a.id} ${kriterium}`).toBeNull();
        }
      }
    }
    expect(ohne).toBeGreaterThan(30);
  });

  it("Prüfung SEO116 M2, SEO117: Consorsbank liegt hinter Traders Place; mit belegtem Service (Telefon, E-Mail, 08.12.2026) steht sie vor tradegate.direct und BBBank", () => {
    const r = rangfolge(depotAnzeige, "depot", { finanzMax: DEPOT_FINANZ_MAX }).gerankt;
    const platz = (id: string) => r.find((b) => b.anbieter.id === id)!.platz;
    expect(platz("consorsbank-depot")).toBeGreaterThan(platz("traders-place-depot"));
    expect(platz("consorsbank-depot")).toBeLessThan(platz("tradegate-direct-depot"));
    expect(platz("consorsbank-depot")).toBeLessThan(platz("bbbank-depot"));
    expect(ANBIETER_BELEGE["consorsbank-depot"]?.kundenservice).toMatchObject({ wert: "Telefon, E-Mail", anteil: 0.8, stand: "08.12.2026" });
  });

  it("die Gewichte sind die aus dem Rechner", () => {
    expect(KOSTEN_GEWICHT).toEqual({ depotgebuehr: 16, orderPauschal: 7.5, orderProzent: 3, etfSparplanPauschal: 4, etfSparplanProzent: 6, kapest: 9 });
    expect(ZUSATZ_GEWICHT).toEqual({ handelsplaetze: 3, kundenservice: 5, sitz: 1 });
    expect(ORDER_STUFEN).toEqual([[0, 6], [1, 5], [4, 4], [6, 1]]);
  });

  it("jedes Depot der Daten hat Zusatzwerte", () => {
    for (const a of brokerVergleich) expect(DEPOT_ZUSATZ[a.id], a.id).toBeDefined();
  });

  it("Regel 24 (SEO117-05): Edelmetall zählt Handelsplätze, Kundenservice-Wege und Sitz wie das Depot, nur mit Anbieter-Beleg; tradegate.direct verliert dadurch 6 der 9 Zusatzpunkte", () => {
    const a = (id: string) => edelmetallAnzeige.find((x) => x.id === id)!;
    const k = (id: string) => edelmetallKosten(a(id), EDELMETALL_FINANZ_MAX)!;
    // Dieselben Zeilen und Gewichte wie im Depot (3, 5, 1), der Anteil kommt aus ANBIETER_BELEGE.
    for (const id of ["tradegate-direct-depot", "s-broker-direkt-depot", "flatex-depot"]) {
      const w = depotRechenweg(a(id));
      for (const z of k(id).zusatz.zeilen) expect(z, id).toEqual(w.zeilen.find((x) => x.kriterium === z.kriterium));
    }
    const t = k("tradegate-direct-depot");
    expect(t.zusatz.max).toBe(9);
    expect(t.zusatz.punkte).toBe(3); // Handelsplätze 0, Service (E-Mail) 2, Sitz 1
    expect(Math.round(t.teil * 100) / 100).toBe(4.3);
    // Ohne Beleg zählt 0: ein Depot ohne Eintrag in ANBIETER_BELEGE bekommt keine Zusatzpunkte.
    const ohne = edelmetallKosten({ ...a("flatex-depot"), id: "ohne-beleg" }, EDELMETALL_FINANZ_MAX)!;
    expect(ohne.zusatz.zeilen.filter((z) => z.kriterium !== "Sitz der depotführenden Bank in Deutschland").every((z) => z.punkte === 0)).toBe(true);
    const r = rangfolge(edelmetallAnzeige, "edelmetall", { finanzMax: EDELMETALL_FINANZ_MAX }).gerankt;
    expect(r.findIndex((b) => b.anbieter.id === "tradegate-direct-depot")).toBeGreaterThan(3);
    expect(r[0].anbieter.id).toBe("s-broker-direkt-depot");
  });

  it("Österreich rechnet wie Deutschland: das deutsche Depot derselben Bank liefert den Anbieter-Beleg, die eigenen Papiere des Landes den Halal-Teil", () => {
    expect(belegIdFuerOesterreich("flatex-depot-at")).toBe("flatex-depot");
    expect(belegIdFuerOesterreich("flatex-depot-gold-at")).toBe("flatex-depot");
    expect(belegIdFuerOesterreich("smartbroker-plus-sparplan-at")).toBe("smartbroker-plus-depot");
    expect(belegIdFuerOesterreich("scalable-capital-depot-at")).toBe("scalable-capital-free-broker");
    const at = landVergleich("at", "/vergleich/depot")!;
    const sb = at.anbieter.find((x) => x.id === "smartbroker-plus-depot-at")!;
    const w = depotRechenweg(sb, ANBIETER_BELEGE, { anteilN: at.anteilN, belegId: belegIdFuerOesterreich(sb.id) });
    expect(w.halal.max).toBe(15); // 6 ETFs und Fonds, 1 Sukuk, 8 Edelmetalle (Royal Mint steckt darin)
    expect(w.halal.punkte).toBe(15);
    expect(w.zeilen.find((z) => z.kriterium === "Kundenservice-Wege")?.punkte).toBe(4);
  });
});

describe("Österreich (SEO117): Sitz und Handelsplätze der österreichischen Banken", () => {
  const AT_BANKEN = ["dadat-depot-at", "easybank-depot-at", "bank-direkt-depot-at", "boerse-live-depot-at"];
  it("Belege der vier Banken: Handelsplätze 1 (Wiener Börse zählt als Inland), Service mit Telefon ohne Rückruf-Punkte, Sitz in Österreich zählt dort 1", () => {
    for (const id of AT_BANKEN) {
      const e = ANBIETER_BELEGE[id];
      expect(e.handelsplaetze, id).toMatchObject({ anteil: 1, stand: "08.12.2026" });
      expect(e.sitz, id).toMatchObject({ anteil: 0, anteilAt: 1 });
      expect(e.kundenservice?.url, id).toMatch(/^https:\/\//);
    }
    expect(ANBIETER_BELEGE["dadat-depot-at"].kundenservice).toMatchObject({ wert: "Telefon, E-Mail, Rückrufwunsch", anteil: 0.8 });
    expect(ANBIETER_BELEGE["easybank-depot-at"].kundenservice).toMatchObject({ anteil: 1 });
    // Erste Bank: keine Börsenliste gefunden, Handelsplätze ohne Beleg.
    expect(ANBIETER_BELEGE["erste-bank-selfinvest-depot-at"]?.handelsplaetze).toBeUndefined();
  });
  it("Der Rechenweg in Österreich nennt den Sitz in Deutschland oder Österreich; Deutschland behält seine Zeile und zählt Bitpanda (Wien) nicht", () => {
    const at = brokerVergleich.find((x) => x.id === "bitpanda-depot")!;
    const land = landVergleich("at", "/vergleich/depot")!;
    const sitz = (w: ReturnType<typeof depotRechenweg>) => w.zeilen.find((z) => z.kriterium.startsWith("Sitz der depotführenden Bank"))!;
    const de = depotRechenweg(at);
    expect(sitz(de)).toMatchObject({ kriterium: "Sitz der depotführenden Bank in Deutschland", punkte: 0 });
    const mitAt = depotRechenweg(at, ANBIETER_BELEGE, { anteilN: land.anteilN, belegId: "bitpanda-depot", at: true });
    expect(sitz(mitAt)).toMatchObject({ kriterium: "Sitz der depotführenden Bank in Deutschland oder Österreich", punkte: 1, max: 1 });
    expect(belegIdFuerOesterreich("dadat-depot-gold-at")).toBe("dadat-depot-at");
    expect(belegIdFuerOesterreich("n26-depot-at")).toBe("n26-standard-depot");
  });
});
