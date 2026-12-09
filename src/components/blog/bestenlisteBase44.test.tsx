import { cleanup, fireEvent, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { topDrei } from "@/components/blog/bausteine2";
import { DEPOTS_GETESTET, FRAGEN, KONTEN_GETESTET, naechsteFrage } from "@/data/halalFinanzCheckKern";
import { Base44Aufruf, Base44AufrufRechts, Base44Eintrag, Base44Foto, Base44Inhalt, Base44Kopf, Base44Link, Base44Liste, Base44SatzAufruf, Base44Schluss, Base44Seite, Base44Titelbild, Base44TitelbildLogos, DEPOT_AUFRUF_ZIEL, FLAECHE_JE_FORM, PartnerHinweis, SELBSTTEST_TEXT, selbsttestTitel, top3Versatz } from "./bestenlisteBase44";

// Prüfliste Bestenliste nach Base44 (SEO100, ~/.claude/handoffs/seo100-setup/pruefliste-bestenliste-base44.md), Bausteine in bestenlisteBase44.tsx.
const zeige = (ui: JSX.Element) => render(<MemoryRouter initialEntries={["/blog/x"]}>{ui}</MemoryRouter>).container;

describe("bestenlisteBase44: Bausteine der Bestenliste", () => {
  beforeAll(() => {
    vi.stubGlobal("ResizeObserver", class { observe() {} unobserve() {} disconnect() {} });
    vi.stubGlobal("IntersectionObserver", class { observe() {} unobserve() {} disconnect() {} });
  });

  const datum = { text: "16.08.2026", iso: "2026-08-16T09:00:00+02:00" };

  it("Kopf: Pfad „Blog / Titel“, keine Rubrik-Pille, Foto, Name, Datum und Teilen gestapelt, Teilen vor dem Bild, kein X und kein Folgen", () => {
    const c = zeige(
      <Base44Kopf titel="Ein Titel" bild={<div data-testid="bild" />} veroeffentlicht={datum} aktualisiert={datum} url="https://finanzmuslim.com/blog/x" />,
    );
    expect(c.querySelector("nav")!.textContent).toBe("Blog / Ein Titel");
    expect(c.querySelector("nav a")!.getAttribute("href")).toBe("/blog");
    expect(c.querySelector("h1")!.textContent).toBe("Ein Titel");
    // SEO103-04: ohne Rubrik (Adresse nicht im Register, keine Angabe) kein Übertitel
    expect(c.querySelector('[data-vorlage="rubrik"]')).toBeNull();
    // Durchgang 2 (R2): Foto, daneben (Handy) bzw. darunter (ab md) Name und Datum je in eigener Zeile
    const autor = c.querySelector('[data-vorlage="autorzeile"]')!;
    expect([...autor.children].map((k) => k.tagName)).toEqual(["IMG", "DIV"]);
    expect([...autor.children[1].children].map((k) => k.tagName)).toEqual(["P", "P"]);
    for (const k of ["flex", "md:block"]) expect(autor.className).toContain(k);
    // Schritt 2 (W6): am Handy 28/36 wie Base44, bis zu drei Zeilen; SEO103-04: Pfad ganz sichtbar, 12 px am Handy wie Base44
    expect(c.querySelector("h1")!.className).toContain("text-[28px]");
    expect(c.querySelector("h1")!.className).toContain("leading-[36px]");
    expect(c.querySelector("nav")!.className).not.toContain("truncate");
    expect(c.querySelector("nav")!.className).toContain("text-[12px]");
    expect(autor.textContent).toMatch(/Elias El-Gendy.*Veröffentlicht 16\.08\.2026.*Aktualisiert 16\.08\.2026/);
    const teilen = c.querySelector('[data-vorlage="teilen"]')!;
    expect([...teilen.querySelectorAll("a, button")].map((x) => x.getAttribute("aria-label"))).toEqual(["Auf LinkedIn teilen", "Auf WhatsApp teilen", "Auf Facebook teilen", "Link kopieren"]);
    expect(teilen.querySelectorAll("svg")[0].getAttribute("viewBox")).toBe("0 0 24 24");
    expect(teilen.querySelectorAll("svg").length).toBe(4);
    expect(teilen.querySelector('a[aria-label="Auf Facebook teilen"]')!.getAttribute("href")).toMatch(/^https:\/\/www\.facebook\.com\/sharer\/sharer\.php\?u=https%3A%2F%2Ffinanzmuslim\.com%2Fblog%2Fx$/);
    expect(c.textContent).not.toMatch(/Folgen| X /);
    // Am Handy (eine Spalte) steht Teilen über dem Bild: in der Dokumentreihenfolge davor
    const bild = c.querySelector('[data-testid="bild"]')!;
    expect(teilen.compareDocumentPosition(bild) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(c.querySelector("img")!.getAttribute("alt")).toBe("Elias El-Gendy");
  });

  it("Kopf (SEO103-04): Rubrik als kleiner Übertitel wie Base44, eckig auf Beige, und im Pfad „Blog / Rubrik / Titel“ mit Link zum Vergleich", () => {
    const c = zeige(
      <Base44Kopf titel="Ein Titel" rubrik="Depot" rubrikZiel="/vergleich/depot" bild={<div />} veroeffentlicht={datum} aktualisiert={datum} url="https://finanzmuslim.com/blog/x" />,
    );
    expect(c.querySelector("nav")!.textContent).toBe("Blog / Depot / Ein Titel");
    expect([...c.querySelectorAll("nav a")].map((a) => a.getAttribute("href"))).toEqual(["/blog", "/vergleich/depot"]);
    const rubrik = c.querySelector('[data-vorlage="rubrik"]')!;
    expect(rubrik.textContent).toBe("Depot");
    const marke = rubrik.querySelector("a")!;
    expect(marke.className).toContain("bg-[hsl(var(--blog-rubrik))]");
    expect(marke.className).not.toContain("rounded");
    // vor dem Titel
    expect(rubrik.compareDocumentPosition(c.querySelector("h1")!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("Kopf: lange Titel (über 75 Zeichen) nur über die Größe kleiner, kurze bleiben 28/36; der Wortlaut bleibt; Titelbild endet am Handy bei Fensterhöhe minus 72 px", () => {
    const kurz = zeige(<Base44Kopf titel="Ein kurzer Titel" bild={<div />} veroeffentlicht={datum} aktualisiert={datum} url="https://finanzmuslim.com/blog/x" />);
    expect(kurz.querySelector("h1")!.className).toContain("text-[28px]");
    expect(kurz.querySelector("h1")!.className).toContain("tracking-[-0.02em]");
    cleanup();
    const lang = "Scalable Capital vs Trade Republic vs S Broker: Welches Depot ist das beste für Muslime in 2026?";
    const c = zeige(<Base44Kopf titel={lang} bild={<div />} veroeffentlicht={datum} aktualisiert={datum} url="https://finanzmuslim.com/blog/x" />);
    expect(c.querySelector("h1")!.textContent).toBe(lang);
    expect(c.querySelector("h1")!.className).toContain("text-[23px]");
    expect(c.querySelector("h1")!.className).toContain("leading-[30px]");
    // SEO104 kopf: Laufweite wie Base44 (kurz -0.02em, lang -0.03em), nicht mehr -0.045em
    expect(c.querySelector("h1")!.className).toContain("tracking-[-0.03em]");
    expect(c.querySelector("h1")!.className).not.toContain("tracking-[-0.045em]");
    expect(c.querySelector("h1")!.className).not.toContain("text-[28px]");
    // SEO103-04: am Handy keine Mindesthöhe mehr (das Loch über dem Titel ist zu)
    expect(c.querySelector('[data-vorlage="beitragskopf"]')!.className).not.toContain("min-h-[calc(100svh-164px)]");
  });

  it("Pfad wie Base44 (SEO104 kopf): Liste mit Umbruch, der volle Titel als letzter Punkt, nie gekürzt", () => {
    const lang = "Scalable Capital vs Trade Republic vs S Broker: Welches Depot ist das beste für Muslime in 2026?";
    const c = zeige(<Base44Kopf titel={lang} bild={<div />} veroeffentlicht={datum} aktualisiert={datum} url="https://finanzmuslim.com/blog/x" rubrik="Depot" />);
    const ol = c.querySelector('nav[aria-label="Brotkrumen"] ol')!;
    expect(ol.className).toContain("flex-wrap");
    expect([...ol.children].map((li) => li.tagName)).toEqual(["LI", "LI", "LI"]);
    expect(ol.lastElementChild!.getAttribute("aria-current")).toBe("page");
    expect(ol.lastElementChild!.textContent).toBe(lang);
    expect(ol.innerHTML).not.toMatch(/truncate|text-ellipsis|line-clamp|…/);
  });

  it("Fläche je Rolle (R1.40, R1.49, Elias SEO103-04/09): Top 3 gelb mit blauem Knopf, Selbsttest blau mit gelbem Knopf, Platz 1 grau mit gelbem Knopf; `erster` ist nur die Marke", () => {
    expect(FLAECHE_JE_FORM).toEqual({ top3: "gelb", match: "blau", eins: "grau" });
    const nr1 = { id: "s-broker", name: "S Broker", domain: "sbroker.de" };
    const erwartet = {
      top3: { flaeche: "gelb", schrift: "text-[hsl(var(--spark-foreground))]", knopf: /bg-primary/ },
      match: { flaeche: "blau", schrift: "text-white", knopf: /bg-spark/ },
      eins: { flaeche: "grau", schrift: "text-[hsl(var(--spark-foreground))]", knopf: /bg-\[hsl\(var\(--spark\)\)\]/ },
    } as const;
    for (const form of ["top3", "match", "eins"] as const) {
      const block = zeige(<Base44Aufruf erster form={form} titel="T" knopfText="Los" ziel="/x" logos={[nr1]} />).querySelector('[data-vorlage="aufruf-block"]')!;
      expect(block.getAttribute("data-flaeche"), form).toBe(erwartet[form].flaeche);
      expect(block.getAttribute("data-erster"), form).toBe("ja");
      expect(block.className, form).toContain(erwartet[form].schrift);
      expect(block.querySelector("a")!.className, form).toMatch(erwartet[form].knopf);
      cleanup();
      const ohne = zeige(<Base44Aufruf form={form} titel="T" knopfText="Los" ziel="/x" logos={[nr1]} />).querySelector('[data-vorlage="aufruf-block"]')!;
      expect(ohne.getAttribute("data-erster"), form).toBeNull();
      expect(ohne.getAttribute("data-flaeche"), form).toBe(erwartet[form].flaeche);
      cleanup();
    }
    // eigene Fläche: Beige mit gelbem Knopf, dunkle Schrift, Kachel mit feinem Rand; Gelb bekommt immer den blauen Knopf
    const beige = zeige(<Base44Aufruf form="top3" flaeche="beige" titel="T" knopfText="Los" ziel="/x" />).querySelector('[data-vorlage="aufruf-block"]')! as HTMLElement;
    expect(beige.getAttribute("data-flaeche")).toBe("beige");
    expect(beige.style.backgroundColor).toBe("rgb(221, 216, 210)");
    expect(beige.querySelector("a")!.className).toContain("bg-[hsl(var(--spark))]");
    expect(beige.querySelector("ol > li")!.className).toContain("border-[#e6e8ee]");
    cleanup();
    const grau = zeige(<Base44Aufruf form="eins" titel="T" knopfText="Los" ziel="/x" logos={[nr1]} />).querySelector('[data-vorlage="aufruf-block"]')! as HTMLElement;
    expect(grau.style.backgroundColor).toBe("rgb(238, 236, 235)");
  });

  it("Karte rechts: blau (Elias SEO104-00 „passt“), Beige als Ausweichfarbe mit dunkler Schrift", () => {
    const blau = zeige(<Base44AufrufRechts titel="T" knopfText="Los" ziel="/x" />).querySelector('[data-vorlage="aufruf-rechts"]')!;
    expect(blau.getAttribute("data-flaeche")).toBe("blau");
    expect(blau.className).toContain("text-white");
    cleanup();
    const beige = zeige(<Base44AufrufRechts flaeche="beige" titel="T" knopfText="Los" ziel="/x" />).querySelector('[data-vorlage="aufruf-rechts"]')!;
    expect(beige.getAttribute("data-flaeche")).toBe("beige");
    expect(beige.className).toContain("text-[hsl(var(--spark-foreground))]");
  });

  it("Selbsttest-Titel (SEO103-09): Depot „Günstig starten? Welches der n Depots passt zu dir?“, Konto „Welches der n Konten passt zu dir?“", () => {
    expect(selbsttestTitel("depot", 70)).toBe("Günstig starten? Welches der 70 Depots passt zu dir?");
    expect(selbsttestTitel("konto", 57)).toBe("Welches der 57 Konten passt zu dir?");
  });

  it("Titelbild-Rahmen (R1.17): Base44Titelbild und Base44TitelbildLogos tragen am Handy 20 px Rand in der Hintergrundfarbe", () => {
    const a = zeige(<Base44Titelbild alt="F" />).querySelector('[data-vorlage="titelbild-rahmen"]')!;
    expect(a.className).toContain("px-5");
    expect(a.querySelector('[data-vorlage="titelbild-illustration"]')).not.toBeNull();
    cleanup();
    const b = zeige(<Base44TitelbildLogos zahl={7} bezeichnung="Halal ETFs" logos={[]} alt="x" />).querySelector('[data-vorlage="titelbild-rahmen"]')!;
    expect(b.className).toContain("px-5");
    expect(b.querySelector('[data-vorlage="titelbild-logos"]')).not.toBeNull();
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

  it("Inhalt mit `immerKleben`: die Spalte klebt immer unter der Kopfleiste, die Karte scrollt in sich", () => {
    const c = zeige(<Base44Inhalt immerKleben eintraege={[{ id: "a", titel: "Erstens" }]} />);
    const aside = c.querySelector("aside")!;
    expect(aside.className).toContain("sticky");
    expect(aside.className).toContain("top-[100px]");
    const kasten = c.querySelector('[data-vorlage="toc-kasten"]')!;
    expect(kasten.className).toContain("max-h-[calc(100vh-116px)]");
    expect(kasten.className).toContain("overflow-y-auto");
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

  it("R6: Top 3 und Selbsttest im Text, ohne Etikett „Werbung“, mit großem Knopf, keine weiße Karte mit dunklem Rand", () => {
    for (const form of ["top3", "match"] as const) {
      const c = zeige(<Base44Aufruf form={form} titel="Titel" satz="Ein Satz." knopfText="Los" ziel="/x" />);
      const block = c.querySelector('[data-vorlage="aufruf-block"]')!;
      expect(block.getAttribute("data-form")).toBe(form);
      expect(block.className).not.toContain("border-2");
      expect(block.textContent).not.toMatch(/Werbung/);
      const knopf = block.querySelector("a")!;
      expect(knopf.getAttribute("href")).toBe("/x");
      expect(knopf.className).toContain("min-h-[60px]");
      fireEvent.click(knopf);
      cleanup();
    }
  });

  it("Aufruf „top3“: drei Logos aus topDrei(), blauer Knopf auf gelber Fläche, Standardziel das Top-3-Freebie (D1, D2, R1.43)", () => {
    const c = zeige(<Base44Aufruf titel="Die Top 3 Depots für Muslime aus 70" knopfText="Zeig mir die Top 3" />);
    const block = c.querySelector('[data-vorlage="aufruf-block"]')!;
    expect(block.querySelectorAll("ol > li").length).toBe(3);
    const knopf = block.querySelector("a")!;
    expect(DEPOT_AUFRUF_ZIEL).toBe("/vergleich/depot");
    expect(knopf.getAttribute("href")).toBe("/vorlagen/broker-vergleich");
    // D1: das erste Logo ist die Nummer 1 des Depot-Vergleichs, nie von Hand
    const titel = [...block.querySelectorAll("ol > li [title]")].map((l) => l.getAttribute("title"));
    expect(titel).toEqual(topDrei().map((t) => t.anbieter.name));
    expect(knopf.className).toContain("bg-primary");
    expect(knopf.className).toContain("text-[18px]");
    expect(knopf.className).toContain("w-full");
  });

  it("Aufruf rechts: klebt und läuft mit (Durchgang 2, R1), blau, wiederholt den Schluss mit einem Logo ohne Ziffer, gelber Knopf, ohne Werbung", () => {
    const nr1 = { id: "s-broker", name: "S Broker", domain: "sbroker.de" };
    const c = zeige(<Base44AufrufRechts titel="Die Top 3" knopfText="Ich möchte starten" ziel="/out/s-broker" logo={nr1} partner />);
    const r = c.querySelector('[data-vorlage="aufruf-rechts"]')!;
    expect(r.className).toContain("sticky");
    expect(r.className).toContain("top-[100px]");
    expect(r.className).toContain("text-white");
    expect(r.textContent).toContain("Die Top 3");
    // ein Logo, keine Liste mit drei Plätzen, keine Ziffer
    expect(r.querySelectorAll("[data-ein-logo]").length).toBe(1);
    expect(r.querySelectorAll("ol, ol li, b").length).toBe(0);
    expect(r.textContent).not.toMatch(/Unsere Nr\. 1|Platz \d/);
    const a = r.querySelector("a")!;
    expect(a.getAttribute("href")).toBe("/out/s-broker");
    expect(a.getAttribute("rel")).toBe("sponsored nofollow");
    expect(a.className).toContain("bg-[hsl(var(--spark))]");
    expect(a.className).toContain("rounded-full");
    expect(a.textContent).toBe("Ich möchte starten");
    // der Knopf nennt den Anbieter im zugänglichen Namen, weil der kurze Text ihn nicht nennt
    expect(a.getAttribute("aria-label")).toBe("Ich möchte starten bei S Broker");
    expect(r.textContent).not.toMatch(/Werbung/);
  });

  it("Aufruf rechts ohne Logo: Titel und Knopf, Standardziel der Depot-Vergleich", () => {
    const c = zeige(<Base44AufrufRechts titel="Die Top 3" knopfText="Zu den Top 3" />);
    const r = c.querySelector('[data-vorlage="aufruf-rechts"]')!;
    expect(r.querySelector("[data-ein-logo]")).toBeNull();
    expect(r.querySelector("a")!.getAttribute("href")).toBe(DEPOT_AUFRUF_ZIEL);
    expect(r.querySelector("a")!.getAttribute("aria-label")).toBeNull();
  });

  it("Aufruf und Schluss: eigene Logos über die Prop, ohne Angabe die drei vorderen Depots des Depot-Vergleichs", () => {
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
    // die Karte rechts zeigt genau das eine Logo, das ihr übergeben wird
    const rechts = zeige(<Base44AufrufRechts titel="T" knopfText="K" ziel="/vergleich/girokonto" logo={eigene[0]} />);
    expect([...rechts.querySelectorAll("[data-ein-logo] [title]")].map((l) => l.getAttribute("title"))).toEqual(["Norisbank"]);
    cleanup();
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
    expect(s.className).toContain("md:min-h-[690px]");
    expect(s.querySelector("a")!.className).toContain("bg-[hsl(var(--spark))]");
    expect(s.querySelector("a")!.getAttribute("href")).toBe("/vergleich/depot");
    expect(s.querySelector("a")!.className).toContain("min-h-[60px]");
    expect(s.textContent).not.toMatch(/Werbung/);
  });

  it("Schluss mit `bild`: Bildschirmfoto des Anbieters statt der drei Logos, Knopf nennt den Anbieter im zugänglichen Namen, keine Ziffer, kein „Unsere Nr. 1“", () => {
    const c = zeige(
      <Base44Schluss
        titel="Titel"
        knopfText="Ich möchte starten"
        ziel="/out/s-broker"
        partner
        anbieter="S Broker"
        bild={{ src: "/blog/versus/s-broker-startseite.jpg", alt: "Startseite von S Broker", breite: 1280, hoehe: 800 }}
      />,
    );
    const s = c.querySelector('[data-vorlage="schluss-aufruf"]')!;
    const bild = s.querySelector("img[data-schluss-bild]")!;
    expect(bild.getAttribute("src")).toBe("/blog/versus/s-broker-startseite.jpg");
    expect(bild.getAttribute("alt")).toBe("Startseite von S Broker");
    expect(s.querySelectorAll("ol, ol li, b").length).toBe(0);
    expect(s.textContent).not.toMatch(/Unsere Nr\. 1/);
    const a = s.querySelector("a")!;
    expect(a.getAttribute("href")).toBe("/out/s-broker");
    expect(a.getAttribute("rel")).toBe("sponsored nofollow");
    expect(a.getAttribute("aria-label")).toBe("Ich möchte starten bei S Broker");
    expect(a.textContent).toBe("Ich möchte starten");
    // ohne `bild` bleiben die drei Logos mit Ziffern
    cleanup();
    const ohne = zeige(<Base44Schluss titel="Titel" knopfText="Weiter" ziel="/vergleich/depot" />).querySelector('[data-vorlage="schluss-aufruf"]')!;
    expect(ohne.querySelector("img[data-schluss-bild]")).toBeNull();
    expect(ohne.querySelectorAll("ol li").length).toBe(3);
    expect(ohne.querySelector("a")!.getAttribute("aria-label")).toBeNull();
  });

  it("D3, N1, N2: keine Platz-Ziffern mehr in Block, Karte rechts und Schluss; die Reihenfolge der Logo-Kacheln steht in data-logo-platz 1, 2, 3", () => {
    for (const ui of [
      <Base44Aufruf titel="T" knopfText="K" />,
      <Base44AufrufRechts titel="T" knopfText="K" logo={{ id: "a", name: "S Broker", domain: "sbroker.de" }} />,
      <Base44Schluss titel="T" knopfText="K" ziel="/vergleich/depot" />,
      <Base44Schluss titel="T" knopfText="K" ziel="/vergleich/depot" logo={{ id: "a", name: "S Broker", domain: "sbroker.de" }} />,
    ]) {
      const c = zeige(ui);
      expect(c.querySelectorAll("[data-platz], ol li b, aside b").length).toBe(0);
      cleanup();
    }
    // Block und Schluss ohne Bild: drei Kacheln in der Reihenfolge des Depot-Vergleichs, jede mit Logo und ohne Ziffer
    for (const ui of [<Base44Aufruf titel="T" knopfText="K" />, <Base44Schluss titel="T" knopfText="K" ziel="/vergleich/depot" />]) {
      const c = zeige(ui);
      const kacheln = [...c.querySelectorAll("ol li")];
      expect(kacheln.map((li) => li.getAttribute("data-logo-platz"))).toEqual(["1", "2", "3"]);
      expect(kacheln.map((li) => li.querySelector("[title]")?.getAttribute("title"))).toEqual(topDrei().map((t) => t.anbieter.name));
      for (const li of kacheln) expect(li.textContent ?? "").not.toMatch(/\d/);
      cleanup();
    }
    // Schluss mit einem Logo: ein EinLogo, keine Liste, keine Ziffer
    const eins = zeige(<Base44Schluss titel="T" knopfText="K" ziel="/vergleich/depot" logo={{ id: "a", name: "S Broker", domain: "sbroker.de" }} />);
    expect(eins.querySelectorAll("[data-ein-logo]").length).toBe(1);
    expect(eins.querySelectorAll("ol, ol li, img[data-schluss-bild]").length).toBe(0);
  });

  it("D6: genau ein Hinweis zu Partnerlinks, klein und grau, mit dem Wortlaut aus SEO101-01", () => {
    const c = zeige(<PartnerHinweis />);
    const p = c.querySelector("p")!;
    expect(p.textContent!.replace(/\s+/g, " ").trim()).toBe(
      "* Links mit Sternchen und Knöpfe, die direkt zu einem Anbieter führen, sind Partnerlinks. Eröffnest du darüber ein Konto oder Depot, bekomme ich eine Provision, für dich ohne Mehrkosten.",
    );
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
    // Durchgang 2 (R1): die Karte sitzt oben in der rechten Spalte, die über die ganze Höhe geht, und klebt dort
    for (const k of ["hidden", "xl:block"]) expect(kinder[2].className).toContain(k);
    expect(kinder[2].className).not.toContain("xl:justify-end");
    // Mitte weiß, mit Rand
    expect(kinder[1].className).toContain("xl:bg-[hsl(var(--blog-karte))]");
    expect(kinder[1].className).toContain("xl:border");
    expect(c.querySelector('[data-vorlage="beitragstext"] ol li a')!.getAttribute("href")).toBe("#a");
    expect(c.querySelector('[data-vorlage="beitragsrahmen"] > [data-testid="s"]')).toBeNull();
    expect(c.querySelector('[data-vorlage="beitragsrahmen"] > div > aside[data-testid="s"]')).not.toBeNull();
  });

  // Runde 5 (Elias SEO102-14: „der Stern … ist irgendwie nicht so gut“): Knöpfe führen weiter direkt zum Anbieter der Nr. 1 als Partnerlink mit rel sponsored, tragen aber kein Sternchen mehr.
  it("A4: Aufruf, Karte rechts und Schluss mit `partner`: Link auf /out/…, rel sponsored nofollow, kein Sternchen am Knopftext", () => {
    for (const form of ["top3", "match"] as const) {
      const c = zeige(<Base44Aufruf form={form} titel="T" knopfText={form === "match" ? SELBSTTEST_TEXT : "Entdecke unsere Nr. 1"} ziel="/out/s-broker" partner />);
      const a = c.querySelector('[data-vorlage="aufruf-block"] a')!;
      expect(a.getAttribute("href"), form).toBe("/out/s-broker");
      expect(a.getAttribute("rel"), form).toBe("sponsored nofollow");
      expect(a.textContent, form).not.toContain("*");
      // „match“ ist der Selbsttest, die anderen Formen tragen den übergebenen Knopftext
      expect(a.textContent, form).toBe(form === "match" ? SELBSTTEST_TEXT : "Entdecke unsere Nr. 1");
      cleanup();
    }
    const rechts = zeige(<Base44AufrufRechts titel="T" knopfText="Ich möchte starten" ziel="/out/s-broker" partner />).querySelector("a")!;
    expect(rechts.getAttribute("href")).toBe("/out/s-broker");
    expect(rechts.getAttribute("rel")).toBe("sponsored nofollow");
    expect(rechts.textContent).toBe("Ich möchte starten");
    cleanup();
    const schluss = zeige(<Base44Schluss titel="T" knopfText="Ich möchte starten" ziel="/out/s-broker" partner />).querySelector("a")!;
    expect(schluss.getAttribute("href")).toBe("/out/s-broker");
    expect(schluss.getAttribute("rel")).toBe("sponsored nofollow");
    expect(schluss.textContent).toBe("Ich möchte starten");
    cleanup();
    // ohne `partner`: interner Link ohne rel
    const intern = zeige(<Base44Aufruf titel="T" knopfText="Zeig mir den Vergleich" />).querySelector('[data-vorlage="aufruf-block"] a')!;
    expect(intern.getAttribute("rel")).toBeNull();
    expect(intern.textContent).toBe("Zeig mir den Vergleich");
    cleanup();
    // Textlinks behalten das Sternchen
    const text = zeige(<Base44Link href="/out/x" partner>Name*</Base44Link>).querySelector("a")!;
    expect(text.textContent).toBe("Name*");
    expect(text.getAttribute("rel")).toBe("sponsored nofollow");
  });

  // Runde 4, A2: Knopf größer und kräftiger als vorher (52 px, 17 px)
  it("A2: gelber Knopf mindestens 60 px hoch, Schrift 18 px fett; der Selbsttest-Knopf ebenfalls 60 px, 18 px fett", () => {
    const gelb = zeige(<Base44Aufruf titel="T" knopfText="Zeig mir den Vergleich" />).querySelector("a")!;
    expect(gelb.className).toMatch(/min-h-\[60px\]/);
    expect(gelb.className).toMatch(/text-\[18px\]/);
    expect(gelb.className).toMatch(/font-bold/);
    // Runde 5: der gelbe Knopf ist eine Pille
    expect(gelb.className).toContain("rounded-full");
    expect(gelb.className).not.toContain("rounded-[10px]");
    cleanup();
    const test = zeige(<Base44Aufruf form="match" titel="T" knopfText={SELBSTTEST_TEXT} />).querySelector("a")!;
    expect(test.className).toMatch(/min-h-\[60px\]/);
    expect(test.className).toMatch(/text-\[18px\]/);
    expect(test.className).toMatch(/font-bold/);
  });

  // SEO103-03 bis -05 (Elias: „der ein bisschen mehr so wie der Test aussieht … Hast du schon ein Depot? Ja, nein?“): „match“ ist der Selbsttest als Karte im Look des Tests.
  it("Aufruf „match“: Depot-Karte mit der ersten Frage des Tests wortgleich aus den Daten, goldene Pille „Selbsttest starten“, keine Zusatzzeile, kein Satz", () => {
    expect(SELBSTTEST_TEXT).toBe("Selbsttest starten");
    const c = zeige(<Base44Aufruf form="match" titel="Günstig starten?" satz="Mein Satz." knopfText={SELBSTTEST_TEXT} ziel="/check?art=depot" />);
    const block = c.querySelector('[data-vorlage="aufruf-block"]')!;
    expect(block.getAttribute("data-form")).toBe("match");
    expect(block.getAttribute("data-art")).toBe("depot");
    const a = block.querySelector("a")!;
    expect(a.getAttribute("href")).toBe("/check?art=depot");
    expect(a.getAttribute("data-aufruf-fassung")).toBe("m2");
    expect(a.textContent).toBe(SELBSTTEST_TEXT);
    for (const k of ["bg-spark", "text-spark-foreground", "rounded-full"]) expect(a.className).toContain(k);
    expect(a.className).not.toMatch(/bg-white|rounded-\[10px\]/);
    // die Karte zeigt die erste Frage des Depot-Tests und ihre Antworten, nichts, was der Test nicht fragt
    expect(naechsteFrage({ art: "depot" })).toBe("hatDepot");
    expect(block.textContent).toContain(FRAGEN.hatDepot.warum);
    expect(block.textContent).toContain(FRAGEN.hatDepot.titel);
    for (const o of FRAGEN.hatDepot.optionen) expect(block.textContent).toContain(o.titel);
    expect(block.textContent).toContain(`Hat ${DEPOTS_GETESTET} Depots und ${KONTEN_GETESTET} Konten getestet`);
    expect(block.textContent).not.toContain("Mein Satz.");
    expect(block.textContent).not.toMatch(/60 Sekunden|Finde dein Match|Werbung/);
    // keine Zahl im Aufruf außer denen aus den Daten
    expect(block.textContent!.replace(/\d+ Depots und \d+ Konten/, "")).not.toMatch(/\d/);
  });

  it("Aufruf „match“ als Konto-Karte: die Frage „Bei welcher Bank bist du heute?“ aus den Daten, Suchzeile „Bank suchen“, vier Banken voll und zwei angeschnitten, ohne Kopf mit Foto", () => {
    const c = zeige(<Base44Aufruf form="match" art="konto" titel="Welches der 57 Konten passt zu dir?" knopfText={SELBSTTEST_TEXT} ziel="/check?art=konto" />);
    const block = c.querySelector('[data-vorlage="aufruf-block"]')!;
    expect(block.getAttribute("data-art")).toBe("konto");
    expect(naechsteFrage({ art: "konto", zahlung: "karte" })).toBe("bank");
    expect(block.textContent).toContain(FRAGEN.bank.titel);
    expect(block.textContent).toContain("Bank suchen");
    expect(block.textContent).not.toContain("Hat 35 Depots");
    expect([...block.querySelectorAll("ul li [title]")].map((l) => l.getAttribute("title"))).toEqual(["Deutsche Bank", "Commerzbank", "ING", "Postbank", "DKB", "N26"]);
    expect(block.querySelector("a")!.textContent).toBe(SELBSTTEST_TEXT);
    expect(block.querySelector("a")!.getAttribute("data-aufruf-fassung")).toBe("m2");
  });

  // Runde 5: zwischen den Blöcken stehen nur fette Sätze mit Link, keine Fläche (wie bei Base44).
  it("Aufruf „eins“ (VG24-05, VG24-08): ein Logo ohne Ziffer, gelber Knopf, Partnerlink zur Nr. 1, zugänglicher Name nur, wenn der Knopf den Anbieter nicht nennt", () => {
    const nr1 = { id: "s-broker", name: "S Broker", domain: "sbroker.de" };
    const c = zeige(<Base44Aufruf form="eins" titel="Platz 1 von 70 Depots: S Broker" satz="11 von 12." knopfText="Zu S Broker" ziel="/out/s-broker" partner logos={[nr1]} />);
    const block = c.querySelector('[data-vorlage="aufruf-block"]')!;
    expect(block.getAttribute("data-form")).toBe("eins");
    expect(block.querySelectorAll("[data-ein-logo]").length).toBe(1);
    expect(block.querySelectorAll("ol").length).toBe(0);
    const a = block.querySelector("a")!;
    expect(a.getAttribute("href")).toBe("/out/s-broker");
    expect(a.getAttribute("rel")).toBe("sponsored nofollow");
    expect(a.getAttribute("data-aufruf-fassung")).toBe("e1");
    expect(a.getAttribute("aria-label")).toBeNull();
    const kurz = zeige(<Base44Aufruf form="eins" titel="T" knopfText="Los" ziel="/out/s-broker" partner logos={[nr1]} />).querySelector('[data-vorlage="aufruf-block"] a')!;
    expect(kurz.getAttribute("aria-label")).toBe("Los bei S Broker");
  });

  it("Titelbild mit Zahl und Schriftzügen (VG24-05, R5): drei weiße Kacheln in der Reihenfolge der Übergabe", () => {
    const c = zeige(
      <Base44TitelbildLogos zahl={57} bezeichnung="Bankkonten" anbieter={[{ id: "a", name: "Norisbank", domain: "norisbank.de" }, { id: "b", name: "BBBank", domain: "bbbank.de" }, { id: "c", name: "Consorsbank", domain: "consorsbank.de" }, { id: "d", name: "DKB", domain: "dkb.de" }]} alt="57 Bankkonten" />,
    );
    const bild = c.querySelector('[data-vorlage="titelbild-logos"]')!;
    expect(bild.querySelector('[data-vorlage="titelbild-zahl"]')!.textContent).toBe("57");
    expect([...bild.querySelectorAll("ol li")].length).toBe(3);
    expect(bild.querySelectorAll("ul").length).toBe(0);
  });

  it("Satz-Aufruf: fetter Satz mit Link und Pfeil, keine Fläche, Partner mit Sternchen im Linktext", () => {
    const c = zeige(<Base44SatzAufruf frage="Willst du alle Konten sehen?" linkText="Alle Konten" ziel="/vergleich/girokonto" stelle="test" />);
    const p = c.querySelector('p[data-vorlage="aufruf-satz"]')!;
    expect(p.querySelector("strong")).not.toBeNull();
    expect(p.textContent).toBe("Willst du alle Konten sehen? Alle Konten →");
    const a = p.querySelector("a")!;
    expect(a.getAttribute("href")).toBe("/vergleich/girokonto");
    expect(a.getAttribute("rel")).toBeNull();
    expect(c.querySelector('[data-vorlage="aufruf-block"]')).toBeNull();
    cleanup();
    const standard = zeige(<Base44SatzAufruf frage="Frage?" linkText="Link" stelle="test" />).querySelector("a")!;
    expect(standard.getAttribute("href")).toBe(DEPOT_AUFRUF_ZIEL);
  });

  it("Titelbild mit Schriftzügen und echten Plätzen (SEO103-8, VG24-08): „Nr. 1“, „Nr. 2“, „Nr. 11“ über den Kacheln, ohne `plaetze` keine Zahl", () => {
    const anbieter = [{ id: "a", name: "S Broker", domain: "sbroker.de" }, { id: "b", name: "Smartbroker+", domain: "smartbroker.de" }, { id: "c", name: "Trade Republic", domain: "traderepublic.com" }];
    const mit = zeige(<Base44TitelbildLogos zahl={70} bezeichnung="Depots" anbieter={anbieter} plaetze={[1, 2, 11]} alt="70 Depots" />).querySelector('[data-vorlage="titelbild-logos"]')!;
    expect([...mit.querySelectorAll('[data-vorlage="titelbild-platz"]')].map((x) => x.textContent)).toEqual(["Nr. 1", "Nr. 2", "Nr. 11"]);
    expect([...mit.querySelectorAll("ol > li")].map((l) => l.getAttribute("data-logo-platz"))).toEqual(["1", "2", "11"]);
    cleanup();
    const ohne = zeige(<Base44TitelbildLogos zahl={57} bezeichnung="Bankkonten" anbieter={anbieter} alt="57 Bankkonten" />).querySelector('[data-vorlage="titelbild-logos"]')!;
    expect(ohne.querySelectorAll('[data-vorlage="titelbild-platz"]').length).toBe(0);
    expect([...ohne.querySelectorAll("ol > li")].map((l) => l.getAttribute("data-logo-platz"))).toEqual(["1", "2", "3"]);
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

describe("Karte rechts: läuft mit, hält an der Oberkante des Blocks „Meine Top 3“ und setzt an seiner Unterkante wieder ein (Elias SEO113-02, SEO118-09)", () => {
  it("Seitenspalte ohne Abstand oben; Karte ohne Versatz, solange kein Top-3-Block in der Nähe ist", () => {
    const c = zeige(
      <Base44Seite kopf={<div />} rechts={<Base44AufrufRechts titel="T" knopfText="Los" ziel="/x" />}>
        <aside data-vorlage="aufruf-block" data-form="top3">Top 3</aside>
      </Base44Seite>,
    );
    const karte = c.querySelector('[data-vorlage="aufruf-rechts"]')!;
    expect(karte.parentElement!.className).not.toMatch(/pt-\[/);
    expect(karte.getAttribute("data-versteckt")).toBeNull();
    cleanup();
  });
  it("Versatz aus der Lage: über der Oberkante stehen bleiben, dann unter der Unterkante mitlaufen, danach wieder kleben", () => {
    const h = 300;
    // Block weit unten: kein Versatz
    expect(top3Versatz([{ top: 900, bottom: 1300 }], h)).toBe(0);
    // Block kommt hoch, Oberkante 424 px: Karte (100 bis 400) + 24 px Luft passt genau, noch kein Versatz
    expect(top3Versatz([{ top: 424, bottom: 824 }], h)).toBe(0);
    // Oberkante 300 px: Karte geht mit, ihre Unterkante steht 24 px über dem Block
    expect(top3Versatz([{ top: 300, bottom: 700 }], h)).toBe(-124);
    expect(100 + top3Versatz([{ top: 300, bottom: 700 }], h) + h).toBe(300 - 24);
    // Oberkante oben vorbei: Karte sitzt 24 px unter der Unterkante
    expect(top3Versatz([{ top: 50, bottom: 450 }], h)).toBe(374);
    expect(100 + top3Versatz([{ top: 50, bottom: 450 }], h)).toBe(450 + 24);
    // Unterkante oben vorbei: wieder an der Klebe-Höhe
    expect(top3Versatz([{ top: -400, bottom: 70 }], h)).toBe(0);
    // Erster Block vorbei, zweiter weit unten: kein Versatz
    expect(top3Versatz([{ top: -900, bottom: -500 }, { top: 1500, bottom: 1900 }], h)).toBe(0);
    // Karte klebt noch nicht (steht bei 600 px): misst ab ihrer eigenen Lage
    expect(top3Versatz([{ top: 700, bottom: 1100 }], h, 600)).toBe(-224);
  });
});

