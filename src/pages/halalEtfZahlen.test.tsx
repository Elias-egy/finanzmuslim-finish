import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import HalalEtf from "./blog/HalalEtf";
import { anker, etfListe, kaufbarBei, sparplanAnzahl } from "@/data/halalEtfListe";
import { depotAnzeige } from "@/data/anzeige/depot";
import { depotOhneZinsen } from "@/data/depotRatgeber";
import { TOP3_ZIEL } from "@/components/blog/bausteine2";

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

  // Prüfer Muster 3 (02.12.2026): neue Halal-Sätze S4, S5 gestrichen, keine grauen Platzhalter, Bilder mit Quelle und Stand,
  // Fragen in zwei kurzen Absätzen, Rechner vor der Liste und Werbung danach. Seit SEO99-13: Aufruf ohne Zeile „Öffnet …“, Ziel ist die
  // Top-3-Seite, darum kein Partnerlink und kein Werbe-Satz mehr im Beitrag.
  it("hält die Berichtigungen aus dem Prüfbericht Muster 3 fest", () => {
    const c = zeige();
    const text = c.textContent ?? "";
    expect(text).not.toContain("Wer das bei welchem ETF prüft, steht beim Eintrag.");
    expect(text).not.toContain("Das hängt davon ab, was er kauft.");
    expect(text).not.toContain("Bild folgt");
    for (const bild of c.querySelectorAll('[data-vorlage="bild-mit-unterzeile"]')) {
      expect(bild.querySelector("img")?.getAttribute("src")).toMatch(/^\/blog\/halal-etf\/.+\.jpg$/);
      expect(bild.querySelector("figcaption")?.textContent).toMatch(/^.+ auf (iShares|justETF), Stand Dezember 2026$/);
    }
    for (const frage of c.querySelectorAll('[data-vorlage="fragen-offen"] > div')) expect(frage.querySelectorAll("p").length).toBe(2);
    const ids = [...c.querySelectorAll("h2[id]")].map((h) => h.id);
    expect(ids.indexOf("rechner")).toBeLessThan(ids.indexOf("die-besten-halal-etfs"));
    const aufruf = c.querySelector('[data-vorlage="aufruf-block"]')!;
    expect(c.querySelector("h2#rechner")!.compareDocumentPosition(aufruf) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(aufruf.textContent).not.toContain("Öffnet unseren");
    expect(aufruf.querySelector("a")?.getAttribute("href")).toBe(TOP3_ZIEL);
    expect(c.querySelectorAll('[data-aufruf="eintrag-depot-vergleich"]').length).toBe(etfListe.length);
    expect(c.querySelectorAll('a[href^="/out/"]').length).toBe(0);
  });

  // Elias SEO99-11 (02.12.2026): Einträge wie Base44 („01. Base44“, „Best for“ in der TL;DR-Liste), Google-Kasten weit oben,
  // Werbeblock mit Halal-Bezug aus den Zahlen des Depot-Vergleichs, gleicher Zuschnitt aller Bilder.
  it("baut die Einträge und die Übersicht wie Base44 und hält die Zahlen im Werbeblock an den Daten", () => {
    const c = zeige();
    etfListe.forEach((e) => {
      const art = c.querySelector(`article#${anker(e)}`)!;
      const h3 = (art.querySelector("h3")!.textContent ?? "").replace(/\s+/g, " ").trim();
      // Überschrift nur Nummer und Kurzname, ohne Doppelpunkt und ohne „am besten für“.
      expect(h3).toBe(`${String(e.platz).padStart(2, "0")}. ${e.kurz ?? e.name}`);
      // Darunter eine eigene Zeile „Passt zu …“; ihr Kern ist das Datenfeld amBestenFuer (nur der Fall ändert sich).
      const zeile = art.querySelector('[data-zeile="passt-zu"]')!.textContent ?? "";
      expect(zeile, `Platz ${e.platz}`).toMatch(/^Passt zu/);
      expect(zeile.endsWith(e.amBestenFuer.split(" ").slice(-2).join(" ")), `Platz ${e.platz}: ${zeile}`).toBe(true);
    });
    // Übersicht oben: je ETF „Kurzname, passt zu …“ in der Reihenfolge der Plätze.
    const kurz = [...c.querySelectorAll('[data-liste="kurz-ueberblick"] li')].map((li) => li.textContent ?? "");
    expect(kurz.length).toBe(etfListe.length);
    kurz.forEach((t, i) => expect(t.startsWith(`${etfListe[i].kurz ?? etfListe[i].name}, passt zu`), t).toBe(true));
    // Google-Kasten im Abschnitt der Überblick-Tabelle, vor dem Rechner.
    const google = c.querySelector('a[href*="google.com/preferences/source"]')!;
    expect(google.closest("section")!.querySelector("h2")!.id).toBe("halal-etf-liste");
    // Werbeblock: Oberzeile und Satz nennen die Zahlen aus dem Depot-Vergleich.
    const aufruf = c.querySelector('[data-vorlage="aufruf-block"]')!.textContent ?? "";
    expect(aufruf).toContain(`Top 3 aus ${depotAnzeige.length} Depots für Muslime`);
    expect(aufruf).toContain("Die besten Depots für deine Halal ETFs");
    expect(aufruf).toContain(`${depotOhneZinsen} der ${depotAnzeige.length} Depots kannst du ohne Zinsen nutzen.`);
    expect(aufruf).toContain("Zeig mir die Top 3 Depots für Muslime");
    // Jeder ETF mit echtem, unverändertem Bild, alle im selben Zuschnitt 16:9 (Elias SEO99-13: „die Bilder müssen echte Screenshots
    // sein“). Ausnahme Platz 5 (IE000X9FTI22): Bild offen, bis der Hinweis zur Vertriebszulassung bei justETF geklärt ist.
    etfListe.forEach((e) => {
      const bild = c.querySelector(`article#${anker(e)} [data-vorlage="bild-mit-unterzeile"] img`);
      if (e.isin === "IE000X9FTI22") expect(bild, `Platz ${e.platz}`).toBeNull();
      else expect(bild, `Platz ${e.platz}`).not.toBeNull();
    });
    for (const img of c.querySelectorAll('[data-vorlage="bild-mit-unterzeile"] img')) {
      expect(img.getAttribute("width")).toBe("1280");
      expect(img.getAttribute("height")).toBe("720");
    }
  });
});
