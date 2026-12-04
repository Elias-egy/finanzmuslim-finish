import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeAll, describe, expect, it, vi } from "vitest";
import SBrokerVsTradeRepublic from "./SBrokerVsTradeRepublic";

// Fall „Foto von Smartbroker+ liegt da“: der Kopf zeigt wieder das Podest, nicht das Logo-Titelbild.
vi.mock("@/lib/blogFotos", () => ({ fotoDa: () => true }));

describe("/blog/s-broker-vs-trade-republic mit Foto von Smartbroker+", () => {
  beforeAll(() => {
    const leer = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
    vi.stubGlobal("ResizeObserver", leer);
    vi.stubGlobal("IntersectionObserver", leer);
  });

  it("Podest mit S Broker in der Mitte, Smartbroker+ links, Trade Republic rechts; kein Logo-Titelbild", () => {
    const c = render(
      <MemoryRouter initialEntries={["/blog/s-broker-vs-trade-republic"]}>
        <SBrokerVsTradeRepublic />
      </MemoryRouter>,
    ).container;
    const kopf = c.querySelector('[data-vorlage="beitragskopf"]')!;
    expect(kopf.querySelector('[data-vorlage="titelbild-logos"]')).toBeNull();
    const bild = kopf.querySelector('[data-vorlage="titelbild-startseiten"]')!;
    expect([...bild.querySelectorAll("img[alt='']")].map((i) => i.getAttribute("src"))).toEqual([
      "/blog/versus/smartbroker-plus-startseite.jpg",
      "/blog/versus/s-broker-startseite.jpg",
      "/blog/versus/trade-republic-startseite.jpg",
    ]);
    expect([...bild.querySelectorAll("[data-platz]")].map((k) => k.getAttribute("data-platz"))).toEqual(["2", "1", "3"]);
    expect(c.querySelectorAll('img[src="/blog/versus/smartbroker-plus-startseite.jpg"]').length).toBeGreaterThanOrEqual(2);
  });
});
