import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import GeschaeftskontoFuerMuslime, { ANTWORT_ZUERST, DATEN_AUSSAGEN, META, TITEL, TITLE_TAG, graph } from "./GeschaeftskontoFuerMuslime";
import { pruefeBilderUndLinks, pruefeText } from "./musterPruefung";
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import { geschaeftskontoAnzeige } from "@/data/anzeige/geschaeftskonto";
import { selbsttestTitel } from "@/components/blog/bestenlisteBase44";

const ANZAHL = geschaeftskontoAnzeige.length;

/**
 * SEO107 Z07 (Bau-Helfer Z, 06.12.2026): Bestenliste nach 05-system.md 3.1 auf Base44Seite. Hauptwort „geschäftskonto eröffnen“ (8.100 Suchen, KD 46). Die Seite hat keine Route
 * (Empfehlung: keine eigene Route, siehe data/seo/nacht-2026-12-06/bau-z.md) und bleibt noindex.
 */
describe("/blog/geschaeftskonto-fuer-muslime (ohne Route)", () => {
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
  const zeige = () =>
    render(
      <MemoryRouter initialEntries={["/blog/geschaeftskonto-fuer-muslime"]}>
        <GeschaeftskontoFuerMuslime />
      </MemoryRouter>,
    ).container;

  it("Daten: jede fest geschriebene Aussage wird von den Daten getragen", () => {
    for (const [k, v] of Object.entries(DATEN_AUSSAGEN)) expect(v, k).toBe(true);
  });

  it("Title, H1 und erster Satz beginnen mit dem Hauptwort, Title unter 60, Meta 150 bis 160, eine H1, kein „Bestes“, noindex", () => {
    const c = zeige();
    for (const t of [TITLE_TAG, TITEL, ANTWORT_ZUERST]) expect(t.startsWith("Geschäftskonto eröffnen"), t).toBe(true);
    expect(TITLE_TAG.length).toBeLessThan(60);
    expect(document.title).toBe(TITLE_TAG);
    expect(META.length).toBeGreaterThanOrEqual(150);
    expect(META.length).toBeLessThanOrEqual(160);
    expect(c.querySelectorAll("h1").length).toBe(1);
    expect(c.querySelector("h1")!.textContent).toBe(TITEL);
    expect(c.textContent).not.toMatch(/Bestes Geschäftskonto|die besten Geschäftskonten|das beste Geschäftskonto/i);
    expect(document.querySelector('meta[name="robots"]')!.getAttribute("content")).toMatch(/noindex/);
    expect(c.querySelector('nav[aria-label="Brotkrumen"]')!.textContent).toBe(`Blog / Geschäftskonto / ${TITEL}`);
    expect(c.querySelector('[data-vorlage="autorzeile"]')!.textContent).toMatch(/Elias El-Gendy.*Veröffentlicht 25\.11\.2026.*Aktualisiert 06\.12\.2026/);
  });

  it("Antwort zuerst unter 300 Zeichen mit Name und Zahl, danach „Kurz gesagt“; Money Page im ersten Drittel", () => {
    const c = zeige();
    const text = c.querySelector('[data-vorlage="beitragstext"]')!;
    expect(text.querySelector("p")!.textContent).toBe(ANTWORT_ZUERST);
    expect(ANTWORT_ZUERST.length).toBeLessThan(300);
    expect(ANTWORT_ZUERST).toContain(`von ${ANZAHL} Konten`);
    expect(text.querySelector("h2")!.textContent).toBe("Kurz gesagt");
    const link = text.querySelector('a[href="/vergleich/geschaeftskonto"]')!;
    expect(link.textContent).toBe(ANKER_VERGLEICH["/vergleich/geschaeftskonto"]);
    const ganz = c.querySelector("main")!.textContent ?? "";
    expect(ganz.indexOf(link.textContent ?? "") / ganz.length).toBeLessThan(1 / 3);
  });

  it("die ki_frage ist H2 und erste FAQ, fünf Einträge als H3, Frage-H2", () => {
    const c = zeige();
    const h2 = [...c.querySelectorAll('[data-vorlage="beitragstext"] h2')].map((h) => h.textContent);
    expect(h2).toContain("Welches Geschäftskonto ist für Muslime geeignet?");
    expect(h2[0]).toBe("Kurz gesagt");
    expect(h2[h2.length - 1]).toBe("Häufige Fragen");
    expect(c.querySelectorAll('[data-vorlage="eintrag"]').length).toBe(5);
    const fragen = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].map((h) => h.textContent);
    expect(fragen[0]).toBe("Welches Geschäftskonto ist für Muslime geeignet?");
  });

  it("drei Blöcke top3, match, eins in dieser Ordnung, Top 3 zum Geschäftskonto-Freebie, Selbsttest zum Check, Platz 1 direkt zum Partner; danach kein Aufruf; ein Partnerhinweis", () => {
    const c = zeige();
    const text = c.querySelector('[data-vorlage="beitragstext"]')!;
    const bloecke = [...text.querySelectorAll('[data-vorlage="aufruf-block"]')];
    expect(bloecke.map((b) => b.getAttribute("data-form"))).toEqual(["top3", "match", "eins"]);
    expect(bloecke[0].textContent).toContain(`Meine Top 3 Geschäftskonten aus ${ANZAHL}`);
    expect(bloecke[0].querySelector("a")!.getAttribute("href")).toBe("/vorlagen/geschaeftskonto-vergleich");
    expect(bloecke[1].textContent).toContain(selbsttestTitel("konto", ANZAHL));
    expect(bloecke[1].querySelector("a")!.getAttribute("href")).toMatch(/^\/check\/geschaeftskonto\?quelle=blog/);
    expect(bloecke[2].querySelector("a")!.getAttribute("href")).toMatch(/^\/out\//);
    expect(bloecke[2].querySelector("a")!.getAttribute("rel")).toBe("sponsored nofollow");
    const folgt = (a: Element, b: Element) => Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
    for (let i = 0; i < 2; i++) expect([...text.querySelectorAll("h2")].some((h) => folgt(bloecke[i], h) && folgt(h, bloecke[i + 1])), `H2 zwischen Block ${i + 1} und ${i + 2}`).toBe(true);
    expect([...text.querySelectorAll('aside, [data-vorlage="aufruf-satz"]')].filter((x) => folgt(bloecke[2], x))).toEqual([]);
    for (const a of c.querySelectorAll('[data-vorlage="aufruf-block"] a, [data-vorlage="aufruf-rechts"] a, [data-vorlage="schluss-aufruf"] a')) expect((a.textContent ?? "").trim().split(/\s+/).length).toBeLessThanOrEqual(4);
    for (const k of [c.querySelector('[data-vorlage="aufruf-rechts"] a')!, c.querySelector('[data-vorlage="schluss-aufruf"] a')!]) {
      expect(k.textContent).toBe("Ich möchte starten");
      expect(k.getAttribute("href")).toBe(bloecke[2].querySelector("a")!.getAttribute("href"));
    }
    expect(c.querySelectorAll('[data-vorlage="partner-hinweis"]').length).toBe(1);
  });

  it("Bilder, Links und Text nach der Prüfliste; Geschwister", () => {
    const c = zeige();
    pruefeBilderUndLinks(c);
    pruefeText(c);
    const text = c.querySelector('[data-vorlage="beitragstext"]')!;
    for (const href of ["/vergleich/geschaeftskonto", "/blog/zinsen-im-islam", "/blog/girokonto-ohne-zinsen"]) expect(text.querySelector(`a[href="${href}"]`), href).not.toBeNull();
    expect(c.querySelector('[data-vorlage="google-quelle-ruhig"]')).toBeNull();
    expect(c.querySelector("aside[aria-labelledby='ueber-den-autor']")).toBeNull();
  });

  it("Schema: BlogPosting, ItemList mit fünf, FAQPage mit der ki_frage zuerst, BreadcrumbList mit Rubrik (noindex, darum aus graph() gelesen)", () => {
    const knoten = graph()["@graph"] as Array<Record<string, any>>;
    expect(knoten.some((k) => k["@type"] === "BlogPosting" && k.headline === TITEL)).toBe(true);
    expect(knoten.find((k) => k["@type"] === "ItemList")!.numberOfItems).toBe(5);
    expect(knoten.find((k) => k["@type"] === "FAQPage")!.mainEntity[0].name).toBe("Welches Geschäftskonto ist für Muslime geeignet?");
    expect(knoten.find((k) => k["@type"] === "BreadcrumbList")!.itemListElement.map((e: { name: string }) => e.name)).toEqual(["Start", "Finanzmuslim Blog", "Geschäftskonto", TITEL]);
  });
});
