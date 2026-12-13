import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import RevolutHalal, { DATEN_AUSSAGEN, META, REV_PLATZ, REV_QUELLEN, TITEL, TITLE_TAG } from "./RevolutHalal";
import { NR_EINS, giroAnzahl } from "./bankDaten";
import { nbsp, pruefeBilderUndLinks, pruefeText } from "./musterPruefung";
import { pruefeAntwortZuerst, pruefeHook, pruefeTop3Rechts } from "./wissenPruefung";
import { GIRO_TOP3_TITEL } from "./aufrufEnde";
import { beitragName } from "@/data/wissenBeitraege";

/**
 * GS1 Nr. 4 (13.12.2026): /blog/revolut-halal. Hauptwort „revolut halal“, Bauart der Bank-Seiten (Rubrik Girokonto), Muster /blog/trade-republic-halal.
 * Kein eigenes Halal-Urteil, jede Aussage zu Revolut nur mit den Unterlagen von Revolut, nichts beworben, was Zinsen oder Hebel hat (kein Partnerlink zu Revolut).
 */
describe("/blog/revolut-halal (RevolutHalal)", () => {
  beforeAll(() => {
    const leer = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
    vi.stubGlobal("ResizeObserver", leer);
    vi.stubGlobal("IntersectionObserver", leer);
  });
  afterEach(() => {
    document.head.querySelectorAll('script[type="application/ld+json"]').forEach((s) => s.remove());
  });
  const zeige = () =>
    render(
      <MemoryRouter initialEntries={["/blog/revolut-halal"]}>
        <RevolutHalal />
      </MemoryRouter>,
    ).container;
  const text = (c: HTMLElement) => c.querySelector('[data-vorlage="beitragstext"]')!;

  it("Titel: Title und H1 beginnen mit dem Hauptwort „Revolut halal“, Title unter 60 Zeichen, eine H1, Jahr, Meta 150 bis 160, Rubrik Girokonto", () => {
    const c = zeige();
    expect(TITEL.startsWith("Revolut halal?")).toBe(true);
    expect(TITLE_TAG.startsWith("Revolut halal?")).toBe(true);
    expect(TITLE_TAG).not.toBe(TITEL);
    expect(TITLE_TAG.length).toBeLessThan(60);
    expect(META.startsWith("Revolut halal?")).toBe(true);
    expect(META.length).toBeGreaterThanOrEqual(150);
    expect(META.length).toBeLessThanOrEqual(160);
    expect(TITEL).toMatch(/2026/);
    expect(TITEL).not.toMatch(/Hourani/);
    expect(c.querySelectorAll("h1").length).toBe(1);
    expect(c.querySelector("h1")!.textContent).toBe(TITEL);
    expect(document.title).toBe(TITLE_TAG);
    expect(c.querySelector('nav[aria-label="Brotkrumen"]')!.textContent).toBe(`Blog / Girokonto / ${TITEL}`);
    expect(c.querySelector('[data-vorlage="autorzeile"]')!.textContent).toMatch(/Elias El-Gendy.*Veröffentlicht 13\.12\.2026.*Aktualisiert 13\.12\.2026/);
    expect(document.querySelector('meta[property="og:image"]')!.getAttribute("content")).toBe("https://finanzmuslim.com/bilder/blog/titelbild-f-bild.jpg");
  });

  it("Hook, dann Antwort mit dem Hauptwort, Zahl und Name; Link zum Girokonto-Vergleich im ersten Drittel, Platz 1 aus den Daten", () => {
    const c = zeige();
    pruefeAntwortZuerst(c, { hauptwort: "Revolut halal", namen: ["Revolut"], moneyPage: "/vergleich/girokonto" });
    pruefeHook(c);
    const p = c.querySelector("p[data-antwort-zuerst]")!;
    expect(nbsp(p.textContent)).toMatch(/^Ob Revolut halal ist, hängt an dem, was du einschaltest\./);
    expect(p.querySelector("a")!.getAttribute("href")).toBe(REV_QUELLEN.agb);
    expect(REV_QUELLEN.agb).toMatch(/^https:\/\/www\.revolut\.com\//);
    const dritter = nbsp([...text(c).querySelectorAll(":scope p")][2].textContent);
    expect(dritter).toContain(`Platz 1 von ${giroAnzahl} ist`);
    expect(dritter).toContain(NR_EINS.name);
  });

  it("Daten: jede fest geschriebene Aussage wird von den Daten getragen", () => {
    for (const [k, v] of Object.entries(DATEN_AUSSAGEN)) expect(v, k).toBe(true);
    const c = zeige();
    const zeilen = [...c.querySelectorAll("table tbody tr")].map((r) => nbsp(r.textContent));
    expect(zeilen[0]).toContain("0 €");
    expect(zeilen[1]).toContain("keine");
    expect(zeilen[2]).toContain("nicht verfügbar");
    expect(zeilen.join("|")).not.toMatch(/Platz/);
    expect(nbsp(c.querySelector("table")!.closest("figure")!.textContent)).toContain("Stand 13.12.2026");
    expect(REV_PLATZ).toBeGreaterThan(1);
  });

  it("Abschnittsfolge: H2 als Fragen, Quellen zuletzt, die Zins- und Dispo-Wörter stehen als H2 oder H3", () => {
    const c = zeige();
    expect([...c.querySelectorAll("h2")].map((h) => h.textContent)).toEqual([
      "Kurz gesagt: Revolut für Muslime",
      "Zahlt Revolut Zinsen auf dein Guthaben?",
      "Gibt es bei Revolut einen Dispo?",
      "Ist Revolut halal zum Investieren?",
      "Wie nutzt du Revolut ohne Zinsen?",
      "Wie ist Revolut im Alltag?",
      "Welches Girokonto passt, wenn du ganz ohne Zinsen willst?",
      "Fazit",
      "Häufige Fragen zu Revolut und halal",
      "Quellen",
    ]);
    const h3 = [...c.querySelectorAll("h3")].map((h) => h.textContent);
    expect(h3).toContain("Revolut Zinsen deaktivieren: was stellst du ab?");
    expect(h3).toContain("CFDs und Hebel bei Revolut");
    expect(h3).toContain("Krypto und Staking bei Revolut");
    // D36: das Hauptwort der Alternativen-Karte steht nicht auf dieser Seite
    for (const h of c.querySelectorAll("h1, h2, h3")) expect(h.textContent ?? "", h.textContent ?? "").not.toMatch(/Alternative/);
  });

  it("Google-Wörter der Secondary-Box stehen als Fragen der FAQ und im FAQ-Schema", () => {
    const c = zeige();
    const fragen = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].map((h) => h.textContent);
    for (const f of ["Ist Revolut halal?", "Ist Revolut halal oder haram?", "Ist Revolut haram?", "Ist Revolut Bank halal?", "Ist es halal, Revolut zu benutzen?", "Gibt es bei Revolut Halal ETFs?"])
      expect(fragen, f).toContain(f);
    const knoten = [...document.head.querySelectorAll('script[type="application/ld+json"]')]
      .flatMap((x) => [JSON.parse(x.textContent ?? "null")].flat())
      .flatMap((x) => (x && x["@graph"] ? x["@graph"] : [x]));
    const faq = knoten.find((x: { "@type": string }) => x?.["@type"] === "FAQPage");
    expect(faq.mainEntity.map((q: { name: string }) => q.name)).toContain("Ist Revolut halal?");
    for (const q of faq.mainEntity as { acceptedAnswer: { text: string } }[]) expect(q.acceptedAnswer.text.split(/(?<=\.)\s/)[0].length).toBeLessThan(300);
  });

  it("Aufrufe: Top 3 früh nach „Kurz gesagt“, rechts Top 3, im Schluss Platz 1 mit Partnerlink; nichts führt zu Revolut", () => {
    const c = zeige();
    const bloecke = [...text(c).querySelectorAll('[data-vorlage="aufruf-block"]')];
    expect(bloecke.map((b) => b.getAttribute("data-form"))).toEqual(["top3"]);
    expect(nbsp(bloecke[0].textContent)).toContain(GIRO_TOP3_TITEL);
    const kurz = c.querySelector("h2#kurz-gesagt")!;
    expect(Boolean(kurz.compareDocumentPosition(bloecke[0]) & Node.DOCUMENT_POSITION_FOLLOWING)).toBe(true);
    pruefeTop3Rechts(c, "giro");
    const schluss = c.querySelector('[data-vorlage="schluss-aufruf"] a')!;
    expect(schluss.getAttribute("href")).toBe(NR_EINS.link);
    expect(schluss.getAttribute("rel")).toBe("sponsored nofollow");
    pruefeBilderUndLinks(c);
    for (const a of c.querySelectorAll("a")) expect(a.getAttribute("href") ?? "", "kein Partnerlink zu Revolut").not.toMatch(/\/out\/revolut/);
  });

  it("Text: Absätze unter 240 Zeichen, keine Gedankenstriche, kein „laut“, kein „Bankkonto“, kein „getestet“, kein eigenes Urteil, kein Hourani im Text", () => {
    const c = zeige();
    pruefeText(c);
    const alles = nbsp(c.textContent);
    expect(alles.match(/\blaut\b|laut Anbieter|Bankkonto|getestet|ist halal\.|ist haram\./)?.[0] ?? null).toBeNull();
    expect(alles).not.toMatch(/Revolut Alternative/);
    // Der Name des Gelehrten steht nur unten in den Quellen, nie im Text und nie in Title oder Meta
    const ohneQuellen = text(c).cloneNode(true) as Element;
    [...ohneQuellen.querySelectorAll("h2")].find((h) => h.textContent === "Quellen")?.parentElement?.remove();
    expect(nbsp(ohneQuellen.textContent)).not.toMatch(/Hourani/);
    expect(TITLE_TAG + META).not.toMatch(/Hourani/);
    // Keine Aussage über Halal ETFs bei Revolut ohne Beleg
    expect(alles).not.toMatch(/Halal ETFs? (bei|von) Revolut (gibt|kaufst)/);
    // Wörter ohne Beleg: Zinssätze und Renditen stehen nicht im Text
    expect(alles).not.toMatch(/\d,\d+ ?% (p\. ?a\.|im Jahr|Zinsen)/);
  });

  it("Links: Girokonto-Vergleich im Einstieg und im Fazit, Beiträge mit ihrem Seitennamen, keine Seite im Repo fehlt", () => {
    const c = zeige();
    expect(text(c).querySelector('a[href="/vergleich/girokonto"]')).not.toBeNull();
    expect(c.querySelector("h2#fazit")!.closest("section")!.querySelector('a[href="/vergleich/girokonto"]')).not.toBeNull();
    for (const href of ["/blog/zinsen-im-islam", "/blog/dispo-und-schulden", "/blog/ist-trading-haram", "/blog/ist-bitcoin-halal", "/blog/halal-etf", "/vergleich/depot"]) {
      const a = c.querySelector(`a[href="${href}"]`);
      expect(a, href).not.toBeNull();
      if (href.startsWith("/blog/")) expect(a!.textContent, href).toBe(beitragName(href));
    }
    // /blog/revolut-alternative ist noch keine Seite (Karte ohne Seite), darum kein Link dorthin
    expect(c.querySelector('a[href="/blog/revolut-alternative"]')).toBeNull();
  });

  it("Beleg-Zitate stehen wörtlich in den Unterlagen: AGB-Satz, Überziehung, CFD-Risiko", () => {
    const c = zeige();
    const t = nbsp(text(c).textContent);
    expect(t).toContain("„Wir zahlen keine Zinsen auf die Einlagen auf deinem Girokonto.“");
    expect(t).toContain("„Nicht verfügbar“");
    expect(t).toContain("„CFD sind komplexe Finanzinstrumente und bergen aufgrund der Hebelwirkung ein hohes Risiko, schnell Geld zu verlieren.“");
  });
});
