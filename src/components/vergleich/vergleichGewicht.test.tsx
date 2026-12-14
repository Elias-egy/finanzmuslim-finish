import { render } from "@testing-library/react";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { MemoryRouter } from "react-router-dom";
import { beforeAll, describe, expect, it } from "vitest";
import { Sterne } from "@/components/vergleich/VergleichsBausteine";
import { ANBIETER_LOGOS } from "@/data/anbieterLogos";
import { LOGO_MASSE } from "@/data/anbieterLogoMasse";
import VergleichDepot from "@/pages/VergleichDepot";
import VergleichGirokonto from "@/pages/VergleichGirokonto";
import VergleichGeschaeftskonto from "@/pages/VergleichGeschaeftskonto";
import VergleichEdelmetalle from "@/pages/VergleichEdelmetalle";
import VergleichKrypto from "@/pages/VergleichKrypto";
import { VergleichEtfSparplan } from "@/pages/VergleichAbgeleitet";

// SEO106 K3 (05.12.2026): Semrush maß /vergleich/depot live mit 1,14 MB Quelltext und 4 % Text. Ursache sind nicht die Logos
// (die sind seit SEO80 Dateien unter public/logos, als <img> mit width und height), sondern 923 eingebettete <svg>, davon 671
// Sterne der Bewertung (lucide Star, je rund 640 Zeichen, zwei je Stern mit Note). Die Sterne zeichnet jetzt eine CSS-Maske
// (.fm-stern in src/index.css): einmal im Stylesheet, im Markup nur ein leeres <span>. Dieser Test hält das fest.

beforeAll(() => {
  const leer = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
  (globalThis as { ResizeObserver?: unknown }).ResizeObserver ??= leer;
  (globalThis as { IntersectionObserver?: unknown }).IntersectionObserver ??= leer;
});

const SEITEN = [
  ["/vergleich/depot", VergleichDepot],
  ["/vergleich/girokonto", VergleichGirokonto],
  ["/vergleich/geschaeftskonto", VergleichGeschaeftskonto],
  ["/vergleich/etf-sparplan", VergleichEtfSparplan],
  ["/vergleich/edelmetalle", VergleichEdelmetalle],
  ["/vergleich/krypto", VergleichKrypto],
] as const;

const messen = (pfad: string, Seite: () => JSX.Element) => {
  const { container, unmount } = render(
    <MemoryRouter initialEntries={[pfad]}>
      <Seite />
    </MemoryRouter>,
  );
  const html = container.innerHTML;
  const sterneHtml = [...container.querySelectorAll("[data-sterne]")].reduce((n, s) => n + s.outerHTML.length, 0);
  const tabellenHtml = [...container.querySelectorAll("table")].reduce((n, t) => n + t.outerHTML.length, 0);
  const werte = {
    pfad,
    zeichen: html.length,
    tabellen: tabellenHtml,
    sterneBloecke: container.querySelectorAll("[data-sterne]").length,
    sterneZeichen: sterneHtml,
    svg: container.querySelectorAll("svg").length,
    svgStern: container.querySelectorAll("svg.lucide-star").length,
    dataImage: (html.match(/data:image/g) ?? []).length,
    bilder: [...container.querySelectorAll("img")],
  };
  unmount();
  return werte;
};

describe("Vergleiche: Gewicht des Markups (SEO106 K3)", () => {
  for (const [pfad, Seite] of SEITEN) {
    it(`${pfad}: kein data:image, kein Stern als <svg>, jedes Bild mit width und height`, () => {
      const m = messen(pfad, Seite);
      // Messzeile für die Notiz (vorher und nachher).
      console.log(
        `MESSUNG ${m.pfad} zeichen=${m.zeichen} tabellen=${m.tabellen} sterneBloecke=${m.sterneBloecke} sterneZeichen=${m.sterneZeichen} svg=${m.svg} svgStern=${m.svgStern} dataImage=${m.dataImage} img=${m.bilder.length}`,
      );
      expect(m.dataImage).toBe(0);
      expect(m.svgStern).toBe(0);
      for (const bild of m.bilder) {
        expect(bild.getAttribute("width"), bild.outerHTML).toBeTruthy();
        expect(bild.getAttribute("height"), bild.outerHTML).toBeTruthy();
      }
      // Ein Sternblock bleibt klein: fünf leere Flächen plus höchstens fünf gefüllte, keine Pfade.
      if (m.sterneBloecke > 0) expect(m.sterneZeichen / m.sterneBloecke).toBeLessThan(1500);
    });
  }
});

describe("Sterne: eine Maske statt fünf <svg>", () => {
  it("zeichnet jeden Stern als leere Fläche mit der Klasse fm-stern, ohne Pfad im Markup", () => {
    const { container } = render(<Sterne note={4.35} />);
    expect(container.querySelector("svg")).toBeNull();
    expect(container.querySelectorAll(".fm-stern").length).toBe(5 + 5);
    expect(container.querySelectorAll(".fm-stern-voll").length).toBe(5);
    // K3b: Größe h-4 w-4 tragen die Bauteil-Klassen .fm-stern-leer und .fm-stern-gelb (Liste in vergleichBauteile.test.ts).
    for (const s of container.querySelectorAll(".fm-stern")) expect(s.className).toMatch(/\bfm-stern-(leer|gelb)\b/);
    expect(container.querySelectorAll(".fm-stern-leer").length).toBe(5);
    expect(container.querySelectorAll(".fm-stern-gelb").length).toBe(5);
    // Feste Größe des Rahmens je Stern (.fm-stern-platz = relative inline-block h-4 w-4), damit nichts springt.
    for (const rahmen of container.querySelectorAll("[data-sterne] > span")) expect(rahmen.className).toBe("fm-stern-platz");
  });

  it("die Maske steht genau einmal im Stylesheet, mit demselben Pfad wie lucide Star", () => {
    const css = readFileSync(join(__dirname, "../../index.css"), "utf8");
    expect(css.match(/\.fm-stern\s*\{/g)?.length).toBe(1);
    // Pfad von lucide-react 0.462 Star, damit die Form gleich bleibt.
    expect(css).toContain("M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679");
  });
});

// SEO106 K3b (05.12.2026): Die langen Tailwind-Ketten der Tabelle stehen als Bauteil-Klassen (.fm-vz usw.) einmal im CSS.
// Gemessen /vergleich/depot 735.318 → 517.054 Zeichen. Die Obergrenze liegt etwas darüber, damit ein Rückfall auffällt.
describe("Vergleichstabelle: Bauteil-Klassen statt langer Ketten (SEO106 K3b)", () => {
  const ZELLE_ALT = "flex min-h-[60px] items-center justify-center border-b border-border px-3 py-2 text-center text-[13px] border-r last:border-r-0";

  // SEO115 U1 (07.12.2026): +6.300 Zeichen für „Kurz gesagt“, die Spalte „Passt zu“ und die Tabelle „Wenn du …, nimm …“ (523.713 → 530.055),
  // darum 545.000 statt 530.000. Die Grenze bewacht den Rückfall auf 735.318 (Sterne als SVG), nicht einzelne Absätze: Mit 532.000 blieben nur
  // 1.945 Zeichen Luft, und die nächste kleine Textänderung hätte sie wieder gerissen (Prüfer SEO115, KANN 6). 545.000 lässt rund 15.000 Zeichen
  // Raum für Text und liegt noch weit unter 735.318.
  it("/vergleich/depot bleibt unter 545.000 Zeichen Markup", () => {
    expect(messen("/vergleich/depot", VergleichDepot).zeichen).toBeLessThan(545_000);
  });

  it("jede Zelle trägt .fm-vz, die alte Kette steht nirgends mehr", () => {
    const { container, unmount } = render(
      <MemoryRouter initialEntries={["/vergleich/depot"]}>
        <VergleichDepot />
      </MemoryRouter>,
    );
    expect(container.querySelectorAll(".fm-vz").length).toBeGreaterThan(1000);
    expect(container.innerHTML).not.toContain(ZELLE_ALT);
    expect(container.innerHTML).not.toContain("  "); // keine doppelten Leerzeichen aus leeren Klassen-Teilen
    unmount();
  });
});

describe("Logos: jede Datei aus den Daten liegt unter public", () => {
  it("jede Datei aus ANBIETER_LOGOS existiert und hat gemessene Maße", () => {
    const wurzel = join(__dirname, "../../../public");
    for (const [domain, eintrag] of Object.entries(ANBIETER_LOGOS)) {
      expect(existsSync(join(wurzel, eintrag.datei)), `${domain}: ${eintrag.datei}`).toBe(true);
      expect(LOGO_MASSE[eintrag.datei], `${domain}: Maße fehlen`).toBeDefined();
    }
  });
});
