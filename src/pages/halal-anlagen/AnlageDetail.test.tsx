import { cleanup, render } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import AnlageDetail from "./AnlageDetail";
import { halalAnlagen } from "@/data/halalAnlagen";
import { kursStand } from "@/lib/kurse";
import { PERSON_ID } from "@/components/Seo";
import { datumLang } from "@/components/vergleich/AutorZeile";
import { partnerLinks } from "@/data/partnerLinks";

/* SEO92, Plan 2026-11-30-seo89-anlagen-seiten-strategie.md Abschnitt 5 Schritt 5: Die Anlage-Seite auf Finanzfluss-Niveau.
   Die Tests rendern die echte Seite mit den echten Daten und prüfen, was ein Leser und ein Crawler sehen. */
describe("Anlage-Detailseite, Finanzfluss-Niveau (SEO92)", () => {
  beforeAll(() => {
    const leer = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
    vi.stubGlobal("ResizeObserver", leer);
    vi.stubGlobal("IntersectionObserver", leer);
    Element.prototype.scrollIntoView = vi.fn();
    // Recharts meldet in jsdom Größe 0; die Meldung ist hier ohne Belang.
    vi.spyOn(console, "warn").mockImplementation(() => {});
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    cleanup();
    document.head.querySelectorAll('script[type="application/ld+json"]').forEach((s) => s.remove());
  });

  const zeige = (slug: string) =>
    render(
      <MemoryRouter initialEntries={[`/halal-anlagen/${slug}`]}>
        <Routes>
          <Route path="/halal-anlagen/:slug" element={<AnlageDetail />} />
        </Routes>
      </MemoryRouter>,
    );

  const schema = () =>
    [...document.head.querySelectorAll('script[type="application/ld+json"]')].flatMap((s) => JSON.parse(s.textContent ?? "[]"));

  const WORLD = "ishares-msci-world-islamic";
  const SILBER = "wisdomtree-physical-silver";
  const COMGEST = "comgest-growth-europe-s-eur-acc";

  it("alle 30 Seiten rendern ohne Fehler und haben eine H1, einen Autor und ein Stand-Datum", () => {
    for (const a of halalAnlagen) {
      const { container, unmount } = zeige(a.slug);
      expect(container.querySelectorAll("h1").length, a.slug).toBe(1);
      expect(container.textContent, a.slug).toContain(`Aktualisiert am: ${datumLang(kursStand)}`);
      // SEO95 (Elias VG19-01): der Name ist der Link auf LinkedIn, das Wort „LinkedIn“ steht im Kopf nicht da.
      const autor = container.querySelector('a[href^="https://www.linkedin.com/in/"][rel~="author"]');
      expect(autor, a.slug).not.toBeNull();
      expect(autor?.textContent, a.slug).toBe("Elias El-Gendy");
      unmount();
    }
  });

  it("Kopf: WKN und Xetra-Kürzel stehen neben der ISIN, wo die Daten sie haben, sonst fehlen sie ganz", () => {
    const { container, unmount } = zeige(WORLD);
    const kopf = container.querySelector("section")!.textContent ?? "";
    expect(kopf).toContain("ISINIE00B27YCN58");
    expect(kopf).toContain("WKNA0NA46");
    expect(kopf).toContain("XetraIUSD");
    unmount();
    // Royal Mint: WKN seit SEO93 mit Beleg (justETF, Finanzfluss), kein Xetra-Kürzel belegt, das Kürzel kommt aus halalAnlagen.ts
    const rm = zeige("royal-mint-responsibly-sourced-physical-gold");
    const rmKopf = rm.container.querySelector("section")!.textContent ?? "";
    expect(rmKopf).toContain("WKNA279KU");
    expect(rmKopf).not.toContain("Xetra");
    expect(rmKopf).toContain("KürzelRM8U");
    rm.unmount();
    // Krypto: weder WKN noch Börsenkürzel im Kopf
    const btc = zeige("bitcoin");
    expect(btc.container.querySelector("section")!.textContent).not.toContain("WKN");
    btc.unmount();
  });

  it("Schema: WebPage mit dateModified und Elias als Autor (@id wie die Vergleiche), WKN als zweiter identifier", () => {
    zeige(WORLD);
    const knoten = schema();
    const seite = knoten.find((k) => k["@type"] === "WebPage");
    expect(seite.dateModified).toBe(kursStand.split(".").reverse().join("-"));
    expect(seite.author["@id"]).toBe(PERSON_ID);
    expect(seite.author["@type"]).toBe("Person");
    expect(seite.author.sameAs[0]).toContain("linkedin.com/in/");
    const produkt = knoten.find((k) => k["@type"] === "FinancialProduct");
    expect(produkt.identifier).toEqual([
      { "@type": "PropertyValue", propertyID: "ISIN", value: "IE00B27YCN58" },
      { "@type": "PropertyValue", propertyID: "WKN", value: "A0NA46" },
    ]);
  });

  it("Schema Royal Mint: seit SEO93 mit WKN A279KU als zweitem identifier", () => {
    zeige("royal-mint-responsibly-sourced-physical-gold");
    const produkt = schema().find((k) => k["@type"] === "FinancialProduct");
    expect(produkt.identifier).toContainEqual({ "@type": "PropertyValue", propertyID: "ISIN", value: "XS2115336336" });
    expect(produkt.identifier).toContainEqual({ "@type": "PropertyValue", propertyID: "WKN", value: "A279KU" });
  });

  it("Kaufen steht gleich nach Halal und vor den Basisinfos", () => {
    const { container } = zeige(WORLD);
    const ids = [...container.querySelectorAll("section[id]")].map((s) => s.id);
    expect(ids.indexOf("kaufen")).toBe(ids.indexOf("halal") + 1);
    expect(ids.indexOf("kaufen")).toBeLessThan(ids.indexOf("basisinfos"));
  });

  it("Kauf-Tabelle: Partner mit Knopf zuerst, jeder Partnerlink ist ein aktiver Link aus partnerLinks.ts, rote Anbieter ohne Knopf", () => {
    const { container } = zeige(WORLD);
    const tabelle = container.querySelector('[data-testid="kauf-tabelle"]')!;
    const zeilen = [...tabelle.querySelectorAll("tbody tr")];
    expect(zeilen.length).toBeGreaterThan(20);
    const knoepfe = [...tabelle.querySelectorAll('a[href^="/out/"]')];
    expect(knoepfe.length).toBeGreaterThan(5);
    const aktiv = new Set(partnerLinks.filter((p) => p.aktiv).map((p) => p.kurzname));
    for (const k of knoepfe) {
      expect(k.textContent).toBe("Depot eröffnen*");
      expect(k.getAttribute("rel")).toBe("sponsored nofollow");
      expect(aktiv.has(k.getAttribute("href")!.replace("/out/", "")), k.getAttribute("href")!).toBe(true);
    }
    // Reihenfolge: erst alle Zeilen mit Knopf, dann der Rest
    const mitKnopf = zeilen.map((z) => !!z.querySelector('a[href^="/out/"]'));
    expect(mitKnopf.indexOf(false)).toBe(knoepfe.length);
    expect(mitKnopf.slice(knoepfe.length).some(Boolean)).toBe(false);
    // Rote Anbieter: „nicht erfüllt“, kein Knopf, der Satz aus den Vergleichen
    const rote = zeilen.filter((z) => z.textContent?.includes("nicht erfüllt"));
    expect(rote.length).toBeGreaterThan(0);
    for (const z of rote) {
      expect(z.querySelector("a[href^='/out/']")).toBeNull();
      expect(z.textContent).toContain("kein Link, wir empfehlen das nicht");
    }
    // Spalten und Fußnote
    expect(tabelle.textContent).toContain("Kauf pro Order");
    expect(tabelle.textContent).toContain("Sparplan pro Ausführung");
    expect(container.textContent).toContain("* Werbung/Partnerlink");
  });

  it("Kauf-Tabelle: bei Gold und Silber ohne Sparplan-Spalte, bei Fonds ohne Börse (Comgest) nur Zinsen und Knopf", () => {
    const silber = zeige(SILBER);
    const tS = silber.container.querySelector('[data-testid="kauf-tabelle"]')!;
    expect(tS.textContent).toContain("Kauf pro Order");
    expect(tS.textContent).not.toContain("Sparplan pro Ausführung");
    expect(silber.container.textContent).not.toContain("Haken: Ein Portal");
    silber.unmount();
    const comgest = zeige(COMGEST);
    const tC = comgest.container.querySelector('[data-testid="kauf-tabelle"]')!;
    expect(tC.textContent).not.toContain("Kauf pro Order");
    expect(tC.textContent).not.toContain("Sparplan pro Ausführung");
    expect(tC.textContent).toContain("Ohne Zinsen nutzbar");
    expect(tC.querySelectorAll('a[href^="/out/"]').length).toBeGreaterThan(0);
  });

  it("Seiten ohne Kaufdaten (Platin, Krypto) haben keine Kauf-Tabelle und stürzen nicht ab", () => {
    for (const slug of ["wisdomtree-physical-platinum", "bitcoin"]) {
      const { container, unmount } = zeige(slug);
      expect(container.querySelector('[data-testid="kauf-tabelle"]'), slug).toBeNull();
      unmount();
    }
  });

  it("Wertentwicklung: Tabelle mit 1, 3 und 5 Jahren und Euro aus 1.000 €", () => {
    const { container } = zeige(WORLD);
    const w = container.querySelector('[data-testid="wertentwicklung"]')!;
    const zeilen = [...w.querySelectorAll("tbody tr")].map((z) => z.textContent);
    expect(zeilen).toHaveLength(3);
    expect(zeilen[0]).toMatch(/^1 Jahr/);
    expect(zeilen[1]).toMatch(/^3 Jahre/);
    expect(zeilen[2]).toMatch(/^5 Jahre/);
    expect(w.textContent).toContain("Aus 1.000 € wurden");
  });

  it("Rechner-Links: Zakat Rechner bei jeder Anlage, Bereinigungsrechner nur bei Aktien und Sukuk, je ein Satz", () => {
    const a = zeige(WORLD);
    expect(a.container.querySelector('a[href="/bereinigungsrechner"]')).not.toBeNull();
    expect(a.container.querySelector('a[href="/zakat-rechner"]')).not.toBeNull();
    a.unmount();
    const gold = zeige(SILBER);
    expect(gold.container.querySelector('a[href="/bereinigungsrechner"]')).toBeNull();
    expect(gold.container.querySelector('a[href="/zakat-rechner"]')).not.toBeNull();
  });

  it("FAQ: Ausschüttung, Fondsvolumen und Sparplan stehen sichtbar und gleichlautend im FAQPage-Schema", () => {
    const { container } = zeige(WORLD);
    const faq = schema().find((k) => k["@type"] === "FAQPage").mainEntity as { name: string; acceptedAnswer: { text: string } }[];
    const fragen = faq.map((f) => f.name);
    expect(fragen).toContain("Schüttet iShares MSCI World Islamic aus?");
    expect(fragen).toContain("Wie hoch ist das Fondsvolumen von iShares MSCI World Islamic?");
    expect(fragen).toContain("Wo gibt es einen Sparplan auf iShares MSCI World Islamic?");
    expect(fragen).toContain("Welche ISIN und WKN hat iShares MSCI World Islamic?");
    const antwort = (frage: string) => faq.find((f) => f.name === frage)!.acceptedAnswer.text;
    expect(antwort("Schüttet iShares MSCI World Islamic aus?")).toBe("Ja, ausschüttend, halbjährlich. Gewinne werden dir aufs Konto ausgezahlt.");
    expect(antwort("Wie hoch ist das Fondsvolumen von iShares MSCI World Islamic?")).toBe("Das Fondsvolumen beträgt 1.577 Mio. € (justETF, 30.10.2026).");
    expect(antwort("Wo gibt es einen Sparplan auf iShares MSCI World Islamic?")).toContain("DKB, Santander");
    expect(antwort("Welche ISIN und WKN hat iShares MSCI World Islamic?")).toBe("Die ISIN lautet IE00B27YCN58, die WKN A0NA46.");
    for (const f of faq) expect(container.textContent).toContain(f.acceptedAnswer.text);
  });

  it("FAQ: thesaurierende Anlage sagt Nein, Krypto bekommt keine der drei neuen Fragen", () => {
    const silber = zeige(SILBER);
    const faq = schema().find((k) => k["@type"] === "FAQPage").mainEntity as { name: string; acceptedAnswer: { text: string } }[];
    expect(faq.find((f) => f.name.startsWith("Schüttet"))!.acceptedAnswer.text).toBe(
      "Nein, thesaurierend. Gewinne bleiben im Fonds und werden wieder angelegt.",
    );
    silber.unmount();
    document.head.querySelectorAll('script[type="application/ld+json"]').forEach((s) => s.remove());
    zeige("bitcoin");
    const q = (schema().find((k) => k["@type"] === "FAQPage").mainEntity as { name: string }[]).map((f) => f.name);
    expect(q.some((n) => /Schüttet|Fondsvolumen|Sparplan/.test(n))).toBe(false);
  });

  it("keine Gedankenstriche und keine Doppelpunkte in den neuen Überschriften", () => {
    const { container } = zeige(WORLD);
    const text = container.textContent ?? "";
    expect(text).not.toMatch(/[—–]\s/);
    for (const h of container.querySelectorAll("h1, h2, h3")) expect(h.textContent, h.textContent ?? "").not.toContain(":");
  });
});
