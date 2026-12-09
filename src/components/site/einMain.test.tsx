import { cleanup, render, waitFor } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import App from "@/App";
import Layout from "@/components/site/Layout";
import { MemoryRouter } from "react-router-dom";
import { alleRouten, nichtIndexiert, weiterleitungen } from "@/data/routen";
import { optinAdressen } from "@/data/optin";

/**
 * SEO118 Runde 10, Paket C1 (Bauliste bauliste-runde10.md Abschnitt 4): HTML erlaubt ein sichtbares <main> je Seite. Live hatten 96 von 97
 * Sitemap-Seiten zwei verschachtelte: Layout.tsx und der Rahmen der Seite. Jetzt bringt die Seite ihr main selbst mit, Layout setzt
 * nur dort eines, wo die Seite keins hat (Opt-in, Check). Die Prüfung rendert die echte App an jeder Sitemap-Adresse.
 */
describe("SEO118 R10 C1: genau ein main je Seite", () => {
  beforeAll(() => {
    const leer = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
    vi.stubGlobal("ResizeObserver", leer);
    vi.stubGlobal("IntersectionObserver", leer);
    window.scrollTo = vi.fn();
    Element.prototype.scrollIntoView = vi.fn();
  });
  afterEach(() => {
    cleanup();
    document.head.querySelectorAll('script[type="application/ld+json"]').forEach((s) => s.remove());
  });

  // Dazu die Seiten außerhalb der Sitemap, die als Datei ausgeliefert werden (noindex), ohne die Weiterleitungen, und die Fehlerseite.
  const umgeleitet = new Set(weiterleitungen.map((w) => w.von));
  const zusatz = ["/guide", "/gibt-es-nicht-r10", ...optinAdressen(), ...nichtIndexiert].filter((p) => !umgeleitet.has(p) && !p.includes(":") && !p.includes("*"));
  const pfade = [...new Set([...alleRouten().map((r) => r.pfad), ...zusatz])];

  it("Layout selbst setzt kein main um eine Seite ohne main (Standardrahmen)", () => {
    const { container } = render(
      <MemoryRouter initialEntries={["/irgendwas"]}>
        <Layout>
          <p>Inhalt</p>
        </Layout>
      </MemoryRouter>,
    );
    expect(container.querySelectorAll("main").length).toBe(0);
  });

  it("der Check zeigt auch in der Fragerunde genau ein main", async () => {
    window.history.pushState({}, "", "/check?schritt=fragen");
    const { container } = render(<App />);
    await waitFor(() => expect(container.querySelector('div.min-h-screen.bg-background[aria-hidden="true"]')).toBeNull(), { timeout: 15000 });
    await waitFor(() => expect(container.querySelector(".hc")).not.toBeNull(), { timeout: 15000 });
    expect(container.querySelectorAll("main").length).toBe(1);
  });

  it.each(pfade)("%s hat genau ein main", async (pfad) => {
    window.history.pushState({}, "", pfad);
    const { container } = render(<App />);
    // Erst wenn die Seite geladen ist (die lazy-Seite ersetzt den leeren Platzhalter von App.tsx), nicht schon am Rahmen zählen.
    await waitFor(() => expect(container.querySelector('div.min-h-screen.bg-background[aria-hidden="true"]')).toBeNull(), { timeout: 15000 });
    await waitFor(() => expect(container.querySelector("h1, h2, p")).not.toBeNull(), { timeout: 15000 });
    expect(container.querySelectorAll("main").length).toBe(1);
  }, 30000);
});
