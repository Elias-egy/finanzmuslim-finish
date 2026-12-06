import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import VergleichDepot from "./VergleichDepot";
import VergleichGirokonto from "./VergleichGirokonto";
import VergleichEdelmetalle from "./VergleichEdelmetalle";
import { giroFragen } from "@/data/giroRatgeber";
import { beitragName } from "@/data/wissenBeitraege";
import { faqText, faqTeile } from "@/lib/faqText";

/**
 * SEO112 (Prüfer B, Regel „doppelte Fragen“, data/seo/seo108/seo112-doppelt-regel.md): dieselbe Frage steht nur auf der Heimat-Seite. Auf der zweiten Seite höchstens
 * zwei Sätze, die mit einem Link auf die Heimat enden (Linktext = Name der Seite aus dem Register), sonst weg.
 */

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

const zeige = (Seite: () => JSX.Element, pfad: string) =>
  render(
    <MemoryRouter initialEntries={[pfad]}>
      <Seite />
    </MemoryRouter>,
  ).container;
const nb = (s: string | null | undefined) => (s ?? "").replace(/ /g, " ").replace(/\s+/g, " ").trim();
const saetze = (t: string) => t.split(/(?<=[.!?])\s+(?=[A-ZÄÖÜ])/).filter(Boolean);
const faqKnoten = () =>
  [...document.head.querySelectorAll('script[type="application/ld+json"]')]
    .flatMap((s) => {
      const j = JSON.parse(s.textContent ?? "[]");
      return Array.isArray(j) ? j : [j];
    })
    .flatMap((k) => k["@graph"] ?? [k])
    .find((k) => k["@type"] === "FAQPage");

describe("Link in der Vergleichs-FAQ", () => {
  it("faqTeile zerlegt „[Text](/pfad)“, faqText gibt nur den Text zurück", () => {
    expect(faqText("Mehr unter [Ein Titel: mit Doppelpunkt?](/blog/x).")).toBe("Mehr unter Ein Titel: mit Doppelpunkt?.");
    expect(faqTeile("a [B](/c) d")).toEqual([{ text: "a " }, { text: "B", to: "/c" }, { text: " d" }]);
    expect(faqTeile("ohne Link")).toEqual([{ text: "ohne Link" }]);
  });
});

const KONTO_FAQ = (c: HTMLElement) => [...c.querySelectorAll("button")].filter((b) => /\?$/.test(nb(b.textContent)));
const antwortZu = (c: HTMLElement, frage: string) => {
  const knopf = KONTO_FAQ(c).find((b) => nb(b.textContent) === frage);
  if (!knopf) throw new Error(`Frage fehlt: ${frage}`);
  return (knopf.closest("h3") ?? knopf).parentElement!;
};

describe("Girokonto-Vergleich", () => {
  it("islamisches Girokonto: zwei Sätze, endet mit Link auf die Bank-Seite; Dispokredit raus; Zinsen trotzdem ein Satz plus Link; neue FAQ N26 oder Revolut Alternative", () => {
    const fragen = giroFragen();
    const namen = fragen.map((f) => f.frage);
    expect(namen).not.toContain("Ist ein Dispokredit haram?");
    expect(namen).toContain("Gibt es ein islamisches Girokonto in Deutschland?");
    expect(namen).toContain("Was ist eine gute N26 oder Revolut Alternative für Muslime?");
    expect(namen.length).toBeLessThanOrEqual(10);
    const bank = fragen.find((f) => f.frage === "Gibt es ein islamisches Girokonto in Deutschland?")!.antwort;
    expect(saetze(faqText(bank)).length).toBeLessThanOrEqual(2);
    expect(bank.endsWith(`[${beitragName("/blog/islamische-bank-deutschland")}](/blog/islamische-bank-deutschland).`)).toBe(true);
    const dispo = fragen.find((f) => f.frage === "Gibt es Girokonten ohne Dispo?")!.antwort;
    expect(dispo.endsWith(`[${beitragName("/blog/dispo-und-schulden")}](/blog/dispo-und-schulden).`)).toBe(true);
    const alt = fragen.find((f) => f.frage === "Was ist eine gute N26 oder Revolut Alternative für Muslime?")!.antwort;
    expect(alt).toMatch(/Platz 1 .+, Platz 2 .+, Platz 3 /);
    expect(faqText(fragen.map((f) => f.antwort).join(" "))).not.toMatch(/Hourani/);
  });

  it("die Seite zeigt die Links, das Schema den reinen Text ohne Klammern", () => {
    const c = zeige(VergleichGirokonto, "/vergleich/girokonto");
    const zins = antwortZu(c, "Was mache ich mit Zinsen, die trotzdem anfallen?");
    const a = zins.querySelector('a[href="/blog/ertraege-reinigen"]')!;
    expect(a.textContent).toBe(beitragName("/blog/ertraege-reinigen"));
    expect(saetze(nb(zins.textContent).replace("Was mache ich mit Zinsen, die trotzdem anfallen?", "").trim()).length).toBeLessThanOrEqual(3);
    expect(antwortZu(c, "Gibt es ein islamisches Girokonto in Deutschland?").querySelector('a[href="/blog/islamische-bank-deutschland"]')).not.toBeNull();
    expect(antwortZu(c, "Gibt es Girokonten ohne Dispo?").querySelector('a[href="/blog/dispo-und-schulden"]')).not.toBeNull();
    const faq = faqKnoten();
    for (const q of faq.mainEntity) expect(q.acceptedAnswer.text, q.name).not.toMatch(/\]\(|\[/);
    expect(c.textContent).not.toMatch(/\]\(\//);
  });
});

describe("Depot-Vergleich", () => {
  it("Zinsen trotzdem: ein Satz plus Link auf Dividenden reinigen", () => {
    const c = zeige(VergleichDepot, "/vergleich/depot");
    const zins = antwortZu(c, "Was mache ich mit Zinsen, die trotzdem anfallen?");
    expect(zins.querySelector('a[href="/blog/ertraege-reinigen"]')!.textContent).toBe(beitragName("/blog/ertraege-reinigen"));
    expect(nb(zins.textContent)).not.toMatch(/Sadaqa|Moschee|Koran/);
    for (const q of faqKnoten().mainEntity) expect(q.acceptedAnswer.text, q.name).not.toMatch(/\]\(|\[/);
  });
});

describe("Edelmetalle-Vergleich", () => {
  it("drei Fragen abgegeben: Gold kaufen halal, wie viel Gold, Goldsparplan mit Zertifikat", () => {
    const c = zeige(VergleichEdelmetalle, "/vergleich/edelmetalle");
    const t = nb(c.textContent);
    for (const f of ["Ist Gold kaufen halal?", "Wie viel Gold sollte man haben?", "Gibt es einen Goldsparplan mit Shariah-Zertifikat?"]) {
      expect(KONTO_FAQ(c).map((b) => nb(b.textContent)), f).not.toContain(f);
      expect(faqKnoten().mainEntity.map((q: { name: string }) => q.name), f).not.toContain(f);
    }
    expect(t.length).toBeGreaterThan(0);
  });
});
