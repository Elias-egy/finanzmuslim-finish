import "@/test/landDaten";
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
import RevolutHalal from "./blog/RevolutHalal";
import N26Halal from "./blog/N26Halal";
import VermoegenswirksameLeistungenHalal from "./blog/VermoegenswirksameLeistungenHalal";
import TradeRepublicHalal from "./blog/TradeRepublicHalal";
import TradeRepublicAlternative from "./blog/TradeRepublicAlternative";
import NorisbankErfahrungen from "./blog/NorisbankErfahrungen";
import SBrokerErfahrungen from "./blog/SBrokerErfahrungen";
import TradersPlaceErfahrungen from "./blog/TradersPlaceErfahrungen";
import { ANTWORT_JE_VERGLEICH, ERSTE_SECHS_JE_VERGLEICH, ERSTER_JE_VERGLEICH, KURZ_JE_VERGLEICH } from "@/data/kiFragen";
import {
  ERSTER_ABSATZ_MAX,
  einleitungAbsaetze,
  ANTWORT_MAX_ZEICHEN,
  ANTWORT_MAX_ZEICHEN_FLATEX,
  VORN_MAX_ZEICHEN,
  VORN_MAX_ZEICHEN_FLATEX,
  vornDepot,
  vornEdelmetalle,
  vornEtfSparplan,
  vornGeschaeftskonto,
  vornGirokonto,
} from "@/data/antwortZuerst";
import {
  einleitungDepot,
  einleitungEdelmetalle,
  einleitungEtfSparplan,
  einleitungGeschaeftskonto,
  einleitungGirokonto,
} from "@/data/vergleichEinleitung";
import { kostenKurz } from "@/data/kostenKurz";
import { istFlatexDepot } from "@/data/flatexHinweise";
import type { RohAnbieter } from "@/data/vergleichHelfer";

/**
 * B4b (SEO106, Plan v3 Abschnitt 9 „Abnahme für jede Kaufseite“, Auftrag C): Abnahme, die bleibt.
 * 1. Der erste Absatz nach der H1 beantwortet die Frage der Seite: auf jedem Vergleich ist es die Einleitung (erst die Methode „Ich habe … verglichen“, dann als
 *    letzter Satz „Vorn liegt …“) mit dem Namen des ersten Platzes (derselbe wie oben in der Liste) und den Kosten in Euro aus seinem Datenfeld, auf den
 *    Frage-Seiten mit dem Kernbegriff der Frage. SEO107 (Elias 06.12.: „Warum klatschst du den da oben rein, obwohl man direkt unten sieht?“): Die eigene
 *    Zeile „Platz 1: …“ gibt es nicht mehr. Der Satz „Vorn liegt …“ hat höchstens 200 Zeichen (flatex beim Sparplan mit Pflichtsatz 280), für jeden der ersten sechs
 *    jeder Rangfolge, kein Link darin. Österreich und Schweiz zeigen ihn nie (eigene Liste, keine deutsche Nummer 1).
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
    kern: ["islamisch", "KT Bank"], // SEO109 B1: „In Deutschland nennt sich genau eine Bank islamisch: die KT Bank in Frankfurt.“ (Prüfer, Hourani sagt „von sich behauptet, islamisch zu sein“)
    fragen: ["Gibt es in Deutschland eine islamische Bank?", "Welche Bank ist halal in Deutschland?"], // KF 9, 18
  },
  {
    name: "KT Bank Erfahrungen",
    Seite: KtBankHalal,
    pfad: "/blog/kt-bank-erfahrungen",
    kern: ["KT Bank", "Zins"],
    fragen: ["Ist die KT Bank halal?"],
  },
  // GS1 Nr. 4 (13.12.2026): Revolut halal, Antwort im ersten Absatz, Frage steht wörtlich als H3 der FAQ.
  {
    name: "Revolut halal",
    Seite: RevolutHalal,
    pfad: "/blog/revolut-halal",
    kern: ["Revolut", "Zinsen"],
    fragen: ["Ist Revolut halal?"],
  },
  // GS1 Nr. 5 (13.12.2026): N26 halal, Antwort im ersten Absatz, Frage steht wörtlich als H3 der FAQ.
  {
    name: "N26 halal",
    Seite: N26Halal,
    pfad: "/blog/n26-halal",
    kern: ["N26", "Zinsen"],
    fragen: ["Ist N26 halal?"],
  },
  // GS2 Nr. 7 (14.12.2026): Vermögenswirksame Leistungen halal, Frage steht wörtlich als H3 der FAQ.
  {
    name: "Vermögenswirksame Leistungen halal",
    Seite: VermoegenswirksameLeistungenHalal,
    pfad: "/blog/vermoegenswirksame-leistungen-halal",
    kern: ["vermögenswirksame Leistungen halal sind", "Zinsen"],
    fragen: ["Sind vermögenswirksame Leistungen halal?", "Wo kann ich vermögenswirksame Leistungen anlegen?"],
  },
  // SEO107 E3: Erfahrungsseiten der Nacht (Bau-Helfer N1), Frage steht wörtlich als H2.
  {
    name: "Norisbank Erfahrungen",
    Seite: NorisbankErfahrungen,
    pfad: "/blog/norisbank-erfahrungen",
    kern: ["Norisbank", "Zins"],
    fragen: ["Ist die Norisbank für Muslime geeignet?"],
  },
  // GS1 (13.12.2026): S Broker Erfahrungen.
  {
    name: "S Broker Erfahrungen",
    Seite: SBrokerErfahrungen,
    pfad: "/blog/s-broker-erfahrungen",
    kern: ["S Broker", "Halal ETFs"],
    fragen: ["Wo entstehen beim S Broker Zinsen und was wählst du ab?"],
  },
  {
    name: "Traders Place Erfahrungen",
    Seite: TradersPlaceErfahrungen,
    pfad: "/blog/traders-place-erfahrungen",
    kern: ["Traders Place", "Zins"],
    fragen: ["Ist Traders Place für Muslime geeignet?"],
  },
  {
    name: "Trade Republic halal",
    Seite: TradeRepublicHalal,
    pfad: "/blog/trade-republic-halal",
    kern: ["Trade Republic", "Zinsen"],
    fragen: ["Ist Trade Republic halal?"], // KF 24; KF 5 steht seit SEO116 auf /blog/trade-republic-alternative
  },
  // SEO116: eigene Seite „Trade Republic Alternative“, die KI-Frage KF 5 steht wörtlich als H2.
  {
    name: "Trade Republic Alternative",
    Seite: TradeRepublicAlternative,
    pfad: "/blog/trade-republic-alternative",
    kern: ["Trade Republic", "Halal ETFs"],
    fragen: ["Was ist eine gute Trade Republic Alternative für Muslime?"], // KF 5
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

/** Der Satz „Vorn liegt …“ je Vergleich als Funktion des ersten Platzes (SEO107). */
const VORN_JE_VERGLEICH: Record<keyof typeof KURZ_JE_VERGLEICH, (a: RohAnbieter) => string> = {
  "/vergleich/depot": vornDepot,
  "/vergleich/girokonto": vornGirokonto,
  "/vergleich/geschaeftskonto": vornGeschaeftskonto,
  "/vergleich/edelmetalle": vornEdelmetalle,
  "/vergleich/etf-sparplan": vornEtfSparplan,
};
const vornGrenze = (pfad: string, a: RohAnbieter) => (istFlatexDepot(a.id) && pfad === "/vergleich/etf-sparplan" ? VORN_MAX_ZEICHEN_FLATEX : VORN_MAX_ZEICHEN);

/** Die Sätze der Einleitung je Vergleich (Elias' Wortlaut, `vergleichEinleitung.ts`). */
const EINLEITUNG_JE_VERGLEICH: Record<keyof typeof KURZ_JE_VERGLEICH, () => string[]> = {
  "/vergleich/depot": einleitungDepot,
  "/vergleich/girokonto": einleitungGirokonto,
  "/vergleich/geschaeftskonto": einleitungGeschaeftskonto,
  "/vergleich/edelmetalle": einleitungEdelmetalle,
  "/vergleich/etf-sparplan": einleitungEtfSparplan,
};

/** Die Autorzeile (Name, Datum, Lesezeit) ist kein Absatz der Antwort; erlaubt ist die Antwort vor ihr oder gleich danach (Auftrag B4b). Name und Datum stehen ohne Leerzeichen im Text („Elias El-GendyAktualisiert am“), darum ohne Wortgrenze. */
const istAutorzeile = (p: Element) => /^Elias El-Gendy/.test(text(p)) || /^(Aktualisiert|Veröffentlicht|\d+ Min)/.test(text(p));

/** Der erste Absatz nach der H1 in Lesereihenfolge, ohne die Autorzeile und ohne Inhaltsverzeichnis oder Seitenleiste. */
const ersterAbsatz = (c: HTMLElement): HTMLParagraphElement | null => {
  const h1 = c.querySelector("h1");
  if (!h1) return null;
  for (const p of c.querySelectorAll("p")) {
    // SEO118-09: die Hook (p[data-hook]) steht vor der Antwort und ist kein Absatz der Antwort.
    if (h1.compareDocumentPosition(p) & Node.DOCUMENT_POSITION_FOLLOWING && !istAutorzeile(p) && !p.closest("nav, aside") && !p.hasAttribute("data-hook")) return p as HTMLParagraphElement;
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
      it("erster Absatz nach der H1 ist die Einleitung: erst die Methode, als letzter Satz „Vorn liegt …“ mit Name und Zahl, ohne Link", () => {
        const { container } = zeige(Seite, pfad);
        const p = ersterAbsatz(container);
        const erster = ERSTER_JE_VERGLEICH[pfad as keyof typeof ERSTER_JE_VERGLEICH]();
        expect(erster).not.toBeNull();
        // SEO107: keine eigene Zeile „Platz 1: …“ mehr, nirgends auf der Seite.
        expect(container.querySelector("[data-antwort]")).toBeNull();
        expect(text(container)).not.toMatch(/Platz 1: /);
        expect(p).not.toBeNull();
        const vorn = VORN_JE_VERGLEICH[pfad as keyof typeof VORN_JE_VERGLEICH](erster!);
        // Aus den Daten gebaut, nie abgetippt: derselbe Satz wie die Funktion, am Ende des Absatzes.
        expect(text(p).endsWith(glatt(vorn)), `${pfad}: Absatz endet mit dem Satz`).toBe(true);
        // 05-system Regel 5 (Nacharbeit SEO107, Prüfer P1 Fund 15): der erste Absatz unter 300 Zeichen, damit die KI-Suche ihn als Antwort nimmt.
        expect(text(p).length, `${pfad}: erster Absatz ${text(p).length} Zeichen`).toBeLessThan(ERSTER_ABSATZ_MAX);
        // Steht die Methode („Ich habe … verglichen“) im ersten Absatz, dann vor dem Ergebnis; sonst im zweiten Absatz derselben Einleitung. Kein Satz fehlt, keiner ist umformuliert.
        if (/Ich habe/.test(text(p))) expect(text(p).indexOf("Ich habe")).toBeLessThan(text(p).indexOf(glatt(vorn)));
        const einleitung = text(p.parentElement);
        for (const satz of EINLEITUNG_JE_VERGLEICH[pfad as keyof typeof EINLEITUNG_JE_VERGLEICH]()) expect(einleitung, satz).toContain(glatt(satz));
        expect(einleitung).toContain("Ich habe");
        expect(text(p)).toContain(erster!.name);
        expect(vorn).toMatch(/^Vorn liegt /);
        // B7 (Prüfung 10 H14): „Vorn liegt“ trägt keine Ziffer; geprüft wird darum die Kostenzahl aus dem Datenfeld des ersten Platzes.
        const kosten = euroAusFeld(KOSTEN_FELD[pfad](erster!));
        // Regel 20 (07.12.2026): Platz 1 kommt aus der Formel und kann ein Anbieter mit gestaffeltem Preis sein („0,95€ je Order unter 500€, ab 500€: 0€“). Dann nennt „Vorn liegt“
        // keine Zahl, die das Feld nicht allein trägt, und das Feld ist trotzdem keine abgetippte Zahl.
        if (kosten === null) expect(glatt(vorn), `${pfad}: keine Kostenzahl ohne klares Datenfeld`).not.toMatch(/\d[\d,]*\s?€/);
        else expect(glatt(vorn)).toContain(glatt(kosten));
        expect(vorn.length).toBeLessThanOrEqual(vornGrenze(pfad, erster!));
        // B7 (Prüfung 10 M1): Dispo nur so, wie das Feld es führt („kein Dispo ab Start“), nie „ohne Dispo“ oder „ohne Zinsen und Dispo“.
        expect(vorn).not.toMatch(/ohne Dispo|und Dispo/);
        if (/Dispo/.test(vorn)) expect(vorn).toContain("kein Dispo ab Start");
        // B7 (Prüfung 10 S1): die Spalte zählt ETFs und Fonds.
        if (/Halal-ETFs/.test(vorn)) expect(vorn).toContain("Halal-ETFs und Fonds");
        expect(p?.querySelector("a, button")).toBeNull();
        // Elias SEO113-01 (07.12.2026): nie „laut Anbieter“, nie „der beste“ (im ganzen Absatz).
        expect(vorn).not.toContain("laut Anbieter");
        expect(text(p)).not.toMatch(/\bbeste[nrs]?\b/i);
        for (const k of kern ?? []) expect(text(p)).toContain(k);
      });

      it("Österreich und Schweiz zeigen den Satz „Vorn liegt …“ nie (keine deutsche Nummer 1 auf der Länderseite)", () => {
        for (const land of ["/at", "/ch"]) {
          const { container, unmount } = zeige(Seite, `${land}${pfad}`);
          expect(text(container), `${land}${pfad}`).not.toContain("Vorn liegt");
          expect(container.querySelector("[data-antwort]")).toBeNull();
          unmount();
        }
      });

      it("der Satz „Vorn liegt …“ passt für jeden der ersten sechs der Rangfolge unter die Grenze und trägt die Regeln (Prüfung 10 S2)", () => {
        const sechs = ERSTE_SECHS_JE_VERGLEICH[pfad as keyof typeof ERSTE_SECHS_JE_VERGLEICH]();
        expect(sechs.length).toBeGreaterThanOrEqual(6);
        for (const a of sechs) {
          const t = VORN_JE_VERGLEICH[pfad as keyof typeof VORN_JE_VERGLEICH](a);
          expect(t.length, t).toBeLessThanOrEqual(vornGrenze(pfad, a));
          expect(t, t).toMatch(/^Vorn liegt .+[.]$/);
          expect(t, t).toContain(a.name);
          expect(t, t).not.toContain("laut Anbieter");
          expect(t, t).not.toMatch(/ohne Dispo|und Dispo|\bbeste[nrs]?\b/i);
          // Nach dem Doppelpunkt beginnt ein ganzer Satz groß („Dort kaufst du …“, „Der ETF-Sparplan …“), ein Satzteil mit „ein Girokonto ohne Zinsen“, „keine Zinsen“ oder einer Zahl.
          expect(t, t).toMatch(/^Vorn liegt [^:]*: (?:[A-ZÄÖÜ]|\d|ein (?:Giro|Geschäfts)konto ohne Zinsen|keine Zinsen)/);
        }
      });

      it("der erste Absatz bleibt für jeden der ersten sechs der Rangfolge unter 300 Zeichen und endet mit „Vorn liegt …“, alle Sätze der Einleitung bleiben erhalten", () => {
        const sechs = ERSTE_SECHS_JE_VERGLEICH[pfad as keyof typeof ERSTE_SECHS_JE_VERGLEICH]();
        expect(sechs.length).toBeGreaterThanOrEqual(6);
        const saetze = EINLEITUNG_JE_VERGLEICH[pfad as keyof typeof EINLEITUNG_JE_VERGLEICH]();
        for (const a of sechs) {
          const vorn = VORN_JE_VERGLEICH[pfad as keyof typeof VORN_JE_VERGLEICH](a);
          const [erster, ...rest] = einleitungAbsaetze(saetze, vorn);
          expect(erster.length, erster).toBeLessThan(ERSTER_ABSATZ_MAX);
          expect(erster.endsWith(vorn), erster).toBe(true);
          expect(rest.length).toBeLessThanOrEqual(1);
          const alles = `${erster} ${rest.join(" ")}`;
          for (const satz of saetze) expect(alles, satz).toContain(satz);
        }
      });

      it("die kurze Fassung „Platz 1: …“ (nur noch für die KI-Frage im Ratgeber, kiFragen.ts) passt für jeden der ersten sechs unter die Grenze (Prüfung 10 S2)", () => {
        const sechs = ERSTE_SECHS_JE_VERGLEICH[pfad as keyof typeof ERSTE_SECHS_JE_VERGLEICH]();
        expect(sechs.length).toBeGreaterThanOrEqual(6);
        for (const a of sechs) {
          const t = KURZ_JE_VERGLEICH[pfad as keyof typeof KURZ_JE_VERGLEICH](a);
          const grenze = istFlatexDepot(a.id) && pfad === "/vergleich/etf-sparplan" ? ANTWORT_MAX_ZEICHEN_FLATEX : ANTWORT_MAX_ZEICHEN;
          expect(t.length, t).toBeLessThanOrEqual(grenze);
          expect(t, t).toMatch(/^Platz 1: /);
          expect(t, t).not.toContain("laut Anbieter");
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
