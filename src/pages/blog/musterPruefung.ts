import { expect } from "vitest";
import { TOP3_ZIEL } from "@/components/blog/bausteine2";
import { depotAnzahl } from "@/data/depotRatgeber";
import { topDrei } from "@/components/blog/bausteine2";
import { selbsttestTitel } from "@/components/blog/bestenlisteBase44";

/**
 * Gemeinsame Prüfungen der Muster SEO103 Nacht (Guide D7, Erfahrung C5) nach ENDSYSTEM.md Abschnitt 6. Nur für die Tests dieser zwei Beiträge.
 */
export const nbsp = (s: string | null) => (s ?? "").replace(/\u00a0/g, " ");
/**
 * Text eines Elements ohne die Selbsttest-Karte: Die Karte zeigt den echten Test mit seinen eigenen Wörtern („Hat 35 Depots und 54 Konten getestet“, halalFinanzCheckKern.ts),
 * das ist kein Satz des Beitrags; Wörterverbote (zum Beispiel „getestet“, ENDSYSTEM F1) gelten für den Text des Beitrags.
 */
export const ohneKarte = (el: Element): string => {
  const kopie = el.cloneNode(true) as Element;
  kopie.querySelectorAll('[data-vorlage="aufruf-block"][data-form="match"]').forEach((k) => k.remove());
  return nbsp(kopie.textContent);
};
const folgt = (a: Element, b: Element) => Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);

/**
 * `optionen.jahr` false: Seite, deren H1 der Top-Level-Plan v2 ohne Jahr festlegt (B1 /blog/trade-republic-halal); `optionen.aktualisiert`:
 * Datum der letzten Änderung, wenn es vom Muster-Datum 04.12.2026 abweicht.
 */
export const pruefeKopf = (c: HTMLElement, titel: string, titleTag: string, meta: string, optionen: { jahr?: boolean; aktualisiert?: string } = {}) => {
  expect(c.querySelectorAll("h1").length).toBe(1);
  expect(c.querySelector("h1")!.textContent).toBe(titel);
  if (optionen.jahr !== false) expect(titel).toMatch(/2026/);
  expect(titleTag.length).toBeLessThan(60);
  expect(document.title).toBe(titleTag);
  expect(meta.length).toBeGreaterThanOrEqual(150);
  expect(meta.length).toBeLessThanOrEqual(160);
  const pfad = c.querySelector('nav[aria-label="Brotkrumen"]')!;
  // SEO103-04: Rubrik als zweite Stufe im Pfad (beide Muster sind Depot-Beiträge)
  expect(pfad.textContent).toBe(`Blog / Depot / ${titel}`);
  const aktualisiert = (optionen.aktualisiert ?? "04.12.2026").replace(/\./g, "\\.");
  expect(c.querySelector('[data-vorlage="autorzeile"]')!.textContent).toMatch(new RegExp(`Elias El-Gendy.*Veröffentlicht 04\\.12\\.2026.*Aktualisiert ${aktualisiert}`));
};

/** P28, S-ALT: jedes Bild hat einen Alt-Text (dekorative mit aria-hidden dürfen leer sein); jeder /out/-Link ist ein Partnerlink mit rel sponsored nofollow. */
export const pruefeBilderUndLinks = (c: HTMLElement) => {
  for (const img of c.querySelectorAll("img")) {
    const deko = img.getAttribute("aria-hidden") === "true" || img.closest("[aria-hidden='true']");
    if (!deko) expect((img.getAttribute("alt") ?? "").length, img.outerHTML.slice(0, 120)).toBeGreaterThan(5);
  }
  for (const svg of c.querySelectorAll('svg[role="img"]')) expect((svg.getAttribute("aria-label") ?? "").length).toBeGreaterThan(5);
  const partner = [...c.querySelectorAll('a[href^="/out/"]')];
  expect(partner.length).toBeGreaterThan(0);
  for (const a of partner) expect(a.getAttribute("rel")).toBe("sponsored nofollow");
};

/** P23 bis P30: drei Blöcke in der Ordnung Top 3, Selbsttest, Platz 1; Top 3 zum Freebie, Selbsttest zum Check, Platz 1 direkt zum Partner; danach kein Aufruf. */
export const pruefeAufrufe = (c: HTMLElement) => {
  const text = c.querySelector('[data-vorlage="beitragstext"]')!;
  const bloecke = [...text.querySelectorAll('[data-vorlage="aufruf-block"]')];
  expect(bloecke.map((b) => b.getAttribute("data-form"))).toEqual(["top3", "match", "eins"]);
  expect(nbsp(bloecke[0].textContent)).toContain(`Meine Top 3 Halal-Depots aus ${depotAnzahl}`);
  expect(bloecke[0].querySelectorAll("p").length, "Top 3 ohne Zeile (Elias SEO103-05)").toBe(1);
  expect(bloecke[0].querySelector("a")!.getAttribute("href")).toBe(TOP3_ZIEL);
  expect(nbsp(bloecke[1].textContent)).toContain(selbsttestTitel("depot", depotAnzahl));
  expect(bloecke[1].querySelector("a")!.getAttribute("href")).toBe("/check?art=depot");
  const nr1 = topDrei()[0];
  expect(nbsp(bloecke[2].textContent)).toContain(`Platz ${nr1.platz} von ${depotAnzahl} Depots: ${nr1.anbieter.name}`);
  expect(bloecke[2].querySelector("a")!.getAttribute("href")).toBe(nr1.anbieter.link);
  expect(bloecke[2].querySelector("a")!.getAttribute("rel")).toBe("sponsored nofollow");
  // R1.41: zwischen zwei Blöcken mindestens eine H2
  for (let i = 0; i < bloecke.length - 1; i++) {
    const zwischen = [...text.querySelectorAll("h2")].filter((h) => folgt(bloecke[i], h) && folgt(h, bloecke[i + 1]));
    expect(zwischen.length, `zwischen Block ${i + 1} und ${i + 2}`).toBeGreaterThan(0);
  }
  // P25: nach Block 3 kein Block und kein Satz-Aufruf
  const danach = [...text.querySelectorAll('aside, [data-vorlage="aufruf-satz"]')].filter((x) => folgt(bloecke[2], x));
  expect(danach).toEqual([]);
  // P30: Knopftexte höchstens vier Wörter
  for (const a of c.querySelectorAll('[data-vorlage="aufruf-block"] a, [data-vorlage="aufruf-rechts"] a, [data-vorlage="schluss-aufruf"] a')) expect((a.textContent ?? "").trim().split(/\s+/).length).toBeLessThanOrEqual(4);
  // Schluss und Karte rechts: „Ich möchte starten“ zur Nr. 1
  for (const k of [c.querySelector('[data-vorlage="aufruf-rechts"] a')!, c.querySelector('[data-vorlage="schluss-aufruf"] a')!]) {
    expect(k.textContent).toBe("Ich möchte starten");
    expect(k.getAttribute("href")).toBe(nr1.anbieter.link);
  }
  // P43: genau ein Hinweis unten
  expect(c.querySelectorAll('[data-vorlage="partner-hinweis"]').length).toBe(1);
};

/** R1.20, P16, P29, P36, P38, Leser-Skill: Absätze höchstens 240 Zeichen, kein Prüf-Jargon, kein Gedankenstrich, keine verbotenen Wörter. */
export const pruefeText = (c: HTMLElement) => {
  const text = c.querySelector('[data-vorlage="beitragstext"]')!;
  for (const p of text.querySelectorAll("p")) {
    if (p.closest("aside")) continue;
    const t = nbsp(p.textContent).trim();
    expect(t.length, t).toBeLessThanOrEqual(240);
  }
  const alles = nbsp(text.textContent);
  expect(alles).not.toMatch(/\bBeleg|belegt|bestätigt|du solltest|unsere Nummer 1|Unsere Nr\. 1|der beste ETF|das beste für dich|Werbung|bevorzugte Quelle|islamische Bank/i);
  expect(alles).not.toMatch(/[–—]/);
};
