import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import BestesBankkontoFuerMuslime, { META, TITEL, TITLE_TAG } from "./BestesBankkontoFuerMuslime";
import { existsSync } from "fs";
import path from "path";
import { giroAnzahl, giroOhneZinsen, giroTop3 } from "@/data/giroRatgeber";

/** Liegt das Foto wirklich im Ordner public? (D11: ein Foto greift nur, wenn die Datei da ist.) */
const dateiDa = (src: string) => existsSync(path.resolve(__dirname, "../../../public", src.replace(/^\//, "")));

/**
 * SEO100: /blog/bestes-bankkonto-fuer-muslime (vorher /blog/islamische-bank), die Bestenliste eins zu eins nach base44.com/guides/best-ai-website-builders
 * (Prüfliste B1 bis B24), gleicher Aufbau wie /blog/halal-etf. Runde 2 (Elias SEO100-06): Titel „Bestes Bankkonto für Muslime“, nur die KT Bank
 * heißt „islamische Bank“, Stelle 01 ist die KT Bank, danach die sechs Konten in der Reihenfolge des Girokonto-Vergleichs, Liste und Tabelle gleich
 * geordnet; vier blaue Aufrufe (R6); Fotos nur von Bankseiten (R8, R10).
 */
describe("/blog/bestes-bankkonto-fuer-muslime", () => {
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
      <MemoryRouter initialEntries={["/blog/bestes-bankkonto-fuer-muslime"]}>
        <BestesBankkontoFuerMuslime />
      </MemoryRouter>,
    ).container;

  const NAMEN = ["KT Bank", "Norisbank", "BBBank", "Consorsbank", "Trade Republic", "DKB", "Revolut"];

  it("B1 bis B3, R2, R10: Pfad „Blog / Titel“, Rubrik „Girokonto“, ein H1 „Bestes Bankkonto für Muslime 2026: …“, Title-Tag unter 60 Zeichen", () => {
    const c = zeige();
    expect(TITEL).toBe("Bestes Bankkonto für Muslime 2026: KT Bank und 6 weitere im Überblick");
    expect(TITLE_TAG.length).toBeLessThan(60);
    expect(TITEL.startsWith(TITLE_TAG)).toBe(true);
    expect(META.length).toBeLessThanOrEqual(160);
    // Elias SEO100-06: „Man darf nicht die anderen als islamische Bank bezeichnen. Es gibt nur eine islamische Bank.“
    expect(TITEL).not.toMatch(/islamisch/i);
    expect(c.querySelectorAll("h1").length).toBe(1);
    expect(c.querySelector("h1")!.textContent).toBe(TITEL);
    const pfad = c.querySelector('nav[aria-label="Brotkrumen"]')!;
    expect(pfad.querySelector('a[href="/blog"]')!.textContent).toBe("Blog");
    expect(pfad.textContent).toBe(`Blog / ${TITEL}`);
    expect(c.querySelector('[data-vorlage="rubrik"]')!.textContent).toBe("Girokonto");
    expect(c.querySelector('[data-vorlage="autorzeile"]')!.textContent).toMatch(/Elias El-Gendy.*Veröffentlicht 03\.12\.2026.*Aktualisiert 03\.12\.2026/);
  });

  it("R10: nur die KT Bank heißt „islamische Bank“, kein anderes Konto", () => {
    const c = zeige();
    for (const absatz of c.querySelectorAll('[data-vorlage="beitragstext"] p, [data-vorlage="beitragstext"] li')) {
      const t = absatz.textContent ?? "";
      if (!/islamisch(?:e|en|er) Bank/.test(t)) continue;
      // Wo „islamische Bank“ steht, geht es um die KT Bank, nie um eines der sechs anderen Konten (die Zeile der KT Bank selbst ausgenommen).
      const andere = t.replace(/^KT Bank:/, "");
      expect(andere, t).not.toMatch(/Norisbank|BBBank|Consorsbank|Trade Republic|DKB|Revolut/);
    }
    expect(c.querySelector("article#norisbank")!.textContent).not.toMatch(/islamisch/i);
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

  it("B14, R8, R10, D11: ein Foto je Eintrag mit eigener Datei, ohne Unterzeile, Consorsbank nur, wenn die Datei liegt, Trade Republic mit Elias' Foto aus dem Versus, Norisbank ohne Zins-Werbung", () => {
    const c = zeige();
    const bilder = [...c.querySelectorAll("article img")].map((b) => b.getAttribute("src"));
    const consors = dateiDa("/blog/islamische-bank/consorsbank.jpg");
    expect(bilder).toEqual([
      "/blog/islamische-bank/kt-bank.jpg",
      "/blog/islamische-bank/norisbank-ohne-zins.jpg",
      "/blog/islamische-bank/bbbank-girokonto.jpg",
      ...(consors ? ["/blog/islamische-bank/consorsbank.jpg"] : []),
      "/blog/versus/trade-republic-startseite.jpg",
      "/blog/islamische-bank/dkb-girokonto.jpg",
      "/blog/islamische-bank/revolut-girokonto.jpg",
    ]);
    expect(c.querySelectorAll("article figcaption").length).toBe(0);
    expect(c.querySelector("article#consorsbank img") !== null).toBe(consors);
    for (const img of c.querySelectorAll("article img")) {
      expect(img.getAttribute("alt")!.length).toBeGreaterThan(20);
      expect(img.className).toContain("rounded-[16px]");
    }
  });

  it("B15: je Eintrag „Passt zu“, „Das Wichtigste“ mit drei bis vier Punkten, „Kosten“, und kein Halal-Urteil an einer Bank", () => {
    const c = zeige();
    for (const a of c.querySelectorAll("article")) {
      const t = a.textContent ?? "";
      expect(t).toMatch(/Passt zu:/);
      expect(t).toMatch(/Kosten:/);
      const punkte = a.querySelectorAll("ul li").length;
      // R9: höchstens zwei kurze Absätze, drei Punkte
      expect(punkte).toBe(3);
      expect(a.querySelectorAll(":scope > div:first-of-type > p").length).toBeLessThanOrEqual(5);
      expect(t).not.toMatch(/halal|haram|scharia|shariah/i);
    }
    expect(c.querySelector("table")!.textContent).not.toMatch(/halal|haram/i);
  });

  it("B8, R6, D6, D9, D7: erste Zeile fett mit Link, vier blaue Aufrufe mit wechselnden Titeln und Knöpfen, Ziele Girokonto-Vergleich und Check Bankkonto, kein „Werbung“, Google-Kasten oben", () => {
    const c = zeige();
    const erste = c.querySelector('[data-vorlage="beitragstext"] p')!;
    expect(erste.querySelector("strong")).toBeTruthy();
    expect(erste.querySelector('a[href="/vergleich/girokonto"]')!.textContent).toBe("Zu den Top 3 →");
    expect(erste.querySelector('[data-etikett="werbung"]')).toBeNull();
    const bloecke = [...c.querySelectorAll('[data-vorlage="beitragstext"] [data-vorlage="aufruf-block"]')];
    expect(bloecke.map((b) => b.getAttribute("data-form"))).toEqual(["top3", "match", "top3-zwei"]);
    expect(bloecke[0].textContent).toContain(`Die besten Konten für Muslime aus ${giroAnzahl}`);
    expect(bloecke[0].querySelector('a[href="/vergleich/girokonto"]')!.textContent).toBe("Zeig mir den Vergleich");
    expect(bloecke[1].textContent).toContain("Noch unsicher, welches Konto passt?");
    expect(bloecke[2].textContent).toContain("Welches Konto liegt im Vergleich vorn?");
    expect(bloecke[2].textContent).toContain(`${giroOhneZinsen} der ${giroAnzahl} Girokonten kannst du ohne Zinsen nutzen. Im Vergleich siehst du, was den Unterschied macht.`);
    expect(bloecke[2].querySelector("a")!.textContent).toBe("Unterschiede ansehen");
    expect(bloecke[1].querySelector('a[href="/check?art=konto"]')!.textContent).toMatch(/Finde dein Match/);
    expect(bloecke[2].querySelector('a[href="/vergleich/girokonto"]')).toBeTruthy();
    expect(c.querySelector('[data-etikett="werbung"]')).toBeNull();
    expect(c.textContent).not.toMatch(/Werbung/);
    const hinweise = c.querySelectorAll('[data-vorlage="partner-hinweis"]');
    expect(hinweise.length).toBe(1);
    expect(hinweise[0].nextElementSibling!.contains(c.querySelector("#haeufige-fragen"))).toBe(true);
    // D7: der Google-Kasten steht vor dem ersten blauen Aufruf
    const google = c.querySelectorAll('a[href*="google.com/preferences/source"]');
    expect(google.length).toBe(1);
    expect(google[0].compareDocumentPosition(bloecke[0]) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    // D9: kein Knopftext doppelt
    const knoepfe = [...bloecke, c.querySelector('[data-vorlage="aufruf-rechts"]')!, c.querySelector('[data-vorlage="schluss-aufruf"]')!].map((w) => w.querySelector("a")!.textContent);
    expect(new Set(knoepfe).size).toBe(knoepfe.length);
    expect(c.querySelector('[data-vorlage="aufruf-rechts"]')!.textContent).toContain(`Alle ${giroAnzahl} Konten im Vergleich`);
    // der gelbe Block C3 mit dunklem Rand ist weg
    expect(c.querySelector('[data-variante="c3"]')).toBeNull();
    // Aufruf rechts und Schluss
    expect(c.querySelector('[data-vorlage="aufruf-rechts"] a[href="/vergleich/girokonto"]')).toBeTruthy();
    const schluss = c.querySelector('[data-vorlage="schluss-aufruf"]')!;
    expect(schluss.querySelector('a[href="/vergleich/girokonto"]')).toBeTruthy();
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
    // R7: Namen in der ersten Spalte der Tabelle fett und dunkel
    expect(c.querySelector("table")!.closest('[data-vorlage="ruhige-tabelle"]')!.parentElement!.className).toContain("[&_tbody_th]:font-extrabold");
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
    for (const stelle of ['[data-vorlage="aufruf-block"]', '[data-vorlage="aufruf-rechts"]', '[data-vorlage="schluss-aufruf"]']) {
      const namen = [...c.querySelectorAll(`${stelle} ol img, ${stelle} ol [title]`)].map((x) => x.getAttribute("alt") ?? x.getAttribute("title") ?? "");
      const text = namen.join(" | ");
      for (const n of erwartet) expect(text, `${stelle}: ${n}`).toContain(n);
      expect(text).not.toMatch(/flatex|Smartbroker|Traders Place|S Broker/);
    }
  });

  // Prüfer-Funde 3, 8, 9: nur Absätze unter „Welches Konto passt zu dir?“, Anker der Vergleiche, „Werbung“ an jedem Satz mit Partnerlink.
  it("Welches Konto passt: nur Absätze; Vergleichs-Links tragen den Ankertext, kein Etikett", () => {
    const c = zeige();
    const welches = c.querySelector("h2#welches-konto-passt")!.closest("section")!;
    expect([...welches.querySelectorAll("h3, ul, ol")].filter((x) => !x.closest('[data-vorlage="aufruf-block"]')).length).toBe(0);
    expect(welches.querySelectorAll("p").length).toBeGreaterThanOrEqual(2);
    const text = c.querySelector('[data-vorlage="beitragstext"]')!;
    for (const a of text.querySelectorAll('a[href="/vergleich/girokonto"]')) {
      if (a.closest('[data-vorlage="aufruf-block"]')) continue;
      expect(["Zu den Top 3 →", "Halal-Girokonten im Vergleich"]).toContain(a.textContent);
    }
    for (const a of text.querySelectorAll('a[href="/vergleich/depot"]')) expect(a.textContent).toBe("Die besten Halal-Depots im Vergleich");
    expect(text.querySelector('[data-etikett="werbung"]')).toBeNull();
    // Der Hinweis steht nicht in der Antwort des FAQ-Schemas
    const faq = [...document.head.querySelectorAll('script[type="application/ld+json"]')]
      .flatMap((s) => {
        const j = JSON.parse(s.textContent ?? "[]");
        return (Array.isArray(j) ? j : [j]).flatMap((k) => k["@graph"] ?? [k]);
      })
      .find((k) => k["@type"] === "FAQPage");
    expect(JSON.stringify(faq)).not.toContain("Werbung");
  });

  it("alle Zahlen aus den Daten: die Zahl der Konten im Aufruf ist giroAnzahl", () => {
    const c = zeige();
    expect(c.textContent).toContain(`aus ${giroAnzahl}`);
    expect(c.textContent).not.toMatch(/Fünf der sieben/);
  });

  // N13: KT Bank: keine Euronet-Zahl ohne Datenquelle, Abheben im Ausland wie in den Vergleichsdaten, das Warum „Zweitkonto“ aus den Daten, Liste nicht als Rangliste ausgezeichnet
  it("N13: KT Bank mit Datenwerten (Abheben, Warum Zweitkonto), kein Euronet, ItemList nicht aufsteigend", () => {
    const c = zeige();
    const kt = (c.querySelector("article#kt-bank")!.textContent ?? "").replace(/\u00a0/g, " ");
    expect(kt).not.toMatch(/Euronet|weltweit/);
    expect(kt).toContain("3 kostenlose Abhebungen im Monat, im Euro-Raum 0 €, in Fremdwährung 3 € plus 1,5 %");
    expect(kt).toContain("hat aber keinen Apple Pay, und Geld kommt nur per Überweisung aufs Konto. Die App hat bei Android 2,7 von 5 Sternen. Darum ist sie für die meisten ein Zweitkonto.");
    expect(c.textContent).not.toMatch(/2\.500/);
    expect(c.querySelector("article h3")!.textContent).toBe("01. KT Bank");
    const knoten = [...document.head.querySelectorAll('script[type="application/ld+json"]')].flatMap((sk) => {
      const j = JSON.parse(sk.textContent ?? "[]");
      return (Array.isArray(j) ? j : [j]).flatMap((k) => k["@graph"] ?? [k]);
    });
    const liste = knoten.find((k) => k["@type"] === "ItemList");
    expect(liste.itemListOrder).not.toMatch(/Ascending/);
    expect(JSON.stringify(knoten)).not.toContain("ItemListOrderAscending");
  });

  // N14: die Frage zur KT-Finanzierung führt auf keine Kredit-Beiträge und gibt kein Halal-Urteil ab
  it("N14: Finanzierungs-Frage ohne Links auf Kredit-Beiträge, nur mit der Angabe der Bank", () => {
    const c = zeige();
    const h = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].find((x) => x.textContent === "Gibt es bei der KT Bank eine Finanzierung ohne Zinsen?")!;
    const antwort = h.nextElementSibling!;
    expect(antwort.querySelectorAll("a").length).toBe(0);
    expect(antwort.textContent).toContain("nach eigener Angabe über Kauf und Weiterverkauf statt über Zinsen");
    expect(antwort.textContent).not.toMatch(/halal|haram|erlaubt|verboten/i);
    expect(c.querySelector('a[href="/blog/haus-kaufen-ohne-zinsen"], a[href="/blog/auto-kaufen-ohne-zinsen-halal"], a[href="/blog/halal-kredit"]')).toBeNull();
  });

  // N11: Fußnote der Tabelle mit „¹“, kein Sternchen (das Sternchen gehört den Partnerlinks)
  it("N11: Tabelle trägt „Kontoführung¹“ und die Fußnote mit „¹“", () => {
    const c = zeige();
    const tabelle = c.querySelector("table")!.closest("figure")!;
    expect(tabelle.textContent).toContain("Kontoführung¹");
    expect(tabelle.textContent).toContain("¹ Kontoführung im Monat.");
    expect(tabelle.textContent).not.toContain("*");
  });
  // O1: kein Absatz und kein Listenpunkt ist am Handy (390 px, Text 358 px breit, rund 40 Zeichen je Zeile) länger als sechs Zeilen, grob 240 Zeichen.
  it("O1: jeder Absatz und jeder Listenpunkt im Text hat höchstens 240 Zeichen (höchstens sechs Zeilen am Handy)", () => {
    const c = zeige();
    const zuLang: string[] = [];
    for (const e of c.querySelectorAll('[data-vorlage="beitragstext"] p, [data-vorlage="beitragstext"] li')) {
      if (e.closest("table, aside") || e.querySelector("p")) continue;
      const t = (e.textContent ?? "").trim();
      if (t.length > 240) zuLang.push(`${t.length}: ${t.slice(0, 50)}`);
    }
    expect(zuLang).toEqual([]);
  });

  // O1 (Prüfer-Fund 10): keine Schablone. Kein Satz zum Dispo steht in zwei Einträgen gleich, die Revolut-Abhebung steht nur einmal.
  it("O1: der Dispo-Satz der Einträge ist je Konto eigen, kein Absatz kommt in zwei Einträgen vor, die Revolut-Abhebung steht nur einmal", () => {
    const c = zeige();
    const artikel = [...c.querySelectorAll("article")];
    expect(artikel.length).toBe(7);
    const saetze = artikel.flatMap((a) => (a.textContent ?? "").replace(/\u00a0/g, " ").split(/(?<=[.!?])\s+/).filter((x) => /Dispo/.test(x)));
    expect(new Set(saetze).size).toBe(saetze.length);
    const absaetze = artikel.flatMap((a) => [...a.querySelectorAll("p")].map((p) => (p.textContent ?? "").trim()).filter((t) => !/^(Passt zu:|Das Wichtigste:|Kosten:)/.test(t)));
    expect(new Set(absaetze).size).toBe(absaetze.length);
    const revolut = (c.querySelector("article#revolut")!.textContent ?? "").replace(/\u00a0/g, " ");
    expect((revolut.match(/5 × im Monat|5 kostenlose Abhebungen im Monat/g) ?? []).length).toBe(1);
  });

  // O2: der Aufruf in der Mitte trägt nicht den Titel einer Überschrift (Elias SEO100-09: „dass man nicht immer den gleichen Call to Action liest“)
  it("O2: kein Titel eines Aufrufs ist gleich einer Überschrift, der Match-Aufruf heißt „Noch unsicher, welches Konto passt?“", () => {
    const c = zeige();
    const ueberschriften = new Set([...c.querySelectorAll("h1, h2, h3, h4")].map((h) => (h.textContent ?? "").trim()));
    const titel = [...c.querySelectorAll('[data-vorlage="aufruf-block"], [data-vorlage="aufruf-rechts"], [data-vorlage="schluss-aufruf"]')]
      .map((b) => (b.getAttribute("aria-label") ?? "").trim())
      .filter(Boolean);
    expect(titel.length).toBeGreaterThanOrEqual(4);
    for (const t of titel) expect(ueberschriften.has(t), t).toBe(false);
    const match = c.querySelector('[data-vorlage="aufruf-block"][data-form="match"]')!;
    expect(match.textContent).toContain("Noch unsicher, welches Konto passt?");
    expect(ueberschriften.has("Welches Konto passt zu dir?")).toBe(true);
  });
});
