import { describe, expect, it } from "vitest";
import { ANKER_BEITRAG, HALAL_ETF_ANZAHL } from "./ankertexte";
import { beitragName } from "./wissenBeitraege";
import { TITLE_TAG as TITLE_HALAL_ETF, etfListe } from "@/pages/blog/HalalEtf";
import { TITLE_TAG as TITLE_TRADE_REPUBLIC } from "@/pages/blog/TradeRepublicHalal";

/* SEO107 E3 (Regel 27): der Anker eines Beitrags ist der Title-Tag der Zielseite, der Registername (H1) beginnt mit demselben Hauptwort. */
describe("ANKER_BEITRAG gleich Titel der Zielseite", () => {
  it("Halal ETF und Trade Republic: Anker gleich Title-Tag, Registername beginnt mit demselben Hauptwort", () => {
    expect(HALAL_ETF_ANZAHL).toBe(etfListe.length);
    expect(ANKER_BEITRAG["/blog/halal-etf"]).toBe(TITLE_HALAL_ETF);
    expect(ANKER_BEITRAG["/blog/trade-republic-halal"]).toBe(TITLE_TRADE_REPUBLIC);
    expect(beitragName("/blog/halal-etf").startsWith("Halal ETF")).toBe(true);
    expect(beitragName("/blog/trade-republic-halal").startsWith("Trade Republic halal")).toBe(true);
  });
});

/* SEO118 R10 (09.12.2026): die Ankertexte auf die Österreich-Vergleiche sind der Name der Zielseite (Regel 27); Girokonto und Depot wortgleich mit der H1 aus den Daten. */
describe("ANKER_OESTERREICH gleich Name der Zielseite", () => {
  it("Girokonto und Depot: Anker gleich `titel` der Länderdaten; ETF-Sparplan nennt Österreich", async () => {
    const { ANKER_OESTERREICH } = await import("./ankertexte");
    const { OESTERREICH } = await import("./land/oesterreich");
    expect(ANKER_OESTERREICH["/at/vergleich/girokonto"]).toBe(OESTERREICH.girokonto!.titel);
    expect(ANKER_OESTERREICH["/at/vergleich/depot"]).toBe(OESTERREICH.depot!.titel);
    expect(ANKER_OESTERREICH["/at/vergleich/etf-sparplan"]).toMatch(/^ETF Sparplan Vergleich 2026 .*Österreich/);
  });
});
