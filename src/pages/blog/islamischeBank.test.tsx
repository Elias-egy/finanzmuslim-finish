import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import IslamischeBank, { META, TITEL, TITLE_TAG } from "./IslamischeBank";
import { giroAnzahl, giroTop3 } from "@/data/giroRatgeber";

/**
 * SEO100: /blog/islamische-bank, die Bestenliste eins zu eins nach base44.com/guides/best-ai-website-builders (Prüfliste B1 bis B24),
 * gleicher Aufbau wie /blog/halal-etf. Entscheidungen der Hauptsitzung: Titel ohne „besten“, Stelle 01 ist die KT Bank, danach die sechs
 * Konten in der Reihenfolge des Girokonto-Vergleichs, Liste und Tabelle gleich geordnet.
 */
describe("/blog/islamische-bank", () => {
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
      <MemoryRouter initialEntries={["/blog/islamische-bank"]}>
        <IslamischeBank />
      </MemoryRouter>,
    ).container;

  const NAMEN = ["KT Bank", "Norisbank", "BBBank", "Consorsbank", "Trade Republic", "DKB", "Revolut"];

  it("B1 bis B3: Pfad „Blog / Titel“ ohne Rubrik, ein H1 mit dem Titel, Title-Tag unter 60 Zeichen, kein „besten“", () => {
    const c = zeige();
    expect(TITEL).toBe("Islamische Bank in Deutschland 2026: KT Bank und 6 Konten ohne Zinsen");
    expect(TITLE_TAG.length).toBeLessThan(60);
    expect(TITEL.startsWith(TITLE_TAG)).toBe(true);
    expect(META.length).toBeLessThanOrEqual(160);
    expect(TITEL).not.toMatch(/besten/i);
    expect(c.querySelectorAll("h1").length).toBe(1);
    expect(c.querySelector("h1")!.textContent).toBe(TITEL);
    const pfad = c.querySelector('nav[aria-label="Brotkrumen"]')!;
    expect(pfad.querySelector('a[href="/blog"]')!.textContent).toBe("Blog");
    expect(pfad.textContent).toBe(`Blog / ${TITEL}`);
    expect(c.querySelectorAll('[data-vorlage="beitragskopf"] [class*="rounded-full"]').length).toBe(0);
    expect(c.querySelector('[data-vorlage="autorzeile"]')!.textContent).toMatch(/Elias El-Gendy.*Veröffentlicht 03\.12\.2026.*Aktualisiert 03\.12\.2026/);
  });

  it("B13: Liste, Tabelle und Einträge stehen in derselben Reihenfolge, 01 ist die KT Bank", () => {
    const c = zeige();
    const liste = [...c.querySelectorAll('ol[data-liste="nummeriert"] li')].map((l) => l.textContent);
    expect(liste).toEqual(NAMEN);
    const tabelle = [...c.querySelectorAll("table tbody tr")].map((r) => r.querySelector("th, td")!.textContent);
    expect(tabelle).toEqual(NAMEN);
    const h3 = [...c.querySelectorAll("article h3")].map((h) => h.textContent);
    expect(h3).toEqual(NAMEN.map((n, i) => `${String(i + 1).padStart(2, "0")}. ${n}`));
    const kurz = [...c.querySelectorAll('ul[data-liste="kurz-ueberblick"] li a')].map((a) => a.textContent);
    expect(kurz).toEqual(NAMEN.map((n) => `${n}:`));
    expect(c.textContent).not.toMatch(/Platz 39|39 von|40 von/);
  });

  it("B14: ein Foto je Eintrag mit eigener Datei, ohne Unterzeile, Consorsbank ohne Foto", () => {
    const c = zeige();
    const bilder = [...c.querySelectorAll("article img")].map((b) => b.getAttribute("src"));
    expect(bilder).toEqual([
      "/blog/islamische-bank/kt-bank.jpg",
      "/blog/islamische-bank/norisbank.jpg",
      "/blog/islamische-bank/bbbank-girokonto.jpg",
      "/blog/islamische-bank/trade-republic.jpg",
      "/blog/islamische-bank/dkb-girokonto.jpg",
      "/blog/islamische-bank/revolut-girokonto.jpg",
    ]);
    expect(c.querySelectorAll("article figcaption").length).toBe(0);
    expect(c.querySelector("article#consorsbank img")).toBeNull();
    for (const img of c.querySelectorAll("article img")) expect(img.getAttribute("alt")!.length).toBeGreaterThan(20);
  });

  it("B15: je Eintrag „Passt zu“, „Das Wichtigste“ mit drei bis vier Punkten, „Kosten“, und kein Halal-Urteil an einer Bank", () => {
    const c = zeige();
    for (const a of c.querySelectorAll("article")) {
      const t = a.textContent ?? "";
      expect(t).toMatch(/Passt zu:/);
      expect(t).toMatch(/Kosten:/);
      const punkte = a.querySelectorAll("ul li").length;
      expect(punkte).toBeGreaterThanOrEqual(3);
      expect(punkte).toBeLessThanOrEqual(4);
      expect(t).not.toMatch(/halal|haram|scharia|shariah/i);
    }
    expect(c.querySelector("table")!.textContent).not.toMatch(/halal|haram/i);
  });

  it("B8, B9, B23: erste Zeile fett mit Link, genau ein Aufruf C3 im Text, Schluss-Aufruf, alle auf den Girokonto-Vergleich", () => {
    const c = zeige();
    const erste = c.querySelector('[data-vorlage="beitragstext"] p')!;
    expect(erste.querySelector("strong")).toBeTruthy();
    expect(erste.querySelector('a[href="/vergleich/girokonto"]')!.textContent).toBe("Zu den Top 3 →");
    expect(erste.querySelector('[data-etikett="werbung"]')).not.toBeNull();
    const bloecke = c.querySelectorAll('[data-vorlage="aufruf-block"]');
    expect(bloecke.length).toBe(1);
    expect(bloecke[0].getAttribute("data-variante")).toBe("c3");
    expect(bloecke[0].textContent).toContain(`Die Top 3 Girokonten für Muslime aus ${giroAnzahl}`);
    expect(bloecke[0].querySelector('a[href="/vergleich/girokonto"]')).toBeTruthy();
    const schluss = c.querySelector('[data-vorlage="schluss-aufruf"]')!;
    expect(schluss.querySelector('a[href="/vergleich/girokonto"]')).toBeTruthy();
    expect(c.querySelectorAll('[data-vorlage="beitragstext"] [data-vorlage="aufruf-block"]').length).toBe(1);
  });

  it("B10, B11, B16, B21, B22: Abschnitte wie Base44, Fragen offen, kein Autorkasten", () => {
    const c = zeige();
    const h2 = [...c.querySelectorAll("h2")].map((h) => h.textContent);
    expect(h2).toEqual([
      "So haben wir verglichen",
      "Kurz gesagt: die 7 Konten ohne Zinsen",
      "Die 7 Konten ohne Zinsen",
      "Weitere Konten ohne Zinsen",
      "Welches Konto passt zu dir?",
      "Was ein gutes Konto für Muslime ausmacht",
      "Was ist eine islamische Bank?",
      "Häufige Fragen zur islamischen Bank",
    ]);
    expect(c.querySelector("#das-wichtigste")).toBeNull();
    expect(c.querySelector('[data-vorlage="autor-kasten"], [data-vorlage="autorkasten"]')).toBeNull();
    expect(c.querySelectorAll('[data-vorlage="fragen-offen"] h3').length).toBe(6);
    expect(c.querySelector("details")).toBeNull();
  });

  it("Schema: BlogPosting, ItemList in der Reihenfolge, FAQPage mit sechs Fragen, BreadcrumbList „Blog“ und Titel", () => {
    zeige();
    const knoten = [...document.head.querySelectorAll('script[type="application/ld+json"]')].flatMap((s) => {
      const j = JSON.parse(s.textContent ?? "[]");
      return (Array.isArray(j) ? j : [j]).flatMap((k) => k["@graph"] ?? [k]);
    });
    const typ = (t: string) => knoten.find((k) => k["@type"] === t);
    expect(typ("BlogPosting").headline).toBe(TITEL);
    expect(typ("ItemList").itemListElement.map((e: { name: string }) => e.name)).toEqual(NAMEN);
    expect(typ("FAQPage").mainEntity.length).toBe(6);
    const krumen = typ("BreadcrumbList").itemListElement.map((e: { name: string }) => e.name);
    expect(krumen).toEqual(["Start", "Blog", TITEL]);
  });

  // Prüfer-Funde 1, 2: Block und Schluss zeigen die Top 3 des Girokonto-Vergleichs (nicht die Depots), Ziel ist der Girokonto-Vergleich.
  it("Block und Schluss zeigen dieselben drei Girokonten wie der Girokonto-Vergleich, keine Depot-Logos", () => {
    const c = zeige();
    const erwartet = giroTop3.map((a) => a.name);
    expect(erwartet.length).toBe(3);
    for (const stelle of ['[data-vorlage="aufruf-block"]', '[data-vorlage="schluss-aufruf"]']) {
      const namen = [...c.querySelectorAll(`${stelle} ol img, ${stelle} ol [title]`)].map((x) => x.getAttribute("alt") ?? x.getAttribute("title") ?? "");
      const text = namen.join(" | ");
      for (const n of erwartet) expect(text, `${stelle}: ${n}`).toContain(n);
      expect(text).not.toMatch(/flatex|Smartbroker|Traders Place|S Broker/);
    }
  });

  // Prüfer-Funde 3, 8, 9: nur Absätze unter „Welches Konto passt zu dir?“, Anker der Vergleiche, „Werbung“ an jedem Satz mit Partnerlink.
  it("Welches Konto passt: nur Absätze; Vergleichs-Links tragen den Ankertext und „Werbung“", () => {
    const c = zeige();
    const welches = c.querySelector("h2#welches-konto-passt")!.closest("section")!;
    expect(welches.querySelectorAll("h3, ul, ol").length).toBe(0);
    expect(welches.querySelectorAll("p").length).toBeGreaterThanOrEqual(2);
    const text = c.querySelector('[data-vorlage="beitragstext"]')!;
    for (const a of text.querySelectorAll('a[href="/vergleich/girokonto"]')) {
      if (a.closest('[data-vorlage="aufruf-block"]')) continue;
      expect(["Zu den Top 3 →", "Halal-Girokonten im Vergleich"]).toContain(a.textContent);
    }
    for (const a of text.querySelectorAll('a[href="/vergleich/depot"]')) expect(a.textContent).toBe("Die besten Halal-Depots im Vergleich");
    for (const a of text.querySelectorAll('a[href^="/vergleich/"]')) {
      if (a.closest('[data-vorlage="aufruf-block"]')) continue;
      const satz = a.closest("p, li")!;
      expect(satz.querySelector('[data-etikett="werbung"]'), satz.textContent ?? "").not.toBeNull();
    }
    // Das Etikett steht nicht in der Antwort des FAQ-Schemas
    const faq = [...document.head.querySelectorAll('script[type="application/ld+json"]')]
      .flatMap((s) => {
        const j = JSON.parse(s.textContent ?? "[]");
        return (Array.isArray(j) ? j : [j]).flatMap((k) => k["@graph"] ?? [k]);
      })
      .find((k) => k["@type"] === "FAQPage");
    expect(JSON.stringify(faq)).not.toContain("Werbung");
  });

  it("alle Zahlen aus den Daten: die Zahl der Konten im Aufruf und im Text ist giroAnzahl", () => {
    const c = zeige();
    expect(c.textContent).toContain(`mit allen ${giroAnzahl} Konten`);
    expect(c.textContent).not.toMatch(/Fünf der sieben/);
  });
});
