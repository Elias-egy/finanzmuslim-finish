import { cleanup, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { SiteFooter } from "@/components/site/SiteFooter";
import { ANKER_BEITRAG, ANKER_VERGLEICH } from "@/data/ankertexte";
import { VORNE } from "@/components/vergleich/WeitereVergleiche";

/*
 * SEO106 (05.12.2026), Linkplan im Vault: data/seo/quellen/semrush-2026-12/beitragsplan/linkplan.tsv und linkplan.md.
 * 1. Der Fuß steht auf fast jeder Seite und nennt die fünf Vergleiche, die Geld bringen (Entscheid Hauptsitzung a); Krypto steht
 *    bewusst nicht dort (Regelbuch seo-und-blog, Nie: „Keine Werbung für Krypto“).
 * 2. Kein interner Link im Fuß und keine Zeile in ankertexte.ts trägt einen nichtssagenden Text (Semrush-Hinweis 217).
 * 3. Jeder Beitrag, den der Plan als Zubringer eines Vergleichs nennt, verlinkt diesen Vergleich mindestens einmal.
 */

const NICHTSSAGEND = [
  "Alle ansehen",
  "Jetzt herausfinden",
  "Zum Vergleich",
  "Zu den Vergleichen",
  "Zur Liste",
  "Zur Liste →",
  "Im Vergleich ansehen",
  "Ansehen",
  "Mehr erfahren",
  "Hier",
  "Mehr",
  "Weiter",
];
const istNichtssagend = (t: string) => NICHTSSAGEND.includes(t.replace(/\s+/g, " ").trim());

const FUSS_VERGLEICHE = [
  "/vergleich/depot",
  "/vergleich/girokonto",
  "/vergleich/geschaeftskonto",
  "/vergleich/etf-sparplan",
  "/vergleich/edelmetalle",
];

type Seite = { default: React.ComponentType };
const lade = {
  "/blog/halal-etf": () => import("./blog/HalalEtf") as Promise<Seite>,
  "/blog/sind-aktien-haram": () => import("./wissen/SindAktienHalal") as Promise<Seite>,
  "/blog/ist-leasing-haram": () => import("./wissen/IstLeasingHaram") as Promise<Seite>,
  "/blog/sind-versicherungen-haram": () => import("./wissen/IstVersicherungHaram") as Promise<Seite>,
  "/blog/haus-kaufen-ohne-zinsen": () => import("./wissen/HausKaufenOhneZinsen") as Promise<Seite>,
  "/blog/trade-republic-alternative": () => import("./blog/TradeRepublicAlternative") as Promise<Seite>,
  "/blog/trade-republic-halal": () => import("./blog/TradeRepublicHalal") as Promise<Seite>,
  "/blog/scalable-capital-vs-trade-republic": () => import("./blog/ScalableVsTradeRepublic") as Promise<Seite>,
  "/blog/s-broker-vs-trade-republic": () => import("./blog/SBrokerVsTradeRepublic") as Promise<Seite>,
  "/blog/halal-investieren": () => import("./blog/HalalInvestieren") as Promise<Seite>,
  "/blog/girokonto-ohne-zinsen": () => import("./wissen/GirokontoOhneZinsen") as Promise<Seite>,
  "/blog/halal-gold-kaufen": () => import("./wissen/HalalGoldKaufen") as Promise<Seite>,
  "/blog/zakat-auf-aktien-etf-krypto": () => import("./wissen/ZakatAufAktienEtfKrypto") as Promise<Seite>,
} as const;

/** Zubringer laut Linkplan: Beitrag → Vergleiche, auf die er zeigen muss. */
const ZUBRINGER: [keyof typeof lade, string[]][] = [
  ["/blog/halal-etf", ["/vergleich/etf-sparplan"]],
  ["/blog/sind-aktien-haram", ["/vergleich/etf-sparplan"]],
  ["/blog/ist-leasing-haram", ["/vergleich/etf-sparplan"]],
  ["/blog/sind-versicherungen-haram", ["/vergleich/etf-sparplan"]],
  ["/blog/haus-kaufen-ohne-zinsen", ["/vergleich/etf-sparplan"]],
  ["/blog/trade-republic-alternative", ["/vergleich/etf-sparplan"]],
  ["/blog/trade-republic-halal", ["/vergleich/etf-sparplan", "/vergleich/edelmetalle"]],
  ["/blog/scalable-capital-vs-trade-republic", ["/vergleich/etf-sparplan", "/vergleich/edelmetalle"]],
  ["/blog/s-broker-vs-trade-republic", ["/vergleich/etf-sparplan", "/vergleich/edelmetalle"]],
  ["/blog/halal-investieren", ["/vergleich/etf-sparplan"]],
  ["/blog/girokonto-ohne-zinsen", ["/vergleich/geschaeftskonto"]],
  ["/blog/halal-gold-kaufen", ["/vergleich/edelmetalle"]],
  ["/blog/zakat-auf-aktien-etf-krypto", ["/vergleich/edelmetalle"]],
];

describe("Linkplan SEO106", () => {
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
  });
  afterEach(() => cleanup());

  it("der Fuß nennt die fünf Vergleiche mit dem Zielwort, Krypto nicht", () => {
    const { container } = render(
      <MemoryRouter>
        <SiteFooter />
      </MemoryRouter>,
    );
    const links = [...container.querySelectorAll("a")];
    for (const ziel of FUSS_VERGLEICHE) {
      expect(links.some((a) => a.getAttribute("href") === ziel), ziel).toBe(true);
    }
    expect(links.some((a) => a.getAttribute("href") === "/vergleich/krypto")).toBe(false);
    const text = (ziel: string) => links.find((a) => a.getAttribute("href") === ziel)?.textContent ?? "";
    expect(text("/vergleich/depot")).toBe("Halal Depot Vergleich");
    expect(text("/vergleich/girokonto")).toBe("Halal Girokonto Vergleich");
    expect(text("/vergleich/geschaeftskonto")).toBe("Geschäftskonto Vergleich");
    expect(text("/vergleich/etf-sparplan")).toBe("ETF Sparplan Vergleich");
    expect(text("/vergleich/edelmetalle").toLowerCase()).toContain("edelmetalle kaufen");
    expect(text("/zakat-rechner")).toBe("Zakat Rechner");
  });

  it("kein interner Link im Fuß und kein Ankertext hat einen nichtssagenden Text", () => {
    const { container } = render(
      <MemoryRouter>
        <SiteFooter />
      </MemoryRouter>,
    );
    const intern = [...container.querySelectorAll("a")].filter((a) => (a.getAttribute("href") ?? "").startsWith("/"));
    expect(intern.length).toBeGreaterThan(10);
    for (const a of intern) expect(istNichtssagend(a.textContent ?? ""), a.textContent ?? "").toBe(false);
    for (const t of [...Object.values(ANKER_VERGLEICH), ...Object.values(ANKER_BEITRAG)]) expect(istNichtssagend(t), t).toBe(false);
    for (const v of VORNE) expect(istNichtssagend(v.name), v.name).toBe(false);
  });

  it("die Ankertabelle führt Geschäftskonto und ETF-Sparplan, Girokonto mit dem Zielwort, Krypto nicht", () => {
    expect(ANKER_VERGLEICH["/vergleich/girokonto"]).toBe("Halal Girokonto Vergleich");
    expect(ANKER_VERGLEICH["/vergleich/geschaeftskonto"].toLowerCase()).toContain("geschäftskonto vergleich");
    expect(ANKER_VERGLEICH["/vergleich/etf-sparplan"].toLowerCase()).toContain("etf sparplan vergleich");
    expect(Object.keys(ANKER_VERGLEICH)).not.toContain("/vergleich/krypto");
  });

  for (const [pfad, ziele] of ZUBRINGER) {
    it(`${pfad} verlinkt ${ziele.join(" und ")}`, async () => {
      const Seite = (await lade[pfad]()).default;
      const { container } = render(
        <MemoryRouter initialEntries={[pfad]}>
          <Seite />
        </MemoryRouter>,
      );
      const hrefs = [...container.querySelectorAll("a")].map((a) => a.getAttribute("href"));
      for (const ziel of ziele) expect(hrefs, `${pfad} → ${ziel}`).toContain(ziel);
    });
  }
});
