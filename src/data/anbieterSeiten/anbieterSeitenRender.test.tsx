import { cleanup, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import AnbieterVerkaufsseite from "@/components/anbieter/AnbieterVerkaufsseite";
import { seiteAufPlatz2 } from "@/components/anbieter/logik";
import { anbieterSeiten } from "@/data/anbieterSeiten";
import type { AnbieterSeite } from "@/data/anbieterSeiten/typ";

/** LGA6: Der Baustein rendert jede Seite aus der Liste; für die zwei Musterseiten prüft der Test Titel, Platzzeile und Knöpfe. */

const zeige = (s: AnbieterSeite, liste?: AnbieterSeite[]) =>
  render(
    <MemoryRouter initialEntries={[s.pfad]}>
      <AnbieterVerkaufsseite seite={s} liste={liste} />
    </MemoryRouter>,
  );

const seite = (pfad: string) => anbieterSeiten.find((s) => s.pfad === pfad)!;

describe("AnbieterVerkaufsseite", () => {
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

  it("/bbbank: Titel, Platzzeile mit Note, drei Knöpfe über /out mit den SubIDs, Werbehinweis", () => {
    const { container } = zeige(seite("/bbbank"));
    expect(container.querySelector("h1")?.textContent?.replace(/\s+/g, " ").trim()).toBe("Warum die BBBank meine Nummer 2 ist.");
    const zeile = container.querySelector("[data-platzzeile]")?.textContent ?? "";
    expect(zeile).toMatch(/^Platz 2 von \d+ im Girokonto-Vergleich, (Sehr gut|Gut) \(\d,\d\)/);
    const knoepfe = [...container.querySelectorAll("a[data-anbieter-knopf]")].map((a) => a.getAttribute("href"));
    expect(knoepfe).toEqual(["/out/bbbank-bettersmart?src=lgabb1", "/out/bbbank-bettersmart?src=lgabb2", "/out/bbbank-bettersmart?src=lgabb3"]);
    expect(container.querySelector("[data-werbehinweis]")).not.toBeNull();
    // Platz 2: kein anderer Anbieter, keine Nummer 2, kein Link auf /norisbank
    expect(container.querySelector("[data-anbieter-nr2]")).toBeNull();
    expect(container.querySelector('a[href="/norisbank"]')).toBeNull();
    expect(container.querySelector("[data-unter-kurz]")?.textContent).toMatch(/^Startprämie/);
    expect(container.querySelector("[data-anbieter-passt]")).not.toBeNull();
  });

  it("/bbbank: Kriterien aus dem Vergleich, grüne Haken nur für „gut“, nichts Verneinendes", () => {
    const { container } = zeige(seite("/bbbank"));
    const gruppen = [...container.querySelectorAll("[data-anbieter-gruppe]")].map((g) => g.getAttribute("data-anbieter-gruppe"));
    expect(gruppen).toContain("Ohne Zinsen");
    expect(gruppen).toContain("Kosten");
    expect(container.querySelector('[data-zeile="zinsfreiAbStart"]')).not.toBeNull();
    expect(container.querySelector('[data-zeile="geldautomaten"]')).toBeNull();
    expect(container.querySelector('[data-zeile="appIos"]')?.textContent).toMatch(/4,7 von 5/);
    expect(container.textContent).not.toMatch(/\bnicht möglich\b/i);
  });

  it("/vivid: Titel mit Haus-Platz, zwei Wege je oben und unten mit eigenen SubIDs", () => {
    const { container } = zeige(seite("/vivid"));
    expect(container.querySelector("h1")?.textContent?.replace(/\s+/g, " ").trim()).toBe("Warum Vivid meine Nummer 1 ist.");
    expect(container.querySelector("[data-platzzeile]")?.textContent).toMatch(/^Platz 1 von \d+ im Geschäftskonto-Vergleich, /);
    const knoepfe = [...container.querySelectorAll("a[data-anbieter-knopf]")].map((a) => a.getAttribute("href"));
    expect(knoepfe).toEqual([
      "/out/vivid-business?src=lgavgmbh1",
      "/out/vivid-freelance?src=lgavfree1",
      "/out/vivid-business?src=lgavgmbh2",
      "/out/vivid-freelance?src=lgavfree2",
    ]);
    const fuerWen = [...container.querySelectorAll("[data-weg]")].map((w) => w.textContent ?? "");
    expect(fuerWen[0]).toContain("Vivid für GmbH und UG");
    expect(fuerWen[0]).toMatch(/Für .*GmbH/);
    expect(fuerWen[1]).toContain("Vivid für Freelancer");
    expect(container.querySelector("[data-zins-hinweis]")).not.toBeNull();
  });

  it("zeigt die Nummer 2 nur auf Platz 1 und nur, wenn es für Platz 2 eine Seite gibt (ohne Partnerlink)", () => {
    const bb = seite("/bbbank");
    const nr1: AnbieterSeite = { ...bb, pfad: "/test-nr1", id: "norisbank-top-girokonto", name: "die Norisbank", logoName: "norisbank", domain: "norisbank.de", out: "norisbank", src: { oben: "nr1noris1", mitte: "nr1noris2", ende: "nr1noris3" }, zinsHinweis: undefined };
    expect(seiteAufPlatz2(nr1, [nr1, bb])?.pfad).toBe("/bbbank");
    expect(seiteAufPlatz2(nr1, [nr1])).toBeUndefined();
    const mit = zeige(nr1, [nr1, bb]);
    expect(mit.container.querySelector("h1")?.textContent?.replace(/\s+/g, " ").trim()).toBe("Warum die Norisbank meine Nummer 1 ist.");
    const nr2 = mit.container.querySelector("[data-anbieter-nr2]");
    expect(nr2).not.toBeNull();
    // intern, kein Partnerlink
    expect(nr2!.querySelector("a")?.getAttribute("href")).toBe("/bbbank");
    expect(nr2!.querySelector('a[href^="/out/"]')).toBeNull();
    mit.unmount();
    const ohne = zeige(nr1, [nr1]);
    expect(ohne.container.querySelector("[data-anbieter-nr2]")).toBeNull();
  });

  it("jede Seite der Liste lässt sich rendern", () => {
    for (const s of anbieterSeiten) {
      const { container, unmount } = zeige(s);
      expect(container.querySelector("h1")?.textContent).toMatch(/Warum/);
      expect(container.querySelectorAll("a[data-anbieter-knopf]").length).toBeGreaterThanOrEqual(2);
      unmount();
    }
  });
});
