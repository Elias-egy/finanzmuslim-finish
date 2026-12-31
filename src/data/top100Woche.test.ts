import { describe, expect, it } from "vitest";
import { aktien, RAHMEN_MAX, TOP_GEFALLEN } from "./top100Aktien";
import { kurse, KURS_STAND, type AktienKurs } from "./top100Kurse";
import { kopfSatz, kursAktuell, RAHMEN_MIN, rahmenDerWoche, wochenText } from "./top100Woche";

/**
 * Die Kurse wechseln jede Nacht von selbst, und ein roter Test hält die ganze Auslieferung an. Darum prüft diese Datei die
 * Sätze an gebauten Wochen und die echte Datei nur auf das, was in jeder Woche gelten muss.
 */
const STAND = "30.12.2026";
const HEUTE = new Date("2026-12-31T04:00:00Z");
const woche = (wert: (ticker: string) => number, bis: (ticker: string) => string = () => "2026-12-30") =>
  Object.fromEntries(
    aktien.map((a) => [a.ticker, { hoch: 0, hochAm: "2026-12-30", woche: wert(a.ticker), bis: bis(a.ticker), kurs: 1, linie: [1, 1], wocheLinie: [1, 1] }]),
  ) as Record<string, AktienKurs>;
const minus = (...t: string[]) => woche((x) => (t.includes(x) ? -1 - t.indexOf(x) : 2));
const zeilen = (k: Record<string, AktienKurs>) => rahmenDerWoche(aktien, k, STAND);

describe("Aktienliste: Sätze zur Woche", () => {
  it("alles gefallen: 15 Namen, Nvidia vorn, dann der tiefste Fall", () => {
    const r = zeilen(woche((t) => -1 - TOP_GEFALLEN.indexOf(t as never)));
    expect(r.aktien).toHaveLength(RAHMEN_MAX);
    expect(r.aktien.slice(0, 3).map((a) => a.ticker)).toEqual(["NVDA", "RBLX", "GRMN"]);
    expect(r.titel).toBe("Große Tech-Namen, gefallen");
    expect(kopfSatz(aktien, woche(() => -1), STAND, HEUTE)).toMatchObject({ zahl: "100 von 100", rest: "sind in den letzten 7 Tagen gefallen." });
  });

  it("Nvidia gestiegen, zwölf andere gefallen: Nvidia bleibt vorn, die Überschrift behauptet keinen Fall für alle", () => {
    const r = zeilen(minus(...TOP_GEFALLEN.slice(1, 13)));
    expect(r.aktien).toHaveLength(13);
    expect(r.aktien[0].ticker).toBe("NVDA");
    expect(r.titel).toBe("Große Tech-Namen, 7 Tage");
    expect(r.satz).toBe("12 von 13 bekannten Tech-Aktien sind gefallen.");
  });

  it("nur wenige gefallen: der Rahmen füllt sich auf zehn und bleibt ehrlich", () => {
    const r = zeilen(minus("NVDA", "MU"));
    expect(r.aktien).toHaveLength(RAHMEN_MIN);
    expect(r.aktien.slice(0, 2).map((a) => a.ticker)).toEqual(["NVDA", "MU"]);
    expect(r.titel).toBe("Große Tech-Namen, 7 Tage");
    expect(r.satz).toBe("2 von 10 bekannten Tech-Aktien sind gefallen.");
  });

  it("keine oder genau eine gefallen", () => {
    const keine = woche(() => 0);
    expect(kopfSatz(aktien, keine, STAND, HEUTE)).toMatchObject({ gefallen: 0, zahl: "Keine der 100 Aktien", rest: "ist in den letzten 7 Tagen gefallen." });
    expect(zeilen(keine)).toMatchObject({ gefallen: 0, titel: "Große Tech-Namen, 7 Tage", satz: "10 bekannte Tech-Aktien, Kurs der letzten 7 Tage." });
    expect(kopfSatz(aktien, minus("MU"), STAND, HEUTE)).toMatchObject({ zahl: "1 von 100", rest: "ist in den letzten 7 Tagen gefallen." });
    expect(zeilen(minus("MU")).satz).toBe("1 von 10 bekannten Tech-Aktien ist gefallen.");
  });

  it("eine Aktie ohne neuen Kurs zählt in keinem Satz mit und steht nicht unter den Gefallenen", () => {
    const k = woche(() => -3, (t) => (t === "MU" ? "2026-12-10" : "2026-12-30"));
    expect(kursAktuell(k.MU, STAND)).toBe(false);
    expect(kopfSatz(aktien, k, STAND, HEUTE).zahl).toBe("99 von 99");
    expect(zeilen(k).aktien.map((a) => a.ticker)).not.toContain("MU");
    // Ein Feiertag Abstand ist normal.
    expect(kursAktuell({ ...k.MU, bis: "2026-12-28" }, STAND)).toBe(true);
  });

  it("bleiben alle Kurse stehen, steht das Datum im Satz statt „in den letzten 7 Tagen“", () => {
    expect(wochenText("12.11.2026", HEUTE)).toBe("in den 7 Tagen bis 12.11.2026");
    expect(wochenText(STAND, HEUTE)).toBe("in den letzten 7 Tagen");
    expect(wochenText("24.12.2026", new Date("2026-12-29T04:00:00Z"))).toBe("in den letzten 7 Tagen");
  });
});

describe("Aktienliste: die echte Kursdatei", () => {
  it("hat für jede der 100 Aktien einen Kurs mit Datum und passender Linie", () => {
    expect(KURS_STAND).toMatch(/^\d{2}\.\d{2}\.\d{4}$/);
    for (const a of aktien) {
      const k = kurse[a.ticker];
      expect(k, a.ticker).toBeDefined();
      expect(k.bis, a.ticker).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(k.kurs, a.ticker).toBeGreaterThan(0);
      // Die 7 Tage sind die Linie: letzter gegen ersten Punkt, bis auf Rundung.
      const l = k.wocheLinie;
      expect(l.length, a.ticker).toBeGreaterThan(1);
      expect(l[l.length - 1], a.ticker).toBe(k.kurs);
      // Kurse stehen auf Cent gerundet, bei 4 € macht das schon ein Viertelprozent aus.
      const spiel = 0.06 + (0.006 / l[0] + 0.006 / l[l.length - 1]) * 150;
      expect(Math.abs((l[l.length - 1] / l[0] - 1) * 100 - k.woche), a.ticker).toBeLessThan(spiel);
    }
  });

  it("die Überschrift stimmt mit den Zeilen im Rahmen", () => {
    const r = rahmenDerWoche(aktien, kurse, KURS_STAND);
    expect(r.aktien[0].ticker).toBe("NVDA");
    expect(r.titel.endsWith("gefallen")).toBe(r.aktien.every((a) => kurse[a.ticker].woche < 0));
  });
});
