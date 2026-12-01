import { describe, expect, it } from "vitest";
import { halalAnlagen } from "./halalAnlagen";
import { ANLAGEN_KAUFBAR } from "./anlagenKaufbar";
import { kaufTabelleFuer, sparplanBei } from "./anlageKaufTabelle";
import { KENNUNGEN } from "./anlageKennungen";
import { partnerLinks } from "./partnerLinks";
import { depotAnzeige } from "./anzeige/depot";

/* SEO92, Plan 2026-11-30-seo89-anlagen-seiten-strategie.md Abschnitt 3.3 Punkt 1 und 2. */
const anlage = (slug: string) => halalAnlagen.find((a) => a.slug === slug)!;
const tabelle = (slug: string) => {
  const a = anlage(slug);
  return kaufTabelleFuer(a, ANLAGEN_KAUFBAR[a.isin!]);
};

describe("Kauf-Tabelle je Anlage", () => {
  it("hat genau eine Zeile je Anbieter der Kaufbar-Liste, keinen erfunden und keinen verloren", () => {
    for (const a of halalAnlagen) {
      const kaufbar = a.isin ? ANLAGEN_KAUFBAR[a.isin] : undefined;
      if (!kaufbar) continue;
      const t = kaufTabelleFuer(a, kaufbar);
      expect(t.zeilen.map((z) => z.anbieter).sort(), a.slug).toEqual(kaufbar.kaufbar.map((k) => k.anbieter).sort());
    }
  });

  it("Partnerlinks: nur aktive /out/-Links aus partnerLinks.ts und nie bei einem Anbieter, der im Depot-Vergleich rot oder abgeraten steht", () => {
    const aktiv = new Set(partnerLinks.filter((p) => p.aktiv).map((p) => p.kurzname));
    const abgeraten = new Set(depotAnzeige.filter((d) => d.abgeraten).map((d) => d.link).filter(Boolean));
    for (const a of halalAnlagen) {
      const kaufbar = a.isin ? ANLAGEN_KAUFBAR[a.isin] : undefined;
      if (!kaufbar) continue;
      for (const z of kaufTabelleFuer(a, kaufbar).zeilen) {
        if (z.link) {
          expect(z.link.startsWith("/out/"), `${a.slug} ${z.anbieter}`).toBe(true);
          expect(aktiv.has(z.link.slice(5)), `${a.slug} ${z.anbieter} ${z.link}`).toBe(true);
          expect(z.zinsen, `${a.slug} ${z.anbieter}`).not.toBe("schlecht");
          expect(abgeraten.has(z.link), `${a.slug} ${z.anbieter}`).toBe(false);
        }
      }
    }
  });

  it("Reihenfolge: grün mit Knopf, grün ohne, abschaltbar, offen, zuletzt rot", () => {
    const rang = { gut: 0, teils: 1, offen: 2, schlecht: 3 } as const;
    for (const a of halalAnlagen) {
      const kaufbar = a.isin ? ANLAGEN_KAUFBAR[a.isin] : undefined;
      if (!kaufbar) continue;
      const z = kaufTabelleFuer(a, kaufbar).zeilen;
      const werte = z.map((x) => rang[x.zinsen] * 2 + (x.link ? 0 : 1));
      expect(werte, a.slug).toEqual([...werte].sort((x, y) => x - y));
    }
  });

  it("Haus mit mehreren Tarifen: ein Tarif, der nicht grün ist, macht die Zeile nie grün (Bux, Targobank, BBBank)", () => {
    const bux = tabelle("wisdomtree-physical-silver").zeilen.find((z) => z.anbieter === "Bux");
    expect(bux?.zinsen).toBe("schlecht");
    expect(bux?.link).toBeUndefined();
    const bb = tabelle("wisdomtree-physical-silver").zeilen.find((z) => z.anbieter === "BBBank");
    expect(bb?.zinsen).toBe("offen");
  });

  it("Spalten: Kauf nur bei Anlagen mit Börsenhandel, Sparplan nur bei passiven Aktien- und Sukuk-ETFs", () => {
    expect(tabelle("ishares-msci-world-islamic")).toMatchObject({ mitKauf: true, mitSparplan: true });
    expect(tabelle("ishares-usd-sukuk-ucits-etf")).toMatchObject({ mitKauf: true, mitSparplan: true });
    expect(tabelle("wisdomtree-physical-gold")).toMatchObject({ mitKauf: true, mitSparplan: false });
    expect(tabelle("hanetf-saturna-al-kawthar-global-focused-equity")).toMatchObject({ mitKauf: true, mitSparplan: false });
    for (const slug of ["comgest-growth-europe-s-eur-acc", "franklin-shariah-technology-fund-a-acc-usd", "bnp-paribas-islamic-fund-hilal-income-classic-c"]) {
      expect(tabelle(slug), slug).toMatchObject({ mitKauf: false, mitSparplan: false });
    }
  });

  it("Kosten stammen aus dem Depot-Vergleich: Scalable zeigt den Tarif Free Broker mit 0 € im Sparplan", () => {
    const z = tabelle("ishares-msci-world-islamic").zeilen.find((x) => x.anbieter === "Scalable Capital")!;
    expect(z.produkt).toBe("Free Broker");
    expect(z.link).toBe("/out/scalable");
    expect(z.sparplan).toBe("0€");
    expect(z.kauf).toContain("0,99€");
    expect(z.zinsen).toBe("gut");
  });

  it("Sparplan-Haken nur dort, wo ein Portal den Sparplan nennt", () => {
    const kaufbar = ANLAGEN_KAUFBAR[anlage("ishares-msci-world-islamic").isin!];
    expect(sparplanBei(kaufbar)).toEqual(["DKB", "Santander"]);
    const t = tabelle("ishares-msci-world-islamic");
    expect(t.zeilen.filter((z) => z.sparplanBelegt).map((z) => z.anbieter).sort()).toEqual(["DKB", "Santander"]);
  });
});

describe("WKN und Xetra-Kürzel", () => {
  it("jede Kennung gehört zu einer ISIN der Anlagen, hat eine sechsstellige WKN, und nichts ist für Krypto da", () => {
    const isins = new Set(halalAnlagen.map((a) => a.isin));
    for (const [isin, k] of Object.entries(KENNUNGEN)) {
      expect(isins.has(isin), isin).toBe(true);
      expect(k.wkn, isin).toMatch(/^[A-Z0-9]{6}$/);
      if (k.xetra) expect(k.xetra, isin).toMatch(/^[A-Z0-9]{3,5}$/);
    }
    for (const a of halalAnlagen.filter((x) => x.kategorie === "krypto")) expect(a.isin).toBeUndefined();
  });

  it("SEO93: jede Anlage mit ISIN hat eine WKN, die vier früheren Lücken mit Beleg (justETF 01.12.2026)", () => {
    const ohne = halalAnlagen.filter((a) => a.isin && !KENNUNGEN[a.isin]).map((a) => a.slug);
    expect(ohne).toEqual([]);
    expect(KENNUNGEN["XS2115336336"].wkn).toBe("A279KU");
    expect(KENNUNGEN["JE00B1VS2W53"].wkn).toBe("A0N6XG");
    expect(KENNUNGEN["JE00B1VS3002"].wkn).toBe("A0N6XH");
    expect(KENNUNGEN["JE00B1VS3W29"].wkn).toBe("A0N6XL");
  });

  it("keine WKN steht doppelt", () => {
    const wkns = Object.values(KENNUNGEN).map((k) => k.wkn);
    expect(new Set(wkns).size).toBe(wkns.length);
  });
});
