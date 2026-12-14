import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { calculatorJsonLd } from "@/components/Seo";
import nisabDaten from "@/data/nisab.json";
import Zakatrechner from "@/pages/Zakatrechner";
import { TITEL as NISAB_TITEL } from "@/pages/wissen/Nisab";
import { TITLE_TAG as ZAKAT_AKTIEN_TITEL } from "@/pages/wissen/ZakatAufAktienEtfKrypto";
// SEO117 R4 Prüfung: Linktext auf /blog/halal-investieren aus dem Register wie auf Rendite-, Inflations-, Sparziel- und Auswanderungsrechner (rechnerSeo107).
import { beitragName } from "@/data/wissenBeitraege";
import { ANKER_VERGLEICH } from "@/data/ankertexte";

/* SEO106, Helfer D: /zakat-rechner für „zakat rechner“ (Semrush DE 1.300 Suchen, KD 9) und die ungültigen
   Datenblöcke der 7 Rechner. Googles „Software App“ verlangt aggregateRating oder review; die haben wir nicht,
   darum sind Rechnerseiten jetzt eine WebPage ohne erfundene Angaben. */

const ldKnoten = () =>
  [...document.head.querySelectorAll('script[type="application/ld+json"]')].flatMap(
    (s) => JSON.parse(s.textContent ?? "[]") as Record<string, unknown>[],
  );

describe("calculatorJsonLd: gültig ohne Bewertungen (SEO106)", () => {
  const knoten = calculatorJsonLd({ name: "Zakat Rechner", description: "B", path: "/zakat-rechner" });

  it("ist eine WebPage mit Name, Beschreibung, Adresse und Herausgeber", () => {
    expect(knoten["@type"]).toBe("WebPage");
    expect(knoten).toMatchObject({
      "@context": "https://schema.org",
      name: "Zakat Rechner",
      description: "B",
      url: "https://finanzmuslim.com/zakat-rechner",
      inLanguage: "de-DE",
      isAccessibleForFree: true,
    });
  });

  it("trägt keinen App-Typ und nichts, was Google bei Software App verlangt und wir nicht ehrlich füllen können", () => {
    const text = JSON.stringify(knoten);
    for (const verboten of ["WebApplication", "SoftwareApplication", "aggregateRating", "review", "ratingValue", "offers"]) {
      expect(text).not.toContain(verboten);
    }
  });

  it("kein Quelltext unter src setzt noch WebApplication oder SoftwareApplication (alle 7 Rechner nutzen calculatorJsonLd)", () => {
    const dateien: string[] = [];
    const laufe = (ordner: string) => {
      for (const name of readdirSync(ordner)) {
        const pfad = join(ordner, name);
        if (statSync(pfad).isDirectory()) laufe(pfad);
        else if (/\.(ts|tsx)$/.test(name) && !/\.test\.tsx?$/.test(name)) dateien.push(pfad);
      }
    };
    laufe(join(process.cwd(), "src"));
    const treffer = dateien.filter((d) => /"(WebApplication|SoftwareApplication)"/.test(readFileSync(d, "utf8")));
    expect(treffer).toEqual([]);
    const rechner = dateien.filter((d) => readFileSync(d, "utf8").includes("calculatorJsonLd({"));
    expect(rechner.length).toBe(7);
  });
});

describe("/zakat-rechner: Title, H1, Meta und Text (SEO106)", () => {
  beforeAll(() => {
    const leer = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
    vi.stubGlobal("ResizeObserver", leer);
    vi.stubGlobal("IntersectionObserver", leer);
  });
  afterEach(() => cleanup());

  const zeige = () =>
    render(
      <MemoryRouter initialEntries={["/zakat-rechner"]}>
        <Zakatrechner />
      </MemoryRouter>,
    );

  it("Title und H1 beginnen mit „Zakat Rechner“, Title unter 60 Zeichen mit 2026, Meta 150 bis 160 Zeichen mit dem Wort", () => {
    zeige();
    expect(document.title.startsWith("Zakat Rechner")).toBe(true);
    expect(document.title).toContain("2026");
    expect(document.title.length).toBeLessThan(60);
    // L35 (SEO107): die H1 ist das Hauptwort allein (titel.tsv), keine zweite Schreibweise in Klammern
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Zakat Rechner");
    const meta = document.head.querySelector('meta[name="description"]')?.getAttribute("content") ?? "";
    expect(meta).toContain("Zakat Rechner");
    expect(meta.length).toBeGreaterThanOrEqual(150);
    expect(meta.length).toBeLessThanOrEqual(160);
  });

  it("Datenblock: genau eine WebPage, kein App-Typ, Fragenliste und Brotkrumen bleiben", () => {
    zeige();
    const ld = ldKnoten();
    expect(ld.filter((k) => k["@type"] === "WebPage")).toHaveLength(1);
    expect(ld.some((k) => k["@type"] === "WebApplication" || k["@type"] === "SoftwareApplication")).toBe(false);
    expect(ld.some((k) => k["@type"] === "FAQPage")).toBe(true);
    expect(ld.some((k) => k["@type"] === "BreadcrumbList")).toBe(true);
  });

  it("aktuelle Nisab-Werte kommen live aus nisab.json und der Rechner steht vor dem Text", () => {
    const { container } = zeige();
    const block = container.querySelector("#nisab-werte");
    expect(block).not.toBeNull();
    const eur = (n: number) => n.toLocaleString("de-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
    const gold = eur(nisabDaten.goldPreisJeGramm * nisabDaten.nisabGoldGramm);
    const silber = eur(nisabDaten.silberPreisJeGramm * nisabDaten.nisabSilberGramm);
    expect(block!.textContent).toContain(`Wert für 85 Gramm Gold: ${gold}`);
    expect(block!.textContent).toContain(`Wert für 595 Gramm Silber: ${silber}`);
    expect(block!.textContent).toContain(nisabDaten.stand);
    const rechnerFeld = container.querySelector("#geld")!;
    expect(rechnerFeld.compareDocumentPosition(block!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("Silber-Nisab: Kasten und Rechner zeigen auf derselben Seite denselben Eurobetrag (Prüfung SEO106 Fund 4, vorher 805 € gegen 806 €)", () => {
    const { container } = zeige();
    const block = container.querySelector("#nisab-werte")!;
    const imKasten = block.textContent!.match(/Wert für 595 Gramm Silber: ([\d.]+\s€)/)?.[1];
    // Der Rechner startet mit Silber; die eingeklappte Zeile zeigt „Grenze: … €“.
    const imRechner = (container.textContent ?? "").match(/Grenze: ([\d.]+\s€)/)?.[1];
    expect(imKasten).toBeDefined();
    expect(imRechner).toBeDefined();
    expect(imKasten).toBe(imRechner);
  });

  it("Depot-Anteil: Rechnerseite, Nisab-Beitrag und Zakat-Beitrag nennen dasselbe Viertel, keine 30 Prozent mehr (Elias CV39P-16, CV40P)", () => {
    const ordner = join(process.cwd(), "src/pages");
    for (const datei of ["Zakatrechner.tsx", "wissen/Nisab.tsx", "wissen/ZakatAufAktienEtfKrypto.tsx"]) {
      const text = readFileSync(join(ordner, datei), "utf8");
      expect(text, datei).not.toMatch(/30 Prozent|× 30 %/);
      expect(text, datei).toMatch(/Viertel/);
    }
  });

  it("Hinführung zum Depot-Vergleich in Elias' Wortlaut, der gestrichene Aufruf kommt nicht zurück", () => {
    const { container } = zeige();
    const text = container.textContent ?? "";
    expect(text).toContain("Das beste Depot, um als Muslim langfristig ein gutes Portfolio aufzubauen");
    expect(text).not.toMatch(/ohne Zinsen liegt und welche Halal-ETFs/);
  });

  it("interne Links: Nisab-Beitrag, Zakat auf Aktien, Depot-Vergleich, je mit sprechendem Text", () => {
    const { container } = zeige();
    const links = [...container.querySelectorAll("a")].map((a) => [a.getAttribute("href"), a.textContent?.trim()]);
    // L35: Linktext gleich Titel der Zielseite (05-system.md Regel 27); die Titel kommen aus den Seiten selbst
    expect(links).toContainEqual(["/blog/nisab", NISAB_TITEL]);
    expect(links).toContainEqual(["/blog/zakat-auf-aktien-etf-krypto", ZAKAT_AKTIEN_TITEL]);
    expect(links).toContainEqual(["/blog/halal-investieren", beitragName("/blog/halal-investieren")]);
    expect(links).toContainEqual(["/vergleich/depot", ANKER_VERGLEICH["/vergleich/depot"]]);
    expect(links).toContainEqual(["/vergleich/depot", "Zum Depot-Vergleich"]);
  });

  it("Text ohne „Polster“ und ohne Gedankenstriche", () => {
    const { container } = zeige();
    const text = container.textContent ?? "";
    expect(text).not.toMatch(/Polster/i);
    expect(text).not.toMatch(/[–—]/);
  });

  it("L35: Antwort-Absatz direkt unter der H1, unter 300 Zeichen, mit Hauptwort und 2,5 Prozent", () => {
    zeige();
    const h1 = screen.getByRole("heading", { level: 1 });
    const erster = h1.parentElement!.querySelector("p")!;
    expect(erster.textContent!.length).toBeLessThan(300);
    expect(erster.textContent).toContain("Zakat Rechner");
    expect(erster.textContent).toContain("2,5 Prozent");
  });

  it("L35: vier Frage-H2 im Text, Antwort steht im ersten Satz darunter", () => {
    const { container } = zeige();
    const h2 = [...container.querySelectorAll("h2")].map((h) => h.textContent ?? "");
    for (const frage of [
      "Wie rechnet man Zakat aus?",
      "Wie hoch ist der Nisab heute?",
      "Wer muss Zakat zahlen?",
      "Was zählt zum zakatpflichtigen Vermögen?",
    ]) {
      expect(h2, frage).toContain(frage);
      const h = [...container.querySelectorAll("h2")].find((x) => x.textContent === frage)!;
      const antwort = h.nextElementSibling;
      expect(antwort?.tagName, frage).toBe("P");
      expect(antwort!.textContent!.length, frage).toBeGreaterThan(40);
    }
  });

  it("L35: „Zekat Rechner“ und „Zakat Calculator“ stehen in der Fragenliste und im FAQ-Datenblock, nicht im Title und nicht in der H1", () => {
    const { container } = zeige();
    expect(document.title).not.toMatch(/Zekat/i);
    expect(screen.getByRole("heading", { level: 1 }).textContent).not.toMatch(/Zekat/i);
    expect(container.textContent).toContain("Zekat Rechner");
    const faq = ldKnoten().find((k) => k["@type"] === "FAQPage") as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    const eintrag = faq.mainEntity.find((e) => /Zekat Rechner/.test(e.name));
    expect(eintrag?.name).toContain("Zakat Calculator");
    expect(eintrag!.acceptedAnswer.text.length).toBeGreaterThan(40);
  });

  /* SEO118 R11 B2: KI-Frage „Wie berechne ich meine Zakat?“ wortgleich unter „Häufige Fragen zur Zakat“, Antwort im ersten Satz mit dem Nisab in Euro aus nisab.json.
     Die H2 „Wie rechnet man Zakat aus?“ bleibt (Google-Frage, R4) und nennt die Formel; die FAQ nennt die Schritte im Rechner (doppelteFragenSeo112: keine zweite Antwort derselben Art). */
  it("R11 B2: „Wie berechne ich meine Zakat?“ steht in der Fragenliste und im FAQ-Datenblock, erster Satz mit 2,5 Prozent und Nisab in Euro, anders als die H2-Antwort", () => {
    const { container } = zeige();
    const frage = [...container.querySelectorAll("h3")].find((h) => h.textContent === "Wie berechne ich meine Zakat?");
    expect(frage).toBeDefined();
    const antwort = frage!.nextElementSibling!.textContent ?? "";
    const eur = (n: number) => n.toLocaleString("de-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
    const gold = eur(nisabDaten.goldPreisJeGramm * nisabDaten.nisabGoldGramm);
    const silber = eur(nisabDaten.silberPreisJeGramm * nisabDaten.nisabSilberGramm);
    const ersterSatz = antwort.split(/(?<=[.!?])\s+(?=[A-ZÄÖÜ])/)[0];
    expect(ersterSatz).toContain("2,5 Prozent");
    expect(ersterSatz).toContain("Nisab");
    expect(ersterSatz).toContain(gold);
    expect(ersterSatz).toContain(silber);
    expect(ersterSatz).toContain(nisabDaten.stand);
    expect(ersterSatz.length).toBeLessThanOrEqual(300);
    // die H2-Antwort bleibt die Formel; die FAQ-Antwort wiederholt sie nicht
    const h2 = [...container.querySelectorAll("h2")].find((x) => x.textContent === "Wie rechnet man Zakat aus?")!;
    expect(h2.nextElementSibling!.textContent).not.toBe(antwort);
    expect(antwort).not.toContain("× 0,025");
    expect(antwort).not.toMatch(/[–—]/);
    const faq = ldKnoten().find((k) => k["@type"] === "FAQPage") as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(faq.mainEntity.map((e) => e.name)).toContain("Wie berechne ich meine Zakat?");
  });
});
