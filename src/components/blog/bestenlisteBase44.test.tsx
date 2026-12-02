import { cleanup, fireEvent, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { TOP3_ZIEL } from "@/config/top3Ziel";
import { Base44Aufruf, Base44Eintrag, Base44Inhalt, Base44Kopf, Base44Liste, Base44Schluss, Base44Seite, Base44Titelbild } from "./bestenlisteBase44";

// Prüfliste Bestenliste nach Base44 (SEO100, ~/.claude/handoffs/seo100-setup/pruefliste-bestenliste-base44.md), Bausteine in bestenlisteBase44.tsx.
const zeige = (ui: JSX.Element) => render(<MemoryRouter initialEntries={["/blog/x"]}>{ui}</MemoryRouter>).container;

describe("bestenlisteBase44: Bausteine der Bestenliste", () => {
  beforeAll(() => {
    vi.stubGlobal("ResizeObserver", class { observe() {} unobserve() {} disconnect() {} });
    vi.stubGlobal("IntersectionObserver", class { observe() {} unobserve() {} disconnect() {} });
  });

  const datum = { text: "16.08.2026", iso: "2026-08-16T09:00:00+02:00" };

  it("Kopf: Pfad „Blog / Titel“, keine Rubrik, Autor, Teilen mit drei Zeichen ohne X und ohne Folgen, Teilen vor dem Bild", () => {
    const c = zeige(<Base44Kopf titel="Ein Titel" bild={<div data-testid="bild" />} veroeffentlicht={datum} aktualisiert={datum} url="https://finanzmuslim.com/blog/x" />);
    expect(c.querySelector("nav")!.textContent).toBe("Blog / Ein Titel");
    expect(c.querySelector("nav a")!.getAttribute("href")).toBe("/blog");
    expect(c.querySelector("h1")!.textContent).toBe("Ein Titel");
    expect(c.textContent).toContain("Elias El-Gendy");
    expect(c.textContent).toMatch(/Veröffentlicht 16\.08\.2026.*Aktualisiert 16\.08\.2026/);
    const teilen = c.querySelector('[data-vorlage="teilen"]')!;
    expect([...teilen.querySelectorAll("a, button")].map((x) => x.getAttribute("aria-label"))).toEqual(["Auf LinkedIn teilen", "Auf WhatsApp teilen", "Link kopieren"]);
    // Marken-Zeichen: ein svg-Pfad je Zeichen, 20 × 20
    expect(teilen.querySelectorAll("svg")[0].getAttribute("viewBox")).toBe("0 0 24 24");
    expect(teilen.querySelectorAll("svg").length).toBe(3);
    expect(c.textContent).not.toMatch(/Folgen| X /);
    // Am Handy (eine Spalte) steht Teilen über dem Bild: in der Dokumentreihenfolge davor
    const bild = c.querySelector('[data-testid="bild"]')!;
    expect(teilen.compareDocumentPosition(bild) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(c.querySelector("img")!.getAttribute("alt")).toBe("Elias El-Gendy");
  });

  it("Inhalt: graue Spalte mit Strichen, jeder Eintrag verlinkt, keine Lesezeit, Karte erst weit unten", () => {
    const c = zeige(
      <Base44Inhalt
        eintraege={[
          { id: "a", titel: "Erstens" },
          { id: "b", titel: "01. Zweitens", tief: true },
        ]}
        karte={{ titel: "Die Top 3", knopfText: "Zu den Top 3" }}
      />,
    );
    expect([...c.querySelectorAll("li a")].map((a) => a.getAttribute("href"))).toEqual(["#a", "#b"]);
    expect(c.querySelectorAll("li a span[aria-hidden]").length).toBe(2);
    expect(c.textContent).not.toMatch(/noch \d+ Min/);
    expect(c.querySelector('[data-vorlage="inhalt-karte"]')).toBeNull();
  });

  it("Eintrag: H3 „01. Name“, Foto ohne Unterzeile, Passt zu, Das Wichtigste, Kosten", () => {
    const c = zeige(
      <Base44Eintrag
        id="x"
        nummer={1}
        name="Name"
        foto={{ src: "/f.jpg", alt: "Foto", breite: 1280, hoehe: 720 }}
        absaetze={["Eins.", "Zwei."]}
        passtZu="zum Einstieg"
        punkte={["a", "b", "c"]}
        kosten="0,30 % im Jahr"
      />,
    );
    expect(c.querySelector("h3")!.textContent).toBe("01. Name");
    expect(c.querySelector("figure img")!.getAttribute("src")).toBe("/f.jpg");
    expect(c.querySelector("figcaption")).toBeNull();
    expect([...c.querySelectorAll("strong")].map((s) => s.textContent)).toEqual(["Passt zu:", "Das Wichtigste:", "Kosten:"]);
    expect(c.querySelectorAll("li").length).toBe(3);
  });

  it("Eintrag ohne Foto lässt die Stelle leer", () => {
    const c = zeige(<Base44Eintrag id="x" nummer={5} name="N" foto={null} absaetze={["a", "b"]} passtZu="p" punkte={["1", "2", "3"]} kosten="k" />);
    expect(c.querySelector("figure")).toBeNull();
    expect(c.querySelector("img")).toBeNull();
  });

  it("Aufruf C3: ein Block, Titel, drei Logos, gelber Knopf auf die Top-3-Seite", () => {
    const c = zeige(<Base44Aufruf titel="Die Top 3 Depots für Muslime aus 70" knopfText="Zeig mir die Top 3" />);
    const block = c.querySelector('[data-vorlage="aufruf-block"]')!;
    expect(block.querySelectorAll("ol > li").length).toBe(3);
    const knopf = block.querySelector("a")!;
    expect(knopf.getAttribute("href")).toBe(TOP3_ZIEL);
    expect(knopf.className).toContain("bg-[hsl(var(--spark))]");
    // B24: 52 px hoch, Schrift 17 px, ganze Breite
    expect(knopf.className).toContain("min-h-[52px]");
    expect(knopf.className).toContain("text-[17px]");
    expect(knopf.className).toContain("w-full");
    // Pflicht: Etikett „Werbung“ am Aufruf
    expect(block.querySelector('[data-etikett="werbung"]')!.textContent).toBe("Werbung");
    fireEvent.click(knopf);
  });

  it("Aufruf und Schluss: eigene Logos über die Prop, ohne Angabe die Top 3 der Top-3-Seite", () => {
    const eigene = [
      { id: "a", name: "Norisbank", domain: "norisbank.de" },
      { id: "b", name: "BBBank", domain: "bbbank.de" },
      { id: "c", name: "Consorsbank", domain: "consorsbank.de" },
    ];
    for (const ui of [
      <Base44Aufruf titel="T" knopfText="K" ziel="/vergleich/girokonto" logos={eigene} />,
      <Base44Schluss titel="T" knopfText="K" ziel="/vergleich/girokonto" logos={eigene} />,
    ]) {
      const c = zeige(ui);
      const namen = [...c.querySelectorAll("ol li")].map((li) => li.querySelector("img")?.getAttribute("alt") ?? li.querySelector("[title]")?.getAttribute("title") ?? li.textContent ?? "");
      expect(namen.join(" | ")).toMatch(/Norisbank.*BBBank.*Consorsbank/);
      expect(namen.join(" | ")).not.toMatch(/flatex|Smartbroker/i);
      cleanup();
    }
    const a = zeige(<Base44Aufruf titel="T" knopfText="K" />);
    const s = zeige(<Base44Schluss titel="T" knopfText="K" ziel="/vergleich/depot" />);
    const namen = (c: HTMLElement) => [...c.querySelectorAll("ol li")].map((li) => li.querySelector("img")?.getAttribute("alt") ?? li.querySelector("[title]")?.getAttribute("title") ?? li.textContent ?? "");
    expect(namen(s)).toEqual(namen(a));
  });

  it("Schluss: volle Breite, am Handy eine Bildschirmhöhe, gelber Knopf", () => {
    const c = zeige(<Base44Schluss titel="Titel" knopfText="Weiter" ziel="/vergleich/depot" />);
    const s = c.querySelector('[data-vorlage="schluss-aufruf"]')!;
    expect(s.className).toContain("min-h-[100svh]");
    expect(s.className).toContain("md:min-h-[630px]");
    expect(s.querySelector("a")!.className).toContain("bg-[hsl(var(--spark))]");
    expect(s.querySelector("a")!.getAttribute("href")).toBe("/vergleich/depot");
    expect(s.querySelector("a")!.className).toContain("min-h-[52px]");
    expect(s.querySelector('[data-etikett="werbung"]')).not.toBeNull();
  });

  it("Titelbild: Illustration ohne Wörter und ohne Zahl, Quadrat mit Marken-Zeichen, vier Eckmarken", () => {
    const c = zeige(<Base44Titelbild alt="Titelbild" />);
    const svg = c.querySelector("svg")!;
    expect(svg.getAttribute("aria-label")).toBe("Titelbild");
    expect(svg.querySelectorAll("text").length).toBe(0);
    expect((svg.textContent ?? "").trim()).toBe("");
    expect(svg.querySelectorAll("rect[width='8']").length).toBe(4);
  });

  it("Seite und Liste: Spalte links nur mit Inhalt, Text rechts, Schluss außerhalb des Rahmens", () => {
    const c = zeige(
      <Base44Seite kopf={<header />} inhalt={<aside data-testid="i" />} schluss={<aside data-testid="s" />} fuss={<p>Hinweis</p>}>
        <Base44Liste namen={[{ id: "a", text: "Eins" }]} />
      </Base44Seite>,
    );
    expect(c.querySelector('[data-vorlage="beitragstext"] ol li a')!.getAttribute("href")).toBe("#a");
    expect(c.querySelector('[data-vorlage="beitragsrahmen"] > [data-testid="s"]')).toBeNull();
    expect(c.querySelector('[data-vorlage="beitragsrahmen"] > div > aside[data-testid="s"]')).not.toBeNull();
  });
});
