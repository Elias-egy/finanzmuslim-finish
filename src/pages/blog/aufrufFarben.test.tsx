import { cleanup, render } from "@testing-library/react";
import type { ComponentType } from "react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { FLAECHE_JE_FORM } from "@/components/blog/bestenlisteBase44";
import HalalEtf from "./HalalEtf";
import HalalInvestieren from "./HalalInvestieren";
import KtBankAlternative from "./KtBankAlternative";
import N26Alternative from "./N26Alternative";
import RevolutAlternative from "./RevolutAlternative";
import SBrokerVsTradeRepublic from "./SBrokerVsTradeRepublic";
import ScalableVsTradeRepublic from "./ScalableVsTradeRepublic";
import SparkasseAlternative from "./SparkasseAlternative";
import TradeRepublicAlternative from "./TradeRepublicAlternative";
import TradeRepublicHalal from "./TradeRepublicHalal";
import BestesBankkontoFuerMuslime from "./BestesBankkontoFuerMuslime";

/**
 * Abwechslung der Aufrufe (Elias SEO103-04: „wenn wir den Call to Action immer gleich aussehen lassen, dann wird sich die Person vollgespammt fühlen“; ENDSYSTEM R1.49):
 * In jedem der elf Beiträge sehen zwei Aufrufe hintereinander (Blöcke im Text, dann der Schluss) nie gleich aus, Grau und Beige stehen nie nebeneinander, und die Fläche
 * folgt der Rolle (FLAECHE_JE_FORM). Die Karte rechts steht neben dem Text und zählt nicht in die Folge.
 */
const SEITEN: [string, string, ComponentType][] = [
  ["/blog/s-broker-vs-trade-republic", "S Broker vs Trade Republic", SBrokerVsTradeRepublic],
  ["/blog/scalable-capital-vs-trade-republic", "Scalable vs Trade Republic", ScalableVsTradeRepublic],
  ["/blog/trade-republic-alternative", "Trade Republic Alternative", TradeRepublicAlternative],
  ["/blog/trade-republic-halal", "Trade Republic halal", TradeRepublicHalal],
  ["/blog/halal-investieren", "Halal investieren", HalalInvestieren],
  ["/blog/halal-etf", "Halal ETF", HalalEtf],
  ["/blog/bestes-bankkonto-fuer-muslime", "Bestes Bankkonto", BestesBankkontoFuerMuslime],
  ["/blog/n26-alternative", "N26 Alternative", N26Alternative],
  ["/blog/revolut-alternative", "Revolut Alternative", RevolutAlternative],
  ["/blog/sparkasse-alternative", "Sparkasse Alternative", SparkasseAlternative],
  ["/blog/kt-bank-alternative", "KT Bank Alternative", KtBankAlternative],
];

describe("Farbfolge der Aufrufe in den elf Beiträgen", () => {
  beforeAll(() => {
    const leer = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
    vi.stubGlobal("ResizeObserver", leer);
    vi.stubGlobal("IntersectionObserver", leer);
  });
  afterEach(() => {
    cleanup();
    document.head.querySelectorAll('script[type="application/ld+json"]').forEach((s) => s.remove());
  });

  it.each(SEITEN)("%s (%s): keine zwei gleichen Flächen hintereinander, Rolle bestimmt die Fläche, Karte rechts blau", (pfad, _name, Seite) => {
    const c = render(
      <MemoryRouter initialEntries={[pfad]}>
        <Seite />
      </MemoryRouter>,
    ).container;
    const bloecke = [...c.querySelectorAll('[data-vorlage="beitragstext"] [data-vorlage="aufruf-block"], [data-vorlage="schluss-aufruf"]')];
    const folge = bloecke.map((b) => b.getAttribute("data-flaeche"));
    expect(folge.length).toBeGreaterThanOrEqual(3);
    for (let i = 1; i < folge.length; i++) {
      expect(folge[i], `${folge.join(" > ")}: Block ${i + 1} gleich wie Block ${i}`).not.toBe(folge[i - 1]);
      expect(new Set([folge[i], folge[i - 1]]), `${folge.join(" > ")}: Grau neben Beige`).not.toEqual(new Set(["grau", "beige"]));
    }
    for (const b of bloecke) {
      const form = b.getAttribute("data-form");
      if (form) expect(b.getAttribute("data-flaeche"), `Rolle ${form}`).toBe(FLAECHE_JE_FORM[form as keyof typeof FLAECHE_JE_FORM]);
    }
    expect(bloecke[bloecke.length - 1].getAttribute("data-vorlage")).toBe("schluss-aufruf");
    expect(c.querySelector('[data-vorlage="aufruf-rechts"]')!.getAttribute("data-flaeche")).toBe("blau");
  });
});
