import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import Sparzielrechner from "@/pages/Sparzielrechner";
import Budgetrechner from "@/pages/Budgetrechner";
import Renditerechner from "@/pages/Renditerechner";
import Inflationsrechner from "@/pages/Inflationsrechner";
import Kreditkostenrechner from "@/pages/Kreditkostenrechner";
import Bereinigungsrechner from "@/pages/Bereinigungsrechner";
import Rechner from "@/pages/Rechner";
import { TITEL as REINIGEN_TITEL } from "@/pages/wissen/ErtraegeReinigen";
import { TITLE_TAG as ZINSEN_TITEL } from "@/pages/wissen/ZinsenImIslam";
import { TITLE_TAG as KREDIT_TITEL } from "@/pages/wissen/HalalKreditOhneZinsen";
import { TITEL as NISAB_TITEL } from "@/pages/wissen/Nisab";
import { TITLE_TAG as GOLD_TITEL } from "@/pages/wissen/HalalGoldKaufen";
import Auswanderungsrechner from "@/pages/Auswanderungsrechner";
import { TITLE_TAG as ZAKAT_AKTIEN_TITEL } from "@/pages/wissen/ZakatAufAktienEtfKrypto";
import { TITLE_TAG as SUKUK_TITEL } from "@/pages/wissen/Sukuk";
import { TITLE_TAG as HALAL_INVESTIEREN_TITEL } from "@/pages/blog/HalalInvestieren";
import { TITLE_TAG as DISPO_TITEL } from "@/pages/wissen/DispoUndSchulden";
import { TITLE_TAG as HAUS_TITEL } from "@/pages/wissen/HausKaufenOhneZinsen";
import { TITLE_TAG as AUTO_TITEL } from "@/pages/wissen/AutoKaufenOhneZinsen";
import { TITLE_TAG as GIRO_TITEL } from "@/pages/wissen/GirokontoOhneZinsen";
import { ANKER_VERGLEICH } from "@/data/ankertexte";

/* SEO107 (R1, 06.12.2026): Suchteil der Rechner-Seiten. Je Seite: Title (Hauptwort vorn, höchstens 60 Zeichen), eine H1, Meta 150 bis 160 Zeichen,
   Antwort-Absatz direkt unter der H1 (unter 300 Zeichen, mit dem Hauptwort), Frage-H2 mit Antwortsatz darunter, Links mit dem Titel der Zielseite als Text,
   Datenblock mit Fragenliste. Die Rechen-Logik prüfen die Tests in src/lib. Die Zakat-Seite hat ihren eigenen Test (zakatRechnerSeo.test.tsx). */

type Fall = {
  pfad: string;
  Seite: () => JSX.Element;
  /** Title beginnt so. */
  titleBeginn: string;
  h1: string;
  /** Wort, das im Antwort-Absatz stehen muss (Hauptwort der Zeile oder das Wort der Adresse). */
  imAntwortAbsatz: string[];
  frageH2: string[];
  /** Links [Adresse, Text], die auf der Seite stehen müssen. */
  links: [string, string][];
  /** Mit Fragenliste im Datenblock. */
  faq: boolean;
};

const FAELLE: Fall[] = [
  {
    pfad: "/sparzielrechner",
    Seite: Sparzielrechner,
    titleBeginn: "Sparzielrechner 2026: Sparrechner",
    h1: "Sparzielrechner",
    imAntwortAbsatz: ["Sparzielrechner", "Sparrechner"],
    frageH2: [
      "Wie berechne ich mein Sparziel?",
      "Soll ich auf ein Konto oder in ein Depot sparen?",
      "Wie viel bringt Rendite beim Sparplan?",
    ],
    links: [
      ["/vergleich/etf-sparplan", ANKER_VERGLEICH["/vergleich/etf-sparplan"]],
      ["/vergleich/girokonto", ANKER_VERGLEICH["/vergleich/girokonto"]],
      ["/blog/haus-kaufen-ohne-zinsen", HAUS_TITEL],
      ["/blog/auto-kaufen-ohne-zinsen", AUTO_TITEL],
      ["/blog/girokonto-ohne-zinsen", GIRO_TITEL],
    ],
    faq: true,
  },
  {
    pfad: "/budgetrechner",
    Seite: Budgetrechner,
    titleBeginn: "Budgetrechner 2026: Haushaltsrechner",
    h1: "Budgetrechner",
    imAntwortAbsatz: ["Budgetrechner", "Haushaltsrechner"],
    frageH2: [
      "Wie rechne ich mein Haushaltsbudget?",
      "Was mache ich mit dem freien Teil?",
      "Passt die 50/30/20-Regel zu meinem Budget?",
    ],
    links: [
      ["/vergleich/girokonto", ANKER_VERGLEICH["/vergleich/girokonto"]],
      ["/blog/dispo-und-schulden", DISPO_TITEL],
      ["/sparzielrechner", "Sparzielrechner"],
    ],
    faq: true,
  },
  {
    pfad: "/renditerechner",
    Seite: Renditerechner,
    titleBeginn: "Renditerechner 2026",
    h1: "Renditerechner",
    imAntwortAbsatz: ["Renditerechner", "ohne Zinsprodukte"],
    frageH2: [
      "Wie funktioniert Vermögensaufbau über die Zeit?",
      "Wie viel wird aus 200 € im Monat?",
      "Warum heißt es Rendite und nicht Zins?",
    ],
    links: [
      ["/vergleich/etf-sparplan", ANKER_VERGLEICH["/vergleich/etf-sparplan"]],
      ["/blog/halal-investieren", HALAL_INVESTIEREN_TITEL],
      ["/blog/sukuk", SUKUK_TITEL],
      ["/vergleich/depot", "Depot-Vergleich"],
    ],
    faq: true,
  },
  {
    pfad: "/auswanderungsrechner",
    Seite: Auswanderungsrechner,
    titleBeginn: "Auswanderungsrechner: auswandern in die Türkei",
    h1: "Auswanderungsrechner",
    imAntwortAbsatz: ["Auswanderungsrechner", "auswandern", "Türkei"],
    frageH2: [
      "Wie viel ist mein Netto beim Auswandern in die Türkei wert?",
      "Was will Deutschland beim Wegzug noch von mir?",
      "Welche Länder rechnet der Auswanderungsrechner?",
    ],
    links: [
      ["/vergleich/depot", ANKER_VERGLEICH["/vergleich/depot"]],
      ["/vergleich/girokonto", ANKER_VERGLEICH["/vergleich/girokonto"]],
      ["/blog/zakat-auf-aktien-etf-krypto", ZAKAT_AKTIEN_TITEL],
      ["/blog/halal-investieren", HALAL_INVESTIEREN_TITEL],
    ],
    faq: true,
  },
  {
    pfad: "/inflationsrechner",
    Seite: Inflationsrechner,
    titleBeginn: "Inflationsrechner 2026",
    h1: "Inflationsrechner",
    imAntwortAbsatz: ["Inflationsrechner", "Kaufkraft", "2 Prozent"],
    frageH2: [],
    links: [
      ["/vergleich/edelmetalle", ANKER_VERGLEICH["/vergleich/edelmetalle"]],
      ["/vergleich/depot", ANKER_VERGLEICH["/vergleich/depot"]],
      ["/blog/halal-gold-kaufen", GOLD_TITEL],
      ["/blog/sukuk", SUKUK_TITEL],
    ],
    faq: true,
  },
  {
    pfad: "/kreditkostenrechner",
    Seite: Kreditkostenrechner,
    titleBeginn: "Kreditkostenrechner 2026",
    h1: "Kreditkostenrechner",
    imAntwortAbsatz: ["Kreditkostenrechner", "Zinsen"],
    frageH2: [],
    links: [
      ["/vergleich/girokonto", ANKER_VERGLEICH["/vergleich/girokonto"]],
      ["/blog/zinsen-im-islam", ZINSEN_TITEL],
      ["/blog/halal-kredit", KREDIT_TITEL],
      ["/blog/haus-kaufen-ohne-zinsen", HAUS_TITEL],
      ["/blog/auto-kaufen-ohne-zinsen", AUTO_TITEL],
    ],
    faq: true,
  },
  {
    pfad: "/bereinigungsrechner",
    Seite: Bereinigungsrechner,
    titleBeginn: "Bereinigungsrechner",
    h1: "Bereinigungsrechner",
    imAntwortAbsatz: ["Bereinigungsrechner", "Dividenden"],
    frageH2: [],
    links: [
      ["/vergleich/depot", ANKER_VERGLEICH["/vergleich/depot"]],
      ["/zakat-rechner", "Zakat Rechner"],
      ["/blog/ertraege-reinigen", REINIGEN_TITEL],
    ],
    faq: true,
  },
  {
    pfad: "/rechner",
    Seite: Rechner,
    titleBeginn: "Rechner für deine Finanzen 2026",
    h1: "Rechner für deine Finanzen",
    imAntwortAbsatz: ["Rechner", "Finanzen", "ohne Anmeldung"],
    frageH2: [],
    links: [
      ["/blog/nisab", NISAB_TITEL],
      ["/vergleich/depot", ANKER_VERGLEICH["/vergleich/depot"]],
      ["/blog/halal-investieren", HALAL_INVESTIEREN_TITEL],
    ],
    faq: false,
  },
];

const ldKnoten = () =>
  [...document.head.querySelectorAll('script[type="application/ld+json"]')].flatMap(
    (s) => JSON.parse(s.textContent ?? "[]") as Record<string, unknown>[],
  );

describe("Rechner-Seiten: Suchteil (SEO107 R1)", () => {
  beforeAll(() => {
    const leer = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
    vi.stubGlobal("ResizeObserver", leer);
    vi.stubGlobal("IntersectionObserver", leer);
    window.scrollTo = vi.fn();
    vi.spyOn(console, "warn").mockImplementation(() => {});
    vi.spyOn(console, "error").mockImplementation(() => {});
  });
  afterEach(() => {
    cleanup();
    document.title = "";
    document.head.querySelectorAll('script[type="application/ld+json"]').forEach((s) => s.remove());
  });

  for (const f of FAELLE) {
    describe(f.pfad, () => {
      const zeige = () =>
        render(
          <MemoryRouter initialEntries={[f.pfad]}>
            <f.Seite />
          </MemoryRouter>,
        );

      it("Title höchstens 60 Zeichen mit dem Hauptwort vorn, genau eine H1, Meta 150 bis 160 Zeichen", () => {
        zeige();
        expect(document.title.startsWith(f.titleBeginn), document.title).toBe(true);
        expect(document.title.length, document.title).toBeLessThanOrEqual(60);
        expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
        expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(f.h1);
        const meta = document.head.querySelector('meta[name="description"]')?.getAttribute("content") ?? "";
        expect(meta.length, meta).toBeGreaterThanOrEqual(150);
        expect(meta.length, meta).toBeLessThanOrEqual(160);
      });

      it("Antwort-Absatz direkt unter der H1: unter 300 Zeichen, mit dem Hauptwort", () => {
        zeige();
        const erster = screen.getByRole("heading", { level: 1 }).parentElement!.querySelector("p")!;
        const text = erster.textContent ?? "";
        expect(text.length, text).toBeLessThan(300);
        for (const wort of f.imAntwortAbsatz) expect(text.toLowerCase(), wort).toContain(wort.toLowerCase());
      });

      it("Frage-H2 stehen im Text, darunter zuerst ein Absatz mit der Antwort", () => {
        const { container } = zeige();
        const alle = [...container.querySelectorAll("h2")];
        for (const frage of f.frageH2) {
          const h = alle.find((x) => x.textContent === frage);
          expect(h, frage).toBeDefined();
          expect(frage.endsWith("?"), frage).toBe(true);
          const antwort = h!.nextElementSibling;
          expect(antwort?.tagName, frage).toBe("P");
          expect(antwort!.textContent!.length, frage).toBeGreaterThan(40);
        }
      });

      it("Links: Linktext gleich Titel der Zielseite", () => {
        const { container } = zeige();
        const links = [...container.querySelectorAll("a")].map((a) => [a.getAttribute("href"), a.textContent?.trim()]);
        for (const l of f.links) expect(links).toContainEqual(l);
      });

      it("Datenblock: eine WebPage, kein App-Typ, Fragenliste nur mit sichtbaren Fragen, Brotkrumen", () => {
        const { container } = zeige();
        const ld = ldKnoten();
        expect(ld.filter((k) => k["@type"] === "WebPage")).toHaveLength(1);
        expect(ld.some((k) => k["@type"] === "WebApplication" || k["@type"] === "SoftwareApplication")).toBe(false);
        expect(ld.some((k) => k["@type"] === "BreadcrumbList")).toBe(true);
        const faq = ld.find((k) => k["@type"] === "FAQPage") as { mainEntity: { name: string }[] } | undefined;
        if (f.faq) {
          expect(faq).toBeDefined();
          for (const e of faq!.mainEntity) expect(container.textContent, e.name).toContain(e.name);
        } else {
          expect(faq).toBeUndefined();
        }
      });

      it("keine Gedankenstriche", () => {
        const { container } = zeige();
        // Quellenlisten (details) tragen amtliche Titel wie „DBA Deutschland–Türkei“ aus den Daten, die bleiben unberührt.
        container.querySelectorAll("details").forEach((d) => d.remove());
        expect(container.textContent ?? "").not.toMatch(/[–—]/);
      });
    });
  }
});
