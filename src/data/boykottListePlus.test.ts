import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { bdsFirmen, listenQuellen } from "./boykottListe";
import { EINSTIEG, OFT_GEFRAGT, TAUSCH, WELT_ETF_SUMME, neueAlternativen, plusBereiche, plusFirmen, plusStark } from "./boykottListePlus";
import { alleBoykottfrei } from "./boykottfreieAktien";
import { istGueltigeQuelle } from "@/lib/attribution";

const lies = (d: string) => readFileSync(`docs/freebies/quellen/${d}`, "utf8");

describe("Boykott-Liste BK8", () => {
  it("39 Marken, jede einmal, 25 davon von der BDS-Seite, jede andere mit Quelle", () => {
    expect(plusFirmen.length).toBe(39);
    expect(new Set(plusFirmen.map((f) => f.name)).size).toBe(39);
    expect(plusFirmen.length - plusStark.length).toBe(bdsFirmen.length);
    for (const f of plusStark) expect(f.quelle, f.name).toBeTruthy();
  });
  it("jede neue Marke steht in ihrer gesicherten Quelle", () => {
    const afsc = lies("bk8-afsc-2026-12-26.md").toLowerCase();
    for (const n of ["mehadrin", "cisco", "hikvision", "tripadvisor", "toyota", "mercedes-benz", "volkswagen", "caterpillar"]) expect(afsc, n).toContain(n);
    const un = lies("un-ohchr-siedlungen-datenbank-2026-10-28.txt");
    for (const n of ["Hadiklaim", "Ahava"]) expect(un, n).toContain(n);
  });
  it("neue Alternativen stehen auf keiner der Listen", () => {
    for (const q of listenQuellen) for (const a of neueAlternativen) expect(new RegExp(`\\b${a.name}\\b`, "i").test(lies(q.datei)), `${a.name} in ${q.datei}`).toBe(false);
  });
  it("Tausch vollständig, oft Gefragtes steht nicht auf der Liste, keine Aktie gehört zu einer Marke der Liste", () => {
    expect(EINSTIEG.length).toBe(9);
    for (const t of [...TAUSCH, ...EINSTIEG]) expect(t.statt, t.firma.name).toBeTruthy();
    const namen = plusFirmen.map((f) => f.name);
    for (const g of OFT_GEFRAGT) expect(namen).not.toContain(g.name);
    for (const a of alleBoykottfrei) expect(namen).not.toContain(a.name);
    expect(plusBereiche.length).toBe(4);
  });
  it("über 10 € von 100 € und gültige Kennungen", () => {
    expect(WELT_ETF_SUMME).toBeCloseTo(10.66, 2);
    for (const s of ["g0bkinvest1", "g0bkinvest2", "g0bkinvestalle", "g0bktest"]) expect(istGueltigeQuelle(s)).toBe(true);
  });
});
