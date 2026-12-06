import { describe, expect, it } from "vitest";
import { festeOrdnung, LISTEN_NACH_NOTE_AT } from "./landRangfolge";
import { rangfolge } from "./rangfolge";
import { OESTERREICH } from "@/data/land/oesterreich";
import { SCHWEIZ } from "@/data/land/schweiz";
import { DEPOT_FINANZ_MAX, EDELMETALL_FINANZ_MAX, GIRO_FINANZ_MAX, KRYPTO_FINANZ_MAX } from "@/data/finanzMax";
import { finanzMaxFuerLand } from "@/data/land/landTexte";
import { idZurueckgestellt, kurznameZurueckgestellt } from "@/data/land/zurueckgestellt";
import { anzeigeNote } from "./anzeigeNote";
import type { RohAnbieter } from "@/data/vergleichHelfer";

const depot = (id: string, link: boolean, zins: "gut" | "teils" | null = "gut"): RohAnbieter => ({
  id,
  name: id,
  produkt: "Depot",
  ...(link ? { link: `/out/${id}-at` } : {}),
  werte: { zinsfreiAbStart: zins },
  finanzPunkte: { depotgebuehr: 16 },
});

describe("Feste Rangfolge der Länderlisten (DACH1)", () => {
  it("folgt der Liste, Platz 1 nur mit eigenem Link (Regel 6), Platz 2 ebenfalls (Regel 16, Elias 01.12.2026)", () => {
    const liste = [depot("a", false), depot("b", true), depot("c", true)];
    const o = festeOrdnung(liste, ["a", "b", "c"], "depot", rangfolge(liste, "depot"));
    expect([...o.platz.entries()]).toEqual([["b", 1], ["c", 2], ["a", 3]]);
    expect(o.siegerId).toBe("b");
  });

  it("Platz 2 nach Note, wenn kein zweiter Eintrag einen Link hat (Lücke); nie ein Eintrag mit abschaltbarem Zins nur wegen des Links", () => {
    const eins = [depot("a", true), depot("b", false), depot("c", false)];
    expect([...festeOrdnung(eins, ["a", "b", "c"], "depot", rangfolge(eins, "depot")).platz.entries()]).toEqual([["a", 1], ["b", 2], ["c", 3]]);
    const zins = [depot("a", true), depot("b", false), depot("c", true, "teils")];
    expect([...festeOrdnung(zins, ["a", "b", "c"], "depot", rangfolge(zins, "depot")).platz.entries()]).toEqual([["a", 1], ["b", 2], ["c", 3]]);
  });

  it("Ausnahme Österreich (Elias VG19-02/-03): in Depot, Gold und Sparplan ab Platz 2 nach Note, ein anderer mit Link rückt nicht vor; sonst gilt Regel 16", () => {
    const liste = [depot("traders-place-depot-at", true), depot("b", false), depot("c", true), depot("x", false)];
    const o = festeOrdnung(liste, ["traders-place-depot-at", "b", "c", "x"], "depot", rangfolge(liste, "depot"));
    expect([...o.platz.entries()]).toEqual([["traders-place-depot-at", 1], ["b", 2], ["c", 3], ["x", 4]]);
    // Dieselbe Liste ohne die Österreich-Kennung: Regel 16 holt „c“ (mit Link) auf Platz 2.
    const andere = [depot("a", true), depot("b", false), depot("c", true), depot("x", false)];
    const p = festeOrdnung(andere, ["a", "b", "c", "x"], "depot", rangfolge(andere, "depot"));
    expect([...p.platz.entries()]).toEqual([["a", 1], ["c", 2], ["b", 3], ["x", 4]]);
    expect([...LISTEN_NACH_NOTE_AT].sort()).toEqual(["traders-place-depot-at", "traders-place-depot-gold-at", "traders-place-sparplan-at"]);
  });

  it("ohne Link bei allen: kein Kasten „Nummer 1“", () => {
    const liste = [depot("a", false), depot("b", false)];
    const o = festeOrdnung(liste, ["a", "b"], "depot", rangfolge(liste, "depot"));
    expect(o.siegerId).toBeNull();
    expect(o.platz.get("a")).toBe(1);
  });

  it("ein Anbieter mit abschaltbaren Zinsen wird nie Platz 1", () => {
    const liste = [depot("a", true, "teils"), depot("b", true)];
    const o = festeOrdnung(liste, ["a", "b"], "depot", rangfolge(liste, "depot"));
    expect(o.siegerId).toBe("b");
  });

  it("zeigt die Note nur, wenn sie in der Reihenfolge absteigt", () => {
    const gut = { ...depot("a", true), finanzPunkte: { depotgebuehr: 16, kapest: 9 } };
    const schwach = depot("b", true);
    const r = rangfolge([gut, schwach], "depot");
    expect(festeOrdnung([gut, schwach], ["a", "b"], "depot", r).noteZeigen).toBe(true);
    expect(festeOrdnung([gut, schwach], ["b", "a"], "depot", r).noteZeigen).toBe(false);
  });

  it("Österreich: Traders Place führt das Depot (Link mit belegtem Gebiet), Smartbroker+ steht auf 2 ohne Link (Elias VG19-03), flatex auf 3 und Trade Republic auf 4 (Elias VG22-04); N26 führt das Girokonto", () => {
    const d = OESTERREICH.depot;
    const od = festeOrdnung(d.anbieter, d.reihenfolge!, "depot", rangfolge(d.anbieter, "depot", { finanzMax: DEPOT_FINANZ_MAX }));
    expect(od.siegerId).toBe("traders-place-depot-at");
    // VG19-02 (01.12.2026, Elias: „Trade Republic auf 2“): Platz 2 ohne Link, die DKB ist nicht mehr auf 2 gezwungen und steht nach ihrer Note.
    // VG19-03 (Elias 01.12.2026: „Smartbroker+ auf 2“): beste Note nach Platz 1, auch ohne Link.
    expect(od.platz.get("smartbroker-plus-depot-at")).toBe(2);
    expect(od.platz.get("flatex-depot-at")).toBe(3);
    expect(od.platz.get("trade-republic-depot-at")).toBe(4);
    // VG20: Bitpanda (Sukuk 0 von 1) steht auf 7, die DKB auf 8.
    expect(od.platz.get("bitpanda-depot-at")).toBe(7);
    expect(od.platz.get("dkb-depot-at")).toBe(8);
    expect(d.anbieter.find((a) => a.id === "smartbroker-plus-depot-at")?.link).toBeUndefined();
    expect(kurznameZurueckgestellt("smartbroker-at")).toBe(true);
    const g = OESTERREICH.girokonto;
    // Wie die Seite (VergleichsSeite.tsx, landCheck.ts): Höchstpunkte ohne die Zeilen, die es in Österreich nicht gibt.
    const og = festeOrdnung(g.anbieter, g.reihenfolge!, "girokonto", rangfolge(g.anbieter, "girokonto", { finanzMax: finanzMaxFuerLand(GIRO_FINANZ_MAX, "at") }));
    // VG20 (Elias 01.12.2026, Überziehung wie Deutschland): DKB grün, DKB und N26 mit gleicher Note, beide mit Link; DKB nach der Rechnung D6 vor N26.
    expect(og.siegerId).toBe("dkb-girokonto-at");
    expect(og.platz.get("n26-standard-at")).toBe(2);
    expect(og.platz.get("trade-republic-girokonto-at")).toBe(3);
    expect(og.noteZeigen, "Girokonto Österreich zeigt die Noten").toBe(true);
  });

  /* VG16 Rangfolge (30.11.2026, Elias: „Nicht, dass ich nach einer Woche die ganze Rangfolge hin und her wechsle“): Die feste
     Reihenfolge Österreichs ist die Reihenfolge der Note. Einzige Abweichung: Platz 1 braucht einen eigenen Link (Regel 6).
     Steigt die angezeigte Note irgendwo, dann nur hinter Platz 1 und nur bei einem Anbieter ohne Link. Sobald dieser einen Link
     hat, kommt er ohne Änderung der Reihenfolge nach vorn. */
  it("Österreich: Reihenfolge folgt der Note, Ausnahme nur der Link auf Platz 1 und Platz 2 (Regel 16)", () => {
    const listen = [
      ["depot", "depot", DEPOT_FINANZ_MAX],
      ["girokonto", "girokonto", GIRO_FINANZ_MAX],
      ["krypto", "krypto", KRYPTO_FINANZ_MAX],
      ["edelmetalle", "edelmetall", EDELMETALL_FINANZ_MAX],
      ["etf-sparplan", "depot", DEPOT_FINANZ_MAX],
    ] as const;
    for (const [schluessel, kategorie, max] of listen) {
      const l = OESTERREICH[schluessel];
      const anbieter = l.anbieter.filter((a) => !idZurueckgestellt(a.id));
      const rang = rangfolge(anbieter, kategorie, { finanzMax: finanzMaxFuerLand(max, "at"), anteilN: l.anteilN });
      const o = festeOrdnung(anbieter, l.reihenfolge!, kategorie, rang);
      const nachPlatz = [...anbieter].sort((p, q) => o.platz.get(p.id)! - o.platz.get(q.id)!);
      const note = new Map(rang.gerankt.map((b) => [b.anbieter.id, anzeigeNote(b.note)]));
      expect(rang.nichtBewertet, schluessel).toEqual([]);
      // Zweitprüfung VG16: Platz 1 hat in jeder Liste einen Link (auch im Gold, wo Regel 6 nicht von selbst greift) und keiner trägt einen ruhenden Link.
      expect(nachPlatz[0].link, `${schluessel}: Platz 1 braucht einen Link`).toBeTruthy();
      for (const a of anbieter) if (a.link) expect(kurznameZurueckgestellt(a.link.replace("/out/", "")), `${a.id} Link ruht`).toBe(false);
      // VG18 (Elias 01.12.2026): Platz 2 hat einen Link, wo es einen zweiten gibt (Sparplan und Krypto Österreich: Lücke, kein zweiter Link).
      const mitLinkAnzahl = anbieter.filter((a) => a.link).length;
      // VG19-02/-03 (Elias 01.12.2026: „Trade Republic auf 2“, „Smartbroker+ auf 2“): Im Depot, Gold und Sparplan Österreich steht auf 2 die beste Note nach Platz 1, auch ohne Link.
      const zweiteNachNote: Record<string, string> = { depot: "smartbroker-plus-depot-at", edelmetalle: "trade-republic-depot-gold-at", "etf-sparplan": "smartbroker-plus-sparplan-at" };
      if (zweiteNachNote[schluessel]) expect(nachPlatz[1].id, `${schluessel}: beste Note auf 2`).toBe(zweiteNachNote[schluessel]);
      else if (mitLinkAnzahl >= 2) expect(nachPlatz[1].link, `${schluessel}: Platz 2 braucht einen Link`).toBeTruthy();
      for (let i = 1; i < nachPlatz.length; i++) {
        const vor = note.get(nachPlatz[i - 1].id)!;
        const jetzt = note.get(nachPlatz[i].id)!;
        if (jetzt > vor) {
          // Die Note steigt nur an Platz 2 (der Link zieht ihn nach vorn) oder an Platz 3 (der nach Note bessere Eintrag ohne Link steht dahinter), nie weiter hinten.
          expect(i, `${schluessel}: ${nachPlatz[i].id} steigt`).toBeLessThanOrEqual(2);
          expect(nachPlatz[0].link, `${schluessel}: Platz 1 mit Link`).toBeTruthy();
          if (i === 1) expect(nachPlatz[i].link, `${schluessel}: ${nachPlatz[i].id} ohne Link`).toBeUndefined();
        }
      }
      // Ab Platz 3 fallen die Noten nie.
      for (let i = 3; i < nachPlatz.length; i++) expect(note.get(nachPlatz[i].id)!, `${schluessel} Platz ${i + 1}`).toBeLessThanOrEqual(note.get(nachPlatz[i - 1].id)!);
    }
  });

  /* VG18 (Elias 01.12.2026: „Wir wollen die ersten 1-2 Plätze auf jeden Fall als Link haben.“): angezeigte Plätze 1 und 2 je Liste. */
  it("Österreich Dezember: Platz 1 mit Link, Platz 2 nach Note in Depot, Gold und Sparplan (VG19-02/-03), sonst Platz 2 mit Link, wo es zwei Links gibt", () => {
    const platz = (schluessel: "depot" | "girokonto" | "krypto" | "edelmetalle" | "etf-sparplan", kategorie: "depot" | "girokonto" | "krypto" | "edelmetall", max: Record<string, number>) => {
      const l = OESTERREICH[schluessel];
      const anbieter = l.anbieter.filter((a) => !idZurueckgestellt(a.id));
      const rang = rangfolge(anbieter, kategorie, { finanzMax: finanzMaxFuerLand(max, "at"), anteilN: l.anteilN });
      const o = festeOrdnung(anbieter, l.reihenfolge!, kategorie, rang);
      return [...anbieter].sort((p, q) => o.platz.get(p.id)! - o.platz.get(q.id)!).map((a) => a.id);
    };
    expect(platz("depot", "depot", DEPOT_FINANZ_MAX)).toEqual([
      "traders-place-depot-at", "smartbroker-plus-depot-at", "flatex-depot-at", "trade-republic-depot-at", "scalable-capital-depot-at", "trading-212-depot-at",
      "bitpanda-depot-at", "dkb-depot-at", "n26-depot-at", "dadat-depot-at", "easybank-depot-at", "bank-direkt-depot-at", "boerse-live-depot-at",
    ]);
    expect(platz("girokonto", "girokonto", GIRO_FINANZ_MAX)).toEqual([
      "dkb-girokonto-at",
      "n26-standard-at",
      "trade-republic-girokonto-at",
      "revolut-standard-at",
      "bunq-free-at",
      "bank-austria-online-konto-at",
      "raiffeisen-girokonto-smart-at",
      "bunq-core-at",
      "bunq-pro-at",
      "bunq-elite-at",
      "rlb-kaernten-smart-konto-at",
      "easybank-easy-gratis-at",
      "bank-direkt-gehaltskonto-at",
      "bank-burgenland-active-at",
      "vkb-kontopaket-smart-at",
      "bank99-smartkonto99-at",
      "bawag-kontobox-small-at",
      "hypo-ooe-konto-smart-at",
      "hypo-tirol-konto-pur-at",
      "btv-btvkonto-at",
      "vivid-plus-at",
      "vivid-prime-at",
      "schelhammer-kontopaket-basis-at",
      "dadat-girokonto-at",
      "vivid-standard-at",
    ]);
    // VG20: Depot, Gold und Sparplan stehen ab Platz 2 nach Note, die Note steigt nie (Traders Place bleibt auf 1).
    for (const [schluessel, kategorie, max] of [["depot", "depot", DEPOT_FINANZ_MAX], ["edelmetalle", "edelmetall", EDELMETALL_FINANZ_MAX], ["etf-sparplan", "depot", DEPOT_FINANZ_MAX]] as const) {
      const l = OESTERREICH[schluessel];
      const anbieter = l.anbieter.filter((a) => !idZurueckgestellt(a.id));
      const rang = rangfolge(anbieter, kategorie, { finanzMax: finanzMaxFuerLand(max, "at"), anteilN: l.anteilN });
      const o = festeOrdnung(anbieter, l.reihenfolge!, kategorie, rang);
      const note = new Map(rang.gerankt.map((b) => [b.anbieter.id, b.note]));
      const ids = [...anbieter].sort((p, q) => o.platz.get(p.id)! - o.platz.get(q.id)!).map((a) => a.id);
      for (let i = 2; i < ids.length; i++) expect(note.get(ids[i])!, `${schluessel}: ${ids[i]} steigt nicht`).toBeLessThanOrEqual(note.get(ids[i - 1])!);
    }
    expect(platz("edelmetalle", "edelmetall", EDELMETALL_FINANZ_MAX).slice(0, 4)).toEqual(["traders-place-depot-gold-at", "trade-republic-depot-gold-at", "smartbroker-plus-depot-gold-at", "flatex-depot-gold-at"]);
    expect(platz("edelmetalle", "edelmetall", EDELMETALL_FINANZ_MAX).slice(0, 2)).toEqual(["traders-place-depot-gold-at", "trade-republic-depot-gold-at"]);
    // Lücke: kein zweiter Anbieter mit Link, Platz 2 bleibt nach Note (flatex AT steht nicht im Sparplan: 1,50 € je Ausführung, kein Beleg für den iShares World Islamic).
    expect(platz("etf-sparplan", "depot", DEPOT_FINANZ_MAX).slice(0, 2)).toEqual(["traders-place-sparplan-at", "smartbroker-plus-sparplan-at"]);
    // Bitpanda Krypto ist raus (Elias 01.12.2026), übrig sind Finst mit Link und Bitvavo ohne.
    expect(platz("krypto", "krypto", KRYPTO_FINANZ_MAX)).toEqual(["finst-standard-at", "bitvavo-standard-at"]);
    expect(idZurueckgestellt("bitpanda-standard-at")).toBe(true);
    expect(OESTERREICH["etf-sparplan"].anbieter.some((a) => a.id.startsWith("flatex"))).toBe(false);
  });

  it("Schweiz: Depot ohne Partnerlink hat keine Nummer 1, Privatkonto führt N26", () => {
    const d = SCHWEIZ.depot;
    expect(festeOrdnung(d.anbieter, d.reihenfolge!, "depot", rangfolge(d.anbieter, "depot")).siegerId).toBeNull();
    const g = SCHWEIZ.girokonto;
    // VG27-01 (06.12.2026): N26 belegt „ungeplantes Minus möglich“ (AGB Ziffer 11.2), ist also gelb und nicht „ohne Einschränkung“; kein anderes Konto hat einen Link, also keine Nummer 1.
    expect(festeOrdnung(g.anbieter, g.reihenfolge!, "girokonto", rangfolge(g.anbieter, "girokonto")).siegerId).toBeNull();
    // 23 Privatkonten in der Reihenfolge der Rangfolge-Regel; neon (4,37) führt, dann N26 und UBS; Yuh (Zins offen) vor den drei roten, Bank Linth zuletzt.
    const og = festeOrdnung(g.anbieter, g.reihenfolge!, "girokonto", rangfolge(g.anbieter, "girokonto"));
    expect(og.platz.get("neon-free-ch")).toBe(1);
    expect(og.platz.get("n26-standard-ch")).toBe(2);
    expect(og.platz.get("ubs-privatkonto-easy-ch")).toBe(3);
    expect(og.platz.get("yuh-konto-ch")).toBe(20);
    expect(og.platz.get("bank-linth-privatkonto-ch")).toBe(23);
  });

  /* VG17 (Elias 30.11.2026: „nicht, dass ich nach einer Woche die ganze Rangfolge hin und her wechsle“): Die feste Reihenfolge
     der Schweizer Listen ist genau die Reihenfolge, die `rangfolge()` aus den belegten Zellen errechnet. Ändert sich eine Zelle,
     rückt nur dieser Eintrag nach derselben Regel, nie nach Gefühl. Schlägt dieser Test an, wurde ein Wert oder eine Reihenfolge von Hand geändert. */
  it.each([
    ["depot", "depot", DEPOT_FINANZ_MAX],
    ["girokonto", "girokonto", GIRO_FINANZ_MAX],
    ["edelmetalle", "edelmetall", EDELMETALL_FINANZ_MAX],
  ] as const)("Schweiz %s: Reihenfolge entspricht der Rangfolge-Regel", (schluessel, kategorie, max) => {
    const l = SCHWEIZ[schluessel];
    const r = rangfolge(l.anbieter, kategorie, { finanzMax: finanzMaxFuerLand(max, "ch"), anteilN: l.anteilN });
    expect(r.nichtBewertet.map((b) => b.anbieter.id), "jeder Eintrag hat eine Note").toEqual([]);
    expect(l.reihenfolge).toEqual(r.gerankt.map((b) => b.anbieter.id));
  });

  it("Schweiz Edelmetalle: ohne Partnerlink keine Nummer 1", () => {
    const e = SCHWEIZ.edelmetalle;
    const r = rangfolge(e.anbieter, "edelmetall", { finanzMax: finanzMaxFuerLand(EDELMETALL_FINANZ_MAX, "ch"), anteilN: e.anteilN });
    expect(festeOrdnung(e.anbieter, e.reihenfolge!, "edelmetall", r).siegerId).toBeNull();
  });
});
