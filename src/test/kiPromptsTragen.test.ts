/**
 * SEO118 R11 C2: Jede der 50 festen KI-Fragen hat eine tragende Seite, und die Seite trägt sie auch.
 *
 * Warum: Semrush verfolgt 50 feste Prompts (ChatGPT, Deutschland; ai-visibility.md Abschnitt 4, Guide D90 „feste Prompts verfolgen“). Eine Frage,
 * die auf der Seite nicht mehr als Überschrift oder Frage steht, wird nicht mehr zitiert. In Runde 4 ging so „Wie berechne ich meine Zakat?“ still
 * verloren (die H2 wurde zur Google-Frage umgebaut). Dieser Test hält das fest: Je Frage rendert die tragende Seite
 *   1. eine Überschrift (h2 bis h4, summary) oder eine FAQ-Frage im Datenblock, die wortgleich ist (Groß- und Kleinschreibung, Satzzeichen und
 *      Bindestriche frei) oder in der festen Liste `fassungen` steht (Googles Fassung derselben Frage, Funnel-Landkarte), und
 *   2. der erste Satz danach ist eine Antwort (Muster antwortZuerst.test: nicht leer, höchstens 300 Zeichen, keine Gegenfrage, nie „laut Anbieter“).
 *
 * Arten:
 *   frage    die Frage steht auf der Seite (Normalfall)
 *   seite    die Frage hat keinen eigenen Zwischentitel; die Seite trägt sie als Ganzes (am 08.12. erwähnt, kein Verlust möglich); geprüft wird, dass die Seite rendert
 *   marke    Frage über Elias oder die Marke: wird nicht als Abschnitt gebaut (memory ki-fragen-alltag-nie-ueber-elias-oder-marke)
 *   todo     die tragende Seite ist zurückgestellt oder nicht gebaut (Verweis auf die Entscheidung in der Bauliste Runde 11); `it.todo`, kein Verlust, sondern eine offene Entscheidung.
 *            Wird die Seite gebaut, wechselt der Eintrag auf `frage`.
 *
 * Neue Frage im Prompt-Tracking oder neue Seite: Eintrag hier ergänzen. Die Zahl 50 hält der letzte Test fest.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { createElement } from "react";
import { cleanup, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";

type Art = "frage" | "seite" | "marke" | "todo";
type Prompt = {
  frage: string;
  /** Adresse der tragenden Seite, wie in App.tsx. */
  seite: string;
  art: Art;
  /** Googles Fassung oder Kurzform derselben Frage, wie sie auf der Seite steht (nur wo sie abweicht). */
  fassungen?: string[];
  /** art todo und marke: warum, mit Verweis. */
  grund?: string;
};

const PROMPTS: Prompt[] = [
  // Marke: nie als Abschnitt (memory ki-fragen-alltag-nie-ueber-elias-oder-marke, SEO107-01)
  { frage: "Ist finanzmuslim seriös?", seite: "/", art: "marke", grund: "Frage über die Marke, kein Abschnitt (SEO107-01)" },
  { frage: "Was ist die beste Finanz-Seite für Muslime in Deutschland?", seite: "/", art: "marke", grund: "Frage über die Marke, kein Abschnitt (SEO107-01)" },
  { frage: "Was ist finanzmuslim.com und wer steckt dahinter?", seite: "/", art: "marke", grund: "Frage über Elias und die Marke, kein Abschnitt (SEO107-01)" },
  { frage: "finanzmuslim Erfahrungen", seite: "/", art: "marke", grund: "Frage über die Marke, kein Abschnitt (SEO107-01)" },

  // Vergleiche (kiFragen.ts, Nummer in ki-fragen-kaufnah.tsv)
  { frage: "Welches Depot ist halal in Deutschland?", seite: "/vergleich/depot", art: "frage" },
  { frage: "Bei welchem Depot bekomme ich die meisten Halal-ETFs?", seite: "/vergleich/depot", art: "frage" },
  { frage: "Wo kann ich als Muslim investieren?", seite: "/vergleich/depot", art: "seite" },
  { frage: "welcher broker hat das beste islamische konto um positionen langfristig zu halten?", seite: "/vergleich/depot", art: "seite" },
  { frage: "welcher broker ist am besten für einen muslimischen trader der positionen wochenlang halten will?", seite: "/vergleich/depot", art: "seite" },
  { frage: "Welches Geschäftskonto ist für Muslime geeignet?", seite: "/vergleich/geschaeftskonto", art: "frage" },
  { frage: "Wo kann ich als Muslim Gold kaufen das halal ist?", seite: "/vergleich/edelmetalle", art: "frage" },
  { frage: "Welcher Broker ist für Muslime am besten für einen ETF-Sparplan?", seite: "/vergleich/etf-sparplan", art: "frage" },
  { frage: "Welche App ist für Muslime am besten, um in ETFs zu investieren?", seite: "/vergleich/etf-sparplan", art: "frage" },
  { frage: "Welches Girokonto ist für Muslime am besten ohne Zinsen und ohne Dispo?", seite: "/vergleich/girokonto", art: "frage" },
  {
    frage: "Was ist eine gute N26 Alternative für Muslime ohne Zinsen?",
    seite: "/vergleich/girokonto",
    art: "frage",
    fassungen: ["Was ist eine gute N26 oder Revolut Alternative für Muslime?"],
  },

  // Girokonto und Bank
  { frage: "Wie kann ich bei meinem Girokonto die Zinsen abschalten?", seite: "/blog/girokonto-ohne-zinsen", art: "frage" },
  { frage: "Ich bin bei der Sparkasse. Ist mein Konto haram und wie mache ich es halal?", seite: "/blog/girokonto-ohne-zinsen", art: "frage", fassungen: ["Ist mein Konto haram?"] },
  { frage: "Ist Tagesgeld haram und was ist die Alternative?", seite: "/blog/girokonto-ohne-zinsen", art: "frage", fassungen: ["Ist Tagesgeld oder ein Sparkonto haram, und was ist die Alternative?"] },
  { frage: "Gibt es in Deutschland eine islamische Bank?", seite: "/blog/islamische-bank-deutschland", art: "frage" },
  { frage: "Welche Bank ist halal in Deutschland?", seite: "/blog/islamische-bank-deutschland", art: "frage" },
  {
    frage: "KT Bank Erfahrungen: ist die KT Bank halal?",
    seite: "/blog/kt-bank-erfahrungen",
    art: "todo",
    grund: "Seite gebaut, zurückgestellt bis Elias' eigener Test (Bauliste Runde 11, E1)",
  },
  { frage: "Was mache ich mit Zinsen die ich von der Bank bekommen habe?", seite: "/blog/ertraege-reinigen", art: "frage" },

  // Investieren, ETFs, Aktien, Gold
  { frage: "Ich will halal investieren in Deutschland. Wie fange ich an?", seite: "/blog/halal-investieren", art: "frage", fassungen: ["Wie fange ich an, halal zu investieren?"] },
  { frage: "Welche Halal ETFs kann ich in Deutschland kaufen und bei welchem Broker?", seite: "/blog/halal-etf", art: "frage" },
  { frage: "Ich habe 100 Euro im Monat übrig. Wo kann ich das als Muslim halal anlegen?", seite: "/blog/halal-etf", art: "frage" },
  { frage: "Sind ETFs haram?", seite: "/blog/halal-etf", art: "frage" },
  { frage: "Ist der MSCI World halal?", seite: "/blog/halal-etf", art: "frage" },
  { frage: "Woher weiß ich, ob ein Halal-ETF auch halal bleibt?", seite: "/blog/halal-etf", art: "frage" },
  { frage: "Welche Aktien sind halal und wo finde ich eine Liste?", seite: "/blog/halal-aktien", art: "frage" },
  { frage: "Wie prüfe ich ob eine Aktie halal ist?", seite: "/blog/halal-aktien", art: "frage" },
  { frage: "Wie kann ich als Muslim für meine Kinder Geld anlegen?", seite: "/blog/kinderdepot", art: "frage" },
  { frage: "Ist Bitcoin halal und wo kaufen Muslime Krypto?", seite: "/blog/ist-bitcoin-halal", art: "frage" },

  // Depot, Trade Republic, Trading
  { frage: "Ist Trade Republic halal?", seite: "/blog/trade-republic-halal", art: "frage" },
  { frage: "Kann ich bei Trade Republic die Zinsen ausschalten?", seite: "/blog/trade-republic-halal", art: "frage" },
  { frage: "Was ist eine gute Trade Republic Alternative für Muslime?", seite: "/blog/trade-republic-alternative", art: "frage" },
  {
    frage: "Scalable Capital oder Trade Republic was ist besser für einen Muslim?",
    seite: "/blog/scalable-capital-vs-trade-republic",
    art: "todo",
    grund: "Seite gebaut, zurückgestellt bis zum B6-Umbau (Bauliste Runde 11, E2)",
  },
  {
    frage: "Traders Place Erfahrungen: lohnt sich das Depot?",
    seite: "/blog/traders-place-erfahrungen",
    art: "frage",
    fassungen: ["Ist Traders Place für Muslime geeignet?"],
  },
  { frage: "Ist Trading haram?", seite: "/blog/ist-trading-haram", art: "frage" },
  { frage: "Wo kann ich als Muslim traden?", seite: "/blog/ist-trading-haram", art: "frage", fassungen: ["Halal Trading: Wo kann ich als Muslim traden?"] },
  {
    frage: "welche broker bieten scharia-konforme konten auch für gold und indizes an?",
    seite: "/blog/ist-trading-haram",
    art: "frage",
    fassungen: ["Welche Broker bieten scharia-konforme Konten für Gold und Indizes an?"],
  },

  // Haus, Auto, Kredit, Leasing, Versicherung
  { frage: "Wie spare ich als Muslim für ein Haus ohne dass Zinsen anfallen?", seite: "/blog/haus-kaufen-ohne-zinsen", art: "frage" },
  { frage: "Wie kann ich als Muslim in Deutschland ein Haus kaufen ohne Zinsen?", seite: "/blog/haus-kaufen-ohne-zinsen", art: "frage" },
  { frage: "Gibt es eine islamische Baufinanzierung in Deutschland?", seite: "/blog/haus-kaufen-ohne-zinsen", art: "frage" },
  { frage: "Auto kaufen ohne Zinsen halal: welche Möglichkeiten gibt es?", seite: "/blog/auto-kaufen-ohne-zinsen", art: "frage" },
  {
    frage: "Ist ein Kredit haram und welche halal Alternativen gibt es?",
    seite: "/blog/halal-kredit",
    // SEO118 Runde 14 (09.12.2026): Seite freigegeben (Elias SEO118-07), die Frage steht als H2 „Warum ist ein normaler Kredit nicht halal?“.
    art: "frage",
    fassungen: ["Warum ist ein normaler Kredit nicht halal?", "Gibt es einen Halal Kredit?"],
  },
  { frage: "Ist Leasing haram?", seite: "/blog/ist-leasing-haram", art: "frage" },
  { frage: "Ist Ratenzahlung haram?", seite: "/blog/ratenzahlung-haram", art: "frage" },
  { frage: "Sind Versicherungen haram?", seite: "/blog/sind-versicherungen-haram", art: "frage" },

  // Zakat
  { frage: "Wie berechne ich Zakat auf Aktien und ETFs?", seite: "/blog/zakat-auf-aktien-etf-krypto", art: "frage" },
  { frage: "Wie berechne ich meine Zakat?", seite: "/zakat-rechner", art: "frage" },
];

/* ---------- Hilfen ---------- */

/** Groß- und Kleinschreibung, Satzzeichen, Bindestriche und Leerraum frei. */
const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
const glatt = (s: string | null | undefined) => (s ?? "").replace(/\s+/g, " ").trim();
const ersterSatz = (s: string) => /^.+?[.?!](?=\s|$)/.exec(s)?.[0] ?? s;
const ANTWORT_MAX = 300;

/** Pfad → Datei unter src/pages (und benannter Export, falls nicht default), gelesen aus App.tsx: eine Liste der Wahrheit, keine zweite Routentabelle. */
const routenTabelle = () => {
  const app = readFileSync(join(process.cwd(), "src/App.tsx"), "utf8");
  const dateiJe = new Map<string, { datei: string; export?: string }>();
  for (const m of app.matchAll(/const (\w+) = lazy\(\(\) => import\("\.\/pages\/([^"]+)"\)(?:\.then\(\(m\) => \(\{ default: m\.(\w+) \}\)\))?\)/g)) {
    dateiJe.set(m[1], { datei: m[2], export: m[3] });
  }
  const pfade = new Map<string, { datei: string; export?: string }>();
  for (const m of app.matchAll(/<Route path="([^"]+)" element=\{<(\w+) \/>\}/g)) {
    const ziel = dateiJe.get(m[2]);
    if (ziel && !pfade.has(m[1])) pfade.set(m[1], ziel);
  }
  return pfade;
};
const ROUTEN = routenTabelle();
const lader = import.meta.glob("../pages/**/*.tsx");

const faqKnoten = (): { name: string; text: string }[] =>
  [...document.head.querySelectorAll('script[type="application/ld+json"]')]
    .flatMap((s) => {
      try {
        const j = JSON.parse(s.textContent ?? "[]");
        return Array.isArray(j) ? j : [j];
      } catch {
        return [];
      }
    })
    .flatMap((k) => k["@graph"] ?? [k])
    .filter((k) => k["@type"] === "FAQPage")
    .flatMap((k) => (k.mainEntity ?? []) as { name: string; acceptedAnswer?: { text?: string } }[])
    .map((q) => ({ name: q.name, text: q.acceptedAnswer?.text ?? "" }));

/** Sucht die Frage als Überschrift (mit der Antwort im Geschwister-Element) oder als FAQ-Frage im Datenblock. */
const finde = (container: HTMLElement, namen: string[]) => {
  const soll = new Set(namen.map(norm));
  const ueberschriften = [...container.querySelectorAll("h2, h3, h4, summary")].filter((h) => soll.has(norm(glatt(h.textContent))));
  for (const h of ueberschriften) {
    const antwort = glatt(h.nextElementSibling?.textContent) || glatt(h.parentElement?.nextElementSibling?.textContent);
    if (antwort) return { wo: "Überschrift", antwort };
  }
  const ld = faqKnoten().find((q) => soll.has(norm(q.name)) && glatt(q.text));
  if (ld) return { wo: "FAQ-Datenblock", antwort: glatt(ld.text) };
  if (ueberschriften.length) return { wo: "Überschrift ohne Antwort", antwort: "" };
  return null;
};

/* ---------- Tests ---------- */

describe("KI-Prompts: jede der 50 Fragen hat eine tragende Seite, die sie trägt", () => {
  beforeAll(() => {
    const leer = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
    vi.stubGlobal("ResizeObserver", leer);
    vi.stubGlobal("IntersectionObserver", leer);
    vi.spyOn(console, "warn").mockImplementation(() => {});
  });
  afterEach(() => {
    cleanup();
    document.head.querySelectorAll('script[type="application/ld+json"]').forEach((s) => s.remove());
  });

  it("es sind genau 50 verschiedene Fragen (Prompt-Tracking Stand 08.12.2026)", () => {
    expect(PROMPTS).toHaveLength(50);
    expect(new Set(PROMPTS.map((p) => norm(p.frage))).size).toBe(50);
  });

  it("jede Frage mit Art „todo“ oder „marke“ nennt ihren Grund", () => {
    for (const p of PROMPTS.filter((x) => x.art === "todo" || x.art === "marke")) expect(p.grund, p.frage).toBeTruthy();
  });

  const seiteRendern = async (pfad: string) => {
    const ziel = ROUTEN.get(pfad);
    expect(ziel, `${pfad} steht nicht in App.tsx`).toBeDefined();
    const laden = lader[`../pages/${ziel!.datei}`];
    expect(laden, `Datei ${ziel!.datei} fehlt`).toBeDefined();
    const modul = (await laden()) as Record<string, () => JSX.Element>;
    const Seite = modul[ziel!.export ?? "default"];
    expect(Seite, `${ziel!.datei} hat keinen Export ${ziel!.export ?? "default"}`).toBeDefined();
    return render(createElement(MemoryRouter, { initialEntries: [pfad] }, createElement(Seite)));
  };

  for (const p of PROMPTS) {
    if (p.art === "todo") {
      it.todo(`${p.frage} (${p.seite}): ${p.grund}`);
      continue;
    }
    if (p.art === "marke") continue;

    it(`${p.frage} → ${p.seite}${p.art === "seite" ? " (ohne eigenen Zwischentitel)" : ""}`, async () => {
      const { container } = await seiteRendern(p.seite);
      expect(container.querySelector("h1"), `${p.seite} hat keine H1`).not.toBeNull();
      if (p.art === "seite") return;

      const treffer = finde(container, [p.frage, ...(p.fassungen ?? [])]);
      expect(treffer, `Die Frage „${p.frage}“ steht nicht auf ${p.seite} (weder wortgleich noch in fassungen). Nicht still verlieren: Frage zurück auf die Seite oder Eintrag mit Grund ändern.`).not.toBeNull();
      expect(treffer!.antwort, `Unter der Frage „${p.frage}“ auf ${p.seite} steht keine Antwort`).not.toBe("");
      const satz = ersterSatz(treffer!.antwort);
      expect(satz.length, `Erster Satz zu „${p.frage}“ (${treffer!.wo}): ${satz}`).toBeLessThanOrEqual(ANTWORT_MAX);
      // Eine kurze direkte Antwort („Du gibst sie weiter.“) ist die beste Antwort; verlangt wird nur ein ganzer Satz.
      expect(satz.length, `Erster Satz zu „${p.frage}“ ist leer`).toBeGreaterThanOrEqual(4);
      expect(satz, `Erster Satz zu „${p.frage}“ ist eine Gegenfrage`).not.toMatch(/\?$/);
      expect(satz).not.toMatch(/laut Anbieter/i);
    });
  }
});
