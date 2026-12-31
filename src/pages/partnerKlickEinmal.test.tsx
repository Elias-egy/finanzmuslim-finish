import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fireEvent, render, waitFor } from "@testing-library/react";
import type { ComponentType } from "react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

/** T-006 A1 (31.12.2026): Ein Tipp auf einen Partnerknopf ergibt genau ein `partner_klick`, mit `knopf` und `ziel`. */
const ereignis = vi.fn();
vi.mock("@/lib/messung", () => ({ ereignis: (...a: unknown[]) => ereignis(...a), jetzigeSeite: () => "/seite", vorigeSeite: () => "/davor" }));

const { ladePartnerSprung, partnerKlick } = await import("@/lib/partnerKlick");
const klicks = () => ereignis.mock.calls.filter(([n]) => n === "partner_klick").map(([, e]) => e);

const SEITEN: [string, () => Promise<{ default: ComponentType }>, string | undefined][] = [
  ["Broker-Vergleich", () => import("./vorlagen/BrokerVergleich"), undefined],
  ["Sparkassen-Broker", () => import("./SparkassenBroker"), undefined],
  ["Geschäftskonto-Vergleich", () => import("./vorlagen/GeschaeftskontoVergleich"), "bf1"],
  ["Girokonto Österreich", () => import("./vorlagen/at/GirokontoBonusAt"), "vg26at"],
  ["Broker Österreich", () => import("./vorlagen/at/BrokerVergleichAt"), "vg27at"],
];

describe("Ein Tipp, ein Ereignis (T-006 A1)", () => {
  const original = window.location;
  const assign = vi.fn();
  const replace = vi.fn();
  beforeAll(() => ladePartnerSprung());
  beforeEach(() => {
    ereignis.mockClear();
    sessionStorage.clear();
    Object.defineProperty(window, "location", { configurable: true, value: { ...original, origin: original.origin, href: original.href, pathname: "/", search: "", assign, replace } });
    document.addEventListener("click", partnerKlick, true);
  });
  afterEach(() => {
    document.removeEventListener("click", partnerKlick, true);
    Object.defineProperty(window, "location", { configurable: true, value: original });
    assign.mockClear();
    replace.mockClear();
  });

  it.each(SEITEN)("%s: jeder Knopf meldet genau einmal, mit seiner Stelle", async (_name, lade, fassung) => {
    const { default: Seite } = await lade();
    const { container } = render(
      <HelmetProvider>
        <MemoryRouter>
          <Seite />
        </MemoryRouter>
      </HelmetProvider>,
    );
    const knoepfe = [...container.querySelectorAll<HTMLAnchorElement>('a[href^="/out/"]')];
    expect(knoepfe.length).toBeGreaterThan(0);
    for (const a of knoepfe) {
      ereignis.mockClear();
      fireEvent.click(a);
      const [, kurzname, stelle] = a.getAttribute("href")!.match(/^\/out\/([^?]+)\?src=(.+)$/)!;
      expect(klicks(), a.getAttribute("href")!).toHaveLength(1);
      expect(klicks()[0]).toMatchObject({ anbieter: kurzname, knopf: stelle, ziel: "anbieter", von: "/seite", ...(fassung ? { fassung } : {}) });
    }
  });

  const out = async (adresse: string) => {
    const { default: Out } = await import("./Out");
    render(
      <HelmetProvider>
        <MemoryRouter initialEntries={[adresse]}>
          <Routes>
            <Route path="/out/:kurzname" element={<Out />} />
            <Route path="*" element={<p>unsere Seite</p>} />
          </Routes>
        </MemoryRouter>
      </HelmetProvider>,
    );
    await waitFor(() => expect(klicks()).toHaveLength(1));
  };

  it("LGC 14, /norisbank: jeder Knopf meldet genau einmal mit seiner Stelle und führt zur Bank", async () => {
    const { default: Seite } = await import("./NorisbankNummerEins");
    const { container } = render(
      <HelmetProvider>
        <MemoryRouter initialEntries={["/norisbank"]}>
          <Seite />
        </MemoryRouter>
      </HelmetProvider>,
    );
    const knoepfe = [...container.querySelectorAll<HTMLAnchorElement>("a[data-partner-src]")];
    expect(knoepfe).toHaveLength(3);
    knoepfe.forEach((k) => fireEvent.click(k));
    expect(klicks().map((k) => [k.anbieter, k.knopf, k.ziel])).toEqual(["nr1noris1", "nr1noris2", "nr1noris3"].map((s) => ["norisbank", s, "anbieter"]));
    expect(assign).toHaveBeenCalledTimes(3);
    for (const [ziel] of assign.mock.calls) expect(ziel).toMatch(/^https:\/\/www\.financeads\.net\//);
  });

  it("/out zum Anbieter: ziel anbieter und die Stelle", async () => {
    await out("/out/norisbank?src=gbnoris");
    expect(klicks()[0]).toMatchObject({ anbieter: "norisbank", knopf: "gbnoris", ziel: "anbieter", von: "/davor" });
    expect(replace).toHaveBeenCalledTimes(1);
  });

  it("/out auf eine Seite bei uns: ziel intern, eine Herkunft ist kein Knopf", async () => {
    await out("/out/scalable?src=dmleergold");
    expect(klicks()[0]).toMatchObject({ anbieter: "scalable", ziel: "intern" });
    expect(klicks()[0]).not.toHaveProperty("knopf");
    expect(replace).not.toHaveBeenCalled();
  });

  it("kein Knopf meldet einen Klick auf /out/ selbst, und jede Meldung nennt ihr Ziel", () => {
    const dateien = (ordner: string): string[] =>
      readdirSync(ordner, { withFileTypes: true }).flatMap((d) => (d.isDirectory() ? dateien(join(ordner, d.name)) : /\.tsx?$/.test(d.name) && !/\.test\./.test(d.name) ? [join(ordner, d.name)] : []));
    const funde = dateien("src").flatMap((datei) =>
      [...readFileSync(datei, "utf8").matchAll(/ereignis\(\s*"partner_klick",\s*\{([\s\S]*?)\}\);/g)].map((m) => ({ datei, text: m[1] })),
    );
    expect(funde.length).toBeGreaterThanOrEqual(5);
    for (const f of funde) expect(f.text, f.datei).toMatch(/ziel: "(anbieter|intern)"/);
    expect([...new Set(funde.filter((f) => f.text.includes('weg: "out"')).map((f) => f.datei))].sort()).toEqual(["src/lib/partnerKlick.ts", "src/pages/Out.tsx"]);
  });
});
