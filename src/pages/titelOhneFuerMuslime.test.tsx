import { cleanup, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import VergleichDepot from "./VergleichDepot";
import VergleichGirokonto from "./VergleichGirokonto";
import VergleichGeschaeftskonto from "./VergleichGeschaeftskonto";
import VergleichKrypto from "./VergleichKrypto";
import VergleichEdelmetalle from "./VergleichEdelmetalle";
import VergleichSteuersoftware from "./VergleichSteuersoftware";
import VergleichScreener from "./VergleichScreener";
import { VergleichEtfSparplan } from "./VergleichAbgeleitet";
import RevolutAlternative from "./blog/RevolutAlternative";
import TradeRepublicAlternative from "./blog/TradeRepublicAlternative";
import ScalableVsTradeRepublic from "./blog/ScalableVsTradeRepublic";
import HalalInvestieren from "./blog/HalalInvestieren";
import N26Alternative from "./blog/N26Alternative";
import HalalEtf from "./blog/HalalEtf";
import SBrokerVsTradeRepublic from "./blog/SBrokerVsTradeRepublic";
import SparkasseAlternative from "./blog/SparkasseAlternative";
import SindAktienHalal from "./wissen/SindAktienHalal";
import IstLeasingHaram from "./wissen/IstLeasingHaram";
import IstVersicherungHaram from "./wissen/IstVersicherungHaram";
import KreditkarteHalal from "./wissen/KreditkarteHalal";
import RatenzahlungHaram from "./wissen/RatenzahlungHaram";
import ZinsenImIslam from "./wissen/ZinsenImIslam";
import HalalKreditOhneZinsen from "./wissen/HalalKreditOhneZinsen";
import GirokontoOhneZinsen from "./wissen/GirokontoOhneZinsen";
import Nisab from "./wissen/Nisab";
import Sukuk from "./wissen/Sukuk";
import AutoKaufenOhneZinsen from "./wissen/AutoKaufenOhneZinsen";
import Zakatrechner from "./Zakatrechner";
import Renditerechner from "./Renditerechner";
import Inflationsrechner from "./Inflationsrechner";
import Bereinigungsrechner from "./Bereinigungsrechner";
import Auswanderungsrechner from "./Auswanderungsrechner";
import Kreditkostenrechner from "./Kreditkostenrechner";
import Budgetrechner from "./Budgetrechner";
import Sparzielrechner from "./Sparzielrechner";

/*
 * SEO106 K-Titel (05.12.2026). Elias, SEO106-15 (Vault raw/2026-12-05-elias-seo106-15-*.md): „sowas wie für Muslime, das hast du jetzt überall
 * als festgesetzt … nach den perfekten Titeln … das ist das A und O“. Messung: „für Muslime“ steht in 0 von 72 Titeln auf Platz 1 bis 5
 * (Vault data/seo/quellen/semrush-2026-12/beitragsplan/titel/titel.md und titel.tsv, 45 Seiten).
 * Geprüft sind die 35 Seiten aus titel.tsv, deren Adresse heute im Code steht. Nicht dabei: 5 Seiten ohne Code (/blog/zakat, /blog/zakat-ul-fitr,
 * /blog/umrah-kosten, /tr/zekat-hesaplama, /blog/kt-bank-erfahrungen) und 5, deren tsv-Adresse noch nicht die Adresse im Code ist
 * (/blog/muslimische-bank, /blog/kt-bank-halal, /blog/trade-republic-zinsen-deaktivieren, /blog/ist-trading-haram, /blog/islamische-baufinanzierung).
 */

/** Seiten, für die titel.tsv den Zusatz „für Muslime“ ausdrücklich behält (Spalte deutung): kein Muslim-Wort im Suchwort, bei Krypto darf „Halal“ nicht in den Title. */
const BEHAELT_FUER_MUSLIME = new Set([
  "/vergleich/krypto",
  "/blog/revolut-alternative",
  "/blog/trade-republic-alternative",
  "/blog/scalable-capital-vs-trade-republic",
  "/blog/n26-alternative",
  "/blog/s-broker-vs-trade-republic",
  "/blog/sparkasse-alternative",
]);

/** „so lassen“ laut titel.tsv oder nicht übernommen (Notiz titel-bau.md): Title unberührt, darum hier ohne Längen- und Doppelpunktprüfung. */
const UNBERUEHRT = new Set([
  "/vergleich/krypto",
  "/blog/sind-aktien-haram",
  "/blog/ratenzahlung-haram",
  "/blog/girokonto-ohne-zinsen",
  "/blog/s-broker-vs-trade-republic",
  "/zakat-rechner",
  "/inflationsrechner",
  "/kreditkostenrechner",
  // SEO106 K4: Zinsen im Islam und Sukuk tragen jetzt die Ersatzvariante aus titel-bau.md und werden mitgeprüft.
]);

const SEITEN: [string, () => JSX.Element][] = [
  ["/vergleich/depot", VergleichDepot],
  ["/vergleich/girokonto", VergleichGirokonto],
  ["/vergleich/geschaeftskonto", VergleichGeschaeftskonto],
  ["/vergleich/krypto", VergleichKrypto],
  ["/vergleich/edelmetalle", VergleichEdelmetalle],
  ["/vergleich/steuersoftware", VergleichSteuersoftware],
  ["/vergleich/screening-apps", VergleichScreener],
  ["/vergleich/etf-sparplan", VergleichEtfSparplan],
  ["/blog/revolut-alternative", RevolutAlternative],
  ["/blog/trade-republic-alternative", TradeRepublicAlternative],
  ["/blog/scalable-capital-vs-trade-republic", ScalableVsTradeRepublic],
  ["/blog/halal-investieren", HalalInvestieren],
  ["/blog/n26-alternative", N26Alternative],
  ["/blog/halal-etf", HalalEtf],
  ["/blog/sind-aktien-haram", SindAktienHalal],
  ["/blog/ist-leasing-haram", IstLeasingHaram],
  ["/blog/sind-versicherungen-haram", IstVersicherungHaram],
  ["/blog/kreditkarte-halal", KreditkarteHalal],
  ["/blog/ratenzahlung-haram", RatenzahlungHaram],
  ["/blog/zinsen-im-islam", ZinsenImIslam],
  ["/blog/halal-kredit", HalalKreditOhneZinsen],
  ["/blog/girokonto-ohne-zinsen", GirokontoOhneZinsen],
  ["/blog/s-broker-vs-trade-republic", SBrokerVsTradeRepublic],
  ["/blog/sparkasse-alternative", SparkasseAlternative],
  ["/blog/nisab", Nisab],
  ["/blog/sukuk", Sukuk],
  ["/blog/auto-kaufen-ohne-zinsen-halal", AutoKaufenOhneZinsen],
  ["/zakat-rechner", Zakatrechner],
  ["/renditerechner", Renditerechner],
  ["/inflationsrechner", Inflationsrechner],
  ["/bereinigungsrechner", Bereinigungsrechner],
  ["/auswanderungsrechner", Auswanderungsrechner],
  ["/kreditkostenrechner", Kreditkostenrechner],
  ["/budgetrechner", Budgetrechner],
  ["/sparzielrechner", Sparzielrechner],
];

describe("Titel ohne festen Zusatz „für Muslime“ (SEO106 K-Titel, titel.tsv)", () => {
  beforeAll(() => {
    const leer = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
    vi.stubGlobal("ResizeObserver", leer);
    vi.stubGlobal("IntersectionObserver", leer);
    window.scrollTo = vi.fn();
    vi.spyOn(console, "warn").mockImplementation(() => {});
    vi.spyOn(console, "error").mockImplementation(() => {});
  });
  afterEach(() => {
    cleanup();
    document.title = "";
    document.head.querySelectorAll('script[type="application/ld+json"]').forEach((s) => s.remove());
  });

  it("35 Seiten aus titel.tsv sind geprüft, die Ausnahmen stehen alle in der Liste", () => {
    expect(SEITEN.length).toBe(35);
    for (const pfad of BEHAELT_FUER_MUSLIME) expect(SEITEN.some(([p]) => p === pfad), pfad).toBe(true);
  });

  for (const [pfad, Seite] of SEITEN) {
    it(`${pfad}: ${UNBERUEHRT.has(pfad) ? "Title unberührt" : "Title unter 60 Zeichen, höchstens ein Doppelpunkt"}${BEHAELT_FUER_MUSLIME.has(pfad) ? "" : ", endet nicht auf „für Muslime“"}`, () => {
      render(
        <MemoryRouter initialEntries={[pfad]}>
          <Seite />
        </MemoryRouter>,
      );
      const title = document.title;
      expect(title.length, title).toBeGreaterThan(0);
      if (!UNBERUEHRT.has(pfad)) {
        expect(title.length, title).toBeLessThan(60);
        expect((title.match(/:/g) ?? []).length, title).toBeLessThanOrEqual(1);
      }
      const ohneMarke = title.replace(/ \| finanzmuslim$/, "").trim();
      if (!BEHAELT_FUER_MUSLIME.has(pfad)) expect(ohneMarke.endsWith("für Muslime"), title).toBe(false);
    });
  }
});
