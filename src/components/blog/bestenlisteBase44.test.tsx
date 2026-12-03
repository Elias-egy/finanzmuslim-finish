import { cleanup, fireEvent, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { topDrei } from "@/components/blog/bausteine2";
import { Base44Aufruf, Base44AufrufRechts, Base44Eintrag, Base44Foto, Base44Inhalt, Base44Kopf, Base44Link, Base44Liste, Base44Schluss, Base44Seite, Base44Titelbild, Base44TitelbildLogos, DEPOT_AUFRUF_ZIEL, PartnerHinweis } from "./bestenlisteBase44";

// Prüfliste Bestenliste nach Base44 (SEO100, ~/.claude/handoffs/seo100-setup/pruefliste-bestenliste-base44.md), Bausteine in bestenlisteBase44.tsx.
const zeige = (ui: JSX.Element) => render(<MemoryRouter initialEntries={["/blog/x"]}>{ui}</MemoryRouter>).container;

describe("bestenlisteBase44: Bausteine der Bestenliste", () => {
  beforeAll(() => {
    vi.stubGlobal("ResizeObserver", class { observe() {} unobserve() {} disconnect() {} });
    vi.stubGlobal("IntersectionObserver", class { observe() {} unobserve() {} disconnect() {} });
  });

  const datum = { text: "16.08.2026", iso: "2026-08-16T09:00:00+02:00" };

  it("Kopf: Pfad „Blog / Titel“, Rubrik-Pille, Foto, Name, Datum und Teilen gestapelt, Teilen vor dem Bild, kein X und kein Folgen", () => {
    const c = zeige(
      <Base44Kopf titel="Ein Titel" rubrik="Depot" bild={<div data-testid="bild" />} veroeffentlicht={datum} aktualisiert={datum} url="https://finanzmuslim.com/blog/x" />,
    );
    expect(c.querySelector("nav")!.textContent).toBe("Blog / Ein Titel");
    expect(c.querySelector("nav a")!.getAttribute("href")).toBe("/blog");
    expect(c.querySelector("h1")!.textContent).toBe("Ein Titel");
    // R2: die Pille steht zwischen Pfad und Titel und trägt das Thema
    const pille = c.querySelector('[data-vorlage="rubrik"]')!;
    expect(pille.textContent).toBe("Depot");
    expect(c.querySelector("nav")!.compareDocumentPosition(pille) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(pille.compareDocumentPosition(c.querySelector("h1")!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    // gestapelt: Foto, darunter der Name, darunter das Datum, jeweils eigene Zeile
    const autor = c.querySelector('[data-vorlage="autorzeile"]')!;
    expect([...autor.children].map((k) => k.tagName)).toEqual(["IMG", "P", "P"]);
    expect(autor.textContent).toMatch(/Elias El-Gendy.*Veröffentlicht 16\.08\.2026.*Aktualisiert 16\.08\.2026/);
    const teilen = c.querySelector('[data-vorlage="teilen"]')!;
    expect([...teilen.querySelectorAll("a, button")].map((x) => x.getAttribute("aria-label"))).toEqual(["Auf LinkedIn teilen", "Auf WhatsApp teilen", "Link kopieren"]);
    expect(teilen.querySelectorAll("svg")[0].getAttribute("viewBox")).toBe("0 0 24 24");
    expect(teilen.querySelectorAll("svg").length).toBe(3);
    expect(c.textContent).not.toMatch(/Folgen| X /);
    // Am Handy (eine Spalte) steht Teilen über dem Bild: in der Dokumentreihenfolge davor
    const bild = c.querySelector('[data-testid="bild"]')!;
    expect(teilen.compareDocumentPosition(bild) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(c.querySelector("img")!.getAttribute("alt")).toBe("Elias El-Gendy");
  });

  it("Inhalt: weiße Karte mit Strichen, jeder Eintrag verlinkt, H3 eingerückt, Schrift 16/20, keine Lesezeit, keine Karte darunter", () => {
    const c = zeige(
      <Base44Inhalt
        eintraege={[
          { id: "a", titel: "Erstens" },
          { id: "b", titel: "01. Zweitens", tief: true },
        ]}
      />,
    );
    expect([...c.querySelectorAll("li a")].map((a) => a.getAttribute("href"))).toEqual(["#a", "#b"]);
    expect(c.querySelectorAll("li a span[aria-hidden]").length).toBe(2);
    expect(c.textContent).not.toMatch(/noch \d+ Min/);
    expect(c.querySelector('[data-vorlage="toc-kasten"]')!.className).toContain("bg-[hsl(var(--blog-karte))]");
    expect(c.querySelector("li a")!.className).toContain("text-[16px]");
    expect(c.querySelector("li a")!.className).toContain("leading-5");
    expect(c.querySelectorAll("li")[1].className).toContain("pl-[34px]");
    // Runde 3 (D8): mehr Platz: Zeilen mit 8 px Luft oben und unten, Innenabstand der Karte 28 px, Schrift bleibt
    expect(c.querySelector("li a")!.className).toContain("py-2");
    expect(c.querySelector('[data-vorlage="toc-kasten"]')!.className).toContain("p-7");
    // R4: keine Karte, die unter dem Verzeichnis aus dem Nichts erscheint
    expect(c.querySelector('[data-vorlage="inhalt-karte"]')).toBeNull();
    expect(c.querySelector("aside a[data-aufruf-fassung]")).toBeNull();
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
    // R8: Ecken gut abgerundet (16 px)
    expect(c.querySelector("figure img")!.className).toContain("rounded-[16px]");
    expect(c.querySelector("figcaption")).toBeNull();
    expect([...c.querySelectorAll("strong")].map((s) => s.textContent)).toEqual(["Passt zu:", "Das Wichtigste:", "Kosten:"]);
    expect(c.querySelectorAll("li").length).toBe(3);
  });

  it("Eintrag ohne Foto lässt die Stelle leer", () => {
    const c = zeige(<Base44Eintrag id="x" nummer={5} name="N" foto={null} absaetze={["a", "b"]} passtZu="p" punkte={["1", "2", "3"]} kosten="k" />);
    expect(c.querySelector("figure")).toBeNull();
    expect(c.querySelector("img")).toBeNull();
  });

  it("R6: drei Formen im Text, alle blau mit Körnung, ohne Etikett „Werbung“, mit großem Knopf, keine weiße Karte mit dunklem Rand", () => {
    for (const form of ["top3", "match", "top3-zwei"] as const) {
      const c = zeige(<Base44Aufruf form={form} titel="Titel" satz="Ein Satz." knopfText="Los" ziel="/x" />);
      const block = c.querySelector('[data-vorlage="aufruf-block"]')!;
      expect(block.getAttribute("data-form")).toBe(form);
      expect(block.className).toContain("text-white");
      expect(block.className).not.toContain("border-2");
      expect(block.textContent).not.toMatch(/Werbung/);
      const knopf = block.querySelector("a")!;
      expect(knopf.getAttribute("href")).toBe("/x");
      expect(knopf.className).toContain("min-h-[60px]");
      fireEvent.click(knopf);
      cleanup();
    }
  });

  it("Aufruf „top3“: drei Logos aus topDrei(), gelber Knopf, Standardziel der Depot-Vergleich (D1, D2)", () => {
    const c = zeige(<Base44Aufruf titel="Die Top 3 Depots für Muslime aus 70" knopfText="Zeig mir die Top 3" />);
    const block = c.querySelector('[data-vorlage="aufruf-block"]')!;
    expect(block.querySelectorAll("ol > li").length).toBe(3);
    const knopf = block.querySelector("a")!;
    expect(DEPOT_AUFRUF_ZIEL).toBe("/vergleich/depot");
    expect(knopf.getAttribute("href")).toBe(DEPOT_AUFRUF_ZIEL);
    // D1: das erste Logo ist die Nummer 1 des Depot-Vergleichs, nie von Hand
    const titel = [...block.querySelectorAll("ol > li [title]")].map((l) => l.getAttribute("title"));
    expect(titel).toEqual(topDrei().map((t) => t.anbieter.name));
    expect(knopf.className).toContain("bg-[hsl(var(--spark))]");
    expect(knopf.className).toContain("text-[18px]");
    expect(knopf.className).toContain("w-full");
  });

  it("Aufruf rechts: klebt, blau, drei Logos als Zeilen, gelber Knopf, ohne Werbung", () => {
    const c = zeige(<Base44AufrufRechts titel="Die Top 3" knopfText="Zu den Top 3" />);
    const r = c.querySelector('[data-vorlage="aufruf-rechts"]')!;
    expect(r.className).toContain("sticky");
    expect(r.className).toContain("text-white");
    expect(r.querySelectorAll("ol > li").length).toBe(3);
    expect(r.querySelector("a")!.getAttribute("href")).toBe(DEPOT_AUFRUF_ZIEL);
    expect(r.querySelector("a")!.className).toContain("bg-[hsl(var(--spark))]");
    expect(r.textContent).not.toMatch(/Werbung/);
    expect(r.querySelector("ol li [title]")!.getAttribute("title")).toBe(topDrei()[0].anbieter.name);
  });

  it("Aufruf und Schluss: eigene Logos über die Prop, ohne Angabe die drei vorderen Depots des Depot-Vergleichs", () => {
    const eigene = [
      { id: "a", name: "Norisbank", domain: "norisbank.de" },
      { id: "b", name: "BBBank", domain: "bbbank.de" },
      { id: "c", name: "Consorsbank", domain: "consorsbank.de" },
    ];
    for (const ui of [
      <Base44Aufruf titel="T" knopfText="K" ziel="/vergleich/girokonto" logos={eigene} />,
      <Base44Aufruf form="top3-zwei" titel="T" knopfText="K" ziel="/vergleich/girokonto" logos={eigene} />,
      <Base44AufrufRechts titel="T" knopfText="K" ziel="/vergleich/girokonto" logos={eigene} />,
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
    const namen = (c: HTMLElement) => [...c.querySelectorAll("ol li [title]")].map((l) => l.getAttribute("title"));
    expect(namen(s)).toEqual(namen(a));
    expect(namen(a)).toEqual(topDrei().map((t) => t.anbieter.name));
  });

  it("Link: Partnerlink mit rel sponsored, ohne Etikett „Werbung“, interner Link ohne", () => {
    const c = zeige(
      <p>
        <Base44Link href="/out/x" partner>
          Name*
        </Base44Link>
        <Base44Link href="/intern">Intern</Base44Link>
      </p>,
    );
    const a = c.querySelector('a[rel~="sponsored"]')!;
    expect(a.getAttribute("href")).toBe("/out/x");
    expect(c.querySelectorAll('[data-etikett="werbung"]').length).toBe(0);
    expect(c.textContent).not.toMatch(/Werbung/);
  });

  it("Foto: Ecken 16 px, keine Unterzeile", () => {
    const c = zeige(<Base44Foto foto={{ src: "/f.jpg", alt: "Alt", breite: 1600, hoehe: 816 }} />);
    expect(c.querySelector("img")!.className).toContain("rounded-[16px]");
    expect(c.querySelector("figcaption")).toBeNull();
  });

  it("Schluss: volle Breite, am Handy eine Bildschirmhöhe, gelber Knopf", () => {
    const c = zeige(<Base44Schluss titel="Titel" knopfText="Weiter" ziel="/vergleich/depot" />);
    const s = c.querySelector('[data-vorlage="schluss-aufruf"]')!;
    expect(s.className).toContain("min-h-[100svh]");
    expect(s.className).toContain("md:min-h-[630px]");
    expect(s.querySelector("a")!.className).toContain("bg-[hsl(var(--spark))]");
    expect(s.querySelector("a")!.getAttribute("href")).toBe("/vergleich/depot");
    expect(s.querySelector("a")!.className).toContain("min-h-[60px]");
    expect(s.textContent).not.toMatch(/Werbung/);
  });

  it("D3, N1, N2: Platz-Ziffern ohne Kreis, 13 px, fett, grau, nur Platz 1 im dunklen Ton des Akzents (lesbar); die Ziffer steht in der Reihe und im Schluss über dem Logo, nie darauf", () => {
    for (const ui of [<Base44Aufruf titel="T" knopfText="K" />, <Base44Aufruf form="top3-zwei" titel="T" knopfText="K" />, <Base44AufrufRechts titel="T" knopfText="K" />, <Base44Schluss titel="T" knopfText="K" ziel="/vergleich/depot" />]) {
      const c = zeige(ui);
      const ziffern = [...c.querySelectorAll("ol li b")];
      expect(ziffern.map((z) => z.textContent)).toEqual(["1", "2", "3"]);
      for (const z of ziffern) {
        expect(z.className).toContain("text-[13px]");
        expect(z.className).toContain("font-bold");
        expect(z.className).not.toMatch(/rounded|bg-|h-\[26px\]|w-\[26px\]/);
      }
      // N1: Platz 1 in --blog-akzent-text (dunkel), nie das helle Gold als Schrift auf Weiß
      expect(ziffern[0].className).toContain("--blog-akzent-text");
      expect(ziffern[0].className).not.toMatch(/text-\[hsl\(var\(--blog-akzent\)\)\]/);
      expect(ziffern[1].className).toContain("text-foreground/55");
      expect(ziffern[2].className).toContain("text-foreground/55");
      cleanup();
    }
    // N2: in Reihe und Schluss hat die Ziffer eine eigene Zeile über dem Logo (nicht absolut über der Kachel)
    for (const ui of [<Base44Aufruf titel="T" knopfText="K" />, <Base44Schluss titel="T" knopfText="K" ziel="/vergleich/depot" />]) {
      const c = zeige(ui);
      for (const li of c.querySelectorAll("ol li")) {
        const b = li.querySelector("b")!;
        expect(b.className).not.toContain("absolute");
        expect(li.className).toContain("flex-col");
        expect(b.nextElementSibling!.querySelector("[title]")).not.toBeNull();
        expect(b.contains(li.querySelector("[title]"))).toBe(false);
      }
      cleanup();
    }
  });

  it("D6: genau ein Hinweis zu Partnerlinks, klein und grau, mit dem Wortlaut aus SEO101-01", () => {
    const c = zeige(<PartnerHinweis />);
    const p = c.querySelector("p")!;
    expect(p.textContent).toBe("* Links mit Sternchen sind Partnerlinks. Eröffnest du darüber ein Konto oder Depot, bekomme ich eine Provision, für dich ohne Mehrkosten.");
    expect(p.className).toContain("text-[14px]");
    expect(p.className).toContain("text-muted-foreground");
  });

  it("Titelbild: Illustration ohne Wörter und ohne Zahl, Quadrat mit Marken-Zeichen, vier Eckmarken", () => {
    const c = zeige(<Base44Titelbild alt="Titelbild" />);
    const svg = c.querySelector("svg")!;
    expect(svg.getAttribute("aria-label")).toBe("Titelbild");
    expect(svg.querySelectorAll("text").length).toBe(0);
    expect((svg.textContent ?? "").trim()).toBe("");
    expect(svg.querySelectorAll("rect[width='8']").length).toBe(4);
  });

  it("Seite: drei Spalten ab xl (Inhalt links, weiße Mitte, Aufruf rechts), Schluss außerhalb des Rahmens", () => {
    const c = zeige(
      <Base44Seite kopf={<header />} inhalt={<aside data-testid="i" />} rechts={<aside data-testid="r" />} schluss={<aside data-testid="s" />} fuss={<p>Hinweis</p>}>
        <Base44Liste namen={[{ id: "a", text: "Eins" }]} />
      </Base44Seite>,
    );
    const raster = c.querySelector('[data-vorlage="raster"]')!;
    expect(raster.className).toContain("xl:grid-cols-[250px_minmax(0,1fr)_250px]");
    expect(raster.className).toContain("min-[1440px]:grid-cols-[290px_minmax(0,1fr)_290px]");
    const kinder = [...raster.children];
    expect(kinder[0].querySelector('[data-testid="i"]')).not.toBeNull();
    expect(kinder[1].getAttribute("data-vorlage")).toBe("beitragstext");
    expect(kinder[2].querySelector('[data-testid="r"]')).not.toBeNull();
    // Mitte weiß, mit Rand
    expect(kinder[1].className).toContain("xl:bg-[hsl(var(--blog-karte))]");
    expect(kinder[1].className).toContain("xl:border");
    expect(c.querySelector('[data-vorlage="beitragstext"] ol li a')!.getAttribute("href")).toBe("#a");
    expect(c.querySelector('[data-vorlage="beitragsrahmen"] > [data-testid="s"]')).toBeNull();
    expect(c.querySelector('[data-vorlage="beitragsrahmen"] > div > aside[data-testid="s"]')).not.toBeNull();
  });

  // Runde 4, A4: „Entdecke unsere Nr. 1“ führt direkt zum Anbieter der Nr. 1 als Partnerlink, mit Sternchen und rel sponsored, in allen drei Formen und im Schluss.
  it("A4: Aufruf, Karte rechts und Schluss mit `partner`: Link auf /out/…, rel sponsored, Sternchen am Knopftext", () => {
    for (const form of ["top3", "match", "top3-zwei"] as const) {
      const c = zeige(<Base44Aufruf form={form} titel="T" knopfText="Entdecke unsere Nr. 1" ziel="/out/s-broker" partner />);
      const a = c.querySelector('[data-vorlage="aufruf-block"] a')!;
      expect(a.getAttribute("href"), form).toBe("/out/s-broker");
      expect(a.getAttribute("rel"), form).toContain("sponsored");
      expect(a.textContent, form).toBe("Entdecke unsere Nr. 1*");
      cleanup();
    }
    const rechts = zeige(<Base44AufrufRechts titel="T" knopfText="Entdecke unsere Nr. 1" ziel="/out/s-broker" partner />).querySelector("a")!;
    expect(rechts.getAttribute("rel")).toContain("sponsored");
    expect(rechts.textContent).toBe("Entdecke unsere Nr. 1*");
    cleanup();
    const schluss = zeige(<Base44Schluss titel="T" knopfText="Ich möchte halal anlegen" ziel="/out/s-broker" partner />).querySelector("a")!;
    expect(schluss.getAttribute("href")).toBe("/out/s-broker");
    expect(schluss.getAttribute("rel")).toContain("sponsored");
    expect(schluss.textContent).toBe("Ich möchte halal anlegen*");
    cleanup();
    // ohne `partner`: interner Link ohne Sternchen
    const intern = zeige(<Base44Aufruf titel="T" knopfText="Zeig mir den Vergleich" />).querySelector('[data-vorlage="aufruf-block"] a')!;
    expect(intern.getAttribute("rel")).toBeNull();
    expect(intern.textContent).toBe("Zeig mir den Vergleich");
  });

  // Runde 4, A2: Knopf größer und kräftiger als vorher (52 px, 17 px)
  it("A2: gelber und weißer Knopf mindestens 60 px hoch, Schrift 18 px fett", () => {
    const gelb = zeige(<Base44Aufruf titel="T" knopfText="Zeig mir den Vergleich" />).querySelector("a")!;
    expect(gelb.className).toMatch(/min-h-\[60px\]/);
    expect(gelb.className).toMatch(/text-\[18px\]/);
    expect(gelb.className).toMatch(/font-bold/);
    cleanup();
    const weiss = zeige(<Base44Aufruf form="match" titel="T" knopfText="Finde dein Match" />).querySelector("a")!;
    expect(weiss.className).toMatch(/min-h-\[60px\]/);
  });

  // Runde 4, H1: Titelbild in blau mit der Zahl, „Halal ETFs“, dem finanzmuslim-Logo und den Logos der Anbieter, kein Podest
  it("H1: Titelbild mit Logos: blauer Grund, Zahl, Bezeichnung, Wortmarke, ein Logo je Anbieter, kein Podest und keine Platz-Ziffer", () => {
    const c = zeige(
      <Base44TitelbildLogos zahl={7} bezeichnung="Halal ETFs" logos={[{ name: "iShares", src: "/a.webp" }, { name: "HSBC", src: "/b.webp" }]} alt="Beschreibung" />,
    );
    const bild = c.querySelector('[data-vorlage="titelbild-logos"]')!;
    expect(bild.getAttribute("role")).toBe("img");
    expect(bild.textContent).toMatch(/finanzmuslim/);
    expect(bild.querySelector('[data-vorlage="titelbild-zahl"]')!.textContent).toBe("7");
    expect(bild.textContent).toMatch(/7 Halal ETFs/);
    expect([...bild.querySelectorAll("img")].map((i) => i.getAttribute("src"))).toEqual(["/a.webp", "/b.webp"]);
    expect(bild.querySelector("[data-platz], [data-vorlage='nr-eins']")).toBeNull();
  });
});
