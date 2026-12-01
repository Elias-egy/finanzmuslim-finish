import { describe, expect, it } from "vitest";
import { halalAnlagen } from "./halalAnlagen";
import { amBestenFuer, amBestenFuerSatz } from "./anlageAmBestenFuer";

/* SEO93: „Am besten für …“ je Anlage, ein Satz nur aus den Daten, jeder mit Zahl, nie „der beste“. */
const satz = (slug: string) => amBestenFuerSatz(halalAnlagen.find((a) => a.slug === slug)!);

describe("Am besten für (SEO93)", () => {
  it("jeder Satz trägt eine Zahl oder ein Zählwort aus den Daten, hat keinen Gedankenstrich und sagt nie „der beste“", () => {
    for (const a of halalAnlagen) {
      const s = amBestenFuerSatz(a);
      if (!s) continue;
      expect(s, a.slug).toMatch(/\d/);
      expect(s, a.slug).not.toMatch(/[—–]/);
      expect(s, a.slug).not.toMatch(/\bbeste[nrs]?\b(?! für)/i);
      expect(s, a.slug).not.toMatch(/billigst|günstigst/i);
      expect(s.length, a.slug).toBeLessThan(140);
      expect(s, a.slug).toMatch(/^Am besten für [^:]+: .+\.$/);
    }
  });

  it("die Sätze stehen so da (Stand der Daten 01.12.2026)", () => {
    expect(satz("ishares-msci-world-islamic")).toBe(
      "Am besten für den Einstieg mit einem ETF: mit 1.577 Mio. € der größte Aktien-ETF auf unserer Liste, am Markt seit 2007.",
    );
    expect(satz("hsbc-msci-world-islamic-screened")).toBe(
      "Am besten für niedrige Kosten ohne Ausschüttung: 0,30 % im Jahr, kein thesaurierender Welt-ETF auf unserer Liste kostet weniger.",
    );
    expect(satz("wisdomtree-core-physical-gold")).toBe("Am besten für niedrige Kosten: 0,12 % im Jahr, bei 10.000 € also 12 €.");
    expect(satz("royal-mint-responsibly-sourced-physical-gold")).toBe(
      "Am besten für Gold, das du dir auch als Barren oder Münzen liefern lassen kannst: 0,25 % Kosten im Jahr.",
    );
  });

  it("wo die Daten keinen ehrlichen Satz tragen, steht keiner: Krypto, Platin, Palladium, Xtrackers Salam", () => {
    for (const slug of ["bitcoin", "ether", "xrp", "chainlink", "wisdomtree-physical-platinum", "wisdomtree-physical-palladium", "xtrackers-ii-salam-usd-global-aggregate-sukuk"]) {
      expect(satz(slug), slug).toBeUndefined();
    }
  });

  it("alle übrigen 23 Anlagen haben heute einen Satz (sonst stimmt ein Vergleich nicht mehr und muss geprüft werden)", () => {
    const mit = halalAnlagen.filter((a) => amBestenFuer(a)).length;
    expect(mit).toBe(23);
  });

  it("ein Vergleich, der nicht mehr stimmt, nimmt den Satz weg statt ihn falsch zu zeigen", () => {
    const world = halalAnlagen.find((a) => a.slug === "ishares-msci-world-islamic")!;
    expect(amBestenFuer({ ...world, groesseSortierwert: 1 })).toBeUndefined();
    const core = halalAnlagen.find((a) => a.slug === "wisdomtree-core-physical-gold")!;
    expect(amBestenFuer({ ...core, kosten: 0.5 })).toBeUndefined();
  });
});
