import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import ScalableVsTradeRepublic, { DATEN_AUSSAGEN, META, scalableVorn, TITEL } from "./ScalableVsTradeRepublic";

/**
 * SEO86: Die Paarseite sagt „Scalable Capital liegt vorn“ im ersten Satz. Das stimmt nur, solange die Daten des Depot-Vergleichs es
 * tragen (mehr Halal-ETFs und mindestens gleich viele Sukuk). Kippt das, muss der Text neu gedacht werden, nicht still stehen bleiben.
 */
describe("/blog/scalable-capital-vs-trade-republic", () => {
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
      <MemoryRouter initialEntries={["/blog/scalable-capital-vs-trade-republic"]}>
        <ScalableVsTradeRepublic />
      </MemoryRouter>,
    ).container;

  it("die Daten tragen den Sieger im ersten Satz", () => {
    expect(scalableVorn).toBe(true);
  });

  // Prüfbericht Muster 1 (02.12.2026): fest geschriebene Sätze stimmen nur, solange die Daten sie tragen.
  it("die Daten tragen die fest geschriebenen Sätze (günstigste Order, nur einer fehlt, gleiche App-Noten, nur Trade Republic wöchentlich)", () => {
    expect(DATEN_AUSSAGEN).toEqual({
      sbOrderAmGuenstigsten: true,
      sbFehltEiner: true,
      appsGleich: true,
      nurTrWoechentlich: true,
      alleOhneZinsen: true,
      nurScAlleSukuk: true,
      scSbGleicherRhythmus: true,
      sbSieger: true,
    });
  });

  it("der Abstand der Order steht aus den Daten gerechnet, nie als feste Zahl", () => {
    const text = zeige().textContent ?? "";
    expect(text).not.toMatch(/5 Cent weniger je Order/);
    expect(text).toMatch(/Mit 0,95 € zahlst du 4 Cent weniger als bei Scalable Capital und 5 Cent weniger als bei Trade Republic/);
    expect(text).toMatch(/dazwischen liegt ein Cent je Order/);
  });

  // SEO99-11: je Anbieter das Foto seiner Startseite (Elias' drei Fotos), alle im selben Zuschnitt, mit Alt-Text und gleicher Unterzeile.
  it("die drei im Überblick: je H3, Foto der Startseite mit Alt-Text und Unterzeile, kein Platzhalter, kein altes Bild", () => {
    const c = zeige();
    expect(c.textContent ?? "").not.toMatch(/Bild folgt|Bild aus meiner App/);
    const abschnitt = c.querySelector("#die-drei")!.closest("section")!;
    const h3 = [...abschnitt.querySelectorAll("h3")].map((h) => h.textContent ?? "");
    expect(h3).toEqual(["Scalable Capital für viele Halal ETFs und alle Sukuk", "Trade Republic für den Sparplan jede Woche", "S Broker mit fast allen Halal ETFs"]);
    const bilder = [...abschnitt.querySelectorAll("figure img")];
    expect(bilder.map((b) => b.getAttribute("src"))).toEqual([
      "/blog/versus/scalable-capital-startseite.jpg",
      "/blog/versus/trade-republic-startseite.jpg",
      "/blog/versus/s-broker-startseite.jpg",
    ]);
    for (const b of bilder) {
      expect(b.getAttribute("alt")?.length).toBeGreaterThan(20);
      expect(`${b.getAttribute("width")}x${b.getAttribute("height")}`).toBe("1600x816");
    }
    expect([...abschnitt.querySelectorAll("figcaption")].map((f) => f.textContent)).toEqual([
      "Startseite von Scalable Capital, Stand Dezember 2026",
      "Startseite von Trade Republic, Stand Dezember 2026",
      "Startseite von S Broker, Stand Dezember 2026",
    ]);
    expect(c.querySelector('img[src*="scalable-1"], img[src*="sbroker-startseite"]')).toBeNull();
  });

  it("Aufbau wie zite: Tabelle, direkt danach die drei Zeilen „Nimm …, wenn“, Google-Kasten vor „Die drei im Überblick“", () => {
    const c = zeige();
    const ueberblick = c.querySelector("#ueberblick")!.closest("section")!;
    const nimm = [...ueberblick.querySelectorAll("p")].map((p) => p.textContent ?? "").filter((t) => t.startsWith("Nimm "));
    expect(nimm.map((t) => t.split(",")[0])).toEqual(["Nimm Scalable Capital", "Nimm Trade Republic", "Nimm S Broker"]);
    const tabelle = ueberblick.querySelector("table")!;
    const google = [...ueberblick.querySelectorAll("*")].find((e) => /bevorzugte Quelle/.test(e.textContent ?? "") && e.children.length > 0)!;
    expect(tabelle.compareDocumentPosition(google) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    const dieDrei = c.querySelector("#die-drei")!;
    expect(google.compareDocumentPosition(dieDrei) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("Muslim-Bezug: Zins-Zeile in der Tabelle, Aufruf mit Halal-Bezug, Zinsen als erster Unterschied", () => {
    const c = zeige();
    const zeilen = [...c.querySelectorAll("tbody th")].map((th) => th.textContent);
    expect(zeilen.slice(0, 3)).toEqual(["Am besten für", "Ohne Zinsen nutzbar", "Halal ETFs und Fonds"]);
    const aufruf = c.querySelector('[data-vorlage="aufruf-block"]')!.textContent ?? "";
    expect(aufruf).toMatch(/Das beste Depot für Muslime/);
    expect(aufruf).toMatch(/Die Top 3 Halal-Depots aus\s70/);
    expect(aufruf).toMatch(/39 der 70 Depots kannst du ohne Zinsen nutzen/);
    const erstesH3 = c.querySelector("#unterschiede")!.closest("section")!.querySelector("h3")!.textContent;
    expect(erstesH3).toBe("Bekommst du Zinsen auf dein Guthaben?");
  });

  it("Partnerknöpfe tragen das Etikett Werbung direkt daneben, beide Aufrufe sagen, was sich öffnet", () => {
    const c = zeige();
    for (const a of c.querySelectorAll('section a[rel~="sponsored"]')) {
      expect(a.parentElement!.textContent ?? "").toMatch(/Werbung/);
    }
    expect(c.querySelector('[data-vorlage="aufruf-block"]')!.textContent).toMatch(/Öffnet unseren Depot-Vergleich\./);
    expect(c.querySelector('[data-vorlage="schluss-aufruf"]')!.textContent).toMatch(/Öffnet unseren Depot-Vergleich\./);
  });

  it("jede Antwort bei den Fragen steht in zwei Absätzen", () => {
    const c = zeige();
    for (const h3 of c.querySelectorAll('[data-vorlage="fragen-offen"] h3')) {
      expect(h3.nextElementSibling!.querySelectorAll("p").length).toBe(2);
    }
  });

  it("Title unter 60 Zeichen, Meta 150 bis 160, genau eine H1 gleich dem Title", () => {
    expect(TITEL.length).toBeLessThan(60);
    expect(META.length).toBeGreaterThanOrEqual(150);
    expect(META.length).toBeLessThanOrEqual(160);
    const c = zeige();
    const h1 = c.querySelectorAll("h1");
    expect(h1.length).toBe(1);
    expect(h1[0].textContent).toBe(TITEL);
  });

  // SEO99-11: Die Antwort steht im ersten Absatz nach „Das Wichtigste“. „Das Wichtigste“ beginnt mit den Zinsen (Muslim-Bezug zuerst), der zweite
  // Punkt nennt den Sieger der zwei Apps mit den Zahlen.
  it("der erste Absatz nennt den Sieger, „Das Wichtigste“ beginnt mit den Zinsen und nennt die Zahlen", () => {
    const c = zeige();
    const erster = [...c.querySelectorAll("p")].map((p) => p.textContent ?? "").find((x) => x.startsWith("Scalable Capital passt besser")) ?? "";
    expect(erster).toMatch(/^Scalable Capital passt besser, wenn du viele Halal ETFs und alle \d+ Sukuk willst/);
    const punkte = [...c.querySelector("#das-wichtigste")!.closest("section")!.querySelectorAll("li")].map((li) => li.textContent ?? "");
    expect(punkte[0]).toMatch(/^Alle drei nutzt du ohne Zinsen/);
    expect(punkte[1]).toMatch(/^Scalable Capital hat mehr Halal ETFs/);
    expect(punkte[1]).toMatch(/\d+ der 12 Halal ETFs und Fonds/);
  });

  it("der Titel nennt alle drei, die Tabelle hat die drei Anbieter als Spalten, der Dritte ist hervorgehoben", () => {
    expect(TITEL).toBe("Scalable Capital vs Trade Republic vs S Broker 2026");
    const c = zeige();
    const kopf = [...c.querySelector("table")!.querySelectorAll("thead th")].map((th) => th.textContent ?? "");
    expect(kopf.slice(-3)).toEqual(["Scalable Capital", "Trade Republic", "S Broker"]);
    expect(c.querySelector("thead th:last-child")!.className).toMatch(/bg-primary/);
  });

  it("ein Aufruf-Block im Text, ein Schluss-Aufruf, beide mit Ziel Depot-Vergleich", () => {
    const c = zeige();
    const im_text = c.querySelectorAll('[data-vorlage="aufruf-block"]');
    expect(im_text.length).toBe(1);
    expect(im_text[0].querySelector("a")!.getAttribute("href")).toBe("/vergleich/depot");
    const schluss = c.querySelectorAll('[data-vorlage="schluss-aufruf"]');
    expect(schluss.length).toBe(1);
    expect(schluss[0].querySelector("a")!.getAttribute("href")).toBe("/vergleich/depot");
    expect(schluss[0].textContent).toMatch(/Dein nächster Schritt/);
    expect(schluss[0].textContent).toMatch(/Top 3 Depots\san/);
  });

  it("die Fragen stehen offen, mit Link im Text, und das Schema trägt den reinen Text", () => {
    const c = zeige();
    const fragen = c.querySelector('[data-vorlage="fragen-offen"]')!;
    expect(fragen.querySelectorAll("h3").length).toBeGreaterThanOrEqual(5);
    expect(fragen.querySelector("details, [aria-expanded], button")).toBeNull();
    expect(fragen.querySelector('a[href="/blog/halal-etf"]')?.textContent).toBe("Beste Halal ETFs 2026");
    const faq = [...document.head.querySelectorAll('script[type="application/ld+json"]')]
      .flatMap((sk) => {
        const j = JSON.parse(sk.textContent ?? "[]");
        return (Array.isArray(j) ? j : [j]).flatMap((k) => k["@graph"] ?? [k]);
      })
      .find((k) => k["@type"] === "FAQPage");
    expect(faq.mainEntity.length).toBe(fragen.querySelectorAll("h3").length);
    const text = faq.mainEntity.map((q: { acceptedAnswer: { text: string } }) => q.acceptedAnswer.text).join(" ");
    expect(text).toContain("steht unter Beste Halal ETFs 2026.");
    expect(text).not.toMatch(/[<>]|object Object/);
  });

  it("kein Gedankenstrich im Seitentext", () => {
    const c = zeige();
    expect(c.textContent ?? "").not.toMatch(/[–—]/);
  });

  it("nur Scalable Capital trägt einen Partnerlink, Trade Republic führt in den Vergleich", () => {
    const c = zeige();
    const partner = [...c.querySelectorAll('a[rel~="sponsored"]')].map((a) => a.getAttribute("href"));
    expect(partner.length).toBeGreaterThan(0);
    expect(partner.some((h) => /traderepublic/i.test(h ?? ""))).toBe(false);
    expect(partner).toContain("/out/scalable");
    // SEO99: mehrere Partnerlinks im Text (Scalable Capital, S Broker), keiner für Trade Republic.
    expect(partner.length).toBeGreaterThanOrEqual(2);
  });
});
