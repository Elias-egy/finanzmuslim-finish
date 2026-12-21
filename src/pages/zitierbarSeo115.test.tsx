import { cleanup, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import VergleichDepot from "./VergleichDepot";
import VergleichGirokonto from "./VergleichGirokonto";
import VergleichGeschaeftskonto from "./VergleichGeschaeftskonto";
import VergleichEdelmetalle from "./VergleichEdelmetalle";
import VergleichKrypto from "./VergleichKrypto";
import VergleichSteuersoftware from "./VergleichSteuersoftware";
import VergleichScreener from "./VergleichScreener";
import { VergleichEtfSparplan } from "./VergleichAbgeleitet";

/*
 * SEO116 Hebel 6: Krypto- und Screening-Vergleich tragen dieselben Bausteine (neu: true).
 * SEO115 (07.12.2026), Upgrade 1 und M10 bis M12 (Vault data/seo/seo115/80-20-upgrades.md): Depot, Girokonto, ETF-Sparplan und Edelmetalle sind nach dem Vorbild
 * des Geschäftskonto-Vergleichs zitierbar gebaut: „Kurz gesagt“ mit Zahlen, Spalte „Passt zu“, Tabelle „Wenn du …, nimm …“. Jede Tabelle der Vergleiche trägt eine
 * echte <caption>. Die Texte entstehen aus den Daten; hier steht nur, dass die Bausteine da sind und nichts Verbotenes enthalten.
 */
const SEITEN = [
  { pfad: "/vergleich/depot", Seite: VergleichDepot, neu: true },
  { pfad: "/vergleich/girokonto", Seite: VergleichGirokonto, neu: true },
  { pfad: "/vergleich/etf-sparplan", Seite: VergleichEtfSparplan, neu: true },
  { pfad: "/vergleich/edelmetalle", Seite: VergleichEdelmetalle, neu: true },
  { pfad: "/vergleich/geschaeftskonto", Seite: VergleichGeschaeftskonto, neu: false },
  { pfad: "/vergleich/krypto", Seite: VergleichKrypto, neu: true },
  { pfad: "/vergleich/steuersoftware", Seite: VergleichSteuersoftware, neu: false },
  { pfad: "/vergleich/screening-apps", Seite: VergleichScreener, neu: true },
];

describe("Vergleiche zitierbar (SEO115 U1, M10 bis M12)", () => {
  beforeAll(() => {
    const leer = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
    vi.stubGlobal("ResizeObserver", leer);
    vi.stubGlobal("IntersectionObserver", leer);
    window.scrollTo = vi.fn();
  });
  afterEach(cleanup);

  // SEO116 (Hebel 6, Punkt 5): Krypto und Screening ändern sich inhaltlich und zeigen den 8. Dezember; die Seiten ohne neuen Inhalt bleiben beim Tag des Monats-Updates.
  it("Aktualisiert am: Krypto, Screening, Depot, ETF-Sparplan, Edelmetalle, Girokonto und Geschäftskonto tragen den 8. Dezember (neue Reihenfolge oder neuer Inhalt), Steuersoftware bleibt beim Update-Tag", () => {
    const datum = (pfad: string, Seite: () => JSX.Element) => {
      const { container } = render(
        <MemoryRouter initialEntries={[pfad]}>
          <Seite />
        </MemoryRouter>,
      );
      const t = (container.textContent ?? "").replace(/\u00a0/g, " ");
      cleanup();
      return [...t.matchAll(/Aktualisiert am: (\d{1,2}\. \p{L}+ \d{4})/gu)].map((m) => m[1]);
    };
    for (const [pfad, Seite] of [
      ["/vergleich/krypto", VergleichKrypto],
      ["/vergleich/screening-apps", VergleichScreener],
      ["/vergleich/depot", VergleichDepot],
      ["/vergleich/etf-sparplan", VergleichEtfSparplan],
      ["/vergleich/edelmetalle", VergleichEdelmetalle],
      ["/vergleich/girokonto", VergleichGirokonto],
      // SEO117 Runde 5: neue Ratgeber-Abschnitte auf dem Geschäftskonto-Vergleich.
      ["/vergleich/geschaeftskonto", VergleichGeschaeftskonto],
    ] as const) {
      const d = datum(pfad, Seite);
      expect(d.length, pfad).toBeGreaterThan(0);
      // SEO117 Runde 8: Depot und ETF-Sparplan bekamen am 9. Dezember 2026 neue Karten unter „Mehr dazu im Blog“.
      // SEO117 Runde 9: Krypto bekam Nebenwörter aus dem Semrush-Checker (MiCA-Verordnung, Limit-Order, Hardware-Wallet).
      // SEO118 Runde 10 (Paket A): Edelmetalle, Girokonto und Geschäftskonto bekamen neue Fragen und Sätze, Screening bleibt beim 8. Dezember.
      // LG3: the newest evidence counts (juengsterStand); maxblue was read again on 21.12.2026 and is part of depot and edelmetalle.
      const soll =
        pfad === "/vergleich/screening-apps" ? "8. Dezember 2026" : ["/vergleich/depot", "/vergleich/edelmetalle"].includes(pfad) ? "21. Dezember 2026" : "9. Dezember 2026";
      for (const x of d) expect(x, pfad).toBe(soll);
    }
    for (const [pfad, Seite] of [["/vergleich/steuersoftware", VergleichSteuersoftware]] as const) {
      const d = datum(pfad, Seite);
      expect(d.length, pfad).toBeGreaterThan(0);
      for (const x of d) expect(x, pfad).toBe("3. Dezember 2026");
    }
  });

  for (const { pfad, Seite, neu } of SEITEN) {
    it(`${pfad}: jede Tabelle hat eine <caption>${neu ? ", dazu Kurz gesagt, Passt zu und Wenn du … nimm" : ""}`, () => {
      const { container } = render(
        <MemoryRouter initialEntries={[pfad]}>
          <Seite />
        </MemoryRouter>,
      );
      const tabellen = [...container.querySelectorAll("table")];
      for (const t of tabellen) expect(t.querySelector("caption")?.textContent?.trim().length ?? 0, t.outerHTML.slice(0, 200)).toBeGreaterThan(10);
      if (!neu) return;
      expect(tabellen.length).toBeGreaterThanOrEqual(2);
      const kurz = [...container.querySelectorAll("h3")].filter((h) => h.textContent?.trim() === "Kurz gesagt");
      expect(kurz.length).toBe(1);
      const liste = kurz[0].nextElementSibling as HTMLElement;
      expect(liste.tagName).toBe("UL");
      const punkte = [...liste.querySelectorAll("li")];
      expect(punkte.length).toBeGreaterThanOrEqual(4);
      expect(punkte.length).toBeLessThanOrEqual(5);
      // Je Punkt eine harte Zahl aus den Daten; „Vorn“ nennt den Namen, „Wege“ zählt in Worten.
      expect(punkte.filter((li) => /\d/.test(li.textContent ?? "")).length).toBeGreaterThanOrEqual(3);
      const koepfe = tabellen.map((t) => [...t.querySelectorAll("thead th")].map((th) => th.textContent?.trim()));
      expect(koepfe.some((k) => k.includes("Passt zu"))).toBe(true);
      expect(koepfe.some((k) => k[0] === "Wenn du …" && k[1] === "Nimm")).toBe(true);
      // Verboten in den neuen Texten: „laut Anbieter“, „Bankkonto“ (Wort ist Girokonto), Gedankenstrich als Satzzeichen.
      const text = [liste, ...tabellen.filter((t) => [...t.querySelectorAll("thead th")].some((th) => ["Passt zu", "Wenn du …"].includes(th.textContent?.trim() ?? "")))]
        .map((e) => e.textContent ?? "")
        .join(" ");
      expect(text).not.toMatch(/laut (dem )?Anbieter|laut Bank|nach eigener Angabe/i);
      expect(text).not.toContain("Bankkonto");
      expect(text).not.toMatch(/laut Daten/);
      // Girokonto-Text (MUSS 2): nie „Konto“ oder „Konten“ allein, immer „Girokonto“ / „Girokonten“.
      if (pfad === "/vergleich/girokonto") expect(text).not.toMatch(/(?<!Giro)\b[Kk]onto\b|(?<!Giro)\b[Kk]onten\b/);
      // ETF-Sparplan, Depot, Edelmetalle (MUSS 1): die Zeile „die meisten Halal-ETFs“ nennt den Kredit ab Start, sonst steht dort ein Depot, das sie nicht trägt.
      if (pfad === "/vergleich/etf-sparplan") expect(text).toContain("die meisten Halal-ETFs und Fonds in einem Depot ohne Kredit ab Start willst");
      expect(text).not.toMatch(/\s[—–]\s/);
      // Zum Nachlesen in der Ausgabe: Kurz gesagt und die zwei Tabellen mit „Passt zu“ und „Wenn du …“.
      const zeilen = (k: string) =>
        tabellen
          .filter((t) => [...t.querySelectorAll("thead th")].some((th) => th.textContent?.trim() === k))
          .map((t) => [...t.querySelectorAll("tbody tr")].map((r) => [...r.children].map((c) => c.textContent?.trim()).join(" | ")).join("\n"));
      console.log(`INHALT ${pfad}\nKURZ: ${punkte.map((p) => p.textContent).join(" // ")}\nPASST:\n${zeilen("Passt zu").join("\n")}\nWENN:\n${zeilen("Wenn du …").join("\n")}`);
    });
  }
});
