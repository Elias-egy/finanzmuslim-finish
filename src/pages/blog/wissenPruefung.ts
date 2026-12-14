import { expect } from "vitest";
import { readFileSync } from "fs";
import path from "path";
import { TOP3_ZIEL } from "@/components/blog/bausteine2";
import { giroAnzahl, giroReihe } from "@/data/giroRatgeber";
import { DEPOT_TOP3_RECHTS, GIRO_ENDE, GIRO_TOP3_AUFRUF, GIRO_TOP3_RECHTS, PLATZ_EINS_GRUND_GIRO } from "./aufrufEnde";

/**
 * Gemeinsame Prüfungen der vier umgebauten alten Wissensbeiträge der Gruppe W1 (SEO107 Nacht, 06.12.2026): girokonto-ohne-zinsen, sind-versicherungen-haram,
 * ist-leasing-haram, halal-gold-kaufen. Maß ist 05-system.md Abschnitt 2 und 5 (Vault data/seo/nacht-2026-12-06/). Nur für diese vier Tests; die
 * Muster-Prüfung der Depot-Beiträge (musterPruefung.ts) passt nicht, weil Rubrik, Aufrufe und Wörterverbote bei Konto und Gold anders sind.
 */

export const nb = (s: string | null | undefined) => (s ?? "").replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim();
const folgt = (a: Element, b: Element) => Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);

const APP = readFileSync(path.resolve(__dirname, "../../App.tsx"), "utf8");
const ROUTEN = [...APP.matchAll(/<Route path="([^"]+)" element=\{<([A-Za-z]+)/g)].map((m) => ({ pfad: m[1], element: m[2] }));
const ALTE = new Set(ROUTEN.filter((r) => r.element === "AlteAdresse").map((r) => r.pfad));
const echt = ROUTEN.filter((r) => r.element !== "AlteAdresse").map((r) => r.pfad);
/** Gibt es die Adresse als echte Route (nicht als Weiterleitung AlteAdresse)? Platzhalter wie :slug zählen als beliebiges Stück. */
export const routeDa = (href: string) => {
  const p = href.split("#")[0].split("?")[0].replace(/\/+$/, "") || "/";
  if (ALTE.has(p)) return false;
  return echt.some((r) => r === p || new RegExp(`^${r.replace(/:[A-Za-z]+/g, "[^/]+")}$`).test(p));
};

/** Wörter, die in keinem Beitragstext stehen (05-system Regel 32, Wörterverbote der Muster-Prüfung), ohne die Karte des Selbsttests. */
const VERBOTEN = /\bBeleg|belegt|bestätigt|du solltest|unsere Nummer 1|Unsere Nr\. 1|der beste ETF|das beste für dich|Werbung|bevorzugte Quelle|einfach erklärt|getestet|meine Erfahrung/i;
const ANDERE_BANKEN = /Norisbank|BBBank|Consorsbank|Trade Republic|DKB|Revolut|N26|Sparkasse|Consors/;

const text = (c: HTMLElement) => c.querySelector('[data-vorlage="beitragstext"]')!;
export const ohneKarte = (el: Element): string => {
  const kopie = el.cloneNode(true) as Element;
  kopie.querySelectorAll('[data-vorlage="aufruf-block"][data-form="match"]').forEach((k) => k.remove());
  return nb(kopie.textContent);
};

/** Titel, Meta, Pfad, Autorzeile: Hauptwort vorn in Title, H1, Meta; Title unter 60; Meta 150 bis 160; genau eine H1 (05-system Regeln 1, 2, 7, 13). */
export const pruefeKopf = (
  c: HTMLElement,
  o: { hauptwort: string; titel: string; titleTag: string; meta: string; rubrik: string; aktualisiert: string; veroeffentlicht: string; jahrInH1?: boolean; titleHauptwort?: string },
) => {
  expect(c.querySelectorAll("h1").length).toBe(1);
  expect(c.querySelector("h1")!.textContent).toBe(o.titel);
  // SEO117 R2 P6: Mit `titleHauptwort` trägt der Title-Tag das Hauptwort der Beitragskarte vorn und ist nicht gleich der H1 (Semrush „Title gleich H1“).
  if (o.titleHauptwort) expect(o.titleTag, "Title-Tag gleich H1").not.toBe(o.titel);
  for (const [name, t, wort] of [["H1", o.titel, o.hauptwort], ["Title", o.titleTag, o.titleHauptwort ?? o.hauptwort], ["Meta", o.meta, o.hauptwort]] as const) {
    expect(t.toLowerCase().startsWith(wort.toLowerCase()), `${name} beginnt mit dem Hauptwort: ${t}`).toBe(true);
  }
  expect(o.titleTag.length, o.titleTag).toBeLessThan(60);
  expect(document.title).toBe(o.titleTag);
  expect(o.meta.length, o.meta).toBeGreaterThanOrEqual(150);
  expect(o.meta.length, o.meta).toBeLessThanOrEqual(160);
  expect((o.titleTag.match(/:/g) ?? []).length).toBeLessThanOrEqual(1);
  expect(o.titleTag).not.toMatch(/für Muslime$/);
  if (o.jahrInH1) expect(o.titel).toMatch(/2026/);
  expect(c.querySelector('nav[aria-label="Brotkrumen"]')!.textContent).toBe(`Blog / ${o.rubrik} / ${o.titel}`);
  expect(c.querySelector('[data-vorlage="rubrik"]')!.textContent).toBe(o.rubrik);
  expect(c.querySelector('[data-vorlage="autorzeile"]')!.textContent).toMatch(
    new RegExp(`Elias El-Gendy.*Veröffentlicht ${o.veroeffentlicht.replace(/\./g, "\\.")}.*Aktualisiert ${o.aktualisiert.replace(/\./g, "\\.")}`),
  );
  expect(document.querySelector('meta[property="og:image"]')!.getAttribute("content")).toBe("https://finanzmuslim.com/bilder/blog/titelbild-f-bild.jpg");
  expect(c.querySelector('[data-vorlage="titelbild-illustration"]')).not.toBeNull();
};

/**
 * Hook zuerst (Elias SEO118-09, 09.12.2026: „Ich dachte, der erste Satz sollte immer eine Hook sein … Den Pain Point … der Zielgruppe und dann halt sagen, dafür ist in diesem
 * Blog die Lösung“; Muster Vault data/seo/seo118/muster-hook-bruecke.md Abschnitt 1): der erste Absatz nach Autorzeile ist `p[data-hook]`, spricht den Leser an, beginnt nie mit
 * „Hauptwort:“, ohne Link, höchstens 240 Zeichen. Der zweite Absatz ist die Antwort (`p[data-antwort-zuerst]`).
 */
export const pruefeHook = (c: HTMLElement) => {
  const absaetze = [...text(c).querySelectorAll("p")];
  const hook = absaetze[0];
  expect(hook.hasAttribute("data-hook"), "erster Absatz ist die Hook").toBe(true);
  const h = nb(hook.textContent);
  expect(h, "kein „Hauptwort:“ als Einstieg").not.toMatch(/^[^.?!:]{1,60}:\s/);
  expect(h).toMatch(/\b(du|dich|dir|dein\w*|Viele|Muslime?)\b/);
  expect(h.length, h).toBeLessThanOrEqual(240);
  expect(hook.querySelector("a")).toBeNull();
  expect(absaetze[1].hasAttribute("data-antwort-zuerst"), "zweiter Absatz ist die Antwort").toBe(true);
};

/** Antwort zuerst: mit Hook (SEO118-09) die Antwort im zweiten Absatz mit dem Hauptwort, sonst der erste Absatz vorn mit dem Hauptwort; Name und Zahl, unter 300 Zeichen; die Money Page steht im ersten Drittel. */
export const pruefeAntwortZuerst = (c: HTMLElement, o: { hauptwort: string; namen: string[]; moneyPage: string }) => {
  const mitHook = text(c).querySelector("p")!.hasAttribute("data-hook");
  if (mitHook) pruefeHook(c);
  const erste = mitHook ? text(c).querySelectorAll("p")[1] : text(c).querySelector("p")!;
  expect(erste.hasAttribute("data-antwort-zuerst")).toBe(true);
  const t = nb(erste.textContent);
  if (mitHook) {
    expect(t.toLowerCase().includes(o.hauptwort.toLowerCase()), t).toBe(true);
    expect(t.toLowerCase().startsWith(`${o.hauptwort.toLowerCase()}:`), "kein „Hauptwort:“ als Einstieg").toBe(false);
  } else expect(t.toLowerCase().startsWith(o.hauptwort.toLowerCase()), t).toBe(true);
  expect(t.length, t).toBeLessThan(300);
  // SEO112 (Elias: „Die Norris Bank musst du nicht jedes Mal einbringen, wenn sie einfach keinen Sinn macht“): `namen: []` heißt, im ersten Absatz steht kein Anbieter und keine Zahl muss stehen.
  if (o.namen.length > 0) {
    expect(t).toMatch(/\d/);
    expect(o.namen.some((n) => t.includes(n)), t).toBe(true);
  }
  // Money Page im ersten Drittel des Textes
  const gesamt = nb(text(c).textContent).length;
  const links = [...text(c).querySelectorAll(`a[href="${o.moneyPage}"]`)];
  expect(links.length, `Link auf ${o.moneyPage}`).toBeGreaterThan(0);
  const davor = nb(
    (() => {
      const r = document.createRange();
      r.setStart(text(c), 0);
      r.setEndBefore(links[0]);
      return r.cloneContents().textContent;
    })(),
  ).length;
  expect(davor / gesamt, `Money Page nach ${Math.round((davor / gesamt) * 100)} % des Textes`).toBeLessThan(0.34);
};

/** Überschriften und Absätze: jede H2 außer „Kurz gesagt“, „Häufige Fragen“ und „Quellen“ eine Frage, darunter der erste Satz unter 300 Zeichen, Absätze höchstens 240, keine verbotenen Wörter, keine Gedankenstriche. */
export const pruefeAufbau = (c: HTMLElement, o: { h2: string[]; fragenWoertlich: string[] }) => {
  // SEO115-11: jeder Beitrag endet mit der H2 „Quellen“ (keine Frage, steht nicht in den Listen der Tests)
  // (Die Seiten, die nicht veröffentlicht sind, haben den Abschnitt noch nicht; ob jede veröffentlichte Seite ihn hat, prüft quellenAbschnitt.test.tsx.)
  const alleH2 = [...c.querySelectorAll("h2")].map((h) => h.textContent);
  if (alleH2.includes("Quellen")) expect(alleH2[alleH2.length - 1], "Quellen ist die letzte H2").toBe("Quellen");
  expect(alleH2.filter((t) => t !== "Quellen")).toEqual(o.h2);
  for (const h of c.querySelectorAll("h2")) {
    const t = h.textContent ?? "";
    if (t === "Kurz gesagt" || t.startsWith("Häufige Fragen") || t === "Quellen") continue;
    expect(t.endsWith("?"), `H2 ist eine Frage: ${t}`).toBe(true);
    const p = h.parentElement!.querySelector("p");
    if (!p) continue;
    const satz = nb(p.textContent).split(/(?<=[.!?:])\s+/)[0];
    expect(satz.length, `${t} -> ${satz}`).toBeLessThan(300);
  }
  const alle = [...c.querySelectorAll("h2, h3")].map((h) => nb(h.textContent));
  for (const f of o.fragenWoertlich) expect(alle, f).toContain(f);
  const zuLang: string[] = [];
  for (const p of text(c).querySelectorAll("p")) {
    if (p.closest("aside")) continue;
    const t = nb(p.textContent);
    if (t.length > 240) zuLang.push(`${t.length}: ${t.slice(0, 70)}`);
  }
  expect(zuLang, "Absätze über 240 Zeichen").toEqual([]);
  const alles = ohneKarte(text(c));
  expect(alles).not.toMatch(VERBOTEN);
  expect(alles).not.toMatch(/[–—]/);
  expect(nb(c.textContent)).not.toMatch(/[–—]/);
  // „islamische Bank“ nur für die KT Bank (05-system Regel 29)
  for (const el of text(c).querySelectorAll("p, li, h2, h3")) {
    const t = nb(el.textContent).replace(/Islamische Bank Deutschland/g, "");
    if (/islamische[nrsm]? Bank/i.test(t)) {
      expect(t, t).toMatch(/KT Bank/);
      expect(t, t).not.toMatch(ANDERE_BANKEN);
    }
  }
};

/** Drei Blöcke top3, match, eins in dieser Ordnung, danach kein Aufruf; Knopftexte höchstens vier Wörter; Schluss und Karte rechts „Ich möchte starten“ zur Nr. 1; ein PartnerHinweis. */
export const pruefeAufrufe = (
  c: HTMLElement,
  o: { top3Titel: string; top3Ziel: string; matchTitel: string; matchZiel: string; einsTitel: string; einsZiel: string; nr1Ziel: string; keinZwang?: boolean; ohnePartnerLink?: boolean },
) => {
  const t = text(c);
  const bloecke = [...t.querySelectorAll('[data-vorlage="aufruf-block"]')];
  expect(bloecke.map((b) => b.getAttribute("data-form"))).toEqual(["top3", "match", "eins"]);
  expect(nb(bloecke[0].textContent)).toContain(o.top3Titel);
  expect(bloecke[0].querySelector("a")!.getAttribute("href")).toBe(o.top3Ziel);
  expect(bloecke[0].querySelector("a")!.textContent).toBe("Zu meiner Top 3");
  expect(bloecke[0].querySelectorAll("p").length, "Top 3 ohne Zeile").toBe(1);
  expect(nb(bloecke[1].textContent)).toContain(o.matchTitel);
  expect(bloecke[1].querySelector("a")!.getAttribute("href")).toBe(o.matchZiel);
  expect(nb(bloecke[2].textContent)).toContain(o.einsTitel);
  expect(bloecke[2].querySelector("a")!.getAttribute("href")).toBe(o.einsZiel);
  if (o.einsZiel.startsWith("/out/")) expect(bloecke[2].querySelector("a")!.getAttribute("rel")).toBe("sponsored nofollow");
  for (let i = 0; i < bloecke.length - 1; i++) {
    const zwischen = [...t.querySelectorAll("h2")].filter((h) => folgt(bloecke[i], h) && folgt(h, bloecke[i + 1]));
    expect(zwischen.length, `zwischen Block ${i + 1} und ${i + 2}`).toBeGreaterThan(0);
  }
  expect([...t.querySelectorAll('aside, [data-vorlage="aufruf-satz"]')].filter((x) => folgt(bloecke[2], x))).toEqual([]);
  // Block 1 nach „Kurz gesagt“ und vor der ersten weiteren H2
  const h2 = [...t.querySelectorAll("h2")];
  expect(folgt(h2[0], bloecke[0]) && folgt(bloecke[0], h2[1])).toBe(true);
  for (const a of c.querySelectorAll('[data-vorlage="aufruf-block"] a, [data-vorlage="aufruf-rechts"] a, [data-vorlage="schluss-aufruf"] a')) {
    expect((a.textContent ?? "").trim().split(/\s+/).length).toBeLessThanOrEqual(4);
  }
  for (const k of [c.querySelector('[data-vorlage="aufruf-rechts"] a')!, c.querySelector('[data-vorlage="schluss-aufruf"] a')!]) {
    expect(k.textContent).toBe("Ich möchte starten");
    expect(k.getAttribute("href")).toBe(o.nr1Ziel);
  }
  expect(c.querySelector('[data-vorlage="aufruf-rechts"]')!.getAttribute("data-flaeche")).toBe("blau");
  expect(c.querySelectorAll('[data-vorlage="partner-hinweis"]').length).toBe(1);
  const partner = [...c.querySelectorAll('a[href^="/out/"]')];
  if (!o.ohnePartnerLink) expect(partner.length).toBeGreaterThan(0);
  for (const a of partner) expect(a.getAttribute("rel")).toBe("sponsored nofollow");
  for (const img of c.querySelectorAll("img")) {
    const deko = img.getAttribute("aria-hidden") === "true" || img.closest("[aria-hidden='true']");
    if (!deko) expect((img.getAttribute("alt") ?? "").length, img.outerHTML.slice(0, 100)).toBeGreaterThan(5);
  }
};

/** Interne Links: jede Adresse gibt es als Route (05-system Regel 25 bis 27), zwei bis vier Geschwister im Text, Linktext nicht nichtssagend. */
export const pruefeLinks = (c: HTMLElement, o: { pflicht: string[]; geschwisterMin?: number }) => {
  const hrefs = [...c.querySelectorAll("a[href]")].map((a) => a.getAttribute("href")!);
  for (const h of hrefs) {
    if (h.startsWith("http") || h.startsWith("#") || h.startsWith("/out/") || h.startsWith("mailto:")) continue;
    expect(routeDa(h), `Route fehlt oder Weiterleitung: ${h}`).toBe(true);
  }
  for (const p of o.pflicht) expect(hrefs, p).toContain(p);
  const geschwister = new Set(
    [...text(c).querySelectorAll("a[href^='/blog/']")].map((a) => a.getAttribute("href")!.split("#")[0]).filter((h) => h !== window.location.pathname),
  );
  expect(geschwister.size, [...geschwister].join(", ")).toBeGreaterThanOrEqual(o.geschwisterMin ?? 2);
  for (const a of text(c).querySelectorAll("a")) expect(nb(a.textContent).length).toBeGreaterThan(3);
};

/** JSON-LD: BlogPosting, FAQPage, BreadcrumbList, Person, Organization; die FAQ-Fragen stehen im Schema wie im Text. */
export const pruefeSchema = (c: HTMLElement, o: { url: string; faqFragen: string[] }) => {
  const skripte = [...document.querySelectorAll('script[type="application/ld+json"]')];
  expect(skripte.length).toBeGreaterThan(0);
  const graph = skripte.flatMap((sk) => {
    const j = JSON.parse(sk.textContent ?? "[]");
    return (Array.isArray(j) ? j : [j]).flatMap((k) => k["@graph"] ?? [k]);
  }) as Array<Record<string, unknown>>;
  const typen = graph.map((g) => g["@type"]);
  for (const t of ["BlogPosting", "FAQPage", "BreadcrumbList", "Person", "Organization"]) expect(typen, t).toContain(t);
  const faq = graph.find((g) => g["@type"] === "FAQPage") as { mainEntity: { name: string }[] };
  expect(faq.mainEntity.map((q) => q.name)).toEqual(o.faqFragen);
  expect((graph.find((g) => g["@type"] === "BlogPosting") as { url: string }).url).toBe(o.url);
  const fragenImText = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].map((h) => h.textContent);
  expect(fragenImText).toEqual(o.faqFragen);
};

/** Der Seitentext ohne den Abschnitt „Quellen“ (SEO115-11): dort steht der Gelehrte mit Name und Werk, im Text sonst nach SEO110-03 höchstens einmal. */
export const ohneQuellen = (c: HTMLElement): string => {
  const kopie = c.cloneNode(true) as HTMLElement;
  kopie.querySelectorAll('[data-vorlage="quellen"]').forEach((k) => k.remove());
  return nb(kopie.textContent);
};

/**
 * Quellen und Gelehrte (SEO115-11, ersetzt die Fußzeile „Gelehrtenquelle: Sheikh Ibrahim Hourani.“): der Gelehrte steht in der Liste nur als „Sheikh Ibrahim Hourani, ilmCast“,
 * ohne Folge, Minute und Link, nie als Autor oder Mitwirkender (SEO110-03).
 */
export const pruefeQuellenGelehrte = (c: HTMLElement) => {
  const k = c.querySelector('[data-vorlage="quellen"]')!;
  expect(k, "Abschnitt Quellen").not.toBeNull();
  const t = nb(k.textContent);
  expect(t).not.toMatch(/Folge \d+|Episode|Ep\. \d|\d\d:\d\d:\d\d|ab Minute|von Minute/);
  expect(t).not.toMatch(/Mitautor|Co-Autor|geschrieben von|geprüft von|Autor des Beitrags|mitgewirkt/);
  for (const m of t.matchAll(/Hourani/g)) {
    expect(t.slice(Math.max(0, m.index! - 15), m.index! + 16), "Name mit Titel und Werk").toBe("Sheikh Ibrahim Hourani, ilmCast");
  }
  for (const a of k.querySelectorAll("a")) expect(a.textContent ?? "", "Gelehrter ohne Link").not.toMatch(/Hourani|ilmCast|Sheikh/);
};

/**
 * Brücke zum Girokonto (SEO116-09, Elias 08.12.2026; SEO118-09, 09.12.2026, Muster Abschnitt 2 und 3): Beiträge fern vom Abschluss bauen im Text eine Brücke vom Zinsproblem
 * ihres Themas zum eigenen Girokonto (Kern „tagtäglich mit Zinsen“, „kurzen Check und zehn Minuten Wechsel“), dann der Dispo mit belegten Zinssätzen, „Deswegen habe ich …
 * verglichen“ und genau ein Aufruf im Text: „Entdecke meine Top 3 zinsfreien Girokonten für Muslime“ (Form top3), nie direkt Platz 1. Rechts derselbe Top-3-Satz, im Schluss
 * Platz 1 mit dem Grund über dem Knopf. Kein Bank-Name von Platz 1 in der Brücke (SEO111-01), kein Selbsttest-Block, ein Partner-Hinweis, nie „Bankkonto“ (GK1) und nie
 * „laut Anbieter“ (SEO113-01).
 */
export const pruefeBrueckeGiro = (c: HTMLElement, o: { anteilMin?: number; anteilMax?: number } = {}) => {
  const t = text(c);
  const nr1 = giroReihe[0];
  const bruecken = [...t.querySelectorAll('[data-vorlage="bruecke-girokonto"]')];
  expect(bruecken.length, "genau eine Brücke").toBe(1);
  const b = nb(bruecken[0].textContent);
  expect(b).toMatch(/tagtäglich mit Zinsen/);
  expect(b).toMatch(/Girokonto/);
  expect(b).toMatch(/kurzen Check und zehn Minuten Wechsel/);
  expect(b).toMatch(/Ein Dispo ist ein Kredit mit Zinsen/);
  expect(b).toMatch(/\d+,\d+ %/);
  expect(b).toMatch(new RegExp(`Deswegen habe ich ${giroAnzahl} Girokonten für Muslime verglichen`));
  expect(b, "kein Bank-Name von Platz 1 in der Brücke").not.toContain(nr1.name);
  expect(b).not.toMatch(/es gibt ja auch/i);
  for (const p of bruecken[0].querySelectorAll("p")) expect(nb(p.textContent).length, nb(p.textContent)).toBeLessThanOrEqual(240);
  const bloecke = [...t.querySelectorAll('[data-vorlage="aufruf-block"]')];
  expect(bloecke.map((k) => k.getAttribute("data-form")), "genau ein Aufruf im Text, Top 3").toEqual(["top3"]);
  expect(t.querySelectorAll('[data-form="match"], [data-form="eins"], [data-vorlage="aufruf-satz"]').length).toBe(0);
  expect(bruecken[0].nextElementSibling, "der Aufruf folgt direkt auf die Brücke").toBe(bloecke[0]);
  expect(nb(bloecke[0].textContent)).toContain(GIRO_TOP3_AUFRUF.titel);
  const knopf = bloecke[0].querySelector("a")!;
  expect(knopf.getAttribute("href")).toBe(GIRO_TOP3_AUFRUF.ziel);
  expect(knopf.textContent).toBe("Zu meiner Top 3");
  // Lage der Brücke im Text (Elias SEO67: erste Werbung ungefähr zwischen einem Viertel und einem Drittel; der Beitrag bestimmt die Stelle, wo es inhaltlich passt).
  const davor = nb(
    (() => {
      const r = document.createRange();
      r.setStart(t, 0);
      r.setEndBefore(bruecken[0]);
      return r.cloneContents().textContent;
    })(),
  ).length;
  const anteil = davor / nb(t.textContent).length;
  expect(anteil, `Brücke bei ${Math.round(anteil * 100)} %`).toBeGreaterThanOrEqual(o.anteilMin ?? 0.15);
  expect(anteil, `Brücke bei ${Math.round(anteil * 100)} %`).toBeLessThanOrEqual(o.anteilMax ?? 0.9);
  pruefeTop3Rechts(c, "giro");
  const schluss = c.querySelector('[data-vorlage="schluss-aufruf"]')!;
  expect(nb(schluss.textContent)).toContain(GIRO_ENDE.aufruf.titel);
  expect(nb(schluss.querySelector('[data-vorlage="platz-eins-grund"]')?.textContent), "Grund vor dem Knopf zu Platz 1").toBe(PLATZ_EINS_GRUND_GIRO);
  const a = schluss.querySelector("a")!;
  expect(a.textContent).toBe("Ich möchte starten");
  expect(a.getAttribute("href")).toBe(GIRO_ENDE.aufruf.ziel);
  if (GIRO_ENDE.aufruf.partner) {
    expect(a.getAttribute("rel")).toBe("sponsored nofollow");
    expect(a.getAttribute("aria-label")).toContain(nr1.name);
  }
  expect(c.querySelectorAll('[data-vorlage="partner-hinweis"]').length).toBe(1);
  expect(nb(c.textContent)).not.toMatch(/laut\sAnbieter|Bankkont/i);
};

/** Karte rechts mit dem Top-3-Satz (SEO118-09): „Entdecke meine Top 3 …“, Knopf „Zu meiner Top 3“ auf die Top-3-Seite, blau. */
export const pruefeTop3Rechts = (c: HTMLElement, art: "giro" | "depot") => {
  const k = c.querySelector('[data-vorlage="aufruf-rechts"]')!;
  const soll = art === "giro" ? GIRO_TOP3_RECHTS : DEPOT_TOP3_RECHTS;
  expect(nb(k.textContent)).toContain(soll.titel);
  const a = k.querySelector("a")!;
  expect(a.textContent).toBe("Zu meiner Top 3");
  expect(a.getAttribute("href")).toBe(soll.ziel);
  expect(k.getAttribute("data-flaeche")).toBe("blau");
};

/** Der Abschnitt „Quellen“ einer Seite (Text). */
export const quellenText = (c: HTMLElement): string => nb(c.querySelector('[data-vorlage="quellen"]')?.textContent);

export { TOP3_ZIEL };
