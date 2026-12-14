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
import IslamischeBankDeutschland from "./blog/IslamischeBankDeutschland";
import KtBankHalal from "./blog/KtBankHalal";
import RevolutHalal from "./blog/RevolutHalal";
import N26Halal from "./blog/N26Halal";
import ScalableVsTradeRepublic from "./blog/ScalableVsTradeRepublic";
import HalalInvestieren from "./blog/HalalInvestieren";
import HalalEtf from "./blog/HalalEtf";
import SBrokerVsTradeRepublic from "./blog/SBrokerVsTradeRepublic";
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
import Budgetrechner from "./Budgetrechner";
import Sparzielrechner from "./Sparzielrechner";
import NorisbankErfahrungen from "./blog/NorisbankErfahrungen";
import SBrokerErfahrungen from "./blog/SBrokerErfahrungen";
import AltersvorsorgeHalal from "./blog/AltersvorsorgeHalal";
import VermoegenswirksameLeistungenHalal from "./blog/VermoegenswirksameLeistungenHalal";
import HalalSparen from "./wissen/HalalSparen";
import TradersPlaceErfahrungen from "./blog/TradersPlaceErfahrungen";
import Zakat from "./blog/Zakat";
import SpendenImIslam from "./blog/SpendenImIslam";
import Goldsparplan from "./blog/Goldsparplan";
import HalalAktien from "./blog/HalalAktien";
import { SiteFooter } from "@/components/site/SiteFooter";
import { ANKER_BEITRAG, ANKER_VERGLEICH } from "@/data/ankertexte";

/*
 * SEO106 K-Titel (05.12.2026). Elias, SEO106-15 (Vault raw/2026-12-05-elias-seo106-15-*.md): „sowas wie für Muslime, das hast du jetzt überall
 * als festgesetzt … nach den perfekten Titeln … das ist das A und O“. Messung: „für Muslime“ steht in 0 von 72 Titeln auf Platz 1 bis 5
 * (Vault data/seo/quellen/semrush-2026-12/beitragsplan/titel/titel.md und titel.tsv, 45 Seiten).
 * Geprüft sind die 34 Seiten aus titel.tsv (B1 Paket 1: /blog/trade-republic-alternative ist mit /blog/trade-republic-halal zusammengelegt), deren Adresse heute im Code steht. Nicht dabei: 5 Seiten ohne Code (/blog/zakat, /blog/zakat-ul-fitr,
 * /blog/umrah-kosten, /tr/zekat-hesaplama, /blog/kt-bank-erfahrungen) und 5, deren tsv-Adresse noch nicht die Adresse im Code ist
 * (/blog/muslimische-bank, /blog/kt-bank-erfahrungen, /blog/trade-republic-zinsen-deaktivieren, /blog/ist-trading-haram, /blog/islamische-baufinanzierung).
 * SEO106 B4a: Revolut-, N26- und Sparkasse-Alternative sind weggefallen (nie live), ihre H2 stehen auf /blog/islamische-bank-deutschland; dazu geprüft die Bank-Seite
 * und /blog/kt-bank-erfahrungen (Plan v3 B2, B5): 33 Seiten.
 */

/** Seiten, für die titel.tsv den Zusatz „für Muslime“ ausdrücklich behält (Spalte deutung): kein Muslim-Wort im Suchwort, bei Krypto darf „Halal“ nicht in den Title. */
const BEHAELT_FUER_MUSLIME = new Set([
  "/vergleich/krypto",
  "/blog/scalable-capital-vs-trade-republic",
  "/blog/s-broker-vs-trade-republic",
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
  ["/blog/islamische-bank-deutschland", IslamischeBankDeutschland],
  ["/blog/kt-bank-erfahrungen", KtBankHalal],
  ["/blog/revolut-halal", RevolutHalal],
  ["/blog/n26-halal", N26Halal],
  // SEO107 E3: die sechs neuen Beiträge der Nacht.
  ["/blog/norisbank-erfahrungen", NorisbankErfahrungen],
  // GS1 (13.12.2026): S Broker Erfahrungen.
  ["/blog/s-broker-erfahrungen", SBrokerErfahrungen],
  // GS2 (14.12.2026): Altersvorsorge halal und Halal sparen aus GS1 nachgetragen.
  ["/blog/altersvorsorge-halal", AltersvorsorgeHalal],
  ["/blog/vermoegenswirksame-leistungen-halal", VermoegenswirksameLeistungenHalal],
  ["/blog/halal-sparen", HalalSparen],
  ["/blog/traders-place-erfahrungen", TradersPlaceErfahrungen],
  ["/blog/zakat", Zakat],
  ["/blog/spenden-im-islam", SpendenImIslam],
  ["/blog/goldsparplan", Goldsparplan],
  ["/blog/halal-aktien", HalalAktien],
  ["/blog/scalable-capital-vs-trade-republic", ScalableVsTradeRepublic],
  ["/blog/halal-investieren", HalalInvestieren],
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
  ["/blog/nisab", Nisab],
  ["/blog/sukuk", Sukuk],
  ["/blog/auto-kaufen-ohne-zinsen", AutoKaufenOhneZinsen],
  ["/zakat-rechner", Zakatrechner],
  ["/renditerechner", Renditerechner],
  ["/inflationsrechner", Inflationsrechner],
  ["/bereinigungsrechner", Bereinigungsrechner],
  ["/auswanderungsrechner", Auswanderungsrechner],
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

  it("Alle Seiten aus titel.tsv, Plan v3, den sechs neuen Beiträgen der Nacht und den GS1-Beiträgen sind geprüft, die Ausnahmen stehen alle in der Liste", () => {
    // GS1/GS2 (14.12.2026): Wortgrenze je neuem Beitrag angehoben (E6: anheben mit Kommentar, nichts kürzen).
    expect(SEITEN.length).toBe(44);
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

/*
 * SEO106 K-Korr4 (Prüfung 5, S4): Elias' Wort galt nicht nur den Titles. Die neuen Linktexte der Nacht und zwei Metas trugen
 * „für Muslime“ wieder als festen Zusatz. Geprüft sind die Linktexte im Fuß, die Ankertabelle und die Metas der acht Vergleiche;
 * Ausnahme bleibt nur, was titel.tsv ausdrücklich behält (Krypto: „Halal“ darf nicht in Title und Meta).
 */
const VERGLEICHE_META: [string, () => JSX.Element][] = [
  ["/vergleich/depot", VergleichDepot],
  ["/vergleich/girokonto", VergleichGirokonto],
  ["/vergleich/geschaeftskonto", VergleichGeschaeftskonto],
  ["/vergleich/krypto", VergleichKrypto],
  ["/vergleich/edelmetalle", VergleichEdelmetalle],
  ["/vergleich/steuersoftware", VergleichSteuersoftware],
  ["/vergleich/screening-apps", VergleichScreener],
  ["/vergleich/etf-sparplan", VergleichEtfSparplan],
];

describe("Linktexte und Metas ohne festen Zusatz „für Muslime“ (SEO106 K-Korr4)", () => {
  beforeAll(() => {
    const leer = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
    vi.stubGlobal("ResizeObserver", leer);
    vi.stubGlobal("IntersectionObserver", leer);
    window.scrollTo = vi.fn();
  });
  afterEach(() => {
    cleanup();
    document.title = "";
    document.head.querySelectorAll('script[type="application/ld+json"]').forEach((s) => s.remove());
  });

  it("kein Linktext im Fuß trägt „für Muslime“", () => {
    const { container } = render(
      <MemoryRouter>
        <SiteFooter />
      </MemoryRouter>,
    );
    const texte = [...container.querySelectorAll("a")].map((a) => (a.textContent ?? "").replace(/\s+/g, " ").trim());
    expect(texte.length).toBeGreaterThan(10);
    for (const t of texte) expect(t, t).not.toMatch(/für Muslime/);
  });

  it("kein Ankertext in ankertexte.ts trägt „für Muslime“", () => {
    for (const t of [...Object.values(ANKER_VERGLEICH), ...Object.values(ANKER_BEITRAG)]) expect(t, t).not.toMatch(/für Muslime/);
  });

  expect(VERGLEICHE_META.length).toBe(8);
  for (const [pfad, Seite] of VERGLEICHE_META) {
    it(`${pfad}: Meta ${BEHAELT_FUER_MUSLIME.has(pfad) ? "darf „für Muslime“ behalten (titel.tsv)" : "ohne „für Muslime“"}`, () => {
      render(
        <MemoryRouter initialEntries={[pfad]}>
          <Seite />
        </MemoryRouter>,
      );
      const meta = document.head.querySelector('meta[name="description"]')?.getAttribute("content") ?? "";
      expect(meta.length, meta).toBeGreaterThan(0);
      if (!BEHAELT_FUER_MUSLIME.has(pfad)) expect(meta, meta).not.toMatch(/für Muslime/);
    });
  }
});
