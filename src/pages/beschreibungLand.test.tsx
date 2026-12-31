import "@/test/landDaten";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import VergleichDepot from "./VergleichDepot";
import VergleichGirokonto from "./VergleichGirokonto";
import VergleichEdelmetalle from "./VergleichEdelmetalle";
import VergleichKrypto from "./VergleichKrypto";
import { VergleichEtfSparplan } from "./VergleichAbgeleitet";
import { beschreibungLand, beschreibungLandFragen } from "@/components/vergleich/BeschreibungLand";
import { landFreigegeben, landVergleich } from "@/data/land";

// SEO93 h10 (01.12.2026), Elias VG19-01: „Österreich Depot-Vergleich. Warum ist es so leer?“ und „guck auch nochmal den Blogbeitrag darunter von
// Finanzfluss an. Was ist ein Depot? Sowas.“ Steuer „als Unterinfo“, nicht im Kasten der Nummer 1. Vault
// raw/2026-12-01-elias-vg19-01-autor-bild-reihenfolge-weg-at-depot-leer.md. Die Länderseiten tragen darum unter dem Vergleich einen
// Beschreibungsblock wie Finanzfluss, Zahlen aus der Länderliste, Deutschland bleibt unverändert.
describe("Länderseiten: Beschreibungsblock wie Finanzfluss", () => {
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
    document.head.querySelectorAll('script[type="application/ld+json"]').forEach((s) => s.remove());
  });

  const zeige = (Seite: () => JSX.Element, pfad: string) =>
    render(
      <MemoryRouter initialEntries={[pfad]}>
        <Seite />
      </MemoryRouter>,
    );

  /** Der Block ist das Raster um das Inhaltsverzeichnis (VergleichsRatgeber). */
  const block = (container: HTMLElement) => container.querySelector('aside[aria-label="Inhaltsverzeichnis"]')?.parentElement ?? null;
  /** Nur der Text in der Mitte, ohne das Inhaltsverzeichnis links. */
  const inhalt = (el: Element | null) => el?.children[1] ?? null;
  const woerter = (el: Element | null) => (el?.textContent ?? "").split(/\s+/).filter((w) => /[\p{L}\d]/u.test(w)).length;
  const h2 = (el: Element | null) => [...(el?.querySelectorAll("h2") ?? [])].map((h) => h.textContent?.trim());

  const SEITEN = [
    {
      name: "Depot",
      Seite: VergleichDepot,
      grund: "/vergleich/depot",
      min: 1500,
      erste: "Was ist ein Depot?",
    },
    {
      name: "Girokonto",
      Seite: VergleichGirokonto,
      grund: "/vergleich/girokonto",
      min: 900,
      erste: "Was ist ein Girokonto?",
    },
    {
      name: "Krypto",
      Seite: VergleichKrypto,
      grund: "/vergleich/krypto",
      min: 900,
      erste: "Was ist eine Krypto-Börse?",
    },
    {
      name: "Edelmetalle",
      Seite: VergleichEdelmetalle,
      grund: "/vergleich/edelmetalle",
      min: 900,
      erste: "Wie kaufst du Gold im Depot?",
    },
    {
      name: "ETF-Sparplan",
      Seite: VergleichEtfSparplan,
      grund: "/vergleich/etf-sparplan",
      min: 900,
      erste: "Was ist ein ETF-Sparplan?",
    },
  ];

  for (const { name, Seite, grund, min, erste } of SEITEN) {
    const pfad = `/at${grund}`;
    describe(`Österreich ${name}`, () => {
      it("ist öffentlich (sonst zeigt die Seite „in Vorbereitung“ und braucht keinen Block)", () => {
        expect(landFreigegeben("at", grund)).toBe(true);
      });

      it(`rendert den Block mit mindestens ${min} Wörtern, erste H2 „${erste}“, Fragen und So vergleichen wir`, () => {
        const { container } = zeige(Seite, pfad);
        const b = block(container);
        expect(b).not.toBeNull();
        expect(h2(b)[0]).toBe(erste);
        expect(h2(b)).toContain("Häufige Fragen");
        expect(woerter(inhalt(b))).toBeGreaterThanOrEqual(min);
      });

      it("Fragen stehen ausgeklappt im Quelltext, mit Antworten", () => {
        const { container } = zeige(Seite, pfad);
        const fragen = beschreibungLandFragen("at", grund);
        expect(fragen.length).toBeGreaterThanOrEqual(6);
        // SEO117 (Elias 08.12.2026: keine eigenen Mengengrenzen): keine Obergrenze für Fragen.
        const text = block(container)?.textContent ?? "";
        for (const f of fragen) {
          expect(text).toContain(f.frage);
          expect(text).toContain(f.antwort.slice(0, 60));
        }
      });

      it("Schreibregeln: kein Gedankenstrich, kein „nicht nur“, kein „Polster“, kein Link zu Anbietern, kein Link auf deutsche Seiten", () => {
        const { container } = zeige(Seite, pfad);
        const b = block(container)!;
        const text = b.textContent ?? "";
        expect(text).not.toMatch(/—|\s–\s/);
        expect(text).not.toMatch(/nicht nur/i);
        expect(text).not.toMatch(/Polster/);
        // VG22-04 (Elias 02.12.2026): der Kasten mit der Nummer 1 läuft rechts mit wie in Deutschland; sein Knopf ist der einzige Anbieter-Link.
        const ziele = [...b.querySelectorAll("a[href]")]
          .filter((a) => !a.closest("aside"))
          .map((a) => a.getAttribute("href") ?? "")
          .filter((h) => !h.startsWith("#"));
        // SEO117 M4: die Frage „Wie entsteht die Reihenfolge?“ verlinkt die Methodik, sie gilt jetzt auch für Österreich.
        for (const z of ziele.filter((h) => h !== "/vergleiche/methodik")) {
          expect(z.startsWith("/out/")).toBe(false);
          expect(z.startsWith("/at/")).toBe(true);
        }
      });
    });
  }

  it("Depot Österreich: Zahlen kommen aus der Länderliste, Steuer steht als eigener Abschnitt (steuereinfach, einmal im Jahr selbst angeben)", () => {
    const liste = landVergleich("at", "/vergleich/depot")!;
    const { container } = zeige(VergleichDepot, "/at/vergleich/depot");
    const b = block(container)!;
    const text = b.textContent ?? "";
    expect(text).toContain(`${liste.anbieter.length} Depots, die du mit Wohnsitz in Österreich eröffnen kannst`);
    expect(h2(b)).toContain("Steuern: steuereinfaches und nicht steuereinfaches Depot");
    expect(text).toContain("27,5 %");
    expect(text).toContain("einmal im Jahr selbst");
    expect(text).toContain("E 1kv");
    for (const a of liste.anbieter.filter((x) => x.werte.kapest === true)) expect(text).toContain(a.name);
    // Kein Kasten der Nummer 1 im Block (keine neue Werbung).
    expect(b.querySelector('aside[aria-label="Unsere Nummer 1"]')).toBeNull();
    // SEO117 M4: genau ein Methodik-Link, in der Frage „Wie entsteht die Reihenfolge?“; kein zusätzlicher Link unter den Kriterien.
    expect(b.querySelectorAll('a[href="/vergleiche/methodik"]')).toHaveLength(1);
    expect(b.querySelector('a[href="/vergleiche/methodik"]')?.closest("[data-state]")?.textContent).toContain("Ob ein Anbieter uns eine Provision zahlt");
  });

  it("Deutschland unverändert: kein Länderblock, der deutsche Ratgeber bleibt", () => {
    expect(beschreibungLand("de", "/vergleich/depot")).toBeUndefined();
    expect(beschreibungLandFragen("de", "/vergleich/depot")).toEqual([]);
    const { container } = zeige(VergleichDepot, "/vergleich/depot");
    const text = container.textContent ?? "";
    expect(text).not.toContain("Steuereinfaches Depot");
    expect(text).not.toContain("Einlagensicherung ihres Heimatlandes");
    expect(block(container)).not.toBeNull();
  });

  it("Schweiz: noch kein Block, die Liste ist Entwurf", () => {
    expect(beschreibungLand("ch", "/vergleich/girokonto")).toBeUndefined();
  });
});
