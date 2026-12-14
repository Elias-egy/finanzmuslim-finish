import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import BoykottListe, { DATEN_AUSSAGEN, FRAGEN, META, TITEL, TITLE_TAG, quelleVon } from "./BoykottListe";
import { BOYKOTT_PFAD, BOYKOTT_STAND, alleFirmen, bdsFirmen, bereiche, boykottQuellen, starkeFirmen } from "@/data/boykottListe";
import { nb, pruefeAntwortZuerst, pruefeAufbau, pruefeKopf, pruefeLinks, pruefeSchema } from "./wissenPruefung";

/** SEO107 Nacht (06.12.2026), Bau-Helfer N3, Zeile N09: /blog/boykott-liste im Muster Listen-Beitrag nach 05-system.md Abschnitt 3.7, Quelle je Zeile, Aufruf zum Boykott-Freebie. */
describe("/blog/boykott-liste", () => {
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
      <MemoryRouter initialEntries={["/blog/boykott-liste"]}>
        <BoykottListe />
      </MemoryRouter>,
    ).container;

  it("Kopf: Hauptwort „Boykott Liste“ vorn in Title, H1 und Meta, Title unter 60 ohne Jahr, Jahr in der H1", () => {
    const c = zeige();
    pruefeKopf(c, { hauptwort: "Boykott Liste", titel: TITEL, titleTag: TITLE_TAG, meta: META, rubrik: "Boykott", veroeffentlicht: "06.12.2026", aktualisiert: "06.12.2026", jahrInH1: true });
    expect(TITLE_TAG).not.toMatch(/2026/);
    expect(`${TITEL} ${TITLE_TAG} ${META}`).not.toMatch(/einfach erklärt|beste|\bBeleg/i);
  });

  it("Antwort zuerst: Hauptwort vorn, Zahl der Firmen aus den Daten, BDS-Bewegung, Money Page im ersten Drittel", () => {
    const c = zeige();
    pruefeAntwortZuerst(c, { hauptwort: "Boykott Liste", namen: ["BDS-Bewegung"], moneyPage: "/vergleich/depot" });
    const erste = nb(c.querySelector("p[data-antwort-zuerst]")!.textContent);
    expect(erste).toContain(`${alleFirmen.length} Firmen`);
    expect(erste).toContain(BOYKOTT_STAND);
    expect(c.querySelector("p[data-antwort-zuerst] a")).toBeNull();
  });

  it("Daten: jede fest geschriebene Aussage wird von den Daten getragen", () => {
    for (const [k, v] of Object.entries(DATEN_AUSSAGEN)) expect(v, k).toBe(true);
  });

  it("Überschriften: jede H2 eine Frage, „Boykottliste“ als H2, Absätze kurz, keine Verbotswörter, keine Gedankenstriche", () => {
    const c = zeige();
    pruefeAufbau(c, {
      h2: [
        "Kurz gesagt",
        "Was ist die Boykott Liste?",
        "Welche Marken stehen auf der Boykottliste?",
        "Welche Marken gehören zu einer Firma auf der Liste?",
        "Steht Starbucks auf der Boykott Liste?",
        "Ist Boykott dasselbe wie haram?",
        "Woher stammen die Angaben und wie aktuell sind sie?",
        "Häufige Fragen zur Boykott Liste",
      ],
      fragenWoertlich: ["Steht Coca-Cola auf der Boykott Liste?", "Steht Zara auf der Boykott Liste?", "Steht Amazon auf der Boykott Liste?"],
    });
    const h = [...c.querySelectorAll('[data-vorlage="beitragstext"] h2')].map((x) => nb(x.textContent));
    expect(h.some((t) => /Boykottliste/.test(t))).toBe(true);
  });

  it("Kurz gesagt hat drei bis fünf Punkte", () => {
    const c = zeige();
    const h = [...c.querySelectorAll("h2")].find((x) => x.textContent === "Kurz gesagt")!;
    const punkte = h.parentElement!.querySelectorAll("li").length;
    expect(punkte).toBeGreaterThanOrEqual(3);
    expect(punkte).toBeLessThanOrEqual(5);
  });

  it("Tabellen: je Bereich eine, jede Firma der Daten genau einmal, jede Zeile mit Quelle und Stand", () => {
    const c = zeige();
    const tabellen = [...c.querySelectorAll("table")];
    expect(tabellen.length).toBe(bereiche.length + 1);
    const namen: string[] = [];
    bereiche.forEach((b, i) => {
      const t = tabellen[i];
      expect([...t.querySelectorAll("thead th")].map((h) => nb(h.textContent))).toEqual(["Firma", "Was du kennst", "Einstufung", "Grund laut Quelle", "Quelle"]);
      const zeilen = [...t.querySelectorAll("tbody tr")];
      expect(zeilen.length, b.titel).toBe(b.firmen.length);
      zeilen.forEach((z, j) => {
        const f = b.firmen[j];
        const zellen = [...z.children].map((x) => nb(x.textContent));
        expect(zellen[0]).toBe(f.name);
        namen.push(zellen[0]);
        expect(zellen[1]).toBe(f.alltag);
        expect(zellen[3]).toBe(f.grund);
        expect(zellen[4], f.name).toBe(quelleVon(f));
        expect(zellen[4], f.name).toMatch(/^laut .+, (Stand|abgerufen) \d{2}\.\d{2}\.\d{4}/);
      });
    });
    expect(namen.sort()).toEqual(alleFirmen.map((f) => f.name).sort());
    expect(new Set(namen).size).toBe(alleFirmen.length);
    // Einstufung nur aus den Daten: 25 von der BDS-Seite, 4 mit starkem Befund
    const stark = tabellen.slice(0, bereiche.length).flatMap((t) => [...t.querySelectorAll("tbody tr")]).filter((z) => nb(z.children[2].textContent) === "Starker Befund");
    expect(stark.map((z) => nb(z.children[0].textContent)).sort()).toEqual(starkeFirmen.map((f) => f.name).sort());
    expect(bdsFirmen.length + starkeFirmen.length).toBe(alleFirmen.length);
    // Konzern-Tabelle: jede Zeile mit Quelle und Stand
    for (const z of tabellen[bereiche.length].querySelectorAll("tbody tr")) expect(nb(z.children[2].textContent)).toMatch(/^laut .+, (Stand|abgerufen) \d{2}\.\d{2}\.\d{4}$/);
  });

  it("Keine eigene Einstufung und keine neue Marke: nur Firmen aus den Daten, kein Aufruf zum Boykott", () => {
    const c = zeige();
    const t = nb(c.textContent);
    expect(t).not.toMatch(/Nestl|Pepsi|Apple|Nike|Lidl|Kaufland|Rewe|Aldi|Samsung|Nvidia|Tesla/);
    expect(t).not.toMatch(/\bboykottiere\b|\bboykottier\b|du solltest|du musst|mach mit|ist haram|ist halal|ist verboten|Muslime müssen/i);
    expect(t).not.toMatch(/unsere Einstufung|meine Einstufung|wir stufen|ich stufe/i);
  });

  it("Aufruf: fetter Satz im ersten Drittel zum Freebie, Karte rechts und Schluss zum Freebie, kein Depot-Block, kein Partner", () => {
    const c = zeige();
    expect(c.querySelectorAll('[data-vorlage="aufruf-block"]').length).toBe(0);
    expect(c.querySelectorAll('[data-vorlage="partner-hinweis"]').length).toBe(0);
    expect(c.querySelectorAll('a[href^="/out/"]').length).toBe(0);
    const satz = c.querySelectorAll('[data-vorlage="aufruf-satz"]');
    expect(satz.length).toBe(1);
    expect(satz[0].querySelector("a")!.getAttribute("href")).toBe(BOYKOTT_PFAD);
    const text = c.querySelector('[data-vorlage="beitragstext"]')!;
    const davor = nb(
      (() => {
        const r = document.createRange();
        r.setStart(text, 0);
        r.setEndBefore(satz[0]);
        return r.cloneContents().textContent;
      })(),
    ).length;
    expect(davor / nb(text.textContent).length).toBeLessThan(0.34);
    const rechts = c.querySelector('[data-vorlage="aufruf-rechts"]')!;
    const schluss = c.querySelector('[data-vorlage="schluss-aufruf"]')!;
    expect(rechts.getAttribute("data-flaeche")).toBe("blau");
    for (const k of [rechts.querySelector("a")!, schluss.querySelector("a")!]) {
      expect(k.textContent).toBe("Zur Boykott-Liste");
      expect(k.getAttribute("href")).toBe(BOYKOTT_PFAD);
      expect(k.textContent!.trim().split(/\s+/).length).toBeLessThanOrEqual(4);
    }
    expect(schluss.querySelectorAll("img").length).toBe(0);
  });

  it("Links: Money Page im Text, jede Adresse gibt es als Route, alle Quellen als Links mit rel noopener", () => {
    const c = zeige();
    pruefeLinks(c, { pflicht: ["/vergleich/depot", BOYKOTT_PFAD], geschwisterMin: 0 });
    const aussen = [...c.querySelectorAll("a[href^='http']")].map((a) => a as HTMLAnchorElement).filter((a) => boykottQuellen.some((q) => q.url === a.href));
    expect(aussen.length).toBe(boykottQuellen.length);
    for (const a of aussen) expect(a.getAttribute("rel")).toContain("noopener");
  });

  it("Schema und FAQ: BlogPosting, FAQPage, BreadcrumbList, Person, Organization; Fragen wie im Text", () => {
    const c = zeige();
    pruefeSchema(c, { url: "https://finanzmuslim.com/blog/boykott-liste", faqFragen: FRAGEN.map((f) => f.frage) });
    expect(FRAGEN.length).toBe(8);
  });

  it("Zahlen: kein Eurobetrag, die Firmenzahlen stehen aus den Daten im Text", () => {
    const c = zeige();
    const t = nb(c.querySelector('[data-vorlage="beitragstext"]')!.textContent);
    expect(t).not.toMatch(/\d[\d.,]*\s?€/);
    expect(t).toContain(`${alleFirmen.length} Firmen`);
    expect(t).toContain(`${bdsFirmen.length} nennt die BDS-Bewegung`);
    expect(t).toContain(`${starkeFirmen.length} weitere`);
  });

  it("Kein grauer Hinweis im Fuß (SEO115), Quellenliste bleibt, Bild mit Alt-Text", () => {
    const c = zeige();
    expect(nb(c.textContent)).not.toContain("kein eigenes Urteil");
    expect(nb(c.textContent)).not.toContain("ruft nicht zum Boykott auf");
    expect(nb(c.textContent)).toContain("Quellen:");
    for (const img of c.querySelectorAll("img")) {
      const deko = img.getAttribute("aria-hidden") === "true" || img.closest("[aria-hidden='true']");
      if (!deko) expect((img.getAttribute("alt") ?? "").length).toBeGreaterThan(5);
    }
  });

  it("Nacharbeit P3: Titel ohne „BDS-Liste“, Boykott von unten eigene Einstufung, haram-Satz mit Zuschreibung, Linktext nie hinter „im“", () => {
    const c = zeige();
    expect(`${TITEL} ${TITLE_TAG} ${META}`).not.toMatch(/BDS-Liste/);
    expect(TITEL).toBe("Boykott Liste 2026: welche Marken BDS und andere Quellen nennen");
    const t = nb(c.textContent);
    expect(t).not.toMatch(/\b(im|in der|in dem) (Die|Der|Das)\b/);
    for (const a of c.querySelectorAll('[data-vorlage="beitragstext"] a')) {
      expect(nb(a.previousSibling?.textContent ?? ""), a.textContent ?? "").not.toMatch(/\b(im|in der)\s*$/);
    }
    const coca = [...c.querySelectorAll("tbody tr")].find((z) => nb(z.children[0].textContent) === "Coca-Cola")!;
    expect(nb(coca.children[2].textContent)).toBe("Boykott von unten, von BDS unterstützt");
    for (const f of FRAGEN) expect([f.antwort].flat().join(" "), f.frage).not.toMatch(/^(Ja|Nein)\b(?=.*(haram|halal))/);
    const haram = FRAGEN.find((f) => f.frage.includes("haram"))!;
    expect([haram.antwort].flat()[0]).toMatch(/^Nach Elias El-Gendy/);
    expect(t).toContain("Nach Elias El-Gendy, dem Gründer von finanzmuslim, sind Boykott und haram zwei verschiedene Fragen");
  });
});
