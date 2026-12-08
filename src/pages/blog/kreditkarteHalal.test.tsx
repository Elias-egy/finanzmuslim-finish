import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import KreditkarteHalal, { DATEN_AUSSAGEN, META, TITEL, TITLE_TAG } from "../wissen/KreditkarteHalal";
import { selbsttestTitel } from "@/components/blog/bestenlisteBase44";
import { TOP3_ZIEL_KONTO } from "@/config/top3Ziel";
import { GIRO, MATCH_ZIEL_KONTO, NR_EINS, giroAnzahl } from "./bankDaten";

/** SEO107 Nacht, Bau-Helfer W3 (L28): Erklärer „Kreditkarte halal?“ im neuen Design, Art 3.4 nach 05-system.md, Konto-Bündel. */
const nb = (s: string | null | undefined) => (s ?? "").replace(/ /g, " ").replace(/\s+/g, " ").trim();
const folgt = (a: Element, b: Element) => Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);

describe("/blog/kreditkarte-halal", () => {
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
      <MemoryRouter initialEntries={["/blog/kreditkarte-halal"]}>
        <KreditkarteHalal />
      </MemoryRouter>,
    ).container;

  it("Kopf: Hauptwort vorn in Title, H1 und Meta, ein H1, Title unter 60, Meta 150 bis 160, Rubrik Girokonto, Jahr nur in der H1", () => {
    const c = zeige();
    expect(c.querySelectorAll("h1").length).toBe(1);
    expect(c.querySelector("h1")!.textContent).toBe(TITEL);
    for (const t of [TITEL, TITLE_TAG, META]) expect(t.startsWith("Kreditkarte halal?"), t).toBe(true);
    expect(TITLE_TAG.length).toBeLessThan(60);
    expect(TITLE_TAG).not.toMatch(/2026/);
    expect(TITEL).toMatch(/2026/);
    expect(document.title).toBe(TITLE_TAG);
    expect(META.length).toBeGreaterThanOrEqual(150);
    expect(META.length).toBeLessThanOrEqual(160);
    expect(c.querySelector('nav[aria-label="Brotkrumen"]')!.textContent).toBe(`Blog / Girokonto / ${TITEL}`);
    expect(c.querySelector('[data-vorlage="autorzeile"]')!.textContent).toMatch(/Elias El-Gendy.*Veröffentlicht 05\.09\.2026.*Aktualisiert 08\.12\.2026/);
  });

  it("Antwort zuerst: Hauptwort vorn, Name und Zahl aus den Daten, unter 300 Zeichen, ohne Link", () => {
    const c = zeige();
    const p = c.querySelector("[data-antwort-zuerst]")!;
    const t = nb(p.textContent);
    expect(c.querySelector('[data-vorlage="beitragstext"] p')).toBe(p);
    expect(t.startsWith("Kreditkarte halal?")).toBe(true);
    expect(t.length).toBeLessThan(300);
    // SEO112 (Elias): kein Anbieter im ersten Satz
    expect(t).not.toContain(NR_EINS.name);
    expect(t).toMatch(/0 €/);
    expect(p.querySelector("a")).toBeNull();
  });

  it("Daten: jede fest geschriebene Aussage wird von den Daten getragen", () => {
    for (const [k, v] of Object.entries(DATEN_AUSSAGEN)) expect(v, k).toBe(true);
  });

  it("jede H2 eine Frage oder „Kurz gesagt“; die Frage der Zeile steht wörtlich; Absätze höchstens 240 Zeichen; keine Gedankenstriche", () => {
    const c = zeige();
    const text = c.querySelector('[data-vorlage="beitragstext"]')!;
    const h2 = [...text.querySelectorAll("h2")].map((h) => h.textContent ?? "");
    for (const t of h2) expect(t === "Kurz gesagt" || t.startsWith("Häufige Fragen") || t === "Quellen" || t.endsWith("?"), t).toBe(true);
    expect(h2).toContain("Brauche ich als Muslim eine Kreditkarte, oder reicht eine Debitkarte?");
    expect(h2).toContain("Ist eine Kreditkarte haram?");
    for (const p of text.querySelectorAll("p")) {
      if (p.closest("aside")) continue;
      expect(nb(p.textContent).length, nb(p.textContent)).toBeLessThanOrEqual(240);
    }
    expect(nb(text.textContent)).not.toMatch(/[–—]|Beleg|belegt|bestätigt|du solltest|Werbung|einfach erklärt|islamische Bank/i);
  });

  it("drei Aufrufe mit den Konto-Zielen in der Ordnung Top 3, Selbsttest, Platz 1; Karte rechts und Schluss zur Nr. 1; ein PartnerHinweis", () => {
    const c = zeige();
    const text = c.querySelector('[data-vorlage="beitragstext"]')!;
    const bloecke = [...text.querySelectorAll('[data-vorlage="aufruf-block"]')];
    expect(bloecke.map((b) => b.getAttribute("data-form"))).toEqual(["top3", "match", "eins"]);
    expect(nb(bloecke[0].textContent)).toContain(`Meine Top 3 Konten für Muslime aus ${giroAnzahl}`);
    expect(bloecke[0].querySelector("a")!.getAttribute("href")).toBe(TOP3_ZIEL_KONTO);
    expect(nb(bloecke[1].textContent)).toContain(selbsttestTitel("konto", giroAnzahl));
    expect(bloecke[1].querySelector("a")!.getAttribute("href")).toBe(MATCH_ZIEL_KONTO);
    expect(nb(bloecke[2].textContent)).toContain(`Platz 1 von ${giroAnzahl} Konten: ${NR_EINS.name}`);
    expect(bloecke[2].querySelector("a")!.getAttribute("href")).toBe(NR_EINS.link);
    expect(bloecke[2].querySelector("a")!.getAttribute("rel")).toBe("sponsored nofollow");
    for (let i = 0; i < 2; i++) {
      const zwischen = [...text.querySelectorAll("h2")].filter((h) => folgt(bloecke[i], h) && folgt(h, bloecke[i + 1]));
      expect(zwischen.length, `zwischen Block ${i + 1} und ${i + 2}`).toBeGreaterThan(0);
    }
    expect([...text.querySelectorAll('aside, [data-vorlage="aufruf-satz"]')].filter((x) => folgt(bloecke[2], x))).toEqual([]);
    for (const a of c.querySelectorAll('[data-vorlage="aufruf-block"] a, [data-vorlage="aufruf-rechts"] a, [data-vorlage="schluss-aufruf"] a')) {
      expect((a.textContent ?? "").trim().split(/\s+/).length).toBeLessThanOrEqual(4);
    }
    for (const k of [c.querySelector('[data-vorlage="aufruf-rechts"] a')!, c.querySelector('[data-vorlage="schluss-aufruf"] a')!]) {
      expect(k.textContent).toBe("Ich möchte starten");
      expect(k.getAttribute("href")).toBe(NR_EINS.link);
    }
    for (const sel of ['[data-vorlage="schluss-aufruf"]', '[data-vorlage="aufruf-rechts"]']) expect(nb(c.querySelector(sel)!.textContent), sel).toMatch(/Keine\ Zinsen,\ kein\ Dispo,\ für\ jeden\ kostenlos:\ mein\ Platz\ 1\ unter \d+ Girokonten/);
    expect(nb(c.textContent)).not.toContain("laut Anbieter");
    expect(c.querySelectorAll('[data-vorlage="partner-hinweis"]').length).toBe(1);
    for (const a of c.querySelectorAll('a[href^="/out/"]')) expect(a.getAttribute("rel")).toBe("sponsored nofollow");
    for (const img of c.querySelectorAll("img")) {
      const deko = img.getAttribute("aria-hidden") === "true" || img.closest("[aria-hidden='true']");
      if (!deko) expect((img.getAttribute("alt") ?? "").length, img.outerHTML.slice(0, 100)).toBeGreaterThan(5);
    }
  });

  it("Links: Money Page im ersten Drittel, Geschwister, keine Seite der Depot-Bündel", () => {
    const c = zeige();
    const text = c.querySelector('[data-vorlage="beitragstext"]')!;
    const hrefs = [...text.querySelectorAll("a")].map((a) => a.getAttribute("href"));
    expect(hrefs.indexOf(GIRO)).toBeGreaterThanOrEqual(0);
    expect(hrefs.indexOf(GIRO)).toBeLessThanOrEqual(1);
    for (const h of ["/blog/girokonto-ohne-zinsen", "/blog/dispo-und-schulden", "/blog/zinsen-im-islam", "/blog/ratenzahlung-haram"]) expect(hrefs, h).toContain(h);
  });

  it("Tabellen: Debit gegen Kredit, zwei Meinungen, Grenzen, fünf Konten aus den Daten", () => {
    const c = zeige();
    const tabellen = [...c.querySelectorAll("table")];
    const koepfe = tabellen.map((t) => [...t.querySelectorAll("thead th")].map((h) => nb(h.textContent)));
    expect(koepfe[0]).toEqual(["Frage", "Debitkarte", "Kreditkarte"]);
    expect(koepfe[1]).toEqual(["Frage", "Erste Meinung: haram", "Zweite Meinung: bei echter Dringlichkeit"]);
    expect(koepfe[2]).toEqual(["Fall", "Einordnung", "Grund"]);
    expect(koepfe[3]).toEqual(["Konto", "Debitkarte", "Girocard", "Kontoführung"]);
    expect([...tabellen[3].querySelectorAll("th, td")].filter((x) => /Platz|\bvon \d+$/.test(nb(x.textContent)))).toEqual([]);
    expect(tabellen[3].closest("figure")!.textContent).toContain("Stand 06.12.2026");
    expect(tabellen[3].querySelectorAll("tbody tr").length).toBe(5);
    expect(nb(tabellen[3].querySelector("tbody tr")!.textContent)).toContain(NR_EINS.name);
  });

  it("FAQ-Schema, Brotkrumen und BlogPosting stehen im JSON-LD, acht Fragen", () => {
    zeige();
    const knoten = [...document.head.querySelectorAll('script[type="application/ld+json"]')]
      .flatMap((s) => [JSON.parse(s.textContent ?? "null")].flat())
      .flatMap((x) => (x && x["@graph"] ? x["@graph"] : [x]));
    const typen = knoten.map((n: { "@type": string }) => n["@type"]);
    for (const t of ["BlogPosting", "FAQPage", "BreadcrumbList", "Person", "Organization"]) expect(typen).toContain(t);
    expect(knoten.find((n: { "@type": string }) => n["@type"] === "FAQPage").mainEntity.length).toBe(8);
  });
});
