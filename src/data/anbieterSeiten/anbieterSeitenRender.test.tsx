import { cleanup, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import AnbieterVerkaufsseite from "@/components/anbieter/AnbieterVerkaufsseite";
import { anzahlFuerPlatz, platzDerSeite, seiteAufPlatz2 } from "@/components/anbieter/logik";
import { anbieterSeiten } from "@/data/anbieterSeiten";
import type { AnbieterSeite } from "@/data/anbieterSeiten/typ";
import { vergleichStand } from "@/lib/platzImVergleich";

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
    // LGA-20: keine graue Zeile zur Startprämie, LGA-19: kein „Passt zu dir“, so knapp wie /consorsbank
    expect(container.querySelector("[data-unter-kurz]")).toBeNull();
    expect(container.querySelector("[data-anbieter-passt]")).toBeNull();
    expect(container.textContent).not.toMatch(/Startprämie/);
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

  it("grünes Kästchen nur dort, wo die Startseite hinter dem Partnerlink etwas Abschreckendes zeigt (LGA-19, Tabelle lga9-startseiten-einwand im Vault)", () => {
    const mitKaestchen = ["/bbbank", "/vivid", "/at/traders-place"];
    for (const s of anbieterSeiten) {
      const r = zeige(s);
      const hat = r.container.querySelector("[data-zins-hinweis], [data-giro-knopf-hinweis]") !== null;
      expect(hat, s.pfad).toBe(mitKaestchen.includes(s.pfad));
      r.unmount();
    }
  });

  it("graue Kleingedruckt-Zeilen gibt es nur als Pflicht-Werbehinweis (LGA-20): keine Zusatzzeilen der Seite", () => {
    for (const s of anbieterSeiten) {
      const r = zeige(s);
      expect(r.container.querySelector("[data-unter-kurz], [data-anbieter-passt]"), s.pfad).toBeNull();
      r.unmount();
    }
  });

  it("jede Seite der Liste lässt sich rendern", () => {
    for (const s of anbieterSeiten) {
      const { container, unmount } = zeige(s);
      expect(container.querySelector("h1")?.textContent).toMatch(/Warum/);
      expect(container.querySelectorAll("a[data-anbieter-knopf]").length).toBeGreaterThanOrEqual(2);
      unmount();
    }
  });

  it("Titel und Platzzeile nennen dieselbe Nummer (Geschäftskonto: Haus-Platz, Gesamtzahl Häuser; Vivid hat zwei Tarife vorn)", () => {
    const n26 = seite("/n26-business");
    const { container } = zeige(n26);
    const haeuser = new Set(vergleichStand(n26.art, n26.land).reihe.map((a) => a.haus ?? a.id)).size;
    expect(anzahlFuerPlatz(n26)).toBe(haeuser);
    expect(container.querySelector("[data-platzzeile]")?.textContent).toMatch(new RegExp(`^Platz ${platzDerSeite(n26)} von ${haeuser} im Geschäftskonto-Vergleich`));
    expect(container.querySelector("h1")?.textContent).toContain(`Nummer ${platzDerSeite(n26)}`);
    for (const s of anbieterSeiten.filter((x) => !x.ohnePlatz)) {
      const r = zeige(s);
      const zeile = r.container.querySelector("[data-platzzeile]")?.textContent ?? "";
      const titel = r.container.querySelector("h1")?.textContent ?? "";
      expect(zeile, s.pfad).toMatch(new RegExp(`^Platz ${platzDerSeite(s)} von ${anzahlFuerPlatz(s)} `));
      expect(titel, s.pfad).toContain(`Nummer ${platzDerSeite(s)}`);
      r.unmount();
    }
  });

  it("/at/traders-place steht im Depot-Vergleich Österreich auf Platz 3, /at/smartbroker (Platz 1) zeigt keine Nummer 2 (Scalable hat keine eigene Seite)", () => {
    const tp = seite("/at/traders-place");
    expect(platzDerSeite(tp)).toBe(3);
    const a = zeige(tp);
    expect(a.container.querySelector("h1")?.textContent).toContain("Nummer 3");
    expect(a.container.querySelector("[data-platzzeile]")?.textContent).toMatch(/^Platz 3 von \d+ im Depot-Vergleich Österreich/);
    a.unmount();
    const sb = seite("/at/smartbroker");
    expect(platzDerSeite(sb)).toBe(1);
    expect(seiteAufPlatz2(sb)).toBeUndefined();
    const b = zeige(sb);
    expect(b.container.querySelector("[data-anbieter-nr2]")).toBeNull();
  });

  describe.each(anbieterSeiten.map((s) => [s.pfad, s] as const))("%s im Render", (_pfad, s) => {
    const eigeneKurznamen = (s.wege?.length ? s.wege.map((w) => w.out) : s.out ? [s.out] : []).filter(Boolean);
    const fremdePfade = anbieterSeiten.filter((x) => x.pfad !== s.pfad).map((x) => x.pfad);

    it("zeigt eine Nummer 2 nur auf Platz 1; jedes Logo, jeder /out-Link und jeder Seitenlink gehört dieser Seite", () => {
      const { container } = zeige(s);
      const nr2 = container.querySelector("[data-anbieter-nr2]");
      if (s.ohnePlatz || platzDerSeite(s) !== 1) expect(nr2, "keine Nummer 2 ohne Platz 1").toBeNull();
      // Außerhalb der Nummer-2-Karte: nur das eigene Logo.
      for (const img of container.querySelectorAll("img")) {
        if (nr2?.contains(img)) continue;
        expect(img.getAttribute("alt"), `alt von ${img.getAttribute("src")}`).toBe(`${s.logoName} Logo`);
      }
      for (const a of container.querySelectorAll("a")) {
        const href = a.getAttribute("href") ?? "";
        if (nr2?.contains(a)) {
          expect(href.startsWith("/out/"), "Nummer 2 ohne Partnerlink").toBe(false);
          continue;
        }
        if (href.startsWith("/out/")) expect(eigeneKurznamen, `${href} auf ${s.pfad}`).toContain(href.slice(5).split("?")[0]);
        expect(fremdePfade, `Link ${href} auf eine andere Verkaufsseite`).not.toContain(href.replace(/\/$/, ""));
      }
      if (s.ohnePartner) expect(container.querySelector('a[href^="/out/"]'), "ohnePartner: kein /out-Link").toBeNull();
    });

    it("zeigt keinen Bruch „x von y“ (außer „von 5“), keine Verneinung, kein Zinskonto, kein Tagesgeld", () => {
      const { container } = zeige(s);
      const klon = container.cloneNode(true) as HTMLElement;
      // Die Platzzeile „Platz 3 von 72“ ist kein Wert, sondern die Stelle im Vergleich.
      klon.querySelectorAll("[data-platzzeile]").forEach((e) => e.remove());
      // Die grünen Meldungen am ersten Knopf erklären das Tagesgeld oder Zinskonto des Anbieters; sie stehen nur oben, nie weiter unten.
      for (const m of container.querySelectorAll("[data-zins-hinweis], [data-giro-knopf-hinweis]")) expect(m.closest('[data-anbieter-block="oben"]'), "Meldung nur oben").not.toBeNull();
      klon.querySelectorAll("[data-zins-hinweis], [data-giro-knopf-hinweis]").forEach((e) => e.remove());
      // Zahl und Einheit stehen mit geschütztem Leerzeichen, nie getrennt und nie ohne Abstand („0€“, „1,5%“).
      expect(klon.textContent ?? "", "Zahl und Einheit mit festem Leerzeichen").not.toMatch(/\d(?: |(?=€|%))(€|%|CHF\b)/);
      const text = (klon.textContent ?? "").replace(/\u00a0/g, " ");
      expect(text).not.toMatch(/\b\d+ von \d+\b(?<! von 5)/);
      expect(text).not.toMatch(/nicht kaufbar|nicht belegt|nicht möglich/i);
      expect(text).not.toMatch(/Zinskonto|Tagesgeld/i);
      expect(container.querySelector("[data-anbieter-checkliste]"), "keine Checkliste").toBeNull();
    });
  });
});
