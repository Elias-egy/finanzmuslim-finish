import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import VergleichDepot from "./VergleichDepot";
import VergleichGirokonto from "./VergleichGirokonto";
import VergleichGeschaeftskonto from "./VergleichGeschaeftskonto";
import VergleichEdelmetalle from "./VergleichEdelmetalle";
import { VergleichEtfSparplan } from "./VergleichAbgeleitet";
import IslamischeBankDeutschland from "./blog/IslamischeBankDeutschland";
import KtBankHalal from "./blog/KtBankHalal";
import TradeRepublicHalal from "./blog/TradeRepublicHalal";
import { ANTWORT_JE_VERGLEICH, ERSTE_SECHS_JE_VERGLEICH, ERSTER_JE_VERGLEICH, KURZ_JE_VERGLEICH } from "@/data/kiFragen";
import { ANTWORT_MAX_ZEICHEN, ANTWORT_MAX_ZEICHEN_FLATEX } from "@/data/antwortZuerst";
import { kostenKurz } from "@/data/kostenKurz";
import { istFlatexDepot } from "@/data/flatexHinweise";
import type { RohAnbieter } from "@/data/vergleichHelfer";

/**
 * B4b (SEO106, Plan v3 Abschnitt 9 „Abnahme für jede Kaufseite“, Auftrag C): Abnahme, die bleibt.
 * 1. Der erste Absatz nach der H1 beantwortet die Frage der Seite: auf jedem Vergleich mit dem Namen des ersten Platzes (derselbe wie oben in der
 *    Liste) und den Kosten in Euro aus seinem Datenfeld, auf den Frage-Seiten mit dem Kernbegriff der Frage. Höchstens 105 Zeichen (B6, B7: am Handy mit 390 px
 *    höchstens drei Zeilen; flatex beim Sparplan mit Pflichtsatz eigene Grenze), für jeden der ersten sechs jeder Rangfolge, ein Satz oder zwei kurze, kein Link darin (der Knopf zum Anbieter bleibt
 *    das Einzige zum Antippen im ersten Bildschirm).
 * 2. Die Fragen, wie Leute sie einer KI stellen (Vault data/seo/quellen/semrush-2026-12/stufe2/ki-fragen-kaufnah.tsv, Nummer dahinter), stehen
 *    wörtlich als Zwischentitel; der erste Satz darunter hat höchstens 300 Zeichen.
 * Kommt eine Kauf- oder Frage-Seite dazu, gehört sie in eine der Listen unten.
 */

type Seite = { name: string; Seite: () => JSX.Element; pfad: string; kern?: string[]; fragen: string[] };

/* B7 (Prüfung 10 H14): die Kosten, die die Antwort nennen muss, unabhängig vom Satzbau direkt aus dem Datenfeld gelesen. */
const roh = (a: RohAnbieter, key: string) => String(a.werte[key] ?? "").trim();
const KOSTEN_FELD: Record<string, (a: RohAnbieter) => string> = {
  "/vergleich/depot": (a) => kostenKurz(a.id, "orderkosten") ?? roh(a, "orderkosten"),
  "/vergleich/edelmetalle": (a) => kostenKurz(a.id, "orderkosten") ?? roh(a, "orderkosten"),
  "/vergleich/girokonto": (a) => roh(a, "kontofuehrung"),
  "/vergleich/geschaeftskonto": (a) => roh(a, "kontofuehrung"),
  "/vergleich/etf-sparplan": (a) => roh(a, "etfSparplanKosten"),
};
/** Der Euro-Betrag aus dem Feld („0,95€“, „ab 5,90 €“, „0 €“) mit Leerzeichen vor dem Zeichen, sonst null. */
const euroAusFeld = (wert: string) => (/^(ab )?[\d,]+\s?€$/.test(wert) ? wert.replace(/(\d)\s?€/, "$1 €") : null);

const VERGLEICHE: Seite[] = [
  {
    name: "Depot",
    Seite: VergleichDepot,
    pfad: "/vergleich/depot",
    fragen: [
      "Welches Depot ist halal in Deutschland?", // KF 3
      "Bei welchem Depot bekomme ich die meisten Halal-ETFs?", // KF 15
      "Was muss ich bei der Depoteröffnung als Muslim ablehnen?", // KF 48
    ],
  },
  {
    name: "Girokonto",
    Seite: VergleichGirokonto,
    pfad: "/vergleich/girokonto",
    // Kaufwort aus nische-dominieren.md 4.2 (Gruppe Girokonto und Bank) im ersten Absatz.
    kern: ["Girokonto ohne Zinsen"],
    fragen: [
      "Welches Girokonto ist für Muslime am besten, ohne Zinsen und ohne Dispo?", // KF 4
      "Welches Girokonto ohne Zinsen hat gerade einen Neukundenbonus?", // KF 43
      "Ist die norisbank für Muslime geeignet?", // KF 44
    ],
  },
  {
    name: "Geschäftskonto",
    Seite: VergleichGeschaeftskonto,
    pfad: "/vergleich/geschaeftskonto",
    kern: ["Geschäftskonto"],
    fragen: ["Welches Geschäftskonto ist für Muslime geeignet?"], // KF 20
  },
  {
    name: "Edelmetalle",
    Seite: VergleichEdelmetalle,
    pfad: "/vergleich/edelmetalle",
    fragen: ["Wo kann ich als Muslim Gold kaufen, das halal ist?"], // KF 13
  },
  {
    name: "ETF-Sparplan",
    Seite: VergleichEtfSparplan,
    pfad: "/vergleich/etf-sparplan",
    kern: ["ETF-Sparplan"],
    fragen: [
      "Welcher Broker ist für Muslime am besten für einen ETF-Sparplan?", // KF 26
      "Welche App ist für Muslime am besten, um in ETFs zu investieren?", // KF 22
    ],
  },
];

const FRAGE_SEITEN: Seite[] = [
  {
    name: "Islamische Bank Deutschland",
    Seite: IslamischeBankDeutschland,
    pfad: "/blog/islamische-bank-deutschland",
    kern: ["islamische Bank", "KT Bank"],
    fragen: ["Gibt es in Deutschland eine islamische Bank?", "Welche Bank ist halal in Deutschland?"], // KF 9, 18
  },
  {
    name: "KT Bank halal",
    Seite: KtBankHalal,
    pfad: "/blog/kt-bank-halal",
    kern: ["KT Bank", "Zins"],
    fragen: ["Ist die KT Bank halal?"],
  },
  {
    name: "Trade Republic halal",
    Seite: TradeRepublicHalal,
    pfad: "/blog/trade-republic-halal",
    kern: ["Trade Republic", "Zinsen"],
    fragen: ["Ist Trade Republic halal?", "Was ist eine gute Trade Republic Alternative für Muslime?"], // KF 24, 5
  },
];

const glatt = (s: string) => s.replace(/\s+/g, " ").trim();
const text = (e: Element | null) => glatt(e?.textContent ?? "");

const zeige = (Seite: () => JSX.Element, pfad: string) =>
  render(
    <MemoryRouter initialEntries={[pfad]}>
      <Seite />
    </MemoryRouter>,
  );

/** Die Autorzeile (Name, Datum, Lesezeit) ist kein Absatz der Antwort; erlaubt ist die Antwort vor ihr oder gleich danach (Auftrag B4b). */
const istAutorzeile = (p: Element) => /^Elias El-Gendy\b/.test(text(p)) || /^(Aktualisiert|Veröffentlicht|\d+ Min)/.test(text(p));

/** Der erste Absatz nach der H1 in Lesereihenfolge, ohne die Autorzeile und ohne Inhaltsverzeichnis oder Seitenleiste. */
const ersterAbsatz = (c: HTMLElement): HTMLParagraphElement | null => {
  const h1 = c.querySelector("h1");
  if (!h1) return null;
  for (const p of c.querySelectorAll("p")) {
    if (h1.compareDocumentPosition(p) & Node.DOCUMENT_POSITION_FOLLOWING && !istAutorzeile(p) && !p.closest("nav, aside")) return p as HTMLParagraphElement;
  }
  return null;
};

const ueberschriften = (c: HTMLElement) => [...c.querySelectorAll("h2, h3")];
const ersterSatz = (s: string) => (/^.+?[.?!](?=\s|$)/.exec(s)?.[0] ?? s);

describe("B4b Antwort zuerst und KI-Fragen als Zwischentitel", () => {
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

  for (const { name, Seite, pfad, kern, fragen } of VERGLEICHE) {
    describe(name, () => {
      it("erster Absatz nach der H1 nennt den ersten Platz der Liste und eine Zahl, kurz und ohne Link", () => {
        const { container } = zeige(Seite, pfad);
        const p = ersterAbsatz(container);
        const erster = ERSTER_JE_VERGLEICH[pfad as keyof typeof ERSTER_JE_VERGLEICH]();
        expect(erster).not.toBeNull();
        expect(p?.hasAttribute("data-antwort")).toBe(true);
        expect(text(p)).toBe(glatt(ANTWORT_JE_VERGLEICH[pfad as keyof typeof ANTWORT_JE_VERGLEICH]() ?? ""));
        expect(text(p)).toContain(erster!.name);
        // B7 (Prüfung 10 H14): „Platz 1“ trägt selbst eine Ziffer; geprüft wird darum die Kostenzahl aus dem Datenfeld des ersten Platzes.
        const kosten = euroAusFeld(KOSTEN_FELD[pfad](erster!));
        expect(kosten, `${pfad}: Kosten im Datenfeld`).not.toBeNull();
        expect(text(p).replace(/^Platz 1: /, "")).toContain(kosten!);
        // B6, B7: Längengrenze der Antwort unter der H1 (390 px Breite, 17 px Schrift, höchstens drei Zeilen).
        expect(text(p).length).toBeLessThanOrEqual(istFlatexDepot(erster!.id) && pfad === "/vergleich/etf-sparplan" ? ANTWORT_MAX_ZEICHEN_FLATEX : ANTWORT_MAX_ZEICHEN);
        // B7 (Prüfung 10 M1): Dispo nur so, wie das Feld es führt („kein Dispo ab Start“), nie „ohne Dispo“ oder „ohne Zinsen und Dispo“.
        expect(text(p)).not.toMatch(/ohne Dispo|und Dispo/);
        if (/Dispo/.test(text(p))) expect(text(p)).toContain("kein Dispo ab Start");
        // B7 (Prüfung 10 S1): die Spalte zählt ETFs und Fonds.
        if (/Halal-ETFs/.test(text(p))) expect(text(p)).toContain("Halal-ETFs und Fonds");
        expect(text(p)).toMatch(/^Platz 1: /);
        expect(p?.querySelector("a, button")).toBeNull();
        // Zins-Aussage nur mit „laut Anbieter“, nie „der beste“.
        if (/Zins/.test(text(p))) expect(text(p)).toContain("laut Anbieter");
        expect(text(p)).not.toMatch(/\bbeste[nrs]?\b/i);
        for (const k of kern ?? []) expect(text(p)).toContain(k);
      });

      it("die Antwort passt für jeden der ersten sechs der Rangfolge unter die Grenze (Prüfung 10 S2)", () => {
        const sechs = ERSTE_SECHS_JE_VERGLEICH[pfad as keyof typeof ERSTE_SECHS_JE_VERGLEICH]();
        expect(sechs.length).toBeGreaterThanOrEqual(6);
        for (const a of sechs) {
          const t = KURZ_JE_VERGLEICH[pfad as keyof typeof KURZ_JE_VERGLEICH](a);
          const grenze = istFlatexDepot(a.id) && pfad === "/vergleich/etf-sparplan" ? ANTWORT_MAX_ZEICHEN_FLATEX : ANTWORT_MAX_ZEICHEN;
          expect(t.length, t).toBeLessThanOrEqual(grenze);
          expect(t, t).toMatch(/^Platz 1: /);
          if (/Zins|Dispo/.test(t)) expect(t, t).toContain("laut Anbieter");
          expect(t, t).not.toMatch(/ohne Dispo|und Dispo|\bbeste[nrs]?\b/i);
          // Prüfung 10 H5: nach dem Namen beginnt der Rest groß („Platz 1: X. keine …“ war möglich).
          expect(t, t).not.toMatch(/^Platz 1: [^.]*\. [a-zäöü]/);
        }
      });

      it("derselbe Name steht oben in der Liste als Nummer 1 oder Platz 1", () => {
        const { container } = zeige(Seite, pfad);
        const erster = ERSTER_JE_VERGLEICH[pfad as keyof typeof ERSTER_JE_VERGLEICH]()!;
        const p = ersterAbsatz(container)!;
        // Nach dem Antwort-Absatz kommt der Name wieder vor (Kasten der Nummer 1 oder erste Spalte der Liste).
        const danach = [...container.querySelectorAll("*")].filter(
          (e) => e.children.length === 0 && p.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_FOLLOWING && (e.textContent ?? "").includes(erster.name),
        );
        expect(danach.length).toBeGreaterThan(0);
      });

      it("die KI-Fragen stehen wörtlich als Zwischentitel, der erste Satz darunter unter 300 Zeichen", () => {
        const { container } = zeige(Seite, pfad);
        const hs = ueberschriften(container);
        for (const f of fragen) {
          const h = hs.find((e) => text(e) === f);
          expect(h, f).toBeDefined();
          const naechster = h!.nextElementSibling;
          expect(naechster, f).not.toBeNull();
          expect(ersterSatz(text(naechster)).length, f).toBeLessThan(300);
        }
      });
    });
  }

  for (const { name, Seite, pfad, kern, fragen } of FRAGE_SEITEN) {
    describe(name, () => {
      it("erster Absatz nach der H1 enthält den Kernbegriff der Frage", () => {
        const { container } = zeige(Seite, pfad);
        const p = text(ersterAbsatz(container));
        for (const k of kern ?? []) expect(p).toContain(k);
      });

      it("die KI-Fragen stehen wörtlich als Zwischentitel", () => {
        const { container } = zeige(Seite, pfad);
        const hs = ueberschriften(container).map(text);
        for (const f of fragen) expect(hs, f).toContain(f);
      });
    });
  }
});
