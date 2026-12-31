import { cleanup, fireEvent, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { existsSync } from "node:fs";
import VergleichGirokonto from "@/pages/VergleichGirokonto";
import { VIDEO_GIROKONTO } from "@/data/blogVideos";

/* SEO112-08: Das YouTube-Video steht im Girokonto-Vergleich, ohne vor dem Klick etwas von YouTube zu laden. */
describe("Girokonto-Vergleich: Video", () => {
  beforeAll(() => {
    const leer = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
    vi.stubGlobal("ResizeObserver", leer);
    vi.stubGlobal("IntersectionObserver", leer);
  });
  afterEach(cleanup);

  const zeige = () =>
    render(
      <MemoryRouter initialEntries={["/vergleich/girokonto"]}>
        <VergleichGirokonto />
      </MemoryRouter>,
    );

  it("vor dem Klick nur das eigene Vorschaubild (lazy), kein YouTube-Aufruf", () => {
    const { container } = zeige();
    const bild = container.querySelector(`img[src="${VIDEO_GIROKONTO.bild}"]`)!;
    expect(bild).not.toBeNull();
    expect(bild.getAttribute("loading")).toBe("lazy");
    expect(existsSync(`public${VIDEO_GIROKONTO.bild}`)).toBe(true);
    expect(container.querySelector("iframe")).toBeNull();
    expect(container.querySelector('img[src*="ytimg"], img[src*="youtube"]')).toBeNull();
  });

  it("der Klick lädt youtube-nocookie mit dem richtigen Video", () => {
    const { getByRole, container } = zeige();
    fireEvent.click(getByRole("button", { name: `Video abspielen: ${VIDEO_GIROKONTO.titel}` }));
    expect(container.querySelector("iframe")!.getAttribute("src")).toBe(
      "https://www.youtube-nocookie.com/embed/n3Tk4VrhfXQ?autoplay=1&rel=0",
    );
  });
});
