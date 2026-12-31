import "@/test/landDaten";
import { readFileSync } from "node:fs";
import path from "node:path";
import { cleanup, render } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import StartNeu from "./StartNeu";
import Vergleiche from "./Vergleiche";
import UeberMich from "./UeberMich";
import VergleichDepot from "./VergleichDepot";
import VergleichGirokonto from "./VergleichGirokonto";
import VergleichGeschaeftskonto from "./VergleichGeschaeftskonto";
import VergleichEdelmetalle from "./VergleichEdelmetalle";
import VergleichKrypto from "./VergleichKrypto";
import VergleichSteuersoftware from "./VergleichSteuersoftware";
import VergleichScreener from "./VergleichScreener";
import { VergleichEtfSparplan } from "./VergleichAbgeleitet";
import { organizationJsonLd } from "@/components/Seo";
import { DIENST_META, DIENST_META_AT, VERGLEICHE_META, DIENST_SATZ, DIENST_SATZ_AT, DIENSTE } from "@/data/dienstleistung";

/*
 * SEO116 S1 bis S4 (Elias 08.12.2026, raw/2026-12-08-elias-seo116-08-semrush-tipps-dienstleistung-klar-dach.md; Vault data/seo/seo116/semrush-runde2.md,
 * Abschnitt Semrush-Tipps): Google und KI-Suchen sollen finanzmuslim als Dienstleister erkennen, ein Vergleichsportal für Muslime. Ein Definitionssatz, ein
 * Service-Knoten je Vergleich, hreflang de-DE und de-AT, Titel der AT-Seiten mit „Österreich“. Keine Bewertungen im Schema.
 */
const WURZEL = path.resolve(__dirname, "../..");

const SEITEN: [string, () => JSX.Element][] = [
  ["/vergleich/depot", VergleichDepot],
  ["/vergleich/girokonto", VergleichGirokonto],
  ["/vergleich/geschaeftskonto", VergleichGeschaeftskonto],
  ["/vergleich/edelmetalle", VergleichEdelmetalle],
  ["/vergleich/krypto", VergleichKrypto],
  ["/vergleich/etf-sparplan", VergleichEtfSparplan],
  ["/vergleich/steuersoftware", VergleichSteuersoftware],
  ["/vergleich/screening-apps", VergleichScreener],
];
const AT_SEITEN = SEITEN.filter(([p]) => ["/vergleich/depot", "/vergleich/girokonto", "/vergleich/edelmetalle", "/vergleich/krypto", "/vergleich/etf-sparplan"].includes(p));

describe("SEO116: finanzmuslim als Dienstleister (Vergleichsportal für Muslime)", () => {
  beforeAll(() => {
    const leer = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
    vi.stubGlobal("ResizeObserver", leer);
    vi.stubGlobal("IntersectionObserver", leer);
    window.scrollTo = vi.fn();
  });
  afterEach(() => {
    cleanup();
    document.head.querySelectorAll('script[type="application/ld+json"], link[rel="alternate"]').forEach((e) => e.remove());
  });

  const zeige = (pfad: string, Seite: () => JSX.Element) =>
    render(
      <MemoryRouter initialEntries={[pfad]}>
        <Routes>
          <Route path="*" element={<Seite />} />
        </Routes>
      </MemoryRouter>,
    );
  const meta = () => document.head.querySelector('meta[name="description"]')?.getAttribute("content") ?? "";
  const schema = () =>
    [...document.head.querySelectorAll('script[type="application/ld+json"]')].flatMap((s) => JSON.parse(s.textContent ?? "[]") as Record<string, any>[]);
  const hreflang = () =>
    [...document.head.querySelectorAll('link[rel="alternate"][hreflang]')].map((l) => `${l.getAttribute("hreflang")} ${l.getAttribute("href")}`);

  it("der Satz sagt Vergleichsportal für Muslime und nennt die Vergleiche, ohne Bewertung und ohne Verneinung über Elias", () => {
    for (const satz of [DIENST_SATZ, DIENST_SATZ_AT, DIENST_META, DIENST_META_AT]) {
      expect(satz.startsWith("finanzmuslim ist ein Vergleichsportal für Muslime")).toBe(true);
      expect(satz).toMatch(/Girokonten, Depots/);
      expect(satz).not.toMatch(/laut Anbieter|beste|Platz 1|unabhängig|Bankkonto|kein |nicht /i);
    }
    expect(DIENST_SATZ).toContain("Geschäftskonten");
    expect(DIENST_SATZ_AT).toContain("in Österreich");
    expect(DIENST_SATZ_AT).not.toContain("Geschäftskonten");
    expect(DIENST_META.length).toBeLessThanOrEqual(160);
    expect(DIENST_META_AT.length).toBeLessThanOrEqual(160);
  });

  it("Startseite: Title höchstens 60 Zeichen, Meta ist der Satz, unter der H1 steht der Satz nicht (Elias SEO117-02), die Unterzeile ist die der neuen Startseite (SN4g-13)", () => {
    const { container } = zeige("/", StartNeu);
    expect(document.title.length).toBeLessThanOrEqual(60);
    expect(document.title).toMatch(/Finanzvergleich/);
    expect(meta()).toBe(DIENST_META);
    const h1 = container.querySelector("h1")!;
    expect(h1.nextElementSibling?.textContent).not.toContain("Vergleichsportal");
    expect(h1.nextElementSibling?.textContent).toMatch(/^finanzmuslim vergleicht über \d+ Anbieter nach islamischen Kriterien, von Zinsen bis Kosten\.$/);
    expect(container.textContent).not.toContain("Finde in 3 Fragen");
    expect(container.textContent).not.toContain(DIENST_SATZ);
  });

  it("Organization-Schema der Startseite: description ist der Satz, areaServed Deutschland und Österreich, Katalog mit allen Vergleichen, keine Bewertung", () => {
    zeige("/", StartNeu);
    const org = schema().find((k) => k["@type"] === "Organization")!;
    expect(org.description).toBe(DIENST_SATZ);
    expect(org.areaServed.map((a: any) => a.name)).toEqual(["Deutschland", "Österreich"]);
    expect(org.hasOfferCatalog.itemListElement).toHaveLength(DIENSTE.length);
    for (const e of org.hasOfferCatalog.itemListElement) expect(e["@type"]).toBe("Service");
    expect(JSON.stringify(organizationJsonLd)).not.toMatch(/aggregateRating|Review|ratingValue/);
  });

  it("/vergleiche: der erste Absatz ist wie auf main (Elias SEO117-06: der Satz steht nicht blind auf der Seite), Meta ist eine eigene Übersicht, nicht die der Startseite (SEO117 S1), hreflang de-DE, de-AT und x-default", () => {
    const { container } = zeige("/vergleiche", Vergleiche);
    expect(container.querySelector("h1")?.nextElementSibling?.textContent).toMatch(/^Wir prüfen Anbieter nach Kriterien, die in normalen Vergleichen fehlen\./);
    expect(container.textContent).not.toContain(DIENST_SATZ);
    expect(meta()).toBe(VERGLEICHE_META);
    expect(meta()).not.toBe(DIENST_META);
    expect(VERGLEICHE_META.length).toBeLessThan(160);
    expect(hreflang()).toEqual([
      "de-DE https://finanzmuslim.com/vergleiche",
      "de-AT https://finanzmuslim.com/at/vergleiche",
      "x-default https://finanzmuslim.com/vergleiche",
    ]);
  });

  it("/at/vergleiche: erster Absatz wie auf main, Meta mit „in Österreich“, Titel mit Österreich, hreflang wie in Deutschland", () => {
    const { container } = zeige("/at/vergleiche", Vergleiche);
    expect(container.querySelector("h1")?.nextElementSibling?.textContent).toMatch(/^Wir prüfen Anbieter nach Kriterien, die in normalen Vergleichen fehlen\./);
    expect(container.textContent).not.toContain(DIENST_SATZ_AT);
    expect(meta()).toBe(DIENST_META_AT);
    expect(document.title).toContain("Österreich");
    expect(hreflang()).toContain("de-AT https://finanzmuslim.com/at/vergleiche");
    expect(hreflang()).toContain("de-DE https://finanzmuslim.com/vergleiche");
  });

  for (const [pfad, Seite] of SEITEN) {
    it(`${pfad}: ein Service-Knoten mit serviceType, Anbieter Organisation und areaServed Deutschland; kein aggregateRating`, () => {
      zeige(pfad, Seite);
      const knoten = schema().filter((k) => k["@type"] === "Service");
      expect(knoten).toHaveLength(1);
      const k = knoten[0];
      expect(k.serviceType).toBe(DIENSTE.find((d) => d.pfad === pfad)!.serviceType);
      expect(k.provider["@type"]).toBe("Organization");
      expect(k.provider["@id"]).toBe("https://finanzmuslim.com/#organization");
      expect(k.areaServed).toEqual({ "@type": "Country", name: "Deutschland" });
      expect(k.url).toBe(`https://finanzmuslim.com${pfad}`);
      expect(JSON.stringify(schema())).not.toMatch(/aggregateRating|ratingValue|"Review"/);
    });
  }

  for (const [pfad, Seite] of AT_SEITEN) {
    it(`/at${pfad}: Service-Knoten mit areaServed Österreich und Titel mit „Österreich“ unter 60 Zeichen`, () => {
      zeige(`/at${pfad}`, Seite);
      const k = schema().find((x) => x["@type"] === "Service")!;
      expect(k.areaServed).toEqual({ "@type": "Country", name: "Österreich" });
      expect(k.url).toBe(`https://finanzmuslim.com/at${pfad}`);
      expect(document.title, document.title).toContain("Österreich");
      expect(document.title.length).toBeLessThan(60);
      expect(hreflang()).toContain(`de-AT https://finanzmuslim.com/at${pfad}`);
      expect(hreflang()).toContain(`de-DE https://finanzmuslim.com${pfad}`);
    });
  }

  it("/ueber-mich: die Leistung steht sichtbar im Fließtext (Elias SEO117-06: nur dort, eingebettet), mit den Vergleichen und ohne Anzahl", () => {
    const { container } = zeige("/ueber-mich", UeberMich);
    const text = (container.textContent ?? "").replace(/\u00a0/g, " ").replace(/\s+/g, " ");
    expect(text).toContain("Ich vergleiche Girokonten, Depots, Geschäftskonten, Gold und Krypto-Börsen danach, ob du sie ohne Zinsen nutzen kannst");
    expect(text).toMatch(/Vergleichsportal für Muslime/);
    expect(text).not.toMatch(/\d+ (Anbieter|Depots|Girokonten) (verglichen|im Vergleich)/);
  });

  it("llms.txt beginnt mit dem Satz und nennt /at/vergleiche", () => {
    const text = readFileSync(path.join(WURZEL, "public/llms.txt"), "utf8").replace(/\n> /g, " ");
    expect(text).toContain(DIENST_SATZ);
    expect(text).toContain("](/at/vergleiche)");
  });
});
