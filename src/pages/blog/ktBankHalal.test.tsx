import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import KtBankHalal, { BLICK, H, KT_QUELLEN, META, TITEL, TITLE_TAG, andersAlsKt } from "./KtBankHalal";
import { giroAnzahl, giroReihe } from "@/data/giroRatgeber";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";

const nb = (s: string | null | undefined) => (s ?? "").replace(/\u00a0/g, " ");

/**
 * SEO106 B4a (05.12.2026): /blog/kt-bank-halal nach Top-Level-Plan v3 Zeile B5 und dem Auftrag der Hauptsitzung: Title und H1 wie im Plan, kein „Erfahrungen“,
 * nur Sachangaben der Bank mit Quelle und Werte aus unserem Vergleich, gemessene Kaufwörter als Zwischentitel, Weg in den Girokonto-Vergleich.
 * Nicht auf der Seite: BaFin-Meldungen, Finanzierungen (Haus, Auto, Kredit), Festgeld, Goldkonto, Ethikrat, Gelehrte.
 */
describe("/blog/kt-bank-halal", () => {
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
      <MemoryRouter initialEntries={["/blog/kt-bank-halal"]}>
        <KtBankHalal />
      </MemoryRouter>,
    ).container;
  const text = (c: HTMLElement) => c.querySelector('[data-vorlage="beitragstext"]')!;

  it("Titel wie im Plan v3: Title und H1 beginnen mit „KT Bank halal?“, Title unter 60, Meta 150 bis 160, eine H1, kein „Erfahrungen“", () => {
    const c = zeige();
    expect(TITLE_TAG).toBe("KT Bank halal? Was die Bank sagt und welche Konten passen");
    expect(TITEL).toBe("KT Bank halal? Was die Bank selbst sagt");
    expect(TITLE_TAG.length).toBeLessThan(60);
    expect(META.startsWith("KT Bank halal?")).toBe(true);
    expect(META.length).toBeGreaterThanOrEqual(150);
    expect(META.length).toBeLessThanOrEqual(160);
    expect(c.querySelectorAll("h1").length).toBe(1);
    expect(c.querySelector("h1")!.textContent).toBe(TITEL);
    expect(document.title).toBe(TITLE_TAG);
    expect(c.querySelector('nav[aria-label="Brotkrumen"]')!.textContent).toBe(`Blog / Bankkonto / ${TITEL}`);
    for (const h of c.querySelectorAll("h1, h2, h3")) expect(h.textContent, h.textContent ?? "").not.toMatch(/Erfahrung/i);
    expect(`${TITLE_TAG} ${META}`).not.toMatch(/Erfahrung/i);
  });

  it("Antwort zuerst: erster Absatz mit Name, Zahl und Link auf die Seite der Bank; Top 3 direkt danach, kein Partnerlink der KT Bank", () => {
    const c = zeige();
    const erste = text(c).querySelector("p")!;
    expect(erste.hasAttribute("data-antwort-zuerst")).toBe(true);
    expect(nb(erste.textContent)).toMatch(/^KT Bank halal\? Die KT Bank sagt über sich/);
    expect(nb(erste.textContent)).toContain("0 € im Monat");
    expect(erste.querySelector("a")!.getAttribute("href")).toBe(KT_QUELLEN.islamicBanking);
    const bloecke = [...text(c).querySelectorAll('[data-vorlage="aufruf-block"]')];
    expect(bloecke.map((b) => b.getAttribute("data-form"))).toEqual(["top3", "match", "eins"]);
    expect(girokontoAnzeige.find((a) => a.id === "kt-bank-girokonto")!.link).toBeUndefined();
    for (const a of c.querySelectorAll('a[rel~="sponsored"]')) expect(a.getAttribute("href")).not.toMatch(/kt-bank/);
    expect(bloecke[2].querySelector("a")!.getAttribute("href")).toBe(giroReihe[0].link);
  });

  it("Kaufwörter als Zwischentitel, in fester Folge", () => {
    const c = zeige();
    expect([...c.querySelectorAll("h2")].map((h) => h.textContent)).toEqual([
      "KT Bank auf einen Blick",
      "Ist die KT Bank halal?",
      "KT Bank Girokonto",
      "KT Bank Kosten und Gebühren",
      "KT Bank Kreditkarte",
      "KT Bank Konto eröffnen",
      "Was bei der KT Bank nicht geht",
      "Für wen die KT Bank passt",
      "Wann ein anderes Konto besser passt",
      "Kuveyt Türk Almanya: wer hinter der KT Bank steht",
      "Häufige Fragen zur KT Bank",
    ]);
    expect(c.querySelector(`#${H.app.id}`)!.textContent).toBe("KT Bank App");
    // KI-Frage Nr. 38 wörtlich in den häufigen Fragen
    expect([...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].map((h) => h.textContent)).toContain("Wie eröffne ich ein Konto bei der KT Bank und was kostet es?");
  });

  it("Nicht auf der Seite: BaFin-Meldungen, Finanzierung, Festgeld, Goldkonto, Ethikrat, Gelehrte, Filialzahl; keine gestrichenen Aufrufe, kein Gedankenstrich", () => {
    const c = zeige();
    const t = nb(c.textContent);
    expect(t).not.toMatch(/Bußgeld|Geldwäsche|Mängel|Sonderbeauftragt|Zwangsgeld/);
    expect(t).not.toMatch(/Finanzierung|Immobilie|Hausfinanz|Autofinanz|Murabaha|Tawarruq|Festgeld|Goldkonto|Beteiligungskonto|BeteiligungsKonto/);
    expect(t).not.toMatch(/Ethikrat|Gelehrt|Hourani|Sheikh|Fatwa|AAOIFI/);
    // Filialen der KT Bank: die Bank nennt fünf, unsere Vergleichsdaten führen keine (Widerspruch, nicht gebaut); Filialen anderer Banken (BBBank) dürfen stehen.
    expect(t).not.toMatch(/KT Bank[^.]*Filiale|Mannheim|München/);
    expect(t).not.toMatch(/findest du unter|findest du im Beitrag|zeigt der Vergleich|zeigt dir|einfach erklärt/);
    expect(t).not.toMatch(/[–—]/);
    expect(t).not.toMatch(/Konten ohne Zinsen/);
  });

  it("Tabelle „auf einen Blick“: Angaben der Bank, Zeilen aus unseren Daten mit ¹, Platz und Girocard aus dem Vergleich", () => {
    const c = zeige();
    const tabelle = c.querySelector(`#${H.blick.id}`)!.nextElementSibling!.querySelector("table")!;
    const zeilen = [...tabelle.querySelectorAll("tbody tr")].map((r) => [nb(r.querySelector("th, td")!.textContent), nb(r.querySelector("td")!.textContent)]);
    expect(zeilen.map((z) => z[0])).toEqual(BLICK.map((b) => b.merkmal));
    const kt = girokontoAnzeige.find((a) => a.id === "kt-bank-girokonto")!.werte;
    const platz = giroReihe.findIndex((a) => a.id === "kt-bank-girokonto") + 1;
    expect(zeilen.find((z) => z[0].startsWith("Platz"))![1]).toBe(`${platz} von ${giroAnzahl}`);
    expect(zeilen.find((z) => z[0].startsWith("Apple Pay"))![1]).toBe(kt.applePay ? "ja" : "nein");
    expect(zeilen.find((z) => z[0] === "Kontoführung")![1]).toBe("0 € im Monat");
    expect(tabelle.closest("figure")!.textContent).toContain("¹ aus unserem Girokonto-Vergleich");
  });

  it("anderes Konto: die drei vorderen des Vergleichs mit Partnerlink, höchstens zwei Unterschiede je Konto aus den Daten", () => {
    const c = zeige();
    const punkte = [...c.querySelectorAll('ul[data-liste="anders-als-kt"] li')];
    expect(punkte.length).toBe(3);
    giroReihe.slice(0, 3).forEach((a, i) => {
      expect(nb(punkte[i].textContent)).toContain(`${a.name}`);
      expect(nb(punkte[i].textContent)).toContain(`Platz ${i + 1}`);
      expect(andersAlsKt(a.id).length).toBeLessThanOrEqual(2);
      if (a.link) expect(punkte[i].querySelector("a")!.getAttribute("rel")).toBe("sponsored nofollow");
    });
    expect(c.querySelector('[data-vorlage="aufruf-satz"] a')!.getAttribute("href")).toBe("/vergleich/girokonto");
  });

  it("Handy: kein Absatz und kein Listenpunkt über 240 Zeichen; Schema ohne ItemList, mit FAQPage", () => {
    const c = zeige();
    for (const e of text(c).querySelectorAll("p, li")) {
      if (e.closest("table, aside") || e.querySelector("p")) continue;
      expect((e.textContent ?? "").trim().length, e.textContent ?? "").toBeLessThanOrEqual(240);
    }
    const knoten = [...document.head.querySelectorAll('script[type="application/ld+json"]')].flatMap((s) => {
      const j = JSON.parse(s.textContent ?? "[]");
      return (Array.isArray(j) ? j : [j]).flatMap((k) => k["@graph"] ?? [k]);
    });
    expect(knoten.find((k) => k["@type"] === "BlogPosting").headline).toBe(TITEL);
    expect(knoten.find((k) => k["@type"] === "FAQPage").mainEntity.length).toBe(4);
  });
});
