import { expect } from "vitest";
import { DEPOT_TOP3_AUFRUF, PLATZ_EINS_GRUND_DEPOT } from "./aufrufEnde";
import { pruefeTop3Rechts } from "./wissenPruefung";
import { TOP3_ZIEL, topDrei } from "@/components/blog/bausteine2";
import { selbsttestTitel } from "@/components/blog/bestenlisteBase44";
import { depotAnzahl } from "@/data/depotRatgeber";

/**
 * Aufrufe der Depot-Beiträge nach SEO118-09 (09.12.2026, Muster Vault data/seo/seo118/muster-hook-bruecke.md Abschnitt 3): kein Aufruf im Text direkt zu Platz 1. Im Text steht der
 * Top-3-Block („Entdecke meine Top 3 Depots ohne Zinsen für Muslime“, nach der Brücke oder an der Stelle des alten Platz-1-Blocks), rechts derselbe Satz, im Schluss steht der Grund,
 * warum Platz 1 Platz 1 ist, über dem Knopf zu Platz 1. Ersetzt für diese Beiträge `pruefeAufrufe` aus musterPruefung.ts und wissenPruefung.ts (Ordnung top3, match, eins).
 */
const nb = (s: string | null | undefined) => (s ?? "").replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim();
const folgt = (a: Element, b: Element) => Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);

export const pruefeAufrufeSeo118 = (
  c: HTMLElement,
  o: {
    /** Ordnung der Blöcke im Text; Standard top3, match, top3 (der letzte ist der Top-3-Block nach SEO118-09) */
    formen?: string[];
    /** Titel und Ziel des ersten Top-3-Blocks, falls der Beitrag einen eigenen vorn hat */
    top3Titel?: string;
    top3Ziel?: string;
    matchTitel?: string;
    matchZiel?: string;
    /** Ziel des Knopfs in Schluss zu Platz 1 */
    nr1Ziel: string;
    /** Schluss mit Link zu Platz 1 ist ein Partnerlink */
    nr1Partner?: boolean;
    /** Grund über dem Knopf im Schluss; Standard PLATZ_EINS_GRUND_DEPOT, bei Gold der Grund aus dem Edelmetalle-Vergleich */
    grund?: string;
  },
) => {
  const t = c.querySelector('[data-vorlage="beitragstext"]')!;
  const bloecke = [...t.querySelectorAll('[data-vorlage="aufruf-block"]')];
  expect(bloecke.map((b) => b.getAttribute("data-form"))).toEqual(o.formen ?? ["top3", "match", "top3"]);
  expect(t.querySelectorAll('[data-form="eins"]').length, "kein Aufruf direkt zu Platz 1 im Text (SEO118-09)").toBe(0);
  const letzter = bloecke[bloecke.length - 1];
  expect(nb(letzter.textContent)).toContain(DEPOT_TOP3_AUFRUF.titel);
  expect(letzter.querySelector("a")!.getAttribute("href")).toBe(DEPOT_TOP3_AUFRUF.ziel);
  expect(letzter.querySelector("a")!.textContent).toBe("Zu meiner Top 3");
  const erster = bloecke.find((b) => b.getAttribute("data-form") === "top3")!;
  if (o.top3Titel) {
    expect(nb(erster.textContent)).toContain(o.top3Titel);
    expect(erster.querySelectorAll("p").length, "Top 3 ohne Zeile").toBe(1);
  }
  if (o.top3Ziel) expect(erster.querySelector("a")!.getAttribute("href")).toBe(o.top3Ziel);
  const match = bloecke.find((b) => b.getAttribute("data-form") === "match");
  if (match && o.matchTitel) expect(nb(match.textContent)).toContain(o.matchTitel);
  if (match && o.matchZiel) expect(match.querySelector("a")!.getAttribute("href")).toBe(o.matchZiel);
  for (let i = 0; i < bloecke.length - 1; i++) {
    const zwischen = [...t.querySelectorAll("h2")].filter((h) => folgt(bloecke[i], h) && folgt(h, bloecke[i + 1]));
    expect(zwischen.length, `zwischen Block ${i + 1} und ${i + 2}`).toBeGreaterThan(0);
  }
  expect([...t.querySelectorAll('aside, [data-vorlage="aufruf-satz"]')].filter((x) => folgt(letzter, x))).toEqual([]);
  for (const a of c.querySelectorAll('[data-vorlage="aufruf-block"] a, [data-vorlage="aufruf-rechts"] a, [data-vorlage="schluss-aufruf"] a')) {
    expect((a.textContent ?? "").trim().split(/\s+/).length).toBeLessThanOrEqual(4);
  }
  // rechts derselbe Top-3-Satz, Schluss: Grund vor dem Knopf, Knopf zu Platz 1
  pruefeTop3Rechts(c, "depot");
  const schluss = c.querySelector('[data-vorlage="schluss-aufruf"]')!;
  expect(nb(schluss.querySelector('[data-vorlage="platz-eins-grund"]')?.textContent), "Grund vor dem Knopf zu Platz 1").toBe(nb(o.grund ?? PLATZ_EINS_GRUND_DEPOT));
  const a = schluss.querySelector("a")!;
  expect(a.textContent).toBe("Ich möchte starten");
  expect(a.getAttribute("href")).toBe(o.nr1Ziel);
  if (o.nr1Partner !== false && o.nr1Ziel.startsWith("/out/")) expect(a.getAttribute("rel")).toBe("sponsored nofollow");
  expect(c.querySelectorAll('[data-vorlage="partner-hinweis"]').length).toBe(1);
  for (const p of c.querySelectorAll('a[href^="/out/"]')) expect(p.getAttribute("rel")).toBe("sponsored nofollow");
  for (const img of c.querySelectorAll("img")) {
    const deko = img.getAttribute("aria-hidden") === "true" || img.closest("[aria-hidden='true']");
    if (!deko) expect((img.getAttribute("alt") ?? "").length, img.outerHTML.slice(0, 100)).toBeGreaterThan(5);
  }
};

/**
 * Brücke zum Depot (SEO118-09) bei fernen Themen: eine Brücke, genau ein Top-3-Block direkt danach, die Absätze der Brücke höchstens 240 Zeichen, kein Name von Platz 1.
 */
export const pruefeBrueckeDepot = (c: HTMLElement, o: { nr1Name: string; anteilMin?: number; anteilMax?: number }) => {
  const t = c.querySelector('[data-vorlage="beitragstext"]')!;
  const bruecken = [...t.querySelectorAll('[data-vorlage="bruecke-depot"]')];
  expect(bruecken.length, "genau eine Brücke").toBe(1);
  const b = nb(bruecken[0].textContent);
  expect(b).toMatch(/Deswegen habe ich \d+ Depots für Muslime verglichen/);
  expect(b, "kein Name von Platz 1 in der Brücke").not.toContain(o.nr1Name);
  for (const p of bruecken[0].querySelectorAll("p")) expect(nb(p.textContent).length, nb(p.textContent)).toBeLessThanOrEqual(240);
  expect(nb(bruecken[0].querySelector("p")!.textContent).length).toBeGreaterThan(40);
  const nach = bruecken[0].nextElementSibling!;
  expect(nach.getAttribute("data-form"), "der Top-3-Block folgt direkt auf die Brücke").toBe("top3");
  expect(nb(nach.textContent)).toContain(DEPOT_TOP3_AUFRUF.titel);
  if (o.anteilMin !== undefined || o.anteilMax !== undefined) {
    const r = document.createRange();
    r.setStart(t, 0);
    r.setEndBefore(bruecken[0]);
    const anteil = nb(r.cloneContents().textContent).length / nb(t.textContent).length;
    if (o.anteilMin !== undefined) expect(anteil, `Brücke nach ${Math.round(anteil * 100)} % des Textes`).toBeGreaterThan(o.anteilMin);
    if (o.anteilMax !== undefined) expect(anteil, `Brücke nach ${Math.round(anteil * 100)} % des Textes`).toBeLessThan(o.anteilMax);
  }
};

/** Die Standard-Prüfung der Depot-Beiträge mit den Blöcken Top 3 (Meine Top 3 Halal-Depots), Selbsttest, Top 3 (Entdecke …) und Schluss zu Platz 1 des Depot-Vergleichs. */
export const pruefeAufrufeDepotStandard = (c: HTMLElement) =>
  pruefeAufrufeSeo118(c, {
    top3Titel: `Meine Top 3 Halal-Depots aus ${depotAnzahl}`,
    top3Ziel: TOP3_ZIEL,
    matchTitel: selbsttestTitel("depot", depotAnzahl),
    matchZiel: "/check?art=depot",
    nr1Ziel: topDrei()[0].anbieter.link!,
  });
