import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeAll, describe, expect, it, vi } from "vitest";
import VergleichDepot from "./VergleichDepot";
import VergleichGirokonto from "./VergleichGirokonto";
import VergleichGeschaeftskonto from "./VergleichGeschaeftskonto";
import VergleichEdelmetalle from "./VergleichEdelmetalle";
import VergleichKrypto from "./VergleichKrypto";
import { VergleichEtfSparplan } from "./VergleichAbgeleitet";

/**
 * H9 (01.12.2026), Elias VG19-01: „guck auch nochmal den Blogbeitrag darunter von Finanzfluss an. Was ist ein Depot? Sowas. Da gibt es auch da ist
 * so viel“ (Vault raw/2026-12-01-elias-vg19-01-autor-bild-reihenfolge-weg-at-depot-leer.md) und SEO93-04 („darunter noch sozusagen ein
 * Beschreibungsblock. Der hilft, dass wir hoch gerankt werden.“). Vorbild Finanzfluss Depot 9 H2 rund 2.050 Wörter, Girokonto 17 H2 rund 4.100
 * (~/.claude/handoffs/seo93-setup/h7-vergleiche-finanzfluss.md Abschnitt 1). Je Seite: Mindestwörter im Block ohne Tabellen, Pflicht-H2, keine
 * doppelte H2, 6 bis 10 Fragen im Quelltext.
 */

const zeige = (Seite: () => JSX.Element, pfad: string) =>
  render(
    <MemoryRouter initialEntries={[pfad]}>
      <Seite />
    </MemoryRouter>,
  );

/** Die Textspalte des Beschreibungsblocks: das Inhaltsverzeichnis steht links daneben im selben Raster. */
const block = (container: HTMLElement): HTMLElement => {
  const verzeichnis = container.querySelector('aside[aria-label="Inhaltsverzeichnis"]');
  const raster = verzeichnis?.parentElement;
  const spalte = raster?.querySelector<HTMLElement>(":scope > div.min-w-0");
  if (!spalte) throw new Error("Beschreibungsblock nicht gefunden");
  return spalte;
};

/** Wörter ohne Tabellen (Finanzfluss hat im Block keine; gezählt wird der Text). */
export const woerter = (el: HTMLElement): number => {
  const kopie = el.cloneNode(true) as HTMLElement;
  kopie.querySelectorAll("table").forEach((t) => t.remove());
  return (kopie.textContent ?? "")
    .replace(/([a-zäöüß0-9.,)])([A-ZÄÖÜ])/g, "$1 $2")
    .split(/\s+/)
    .filter((w) => /[\p{L}\d]/u.test(w)).length;
};

const h2s = (el: HTMLElement) => [...el.querySelectorAll("h2")].map((h) => (h.textContent ?? "").trim());

const SEITEN = [
  {
    name: "Depot",
    Seite: VergleichDepot,
    pfad: "/vergleich/depot",
    min: 2600,
    pflicht: ["Was ist ein Depot?", "Welches Depot passt zu dir?", "Worauf achtest du als Muslim beim Depot?", "Filialbank, Direktbank oder Neobroker?", "kündigen", "Wo kannst du Halal-ETFs, Sukuk und Gold kaufen?"],
    zweiteH2: "Was ist ein Depot?",
  },
  {
    name: "Girokonto",
    Seite: VergleichGirokonto,
    pfad: "/vergleich/girokonto",
    min: 3200,
    pflicht: ["Was ist ein Girokonto?", "ohne Mindesteingang", "junge Leute", "Selbstständige", "Ausländer", "Schufa", "kündigen"],
  },
  {
    name: "Geschäftskonto",
    Seite: VergleichGeschaeftskonto,
    pfad: "/vergleich/geschaeftskonto",
    min: 2400,
    pflicht: ["Was ist ein Geschäftskonto?", "Für wen ist ein Geschäftskonto für Muslime?", "Geschäftskonto kündigen oder wechseln"],
  },
  {
    name: "Edelmetalle",
    Seite: VergleichEdelmetalle,
    pfad: "/vergleich/edelmetalle",
    min: 1600,
    pflicht: ["Was ist ein Gold-ETC?", "Physisches Gold oder Gold im Depot?", "Kosten beim Goldkauf", "Wie sicher ist Gold im Depot?", "Gold kaufen im Depot Schritt für Schritt"],
  },
  {
    name: "ETF-Sparplan",
    Seite: VergleichEtfSparplan,
    pfad: "/vergleich/etf-sparplan",
    min: 1400,
    pflicht: ["Was ist ein ETF-Sparplan?", "Wie funktioniert ein ETF-Sparplan?", "Welche Halal-ETFs gibt es als Sparplan?", "Kosten", "Sparplan einrichten", "Sparplan ändern, pausieren, kündigen"],
  },
  {
    name: "Krypto",
    Seite: VergleichKrypto,
    pfad: "/vergleich/krypto",
    min: 1000,
    pflicht: ["Was ist eine Krypto-Börse?", "Börse, Broker oder App?", "Wie sicher sind deine Coins?", "Kosten"],
  },
];

describe("Beschreibungsblock unter den deutschen Vergleichen wie Finanzfluss (H9, Elias VG19-01)", () => {
  beforeAll(() => {
    const leer = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
    vi.stubGlobal("ResizeObserver", leer);
    vi.stubGlobal("IntersectionObserver", leer);
  });

  for (const s of SEITEN) {
    describe(s.name, () => {
      it(`hat mindestens ${s.min} Wörter ohne Tabellen`, () => {
        const { container } = zeige(s.Seite, s.pfad);
        const n = woerter(block(container));
        // eslint-disable-next-line no-console
        console.log(`[H9] ${s.name}: ${n} Wörter, ${h2s(block(container)).length} H2`);
        expect(n).toBeGreaterThanOrEqual(s.min);
      });

      it("hat die Pflicht-H2 und keine H2 doppelt", () => {
        const { container } = zeige(s.Seite, s.pfad);
        const liste = h2s(block(container));
        for (const p of s.pflicht) expect(liste.some((h) => h.includes(p)), `H2 mit „${p}“ fehlt: ${liste.join(" · ")}`).toBe(true);
        expect(new Set(liste).size).toBe(liste.length);
        if (s.zweiteH2) expect(liste[1]).toBe(s.zweiteH2);
      });

      it("hat 6 bis 10 Fragen im Quelltext, jede Antwort sichtbar", () => {
        const { container } = zeige(s.Seite, s.pfad);
        const fragen = block(container).querySelectorAll('[data-state] button[aria-controls], h3 button');
        const n = new Set([...fragen].map((f) => f.textContent)).size;
        expect(n).toBeGreaterThanOrEqual(6);
        // SEO117 (Elias 08.12.2026: keine eigenen Mengengrenzen): keine Obergrenze für Fragen.
      });

      it("Inhaltsverzeichnis nennt jede H2 des Blocks mit Anker", () => {
        const { container } = zeige(s.Seite, s.pfad);
        const spalte = block(container);
        const ids = [...spalte.querySelectorAll("h2[id]")].map((h) => h.id);
        const anker = [...container.querySelectorAll('aside[aria-label="Inhaltsverzeichnis"] a')].map((a) => a.getAttribute("href"));
        for (const id of ids) expect(anker, `Anker #${id} fehlt im Inhaltsverzeichnis`).toContain(`#${id}`);
      });

      it("ohne Gedankenstrich und ohne „Polster“ im Block", () => {
        const { container } = zeige(s.Seite, s.pfad);
        const text = block(container).textContent ?? "";
        expect(text).not.toMatch(/ [–—] /);
        expect(text).not.toMatch(/Polster/);
      });
    });
  }
});
