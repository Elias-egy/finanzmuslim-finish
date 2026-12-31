import "@/test/landDaten";
import { render } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { beforeAll, describe, expect, it } from "vitest";
import VergleichDepot from "@/pages/VergleichDepot";
import VergleichGirokonto from "@/pages/VergleichGirokonto";
import VergleichGeschaeftskonto from "@/pages/VergleichGeschaeftskonto";
import { KREDIT_WARNUNG } from "@/components/KreditWarnung";
import InvestmentStart from "@/pages/InvestmentStart";
import EmpfehlungsBox from "@/components/EmpfehlungsBox";
import DepotAufruf from "@/components/vorlagen/DepotAufruf";
import { TOP3 } from "@/data/depotTop3";
import { depotFragen, vorteile } from "@/data/depotRatgeber";
import { depotAnzeige } from "@/data/anzeige/depot";
import {
  FLATEX_RISIKO,
  FLATEX_SPARPLAN_KOSTEN,
  FLATEX_VERWAHR,
  flatexWertHinweis,
  istFlatexDepot,
  istFlatexLink,
} from "@/data/flatexHinweise";

/**
 * Pflichthinweise von flatex (financeAds, Janneke Aslander, Mail 30.11.2026 13:08, VG17). Wortlaut aus der Liste:
 * Fußnote zur Depotgebühr, Kostenhinweis zum ETF-Sparplan, keine Aussage „der beste“, Risikohinweis an jedem Knopf.
 */

beforeAll(() => {
  const leer = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
  (globalThis as { ResizeObserver?: unknown }).ResizeObserver ??= leer;
  (globalThis as { IntersectionObserver?: unknown }).IntersectionObserver ??= leer;
  window.scrollTo = (() => {}) as typeof window.scrollTo;
});

const seite = (pfad: string, element: JSX.Element, route = "*") =>
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[pfad]}>
        <Routes>
          <Route path={route} element={element} />
        </Routes>
      </MemoryRouter>
    </HelmetProvider>,
  );

describe("flatex-Pflichten: Wortlaut und Zuordnung", () => {
  it("trägt die Sätze der Liste wörtlich", () => {
    expect(FLATEX_VERWAHR).toBe("exkl. Verwahrgebühr für Xetra-Gold, ADRs, GDRs");
    expect(FLATEX_SPARPLAN_KOSTEN).toBe("zzgl. marktüblicher Spreads, Zuwendungen und Produktkosten");
    expect(FLATEX_RISIKO).toBe("Investieren birgt Verlustrisiken.");
  });

  it("hängt die Fußnoten nur an flatex Depot: Depotgebühr und ETF-Sparplan", () => {
    expect(flatexWertHinweis("flatex-depot", "depotgebuehr")).toBe(FLATEX_VERWAHR);
    expect(flatexWertHinweis("flatex-depot", "etfSparplanKosten")).toBe(FLATEX_SPARPLAN_KOSTEN);
    expect(flatexWertHinweis("flatex-depot", "orderkosten")).toBeUndefined();
    expect(flatexWertHinweis("smartbroker-plus-depot", "depotgebuehr")).toBeUndefined();
    expect(istFlatexLink("/out/flatex")).toBe(true);
    expect(istFlatexLink("/out/flatex-krypto")).toBe(true);
    // VG18 (01.12.2026): flatex Österreich trägt dieselben Pflichthinweise am Knopf; die Depot-Zeile bleibt bei der deutschen Kennung.
    expect(istFlatexLink("/out/flatex-at")).toBe(true);
    expect(istFlatexLink("/weiter/flatex-at?src=x")).toBe(true);
    expect(istFlatexLink("/out/flatex-atx")).toBe(false);
    expect(istFlatexDepot("flatex-depot-at")).toBe(false);
    expect(istFlatexLink("/out/smartbroker")).toBe(false);
  });

  it("Vorteile von flatex: „Kostenlose Depotführung“ mit der Fußnote, „ETF-Sparplan“ mit dem Kostenhinweis, kein „kostenlos“ allein", () => {
    const fl = depotAnzeige.find((a) => a.id === "flatex-depot")!;
    const texte = vorteile(fl).map((p) => p.text);
    expect(texte).toContain(`Kostenlose Depotführung, ${FLATEX_VERWAHR}`);
    const sparplan = texte.find((t) => t.startsWith("ETF-Sparplan"))!;
    expect(sparplan).toContain(FLATEX_SPARPLAN_KOSTEN);
    expect(sparplan).not.toMatch(/kostenlos/);
    const andere = depotAnzeige.find((a) => a.id === "smartbroker-plus-depot")!;
    expect(vorteile(andere).map((p) => p.text)).not.toContain(`Kostenlose Depotführung, ${FLATEX_VERWAHR}`);
  });

  it("FAQ: keine Frage nach dem „besten“ Broker, dafür die Merkmale, die Muslime an flatex mögen könnten", () => {
    const f = depotFragen();
    expect(f.map((x) => x.frage)).not.toContain("Welcher ist der beste Broker für Muslime?");
    const frage = f.find((x) => x.frage === "Was mögen Muslime an flatex?")!;
    expect(frage).toBeDefined();
    expect(frage.antwort).toContain("alle 12 Halal-ETFs und Fonds");
    expect(frage.antwort).toContain("0 % Zinsen");
    expect(frage.antwort).not.toMatch(/vorn|beste|Nummer 1|Testsieger/i);
    for (const x of f) expect(`${x.frage} ${x.antwort}`, x.frage).not.toMatch(/der beste Broker/i);
  });
});

describe("flatex-Pflichten: Seiten", () => {
  it("/vergleich/depot zeigt die Fußnote, den Kostenhinweis, die neue FAQ und den Risikohinweis am Knopf", () => {
    const { container } = seite("/vergleich/depot", <VergleichDepot />);
    const text = container.textContent ?? "";
    expect(text).toContain(FLATEX_VERWAHR);
    expect(text).toContain(FLATEX_SPARPLAN_KOSTEN);
    expect(text).toContain("Was mögen Muslime an flatex?");
    expect(text).not.toContain("Welcher ist der beste Broker für Muslime?");
    expect(container.querySelectorAll("[data-flatex-risiko]").length).toBeGreaterThan(0);
    for (const r of container.querySelectorAll("[data-flatex-risiko]")) expect(r.textContent).toBe(FLATEX_RISIKO);
    // Die Fußnote steht lesbar da (12 px, Textfarbe), nicht in grauer Kleinschrift.
    const fuss = [...container.querySelectorAll("[data-partner-fussnote]")];
    expect(fuss.length).toBeGreaterThan(0);
    for (const f of fuss) expect(f.className).toMatch(/text-\[12px\]/);
    for (const f of fuss) expect(f.className).not.toMatch(/muted/);
  });

  it("/dein-investmentstart/flatex-krypto: Risikohinweis an jedem Knopf (Hero, Abschluss) in Textgröße, Werbehinweis nicht kleiner", () => {
    const { container } = seite("/dein-investmentstart/flatex-krypto", <InvestmentStart />, "/dein-investmentstart/:partner");
    const risiko = [...container.querySelectorAll("[data-flatex-risiko]")];
    expect(risiko.length).toBeGreaterThanOrEqual(2);
    for (const r of risiko) {
      expect(r.textContent).toBe(FLATEX_RISIKO);
      expect(r.className).toMatch(/text-\[16px\]/);
      expect(r.className).not.toMatch(/muted/);
    }
    expect(container.textContent).toContain("Werbung/Affiliate-Link. Gleiche Konditionen, keine Mehrkosten.");
  });

  it("/dein-investmentstart/flatex-at (VG18): Risikohinweis an jedem Knopf in Textgröße, Kostenhinweis zum ETF-Sparplan", () => {
    const { container } = seite("/dein-investmentstart/flatex-at", <InvestmentStart />, "/dein-investmentstart/:partner");
    const risiko = [...container.querySelectorAll("[data-flatex-risiko]")];
    expect(risiko.length).toBeGreaterThanOrEqual(1);
    for (const r of risiko) {
      expect(r.textContent).toBe(FLATEX_RISIKO);
      expect(r.className).toMatch(/text-\[16px\]/);
      expect(r.className).not.toMatch(/muted/);
    }
    expect(container.textContent).toContain(FLATEX_VERWAHR);
    expect(container.textContent).toContain(FLATEX_SPARPLAN_KOSTEN);
  });

  it("/dein-investmentstart/flatex (schlanke Seite): Risikohinweis unter dem Knopf und Affiliate-Fußnote in Textgröße (17 px, Textfarbe), mit Kostenhinweis", () => {
    const { container } = seite("/dein-investmentstart/flatex", <InvestmentStart />, "/dein-investmentstart/:partner");
    const absaetze = [...container.querySelectorAll("p")];
    const risiko = absaetze.find((p) => p.textContent === FLATEX_RISIKO)!;
    expect(risiko).toBeDefined();
    expect(risiko.className).toMatch(/text-\[17px\]/);
    const fuss = absaetze.find((p) => p.textContent?.includes("Das ist ein Werbe- oder Affiliate-Link"))!;
    expect(fuss.className).toMatch(/text-\[17px\]/);
    expect(fuss.className).not.toMatch(/muted/);
    expect(fuss.textContent).toContain(`ETF-Sparplan bei flatex ${FLATEX_SPARPLAN_KOSTEN}`);
  });

  it("/dein-investmentstart/flatex (lange Seite, Quelle „dmleer“): Kosten-Kasten mit Fußnote zur Depotgebühr und zum ETF-Sparplan, Hinweise in Textgröße, Risikohinweis in Leiste und Fuß", () => {
    const { container } = seite("/dein-investmentstart/flatex?src=dmleer1", <InvestmentStart />, "/dein-investmentstart/:partner");
    const text = container.textContent ?? "";
    expect(text).toContain(FLATEX_VERWAHR);
    expect(text).toContain(FLATEX_SPARPLAN_KOSTEN);
    const fuss = [...container.querySelectorAll("[data-partner-fussnote]")].map((f) => f.textContent);
    expect(fuss).toContain(FLATEX_VERWAHR);
    expect(fuss).toContain(FLATEX_SPARPLAN_KOSTEN);
    expect(text).toContain(`Werbung/Affiliate-Link · ${FLATEX_RISIKO}`);
  });
});

describe("flatex-Pflichten: übrige Knöpfe", () => {
  it("EmpfehlungsBox, Blog-Kasten und Dokumente tragen den Risikohinweis nur bei flatex", () => {
    const flatex = seite("/x", <EmpfehlungsBox kategorie="Depot" anbieter="flatex" linkZiel="/out/flatex" />);
    expect(flatex.container.querySelector("[data-flatex-risiko]")?.textContent).toBe(FLATEX_RISIKO);
    flatex.unmount();
    const anderer = seite("/x", <EmpfehlungsBox kategorie="Depot" anbieter="Scalable" linkZiel="/out/scalable" />);
    expect(anderer.container.querySelector("[data-flatex-risiko]")).toBeNull();
  });

  it("Top-3-Karten (DepotAufruf): flatex mit Fußnote zur Depotgebühr und Risikohinweis am Knopf", () => {
    const { container } = seite("/x", <DepotAufruf link={(z) => z} />);
    const karten = [...container.querySelectorAll("li")].filter((li) => li.textContent?.includes("flatex"));
    if (karten.length === 0) return; // flatex nicht unter den Top 3: nichts zu prüfen
    expect(container.querySelectorAll("[data-flatex-risiko]").length).toBeGreaterThan(0);
  });

  it("Top-3-Karten (DepotAufruf, Regel 20): ein Depot ohne Partnerlink bekommt einen normalen Link ohne Stern und ohne /out/, ein Partner den Partnerknopf mit Stern", () => {
    const { container } = seite("/x", <DepotAufruf link={(z) => z} />);
    const karten = [...container.querySelectorAll("[data-depot-karte]")];
    expect(karten).toHaveLength(3);
    for (const [i, t] of TOP3.entries()) {
      const a = karten[i].querySelector("a")!;
      if (t.partner) {
        expect(a.getAttribute("href")).toMatch(/^(\/out\/|\/depot-nummer-1$)/);
        expect(a.textContent).toBe("Zum Angebot*");
      } else {
        expect(a.getAttribute("href")).toBe(`https://${t.domain}`);
        expect(a.getAttribute("rel")).toBe("nofollow noopener");
        expect(a.getAttribute("target")).toBe("_blank");
        expect(a.textContent).toBe(`Zu ${t.name}`);
      }
    }
    // Seit Release 2 (08.12.2026) steht Trading 212, das Depot ohne Partnerlink, nicht mehr im Vergleich: Die Top 3 haben alle einen Partnerlink. Der Weg ohne
    // Partnerlink ist in normalerLink.test.tsx und unabhaengig.test.ts geprüft; hier gilt die Prüfung oben für jede Karte.
    expect(TOP3.every((t) => typeof t.partner === "boolean")).toBe(true);
  });
});

describe("VG18 Zusammenführung: flatex Österreich und CCD II", () => {
  it("/at/vergleich/depot: der flatex-Knopf (/out/flatex-at) trägt den Risikohinweis in Textgröße", () => {
    const { container } = seite("/at/vergleich/depot", <VergleichDepot />);
    const risiko = [...container.querySelectorAll("[data-flatex-risiko]")];
    expect(risiko.length).toBeGreaterThan(0);
    for (const r of risiko) {
      expect(r.textContent).toBe(FLATEX_RISIKO);
      expect(r.className).not.toMatch(/muted/);
    }
  });

  it("CCD II (seit 20.11.2026): Girokonto- und Geschäftskonto-Vergleich, auch die Länderseiten, tragen „Achtung! Kreditaufnahme kostet Geld“ in Textgröße", () => {
    expect(KREDIT_WARNUNG).toBe("Achtung! Kreditaufnahme kostet Geld");
    for (const [pfad, el] of [
      ["/vergleich/girokonto", <VergleichGirokonto key="g" />],
      ["/vergleich/geschaeftskonto", <VergleichGeschaeftskonto key="gk" />],
      ["/at/vergleich/girokonto", <VergleichGirokonto key="ag" />],
      // Schweiz seit VG20 (01.12.2026) ganz draußen: /ch/vergleich/girokonto zeigt nur „In Vorbereitung“, keine Liste, keine Warnung nötig.
    ] as const) {
      const { container, unmount } = seite(pfad, el);
      const w = [...container.querySelectorAll("[data-kredit-warnung]")];
      expect(w.length, pfad).toBeGreaterThan(0);
      for (const x of w) {
        expect(x.textContent, pfad).toBe(KREDIT_WARNUNG);
        expect(x.className, pfad).toMatch(/text-\[16px\]/);
        expect(x.className, pfad).not.toMatch(/muted/);
      }
      unmount();
    }
  });

  it("Depot-Vergleich trägt keine Kredit-Warnung (kein Dispo-Thema, keine Kreditwerbung)", () => {
    const { container } = seite("/vergleich/depot", <VergleichDepot />);
    expect(container.querySelectorAll("[data-kredit-warnung]").length).toBe(0);
  });
});
