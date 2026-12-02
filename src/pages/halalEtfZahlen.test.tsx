import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import HalalEtf from "./blog/HalalEtf";
import { anker, etfListe, kaufbarBei, sparplanAnzahl } from "@/data/halalEtfListe";

// SEO81 (25.11.2026): Fließtext und Tabelle von /blog/halal-etf nannten verschiedene Depotzahlen (Text 27, Tabelle 34).
// Der Text rechnet jetzt aus denselben Quellen wie Karte und Tabelle; dieser Test hält das fest.
describe("/blog/halal-etf: Zahlen in Text und Tabelle gleich", () => {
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
      <MemoryRouter initialEntries={["/blog/halal-etf"]}>
        <HalalEtf />
      </MemoryRouter>,
    ).container;

  /** Zahl aus „Kaufbar bei N Depots“ im Eintrag, je ETF-Zeile (SEO99: die Spalte „Depots“ der Tabelle ist in den Eintrag gewandert). */
  const eintragsZahlen = (c: HTMLElement) =>
    etfListe.map((e) => {
      const text = c.querySelector(`article#${anker(e)}`)!.textContent ?? "";
      const m = /Kaufbar bei (\d+) Depots/.exec(text);
      expect(m, `Platz ${e.platz}: „Kaufbar bei N Depots“ fehlt im Eintrag`).not.toBeNull();
      return Number(m![1]);
    });

  it("die Tabelle nennt alle ETFs, jeder Eintrag zeigt die berechnete Zahl", () => {
    const c = zeige();
    const zeilen = c.querySelector("table")!.querySelectorAll("tbody tr");
    expect(zeilen.length).toBe(etfListe.length);
    expect(eintragsZahlen(c)).toEqual(etfListe.map((e) => kaufbarBei(e.isin).length));
  });

  it("jeder Eintrag nennt im Text dieselbe Kaufbar-Zahl wie die Berechnung", () => {
    const c = zeige();
    const zahlen = eintragsZahlen(c);
    etfListe.forEach((e, i) => {
      const text = c.querySelector(`article#${anker(e)}`)!.textContent ?? "";
      const treffer = [...text.matchAll(/(?:kannst du ihn bei|kaufbar bei) (\d+)/gi)].map((m) => Number(m[1]));
      expect(treffer.length, `Platz ${e.platz}`).toBeGreaterThan(0);
      for (const zahl of treffer) expect(zahl, `Platz ${e.platz}`).toBe(zahlen[i]);
    });
  });

  it("„Das Wichtigste“ nennt die Zahl von Platz 1 aus der Berechnung", () => {
    const c = zeige();
    const wichtig = c.querySelector("section#das-wichtigste, #das-wichtigste")!.closest("section")!.textContent ?? "";
    const m = /bei (\d+) Depots zu haben/.exec(wichtig);
    expect(m, "Satz mit Depotzahl fehlt in „Das Wichtigste“").not.toBeNull();
    expect(Number(m![1])).toBe(kaufbarBei(etfListe[0].isin).length);
    expect(Number(m![1])).toBe(eintragsZahlen(c)[0]);
  });

  it("jede Sparplan-Zahl im Text ist die berechnete", () => {
    const c = zeige();
    const alles = c.textContent ?? "";
    const erlaubt = new Set(etfListe.map((e) => sparplanAnzahl(e)));
    for (const m of alles.matchAll(/Sparplan (?:darauf )?(?:bieten|bei) (\d+) Depots|bei (\d+) Depots als Sparplan/g)) {
      expect(erlaubt.has(Number(m[1] ?? m[2]))).toBe(true);
    }
    const eins = c.querySelector(`article#${anker(etfListe[0])}`)!.textContent ?? "";
    expect(eins).toContain(`Einen Sparplan darauf bieten ${sparplanAnzahl(etfListe[0])} Depots`);
    // Aussage „so viele wie bei keinem anderen ETF“ stimmt nur, solange Platz 1 vorn liegt.
    expect(sparplanAnzahl(etfListe[0])).toBe(Math.max(...etfListe.map((e) => sparplanAnzahl(e))));
    expect(kaufbarBei(etfListe[0].isin).length).toBe(Math.max(...etfListe.map((e) => kaufbarBei(e.isin).length)));
  });

  it("kein Platzhalter bleibt im sichtbaren Text stehen", () => {
    const c = zeige();
    expect(c.textContent).not.toMatch(/\{(?:kaufbar|sparplan)\}/);
  });

  it("das Video steht im Abschnitt „Was ein Halal ETF ist“, nicht bei Platz 1 und nicht an einer Tabelle", () => {
    const c = zeige();
    const video = c.querySelector("figure button[aria-label^='Video abspielen']")!.closest("figure")!;
    // SEO99: das Video gehört zur Halal-Prüfung und steht dort, nicht mehr bei etwa 30 % des Textes.
    expect(video.closest("section")!.querySelector("h2")!.id).toBe("was-ist-ein-halal-etf");
    expect(c.querySelector(`article#${anker(etfListe[0])}`)!.contains(video)).toBe(false);
    // Nicht direkt unter oder über einer Tabelle.
    expect(video.previousElementSibling?.tagName).not.toBe("TABLE");
    expect(video.nextElementSibling?.tagName).not.toBe("TABLE");
    // Klick-Vorschau bleibt: noch kein iframe.
    expect(c.querySelector("iframe")).toBeNull();
  });

  it("das Schema enthält einen VideoObject-Knoten mit echten Werten", () => {
    zeige();
    const knoten = [...document.head.querySelectorAll('script[type="application/ld+json"]')]
      .flatMap((s) => {
        const j = JSON.parse(s.textContent ?? "[]");
        return (Array.isArray(j) ? j : [j]).flatMap((k) => k["@graph"] ?? [k]);
      })
      .find((k) => k["@type"] === "VideoObject");
    expect(knoten).toBeTruthy();
    for (const f of ["name", "description", "thumbnailUrl", "uploadDate", "embedUrl", "contentUrl"]) expect(knoten[f]).toBeTruthy();
    expect(knoten.uploadDate).toMatch(/^2026-05-19T/);
    expect(knoten.embedUrl).toBe("https://www.youtube.com/embed/uO0ZnlaFolw");
  });

  // Prüfer Muster 3 (02.12.2026): neue Halal-Sätze S4, S5 gestrichen, keine grauen Platzhalter, Bilder mit Quelle und Datum,
  // Fragen in zwei kurzen Absätzen, Rechner vor der Liste und Werbung danach, Werbe-Satz im Fuß.
  it("hält die Berichtigungen aus dem Prüfbericht Muster 3 fest", () => {
    const c = zeige();
    const text = c.textContent ?? "";
    expect(text).not.toContain("Wer das bei welchem ETF prüft, steht beim Eintrag.");
    expect(text).not.toContain("Das hängt davon ab, was er kauft.");
    expect(text).not.toContain("Bild folgt");
    for (const bild of c.querySelectorAll('[data-vorlage="bild-mit-unterzeile"]')) {
      expect(bild.querySelector("img")?.getAttribute("src")).toMatch(/^\/blog\/halal-etf\/.+\.jpg$/);
      expect(bild.querySelector("figcaption")?.textContent).toMatch(/Produktseite bei .+, aufgenommen am 02\.12\.2026\./);
    }
    for (const frage of c.querySelectorAll('[data-vorlage="fragen-offen"] > div')) expect(frage.querySelectorAll("p").length).toBe(2);
    const ids = [...c.querySelectorAll("h2[id]")].map((h) => h.id);
    expect(ids.indexOf("rechner")).toBeLessThan(ids.indexOf("die-besten-halal-etfs"));
    const aufruf = c.querySelector('[data-vorlage="aufruf-block"]')!;
    expect(c.querySelector("h2#rechner")!.compareDocumentPosition(aufruf) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(aufruf.textContent).toContain("Öffnet unseren Depot-Vergleich.");
    expect(c.querySelectorAll('[data-aufruf="eintrag-depot-vergleich"]').length).toBe(etfListe.length);
    expect(text).toContain("* Werbung: Eröffnest du über meinen Link ein Depot, bekomme ich eine Provision, ohne Mehrkosten für dich.");
  });
});
