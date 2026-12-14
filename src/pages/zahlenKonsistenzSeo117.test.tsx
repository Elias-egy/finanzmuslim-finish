import { render } from "@testing-library/react";
import type { ComponentType } from "react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import VergleichGirokonto from "./VergleichGirokonto";
import VergleichDepot from "./VergleichDepot";
import VergleichGeschaeftskonto from "./VergleichGeschaeftskonto";
import { depotAnzahl, depotOhneZinsen, depotReihe } from "@/data/depotRatgeber";
import { giroAnzahl, giroOhneZinsen, giroReihe } from "@/data/giroRatgeber";
import { geschaeftsAnbieter, geschaeftsAnzahl, geschaeftsReihe } from "@/data/geschaeftsRatgeber";
import { sparplanVon } from "@/data/depotRatgeber";
import { etfListe, gepruefteDepots } from "@/data/halalEtfListe";
import { edelmetallAnzeige } from "@/data/anzeige/edelmetall";
import { kryptoAnzeige } from "@/data/anzeige/krypto";

/**
 * SEO117 Runde 2, Punkt 9 (messung-runde2.md Abschnitt 5): Jede Zahl „von N“ und jeder „Platz 1“ in Beiträgen, FAQ, Titel und Meta der
 * Vergleiche und Beiträge steht gegen die Daten. ChatGPT sah in seinem Cache alte Stände; live stimmt es, dieser Test hält es so. Die
 * Zahlen kommen in den Seiten aus den Daten-Konstanten (depotAnzahl, giroAnzahl, geschaeftsAnzahl und die Reihen); der Test liest sie
 * aus dem gerenderten Text (Beitragstext, Titel, Meta, JSON-LD mit den FAQ) und vergleicht sie mit denselben Konstanten, damit eine von
 * Hand getippte oder alte Zahl auffällt. Gilt nur dort, wo es Daten-Konstanten gibt: Depots, Girokonten, Geschäftskonten.
 */

const SEITEN = import.meta.glob<{ default: ComponentType }>("./{blog,wissen}/[A-Z]*.tsx", { eager: true });
const VERGLEICHE: [string, ComponentType][] = [
  ["/vergleich/girokonto", VergleichGirokonto],
  ["/vergleich/depot", VergleichDepot],
  ["/vergleich/geschaeftskonto", VergleichGeschaeftskonto],
];

type Liste = { anzahl: number; reihe: { name: string }[]; ohneZinsen?: number };
const DEPOT: Liste = { anzahl: depotAnzahl, reihe: depotReihe, ohneZinsen: depotOhneZinsen };
const GIRO: Liste = { anzahl: giroAnzahl, reihe: giroReihe, ohneZinsen: giroOhneZinsen };
const GESCHAEFT: Liste = { anzahl: geschaeftsAnzahl, reihe: geschaeftsReihe };
/** Welche Listenlängen hinter einem Wort stehen dürfen. „Depots“ auch für die Edelmetall-Anbieter (Gold-Beiträge), die ETF-Sparplan-Depots und die Depots, bei denen die Halal-ETF-Liste nachgesehen hat;
 *  „Geschäftskonten“ auch für die Häuser, die der Beitrag „Geschäftskonto für Muslime“ zählt (ein Platz je Haus). */
const WORT: Record<string, number[]> = {
  Depots: [depotAnzahl, edelmetallAnzeige.length, sparplanVon, gepruefteDepots(etfListe)],
  Girokonten: [giroAnzahl],
  Geschäftskonten: [geschaeftsAnzahl, geschaeftsAnbieter],
};
/** Jede Länge einer unserer Listen; „Platz k von N“ ohne Wort dahinter darf nur so lang sein. */
const SUMMEN = new Set([depotAnzahl, giroAnzahl, geschaeftsAnzahl, geschaeftsAnbieter, edelmetallAnzeige.length, kryptoAnzeige.length, sparplanVon]);
const nb = (s: string) => s.replace(/ /g, " ").replace(/\s+/g, " ");

/** Aller Text einer gerenderten Seite: Titel, Meta, Beitragstext und die Schemata (FAQ stehen auch dort). */
const seitenText = (c: HTMLElement) => {
  const meta = document.head.querySelector('meta[name="description"]')?.getAttribute("content") ?? "";
  const ld = [...document.head.querySelectorAll('script[type="application/ld+json"]')].map((s) => s.textContent ?? "").join(" ");
  return nb(`${document.title} || ${meta} || ${c.textContent ?? ""} || ${ld}`);
};

/** Alle Fundstellen der Regeln in einem Text; jede Verletzung als Zeile. */
export const pruefeZahlen = (text: string): string[] => {
  const fehler: string[] = [];
  // 1. „Platz k von N“ (Aufruf-Blocks, Sätze im Beitrag): N ist ab 15 die Länge einer unserer Listen (kleinere Zahlen sind kurze Auswahlen im Beitrag). Fremde Listen („von 74 Produkten in ihrer Liste“) stehen nicht in unseren Daten.
  for (const m of text.matchAll(/Platz (\d+) von (\d+)(?! Produkten)/g)) {
    if (Number(m[2]) >= 15 && !SUMMEN.has(Number(m[2]))) fehler.push(`„${m[0]}“: ${m[2]} ist keine Listenlänge (${[...SUMMEN].join(", ")})`);
  }
  // 2. „von N Depots“, „unter N Girokonten“: N ist die Länge einer Liste, die dieses Wort trägt.
  for (const m of text.matchAll(/(?:von|unter) (\d+) (Depots|Girokonten|Geschäftskonten)/g)) {
    if (!WORT[m[2]].includes(Number(m[1]))) fehler.push(`„${m[0]}“: ${m[2]} haben ${WORT[m[2]].join(" oder ")}`);
  }
  // 3. „N von M Depots nutzt du ohne Zinsen“ und „N von M Girokonten lassen sich ohne Zinsen nutzen“: N ist die Zahl ohne Zinsen.
  for (const m of text.matchAll(/(\d+) von (\d+) (Depots|Girokonten) (?:nutzt du|lassen sich) ohne Zinsen/g)) {
    const l = m[3] === "Depots" ? DEPOT : GIRO;
    if (Number(m[1]) !== l.ohneZinsen) fehler.push(`„${m[0]}“: ohne Zinsen sind es ${l.ohneZinsen}`);
  }
  // 4. „Platz 1 von N Depots: Name“ (Kopf des Aufruf-Blocks): der Name ist die Nummer 1 dieser Liste.
  for (const m of text.matchAll(/Platz 1 von (\d+) (Depots|Girokonten|Geschäftskonten): ?(.{0,40})/g)) {
    const l = [DEPOT, GIRO, GESCHAEFT].find((x) => x.anzahl === Number(m[1]));
    const nenntAnbieter = [DEPOT, GIRO, GESCHAEFT].some((x) => x.reihe.some((a) => m[3].startsWith(a.name)));
    if (l && nenntAnbieter && !m[3].startsWith(l.reihe[0].name)) fehler.push(`„${m[0]}“: Nummer 1 ist ${l.reihe[0].name}`);
  }
  // 5. „Platz 1 Name, Platz 2 Name, Platz 3 Name“ (FAQ der Vergleiche): die drei Namen sind die drei vorn in einer der Reihen.
  for (const m of text.matchAll(/Platz 1 ([^,.:|]{2,40}), Platz 2 ([^,.:|]{2,40}), Platz 3 ([^,.:|]{2,40})\./g)) {
    const ist = [m[1], m[2], m[3]].map((n) => n.replace(/\*/g, "").trim());
    const vorn = [DEPOT, GIRO, GESCHAEFT].map((l) => l.reihe.slice(0, 3).map((a) => a.name));
    if (!vorn.some((v) => v.join("|") === ist.join("|"))) fehler.push(`„${m[0]}“: vorn stehen ${vorn.map((v) => v.join(", ")).join(" / ")}`);
  }
  return fehler;
};

describe("SEO117 R2 P9: Zahlen und Plätze in Beiträgen, FAQ, Titel und Meta stehen gegen die Daten", () => {
  beforeAll(() => {
    const leer = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
    vi.stubGlobal("ResizeObserver", leer);
    vi.stubGlobal("IntersectionObserver", leer);
    vi.stubGlobal("scrollTo", () => {});
  });
  afterEach(() => {
    document.head.querySelectorAll('script[type="application/ld+json"]').forEach((s) => s.remove());
  });

  it("die Daten haben die Listen, auf die der Test sich stützt", () => {
    for (const [name, l] of Object.entries({ DEPOT, GIRO, GESCHAEFT })) {
      expect(l.anzahl, name).toBeGreaterThan(10);
      expect(l.reihe.length, name).toBe(l.anzahl);
      expect(l.reihe[0].name, name).toBeTruthy();
    }
  });

  it("die Regeln erkennen eine alte Zahl und einen falschen Platz 1", () => {
    const d = DEPOT;
    expect(pruefeZahlen(`Platz 1 von ${d.anzahl} Depots: ${d.reihe[0].name}`)).toEqual([]);
    expect(pruefeZahlen(`Platz 1 von ${d.anzahl - 1} Depots: ${d.reihe[0].name}`).length).toBeGreaterThan(0);
    expect(pruefeZahlen(`Platz 1 von ${d.anzahl} Depots: ${d.reihe[1].name}`).length).toBeGreaterThan(0);
    expect(pruefeZahlen(`${(d.ohneZinsen ?? 0) + 1} von ${d.anzahl} Depots nutzt du ohne Zinsen`).length).toBeGreaterThan(0);
    expect(pruefeZahlen(`${d.ohneZinsen} von ${d.anzahl} Depots nutzt du ohne Zinsen`)).toEqual([]);
    expect(pruefeZahlen("Platz 1 von 74 Produkten in ihrer Liste")).toEqual([]);
  });

  const seiten: [string, ComponentType, string][] = [
    ...Object.entries(SEITEN)
      .filter(([, m]) => typeof m.default === "function")
      .map(([pfad, m]) => [pfad.replace(/^\.\//, ""), m.default, "/blog/x"] as [string, ComponentType, string]),
    ...VERGLEICHE.map(([pfad, S]) => [pfad, S, pfad] as [string, ComponentType, string]),
  ];

  it("es werden Beiträge und die drei Vergleiche geprüft", () => {
    expect(seiten.length).toBeGreaterThan(30);
  });

  it.each(seiten)("%s", (_name, Seite, adresse) => {
    const { container } = render(
      <MemoryRouter initialEntries={[adresse]}>
        <Seite />
      </MemoryRouter>,
    );
    expect(pruefeZahlen(seitenText(container)).join("\n")).toBe("");
  });
});
