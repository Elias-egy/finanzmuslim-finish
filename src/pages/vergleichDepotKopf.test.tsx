import "@/test/landDaten";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import VergleichDepot from "./VergleichDepot";
import VergleichGirokonto from "./VergleichGirokonto";
import VergleichGeschaeftskonto from "./VergleichGeschaeftskonto";
import VergleichEdelmetalle from "./VergleichEdelmetalle";
import VergleichKrypto from "./VergleichKrypto";
import { VergleichEtfSparplan } from "./VergleichAbgeleitet";
import { UPDATE_MONAT, UPDATE_TAG } from "@/data/vergleichUpdate";
import { kryptoAnzeige } from "@/data/anzeige/krypto";
import { juengsterStand } from "@/lib/juengsterStand";
import { datumLang } from "@/components/vergleich/AutorZeile";
import { depotAnzeige } from "@/data/anzeige/depot";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { geschaeftskontoAnzeige } from "@/data/anzeige/geschaeftskonto";
import { anzahlOhneZinsen } from "@/data/vergleichHelfer";
import { depotFragen } from "@/data/depotRatgeber";
import { giroFragen } from "@/data/giroRatgeber";

// SEO90 (30.11.2026): Die drei Vergleiche tragen das Hauptwort mit den meisten Suchen vorn (Ahrefs 25./26.11.: „depot vergleich“ 3.700 gegen „bestes depot“ 700,
// „girokonto vergleich“ 14.000, „geschäftskonto vergleich“ 15.000). SEO81 (25.11.) hatte das Depot auf „bestes depot“ umgestellt, das war überholt.
// Title: Hauptwort, Jahr, kurzer Zusatz nach dem Doppelpunkt, unter 60 Zeichen (SEO106 K-Titel: ohne „| finanzmuslim“, titel.tsv). Meta 150 bis 160 Zeichen. Doppelpunkt: seit 02.12.2026 wieder erlaubt (Regelbuch seo-und-blog.md,
// Nie Z. 144; Elias raw/2026-12-02-elias-seo99-17: „Darf der Doppelpunkt wieder in die Titel? Na klar“), Vorbild ein kurzer Zusatz nach dem Doppelpunkt:
// höchstens einer. Vorher (03.11.) „Titel nie mit Doppelpunkt“.
// SEO93-04 (01.12.2026), Elias: „Es gibt einen Unterschied zwischen Blog oder ich mache einen Girokonto-Vergleich wie bei Finanzfluss. Und darunter noch
// sozusagen ein Beschreibungsblock.“ (Vault raw/2026-12-01-elias-seo93-04-vergleich-wie-finanzfluss-kein-blog-dezember-update.md). Die Blog-Bausteine aus
// SEO90 (Das Wichtigste, Autor mit LinkedIn, Veröffentlicht und Aktualisiert, datePublished und author im Schema) sind auf Vergleichen verboten; oben
// H1 und Unterzeile mit dem Monat des Updates, dann der Vergleich, darunter der Beschreibungsblock mit Inhaltsverzeichnis.
// SEO94 (01.12.2026), Elias VG19-01: „Da muss doch mein Bild stehen. Aber ich mochte einfach nur diesen LinkedIn-Link nicht … Schreibt einfach
// eliasel gendy und wenn man raufklickt, kommt man auf mein LinkedIn … aktualisiert am 1. Dezember.“ Autor mit Bild und „Aktualisiert am“ ist zurück,
// der Name führt auf LinkedIn, das Wort „LinkedIn“ steht nirgends; „Veröffentlicht“ bleibt weg. Schema: author ja, datePublished nein.
describe("Vergleiche: Kopf wie Finanzfluss, Meta, kein Blog-Baustein, Schema, Beschreibungsblock, FAQ im Quelltext", () => {
  beforeAll(() => {
    // jsdom kennt keine Beobachter; die Tabelle braucht sie nur für die Scroll-Stelle.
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

  const zeige = (Seite: () => JSX.Element, pfad: string) =>
    render(
      <MemoryRouter initialEntries={[pfad]}>
        <Seite />
      </MemoryRouter>,
    );
  const hoechstensEinDoppelpunkt = (s: string | null | undefined) => ((s ?? "").match(/:/g) ?? []).length <= 1;
  const meta = () => document.head.querySelector('meta[name="description"]')?.getAttribute("content") ?? "";
  const webPage = () =>
    [...document.head.querySelectorAll('script[type="application/ld+json"]')]
      .flatMap((s) => JSON.parse(s.textContent ?? "[]"))
      .find((k) => k["@type"] === "WebPage");

  const SEITEN = [
    // SEO106 (Beitragsplan Gruppe 1): Depot und Girokonto tragen das Halal-Wort vorn, das große Wort steht wortgleich darin.
    { name: "Depot", Seite: VergleichDepot, pfad: "/vergleich/depot", h1: "Halal Depot Vergleich 2026", title: "Halal Depot Vergleich 2026: die besten Broker", anzeige: depotAnzeige },
    { name: "Girokonto", Seite: VergleichGirokonto, pfad: "/vergleich/girokonto", h1: "Halal Girokonto Vergleich 2026", title: "Halal Girokonto Vergleich 2026: die besten Banken", anzeige: girokontoAnzeige },
    { name: "Geschäftskonto", Seite: VergleichGeschaeftskonto, pfad: "/vergleich/geschaeftskonto", h1: "Geschäftskonto Vergleich 2026", title: "Geschäftskonto Vergleich 2026: bestes kostenloses Konto", anzeige: geschaeftskontoAnzeige },
  ];

  for (const { name, Seite, pfad, h1, title, anzeige } of SEITEN) {
    describe(name, () => {
      it("Title beginnt mit dem Hauptwort, endet mit der Marke, hat unter 60 Zeichen und höchstens einen Doppelpunkt; H1 ist das Hauptwort mit Jahr", () => {
        const { container } = zeige(Seite, pfad);
        expect(container.querySelector("h1")?.textContent).toBe(h1);
        expect(document.title).toBe(title);
        expect(document.title.length).toBeLessThan(60);
        expect(hoechstensEinDoppelpunkt(document.title)).toBe(true);
      });

      it("Meta beginnt mit dem Hauptwort, hat 150 bis 160 Zeichen und trägt die Zahlen aus den Daten", () => {
        zeige(Seite, pfad);
        const m = meta();
        expect(m.startsWith(h1)).toBe(true);
        expect(m.length).toBeGreaterThanOrEqual(150);
        expect(m.length).toBeLessThanOrEqual(160);
        expect(m).toContain(`${anzeige.length} `);
        expect(m).toContain(`${anzahlOhneZinsen(anzeige)} `);
        expect(m).not.toMatch(/[–—]/);
      });


      it("Schema: headline im WebPage-Knoten ist die H1 (falls gesetzt)", () => {
        const { container } = zeige(Seite, pfad);
        const k = webPage();
        if (k?.headline) expect(k.headline).toBe(container.querySelector("h1")?.textContent);
      });

      it("jede FAQ-Antwort steht im Quelltext (nicht nur im Schema)", () => {
        const { container } = zeige(Seite, pfad);
        const faq = [...document.head.querySelectorAll('script[type="application/ld+json"]')]
          .flatMap((s) => JSON.parse(s.textContent ?? "[]"))
          .find((k) => k["@type"] === "FAQPage");
        const fragen = faq.mainEntity as { name: string; acceptedAnswer: { text: string } }[];
        expect(fragen.length).toBeGreaterThan(0);
        // SEO117 (Elias 08.12.2026: keine eigenen Mengengrenzen): keine Obergrenze für Fragen.
        const sichtbar = (container.textContent ?? "").replace(/\s+/g, " ");
        for (const f of fragen) expect(sichtbar, f.name).toContain(f.acceptedAnswer.text.replace(/\s+/g, " "));
      });
    });
  }

  /* SEO93-04: alle Vergleiche der Vorschau (Deutschland). */
  const ALLE = [
    { name: "Depot", Seite: VergleichDepot, pfad: "/vergleich/depot" },
    { name: "Girokonto", Seite: VergleichGirokonto, pfad: "/vergleich/girokonto" },
    { name: "Geschäftskonto", Seite: VergleichGeschaeftskonto, pfad: "/vergleich/geschaeftskonto" },
    { name: "Edelmetalle", Seite: VergleichEdelmetalle, pfad: "/vergleich/edelmetalle" },
    { name: "Krypto", Seite: VergleichKrypto, pfad: "/vergleich/krypto" },
    { name: "ETF-Sparplan", Seite: VergleichEtfSparplan, pfad: "/vergleich/etf-sparplan" },
  ];

  for (const { name, Seite, pfad } of ALLE) {
    describe(`${name}: Vergleich wie Finanzfluss, kein Blog (SEO93-04)`, () => {
      it("kein „Das Wichtigste“, kein „Veröffentlicht“, kein November; Autor mit Bild, Name führt auf LinkedIn ohne das Wort, „Aktualisiert am“ Dezember", () => {
        const { container } = zeige(Seite, pfad);
        const text = container.textContent ?? "";
        expect(container.querySelector("#das-wichtigste")).toBeNull();
        expect(text).not.toContain("Das Wichtigste");
        expect(text).not.toContain("LinkedIn");
        expect(text).not.toMatch(/Veröffentlicht am/);
        expect(text).not.toMatch(/November 2026|11\/2026/);
        const namen = [...container.querySelectorAll('a[href*="linkedin.com"]')];
        expect(namen.length).toBeGreaterThan(0);
        for (const a of namen) expect(a.textContent?.trim()).toBe("Elias El-Gendy");
        expect(container.querySelector('img[src*="elias-autor"]')).not.toBeNull();
        // Der Seitenstand ist UPDATE_TAG, außer ein Beleg der Daten ist jünger (Krypto: Finst-Sicherheitsdaten vom 07.12.2026; VergleichsSeite seitenStand).
        // SEO116: Krypto trägt zusätzlich den Tag der inhaltlichen Änderung (`aktualisiert`, 08.12.2026: Kurz gesagt, Tabellen), wenn er jünger ist.
        // SEO117 (Prüfung Release 2, M-B): Depot, ETF-Sparplan, Edelmetalle und Girokonto haben im Release neue Plätze oder neue Abschnitte und tragen ebenfalls den 08.12.2026.
        const tagZahl = (t: string) => t.split(".").reverse().join("");
        const datenStand = juengsterStand(kryptoAnzeige, "16.09.2026");
        // SEO117 Runde 8: Depot und ETF-Sparplan bekamen am 09.12.2026 neue Karten unter „Mehr dazu im Blog“.
        // SEO118 Runde 10 (Paket A): Edelmetalle, Girokonto und Geschäftskonto bekamen am 09.12.2026 neue Fragen und Sätze.
        const stand = name === "Krypto" ? (tagZahl("09.12.2026") > tagZahl(datenStand) ? "09.12.2026" : datenStand) : ["Depot", "Edelmetalle"].includes(name) ? "21.12.2026" /* LG3: maxblue evidence read again */ : ["ETF-Sparplan", "Girokonto", "Geschäftskonto"].includes(name) ? "09.12.2026" : UPDATE_TAG;
        const erwartet = tagZahl(stand) > tagZahl(UPDATE_TAG) ? stand : UPDATE_TAG;
        expect(text).toContain(`Aktualisiert am: ${datumLang(erwartet)}`);
      });

      it("Title und H1 mit höchstens einem Doppelpunkt, Title unter 60 Zeichen ohne festen Zusatz (SEO106 K-Titel)", () => {
        const { container } = zeige(Seite, pfad);
        expect(hoechstensEinDoppelpunkt(container.querySelector("h1")?.textContent)).toBe(true);
        expect(hoechstensEinDoppelpunkt(document.title)).toBe(true);
        expect(document.title.length).toBeLessThan(60);
        // SEO106 K-Titel (Vault beitragsplan/titel/titel.tsv): die Titles stehen ohne „| finanzmuslim“, sonst kämen Depot, Girokonto und Geschäftskonto über 60.
        expect(document.title.endsWith("für Muslime"), document.title).toBe(false);
      });

      it("direkt unter der H1 steht als H2 die Unterzeile mit dem Monat des Updates", () => {
        const { container } = zeige(Seite, pfad);
        const unter = container.querySelector("h1")?.nextElementSibling;
        expect(unter?.tagName).toBe("H2");
        expect(unter?.textContent).toContain(UPDATE_MONAT);
      });

      it("Schema: dateModified und author ja, datePublished nein", () => {
        zeige(Seite, pfad);
        const k = webPage();
        expect(k?.dateModified).toMatch(/^2026-\d\d-\d\d$/);
        expect(k?.datePublished).toBeUndefined();
        expect(k?.author?.name).toBe("Elias El-Gendy");
      });

      it("oben der Vergleich, darunter der Beschreibungsblock mit Inhaltsverzeichnis und den Fragen im Quelltext", () => {
        const { container } = zeige(Seite, pfad);
        const text = (container.textContent ?? "").replace(/\s+/g, " ");
        const h1 = text.indexOf(container.querySelector("h1")!.textContent!);
        const fussnote = text.indexOf("Mit Stern markierte Links");
        const verzeichnis = container.querySelector('aside[aria-label="Inhaltsverzeichnis"]');
        expect(verzeichnis).not.toBeNull();
        const ersterAbschnitt = verzeichnis!.querySelector("a")!.getAttribute("href")!.slice(1);
        const block = text.indexOf(container.querySelector(`[id="${ersterAbschnitt}"]`)!.textContent!.replace(/\s+/g, " "), fussnote);
        expect(h1).toBeGreaterThanOrEqual(0);
        expect(fussnote).toBeGreaterThan(h1);
        expect(block).toBeGreaterThan(fussnote);
        const faq = [...document.head.querySelectorAll('script[type="application/ld+json"]')]
          .flatMap((s) => JSON.parse(s.textContent ?? "[]"))
          .find((k) => k["@type"] === "FAQPage");
        for (const f of faq.mainEntity as { name: string; acceptedAnswer: { text: string } }[]) {
          expect(text, f.name).toContain(f.acceptedAnswer.text.replace(/\s+/g, " "));
        }
      });
    });
  }

  it("Depot: dieselbe Zahl „ohne Zinsen nutzbar“ in Kopf, Meta und Ratgeber", () => {
    const { container } = zeige(VergleichDepot, "/vergleich/depot");
    const n = anzahlOhneZinsen(depotAnzeige);
    expect(meta()).toContain(`${n} ohne Zinsen nutzbar`);
    expect(container.textContent).toContain(`${n} der ${depotAnzeige.length} Depots kannst du ohne Zinsen nutzen`);
    expect(depotFragen().map((f) => f.antwort).join(" ")).toContain(`${n} ohne Zinsen nutzen`);
  });

  it("Girokonto: Kennzahl, Text, FAQ und Meta zählen dasselbe (SEO90: 50 gegen 51 der 57)", () => {
    const { container } = zeige(VergleichGirokonto, "/vergleich/girokonto");
    const n = anzahlOhneZinsen(girokontoAnzeige);
    const text = (container.textContent ?? "").replace(/\s+/g, " ");
    expect(meta()).toContain(`${n} ohne Zinsen nutzbar`);
    expect(text).toContain(`${n} der ${girokontoAnzeige.length} Konten kannst du ohne Zinsen nutzen`);
    expect(text).toMatch(new RegExp(`${n} ?Ohne Zinsen nutzbar`));
    expect(giroFragen().map((f) => f.antwort).join(" ")).toContain(`${n} ohne Zinsen nutzen`);
    expect(text).not.toMatch(new RegExp(`${n - 1} ?Ohne Zinsen nutzbar`));
  });

  /* VG22 (SEO99): Österreich Depot und Girokonto tragen einen eigenen Title ohne Klammerzusatz, die H1 nennt das Land. */
  for (const { name, Seite, pfad, h1, title } of [
    { name: "Depot", Seite: VergleichDepot, pfad: "/at/vergleich/depot", h1: "Depot Vergleich Österreich 2026", title: "Depot Vergleich Österreich 2026 für Muslime | finanzmuslim" },
    { name: "Girokonto", Seite: VergleichGirokonto, pfad: "/at/vergleich/girokonto", h1: "Girokonto Vergleich Österreich 2026", title: "Girokonto Vergleich Österreich 2026 für Muslime" },
  ]) {
    it(`Österreich ${name}: eigener Title unter 60 Zeichen mit höchstens einem Doppelpunkt, H1 mit Land, Meta 150 bis 160 Zeichen mit der Zahl der Länderliste`, () => {
      const { container } = zeige(Seite, pfad);
      expect(container.querySelector("h1")?.textContent).toBe(h1);
      expect(document.title).toBe(title);
      expect(document.title.length).toBeLessThan(60);
      expect(hoechstensEinDoppelpunkt(document.title)).toBe(true);
      expect(document.title).not.toContain("(");
      const m = meta();
      expect(m.startsWith(title.split(" | ")[0])).toBe(true);
      expect(m.length).toBeGreaterThanOrEqual(150);
      expect(m.length).toBeLessThanOrEqual(160);
      expect(m).toMatch(/: \d+ (Broker|Konten) geprüft/);
      expect(m).not.toMatch(/[–—]/);
    });
  }

  /* SEO117 (Elias 08.12.2026): Österreich zeigt den 8. Dezember (sichtbar und im Schema dateModified), die Schweiz bleibt beim Tag des Monats-Updates. */
  /* SEO117 Runde 8: Depot, ETF-Sparplan und Girokonto bekamen am 09.12.2026 Nebenwörter der österreichischen Suche (AT_AKTUALISIERT). */
  for (const { name, Seite, pfad, tag } of [
    { name: "Depot", Seite: VergleichDepot, pfad: "/vergleich/depot", tag: "09.12.2026" },
    { name: "ETF-Sparplan", Seite: VergleichEtfSparplan, pfad: "/vergleich/etf-sparplan", tag: "09.12.2026" },
    { name: "Girokonto", Seite: VergleichGirokonto, pfad: "/vergleich/girokonto", tag: "09.12.2026" },
    { name: "Edelmetalle", Seite: VergleichEdelmetalle, pfad: "/vergleich/edelmetalle", tag: "08.12.2026" },
    { name: "Krypto", Seite: VergleichKrypto, pfad: "/vergleich/krypto", tag: "09.12.2026" },
  ]) {
    it(`Österreich ${name}: „Aktualisiert am“ und Schema dateModified tragen den ${tag}`, () => {
      const { container } = zeige(Seite, `/at${pfad}`);
      const text = (container.textContent ?? "").replace(/\u00a0/g, " ");
      expect(text).toContain(`Aktualisiert am: ${datumLang(tag)}`);
      expect(text).not.toContain(`Aktualisiert am: ${datumLang(UPDATE_TAG)}`);
      expect(document.head.innerHTML).toContain(tag.split(".").reverse().join("-"));
    });
  }

  it("Depot: die Unterzeile trägt den Monat des Dezember-Updates (SEO93-04), das Hauptwort steht vorn", () => {
    const { container } = zeige(VergleichDepot, "/vergleich/depot");
    expect(container.textContent).toContain(`Das beste Depot für Muslime ${UPDATE_MONAT}`);
    expect(UPDATE_MONAT).toBe("12/2026");
  });

  // SEO117 R4 Prüfung A: „depot eröffnen“ (2.400) gehört der geplanten Seite /blog/depot-eroeffnen (Writer-Entwurf), hier nur als Satz, nicht als H2 (Kannibalisierung)
  it("Depot: H2 „So eröffnest du dein Depot“ ohne das Hauptwort der geplanten Seite, Satz „Willst du ein Depot eröffnen …“ bleibt", () => {
    const { container } = zeige(VergleichDepot, "/vergleich/depot");
    const h2 = container.querySelector("h2#depot-eroeffnen")!;
    expect(h2.textContent).toBe("So eröffnest du dein Depot");
    expect([...container.querySelectorAll("h2, h3")].some((h) => /^Depot eröffnen/i.test(h.textContent ?? ""))).toBe(false);
    expect(container.textContent).toContain("Willst du ein Depot eröffnen");
  });
});
